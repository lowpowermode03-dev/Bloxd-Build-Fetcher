# Changed — Bundle Modifications Report (Part 042 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `42 / 210` (**272** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 041](part-041.md) · [Part 043 →](part-043.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 32. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L542-L552` → after: `L1279-L1443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1279-L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1279-L1443) · [Before (L542-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L542-L552)

```diff
-     function EE(DD) {
-       var ED;
-       const aD = xD.get(DD);
-       void 0 !== aD && (xD.delete(DD), LD.get(aD.key) === aD && LD.delete(aD.key)),
-         function(DD) {
-           const ED = rD.get(DD);
-           void 0 !== ED && (rD.delete(DD), (0, uD.n)(ED.bytes.byteLength, ED.decodedBytes, -1))
-         }(DD);
-       const cD = HD.get(DD);
-       if (cD) return cD.close(), void HD.delete(DD);
-       null === (ED = KD) || void 0 === ED || ED.JY(DD)
+     function hE(UU, pU, aU, EU) {
+       const cU = UU.nA(578, pU, 4 + EU.length);
+       if (cU < 0) return !1;
+       const XU = UU.view;
+       return XU.setUint8(cU + 0, aU), na(XU).set(EU, XU.byteOffset + cU + 4), !0
+     }
+ 
+     function DE(UU, pU, aU, EU, cU, XU, dU, HU) {
+       const sU = UU.nA(579, pU, 36);
+       if (sU < 0) return !1;
+       const hU = UU.view;
+       return hU.setFloat64(sU + 0, aU, !0), hU.setFloat64(sU + 8, EU, !0), hU.setFloat64(sU + 16, cU, !0), hU.setFloat64(sU + 24, XU, !0), hU.setUint16(sU + 32, dU, !0), hU.setUint8(sU + 34, HU), !0
+     }
+     class vE {
+       constructor(UU, pU) {
+         this.core = UU, this.afterCall = pU
+ ... (149 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/352.js#L4)

```diff
-   45166: (DD, ED, aD) => {
+   44945: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/352.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/352.js#L8)

```diff
-       i: () => ID
+       h: () => dU
```

#### 3. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L10-L15` → after: `L10-L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L10-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/352.js#L10-L272) · [Before (L10-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/352.js#L10-L15)

```diff
-     var cD = aD(2775),
-       mD = aD(1647),
-       kD = aD(44781),
-       TD = aD(44790),
-       vD = aD(44804);
-     const nD = new class {
+     var EU = aU(44951),
+       cU = aU(8668),
+       XU = aU(44958);
+ 
+     function dU(UU) {
+       return UU.payloadKind === cU.Fc.Msgpack ? (0, EU.e)(UU.payload) : void 0
+     }
+ 
+     function HU(UU, pU) {
+       if (pU.payloadKind === cU.Fc.Bytes || pU.payloadKind === cU.Fc.MsgpackBin) return (0, XU.b)(UU, pU.payload)
+     }
+ 
+     function sU(UU) {
+       return null !== UU && "object" === typeof UU
+     }
+   },
+ ... (247 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L17-L37` → after: `L274-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L274-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/352.js#L274-L418) · [Before (L17-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/352.js#L17-L37)

```diff
-         this.members = new Map
-       }
-       apply(DD) {
-         const ED = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const cD of DD.Tm) {
-           let DD = this.members.get(cD.nm);
-           if (DD || (DD = {
-               name: null,
-               settings: {}
-             }, this.members.set(cD.nm, DD), ED.added.push(cD.nm)), null !== cD.sm && (DD.name = cD.sm), null !== cD.Im || cD.um.length > 0) {
-             const aD = null === cD.Im ? {} : JSON.parse(cD.Im);
-             Object.assign(DD.settings, aD);
- ... (5 more removed lines; see GitHub link above)
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(UU, pU) {
+         if (pU > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof UU) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+           case "boolean":
+             return void this.u8(UU ? 195 : 194);
+           case "number":
+             return void this.number(UU);
+           case "bigint":
+             return void this.bigint(UU);
+ ... (129 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L50-L144` → after: `L423-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L423-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/352.js#L423-L455) · [Before (L50-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/352.js#L50-L144)

```diff
-       has(DD) {
-         return this.members.has(DD)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
-       getName(DD) {
-         var ED, aD;
-         return null !== (ED = null === (aD = this.members.get(DD)) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : void 0
-       }
-       getSettings(DD) {
-         var ED;
-         return null === (ED = this.members.get(DD)) || void 0 === ED ? void 0 : ED.settings
-       }
-       getSetting(DD, ED) {
-         var aD;
- ... (79 more removed lines; see GitHub link above)
+       end() {
+         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       }
+       block(UU) {
+         let pU = UU;
+         if (pU < 0 && (pU = -pU, this.long()), pU > this.buf.length - this.at) throw new RangeError(`avro: block of ${pU} items in ${this.buf.length-this.at} bytes`);
+         return pU
+       }
+       floats() {
+         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       }
+       size() {
+         const UU = this.long();
+         if (UU < 0) throw new RangeError(`avro: length ${UU}`);
+         return UU
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L146-L148` → after: `L457-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L457-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/352.js#L457-L484) · [Before (L146-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/352.js#L146-L148)

```diff
-   56333: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       packetTapSource: () => yD
+   44940: (UU, pU, aU) => {
+     aU.d(pU, {
+       C: () => dU,
+       F: () => PU,
+       I: () => cU,
+       L: () => HU,
+       P: () => nU,
+       S: () => RU,
+       W: () => lU,
+       Z: () => WU,
+       b: () => fU,
+       bb: () => DU,
+       c: () => VU,
+       db: () => vU,
+       eb: () => FU,
+       f: () => bU,
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L150-L273` → after: `L486-L1205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L486-L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/352.js#L486-L1205) · [Before (L150-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/352.js#L150-L273)

```diff
-     var cD = aD(2797),
-       mD = aD(44745),
-       kD = aD(8559),
-       TD = aD(45166),
-       vD = aD(42683),
-       nD = aD(25),
-       sD = (aD(1815), aD(43105), aD(8576));
- 
-     function ID(DD) {
-       const ED = DD.host(),
-         aD = [],
-         cD = [NaN, NaN, NaN];
-       let kD = Number.MAX_SAFE_INTEGER,
-         TD = !1;
-       if (null !== ED && void 0 !== ED && ED.isCoreRunning)
-         if (ED.api.readPosition(ED.api.localId, cD)) {
- ... (108 more removed lines; see GitHub link above)
+     const EU = 2,
+       cU = 12,
+       XU = 27,
+       dU = 40,
+       HU = 52,
+       sU = 59,
+       hU = 63,
+       DU = 83,
+       vU = 84,
+       AU = 89,
+       nU = 91,
+       MU = 93,
+       KU = 94,
+       VU = 95,
+       bU = 97,
+       CU = 101,
+ ... (704 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4-L9` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/353.js#L4-L10) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/353.js#L4-L9)

```diff
-   45219: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       iconPackKib: () => yD,
-       loadIconPack: () => nD,
-       packedBlockTexture: () => ID,
-       packedItemSprite: () => uD
+   45237: (UU, pU, aU) => {
+     function EU(UU) {
+       return "string" === typeof UU ? UU : UU.key
+     }
+     aU.d(pU, {
+       d: () => cU,
+       e: () => EU
```

#### 2. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L15-L34` → after: `L368-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L368-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/353.js#L368-L473) · [Before (L15-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/353.js#L15-L34)

```diff
-       vD = new Set;
- 
-     function nD() {
-       const DD = "static/media/iconpack.edc28d1e9c454a49.bin";
-       return kD ??= (async () => {
-         const ED = await fetch(`${aD.p}${DD}`, {
-           priority: "low"
-         });
-         if (!ED.ok) throw new Error(`HTTP ${ED.status}`);
-         const kD = await ED.blob(),
-           TD = new DataView(await kD.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           vD = JSON.parse(await kD.slice(4, 4 + TD).text());
-         let nD = 4 + TD;
-         const sD = DD => {
-             const ED = new Map;
-             for (const [aD, cD] of DD) ED.set(aD, {
- ... (4 more removed lines; see GitHub link above)
+       eU = new Map;
+     let QU = null;
+ 
+     function tU() {
+       if (null === QU) {
+         if ("undefined" === typeof window) return !1;
+         QU = "off" !== uU("labAtlasReuse")
+       }
+       return QU
+     }
+ 
+     function JU(UU) {
+       var pU;
+       if (IU = UU, null !== UU) {
+         null === (pU = UU.uG) || void 0 === pU || pU.call(UU, oU), YU() && (0, XU.w)();
+         for (const [pU, aU] of ZU) yU(UU, pU, aU);
+ ... (90 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L36-L49` → after: `L475-L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L475-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/353.js#L475-L548) · [Before (L36-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/353.js#L36-L49)

```diff
-           ID = sD(vD.blocks),
-           uD = sD(vD.items);
-         if (nD !== kD.size) throw new Error(`its header lists ${nD} bytes of its ${kD.size}`);
-         return cD = kD, mD = {
-           blocks: ID,
-           items: uD
-         }, !0
-       })().catch((DD => (kD = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", DD), !1))), kD
-     }
- 
-     function sD(DD, ED, aD) {
-       if (null === aD) return null;
-       const kD = `${DD}/${ED}`;
-       if (null === cD || null === mD) return vD.add(kD), aD;
+           blocked: !1,
+           failures: 0
+         }), (0, vU.k)(pU.byteLength, XU)
+       }
+       return kU(cU, UU), cU
+     }
+     async function Ep(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EU.J,
+         cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         XU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+       if (XU && "string" === typeof pU && tU()) {
+         const EU = cp(pU, aU, cU, UU);
+         if (null !== EU) return EU
+       }
+       return Xp(pU, aU, cU, XU, dU)
+ ... (58 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L51-L67` → after: `L550-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L550-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/353.js#L550-L564) · [Before (L51-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/353.js#L51-L67)

```diff
-       if (void 0 !== nD) return nD;
-       const sD = mD[DD].get(ED);
-       if (void 0 === sD || vD.has(kD)) return aD;
-       const ID = URL.createObjectURL(cD.slice(sD.start, sD.end, "image/png"));
-       return TD.set(kD, ID), ID
-     }
- 
-     function ID(DD, ED) {
-       return sD("blocks", DD, ED)
-     }
- 
-     function uD(DD, ED) {
-       return sD("items", DD, ED)
-     }
- 
-     function yD() {
- ... (1 more removed lines; see GitHub link above)
+       void 0 !== aU && (!aU.holders.delete(UU) || aU.holders.size > 0) || sp(pU)
+     }
+ 
+     function Hp(UU) {
+       const pU = eU.get(UU);
+       void 0 !== pU && pU.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${UU} is shared: releaseHeldImage releases it once its last holder does`) : sp(UU)
+     }
+ 
+     function sp(UU) {
+       var pU;
+       const aU = eU.get(UU);
+       void 0 !== aU && (eU.delete(UU), jU.get(aU.key) === aU && jU.delete(aU.key)), BU(UU);
+       const EU = ZU.get(UU);
+       if (EU) return EU.close(), void ZU.delete(UU);
+       null === (pU = IU) || void 0 === pU || pU.mG(UU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L4)

```diff
-   45352: (DD, ED, aD) => {
+   45322: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L6)

```diff
-       b: () => LE
+       e: () => AU,
+       f: () => sU,
+       j: () => DU
```

#### 3. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L159` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L10-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L10-L17) · [Before (L8-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L8-L159)

```diff
-     var cD = aD(70),
-       mD = aD(85),
-       kD = aD(1399),
-       TD = aD.n(kD),
-       vD = aD(5182),
-       nD = aD(42857),
-       sD = aD(1522),
-       ID = aD(39860),
-       uD = aD(2371),
-       yD = aD(45356),
-       SD = aD(45305),
-       CD = aD(2012),
-       FD = aD(1883),
-       jD = aD(1911),
-       VD = aD(45361),
-       eD = aD(45292),
- ... (136 more removed lines; see GitHub link above)
+     var EU = aU(2766),
+       cU = aU(1709),
+       XU = aU(44940),
+       dU = aU(44945),
+       HU = aU(44963);
+     const sU = new class {
+       constructor() {
+         this.members = new Map
```

#### 4. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L161-L534` → after: `L19-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L19-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L19-L36) · [Before (L161-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L161-L534)

```diff
-     }
-     var BD = aD(42823),
-       JD = aD(45297),
-       RD = aD(45345),
-       XD = aD(45283),
-       oD = aD(45314),
-       LD = aD(42854),
-       xD = aD(1583);
- 
-     function iD(DD) {
-       let {
-         badge: ED,
-         snapshot: aD,
-         context: mD,
-         shownKey: kD,
-         onShowTier: vD,
- ... (358 more removed lines; see GitHub link above)
+       apply(UU) {
+         const pU = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const EU of UU.Xd) {
+           let UU = this.members.get(EU.dd);
+           if (UU || (UU = {
+               name: null,
+               settings: {}
+             }, this.members.set(EU.dd, UU), pU.added.push(EU.dd)), null !== EU.Hd && (UU.name = EU.Hd), null !== EU.sd || EU.hd.length > 0) {
+             const aU = null === EU.sd ? {} : JSON.parse(EU.sd);
+             Object.assign(UU.settings, aU);
+             for (const pU of EU.hd) delete UU.settings[pU], aU[pU] = void 0;
+             pU.settingChanges.push({
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L536-L580` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L38-L41) · [Before (L536-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L536-L580)

```diff
-           }), mD.toClaim > 0 && (0, KD.jsx)("span", {
-             className: "AchievementCabinetShelfClaim",
-             title: WD,
-             "aria-label": WD,
-             children: mD.toClaim.toLocaleString(VD)
-           })]
-         }), (0, KD.jsx)(xD.c, {
-           level: 3,
-           surface: "panel",
-           className: "AchievementCabinetShelfItems",
-           children: cD.map((DD => {
-             const ED = (0, JD.e)(DD, vD);
-             return (0, KD.jsx)(UD, {
-               badge: DD,
-               rarities: nD,
-               picked: DD === ID,
- ... (29 more removed lines; see GitHub link above)
+           }
+         }
+         for (const EU of UU.Dd) {
+           const UU = this.members.get(EU);
```

#### 6. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L582-L634` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L43-L45) · [Before (L582-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L582-L634)

```diff
-           let {
-             set: nD,
-             badges: sD
-           } = DD;
-           return (0, KD.jsxs)("div", {
-             className: "AchievementCabinetLimitedTimeGroup",
-             children: [nD && (0, KD.jsx)("span", {
-               className: "AchievementCabinetLimitedTimeGame",
-               children: (0, LD.w)(TD, nD.scope)
-             }), (0, KD.jsx)(xD.c, {
-               level: 3,
-               surface: "panel",
-               className: "AchievementCabinetShelfItems",
-               children: sD.map((DD => {
-                 const ED = (0, JD.j)(DD.face.definition);
-                 return (0, KD.jsx)(UD, {
- ... (37 more removed lines; see GitHub link above)
+           if (UU) this.members.delete(EU), pU.removed.push({
+             playerId: EU,
+             name: null !== (aU = UU.name) && void 0 !== aU ? aU : void 0
```

#### 7. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L743-L747` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L48) · [Before (L743-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L743-L747)

```diff
-       }), [DD, ED, aD, kD]), {
-         spaceRef: mD,
-         closing: TD,
-         release: vD,
-         onShelvesScroll: nD
+         return pU
```

#### 8. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L749-L770` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L50-L51) · [Before (L749-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L749-L770)

```diff
-     }
- 
-     function uE(DD, ED, aD) {
-       const cD = [...DD];
-       return aD < cD.length ? [cD[ED], cD[aD]] = [cD[aD], cD[ED]] : cD.push(...cD.splice(ED, 1)), cD
-     }
- 
-     function yE(DD, ED, aD) {
-       let cD;
-       if ("shelf" === ED.from) {
-         if (null === ED.badge.face.unlockedAt || "off" === aD) return null;
-         cD = function(DD, ED, aD) {
-           const cD = DD.findIndex((DD => (0, SD.b)(ED, DD))),
-             mD = [...DD];
-           return -1 !== cD ? (mD[cD] = ED.face.key, uE(mD, cD, aD)) : (aD < mD.length ? mD[aD] = ED.face.key : mD.push(ED.face.key), mD)
-         }(DD, ED.badge, aD)
- ... (6 more removed lines; see GitHub link above)
+       has(UU) {
+         return this.members.has(UU)
```

#### 9. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L772-L791` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L53-L54) · [Before (L772-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L772-L791)

```diff
-       return cD.length === DD.length && cD.every(((ED, aD) => ED === DD[aD])) || cD.length > nD.c ? null : cD
-     }
-     const SE = 400,
-       CE = 8,
-       FE = 24,
-       jE = 48,
-       VE = .84,
-       eE = 50,
-       bE = "data-achievement-drop",
-       WE = {
-         phase: "idle"
-       },
-       wE = {
-         type: "none"
-       };
- 
- ... (4 more removed lines; see GitHub link above)
+       ids() {
+         return [...this.members.keys()]
```

#### 10. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L793` → after: `L56-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L56-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L56-L72) · [Before (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L793)

```diff
-     }
+       getName(UU) {
+         var pU, aU;
+         return null !== (pU = null === (aU = this.members.get(UU)) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : void 0
+       }
+       getSettings(UU) {
+         var pU;
+         return null === (pU = this.members.get(UU)) || void 0 === pU ? void 0 : pU.settings
+       }
+       getSetting(UU, pU) {
+         var aU;
+         return null === (aU = this.members.get(UU)) || void 0 === aU ? void 0 : aU.settings[pU]
+       }
+       clear() {
+         this.members.clear()
+       }
+     };
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L796-L804` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L75) · [Before (L796-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L796-L804)

```diff
-       return ME(WE, "dragging" === DD.phase ? {
-         type: "cancel"
-       } : "pending" === DD.phase ? {
-         type: "release"
-       } : wE)
-     }
- 
-     function PE(DD, ED, aD) {
-       return Math.hypot(ED - DD.startX, aD - DD.startY) > CE
+       return hU[UU]
```

#### 12. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L808-L816` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L80) · [Before (L808-L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L808-L816)

```diff
-       return String(DD)
-     }
-     var GE = aD(13822);
-     const tE = 600,
-       KE = 150;
- 
-     function HE(DD, ED) {
-       var aD, cD, mD;
-       return "off" === (mD = null === (aD = document.elementFromPoint(DD, ED)) || void 0 === aD || null === (cD = aD.closest(`[${bE}]`)) || void 0 === cD ? void 0 : cD.getAttribute(bE)) || "row" === mD ? mD : null !== mD && void 0 !== mD && /^\d+$/.test(mD) ? Number(mD) : null
+       return vU.add(UU)
```

#### 13. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L820-L1064` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L84) · [Before (L820-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L820-L1064)

```diff
-       const ED = new AbortController;
-       window.addEventListener("click", (aD => {
-         aD.target instanceof Node && DD.contains(aD.target) && (aD.preventDefault(), aD.stopPropagation()), ED.abort()
-       }), {
-         capture: !0,
-         signal: ED.signal
-       }), setTimeout((() => {
-         ED.abort()
-       }), tE)
-     }
- 
-     function rE(DD, ED, aD, cD, mD, kD, TD) {
-       let vD, nD = WE,
-         sD = 0,
-         ID = 0,
-         uD = null,
- ... (229 more removed lines; see GitHub link above)
+       vU.callEach(UU, "a roster listener")
```

#### 14. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L1067-L1223` → after: `L87-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L87-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L87-L92) · [Before (L1067-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L1067-L1223)

```diff
-     function qE(DD, ED, aD) {
-       const [mD, kD] = (0, cD.useState)(null), [TD, vD] = (0, cD.useState)(null), [nD, sD] = (0, cD.useState)((() => window.matchMedia("(pointer: fine)").matches)), ID = (0, cD.useRef)(void 0), uD = (0, cD.useCallback)((() => {
-         clearTimeout(ID.current), kD(null), vD(null)
-       }), []), yD = function(DD, ED) {
-         const aD = (0, cD.useRef)(ED);
-         aD.current = ED;
-         const mD = (0, cD.useRef)(null),
-           kD = (0, cD.useCallback)((() => {
-             var DD;
-             null === (DD = mD.current) || void 0 === DD || DD.dispatch({
-               type: "cancel"
-             })
-           }), []);
-         (0, cD.useEffect)((() => kD), [kD]);
-         const TD = (0, cD.useRef)({
-           swiped: !1,
- ... (141 more removed lines; see GitHub link above)
+     function MU() {
+       const UU = new Map;
+       for (const pU of sU.ids()) {
+         const aU = sU.getName(pU),
+           EU = sU.getSetting(pU, "hideNameSeed");
+         void 0 !== aU && void 0 !== EU && null !== EU && UU.set(aU, EU)
```

#### 15. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L1225-L1337` → after: `L94-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L94-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L94-L98) · [Before (L1225-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L1225-L1337)

```diff
-     }
-     const BE = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
-       JE = .6,
-       RE = 120,
-       XE = "creatorGames";
- 
-     function oE(DD, ED) {
-       return ED.offsetHeight + (parseFloat(getComputedStyle(DD).rowGap) || 0)
-     }
- 
-     function LE(DD) {
-       let {
-         snapshot: ED,
-         context: aD,
-         openOnKey: kD = null,
-         tabsInMenuBar: CD
- ... (97 more removed lines; see GitHub link above)
+       EU.c.replaceAll(UU)
+     }(0, HU.p)(XU.eb, (UU => {
+       const pU = (0, dU.f)(XU.eb, UU);
+       if (void 0 === pU) return;
+       const aU = pU.Xd.some((UU => {
```

#### 16. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L1339-L1340` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L100-L101) · [Before (L1339-L1340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L1339-L1340)

```diff
-             set: ED,
-             summary: aD
+             dd: pU,
+             Hd: aU
```

#### 17. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L1342-L1494` → after: `L103-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L103-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L103-L117) · [Before (L1342-L1494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L1342-L1494)

```diff
-           return {
-             value: ED.scope,
-             icon: aD.mastered ? "crown" : ED.scope === vD.db ? "user" : "gamepad",
-             label: (0, LD.w)(FD, ED.scope)
-           }
-         }));
-       (0, cE.e)(ED).length > 0 && nE.push({
-         value: XE,
-         icon: "hammer",
-         label: FD("achievements:creatorGames")
-       });
-       const sE = (0, yD.d)({
-           pages: nE.map((DD => DD.value)),
-           bodyRef: eD,
-           innerRef: bD,
-           tabsRef: AD,
- ... (137 more removed lines; see GitHub link above)
+           return null !== aU && sU.has(pU) && sU.getName(pU) !== aU
+         })),
+         {
+           added: EU,
+           removed: cU,
+           settingChanges: HU
+         } = sU.apply(pU),
+         hU = new Set;
+       for (const XU of HU)
+         for (const UU in XU.settings) hU.add(UU);
+       const DU = aU || EU.length > 0 || cU.length > 0;
+       (DU || hU.has("hideNameSeed")) && MU(), nU({
+         kind: "roster",
+         members: DU,
+         settings: hU
```

#### 18. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L1496-L1553` → after: `L119-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L119-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L119-L133) · [Before (L1496-L1553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L1496-L1553)

```diff
-     }
-   },
-   45361: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => uD,
-       f: () => ID,
-       h: () => sD
-     });
-     var cD = aD(70),
-       mD = aD(1522),
-       kD = aD(2012),
-       TD = aD(45305),
-       vD = aD(42854),
-       nD = aD(1435);
- 
-     function sD(DD) {
- ... (42 more removed lines; see GitHub link above)
+     })), (0, HU.p)(XU.S, (UU => {
+       const pU = (0, dU.f)(XU.S, UU);
+       if (void 0 !== pU) {
+         for (const {
+             CX: UU,
+             rX: aU,
+             TX: EU
+           }
+           of pU) hU[UU] = {
+           ...hU[UU],
+           [aU]: EU
+         };
+         nU({
+           kind: "cosmetics",
+           updates: pU
```

#### 19. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L1555-L1669` → after: `L135-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L135-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L135-L139) · [Before (L1555-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L1555-L1669)

```diff
-       }) : null
-     }
- 
-     function uD(DD) {
-       let {
-         snapshot: ED,
-         claims: aD,
-         className: cD,
-         failedClassName: TD
-       } = DD;
-       const {
-         t: vD,
-         selectedLanguage: ID
-       } = (0, mD.H)(), uD = sD("all"), yD = ED.claimable.length;
-       return 0 === yD ? null : (0, nD.jsxs)(nD.Fragment, {
-         children: [(0, nD.jsx)(kD.m, {
- ... (99 more removed lines; see GitHub link above)
+       }
+     })), (0, HU.i)((() => {
+       sU.clear(), hU = {}, EU.c.clear(), nU({
+         kind: "reset",
+         resume: !1
```

#### 20. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L1671-L1711` → after: `L141-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L141-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L141-L144) · [Before (L1671-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L1671-L1711)

```diff
-     }));
- 
-     function jD(DD) {
-       let {
-         view: ED
-       } = DD;
-       const {
-         t: aD,
-         selectedLanguage: cD
-       } = (0, TD.H)(), mD = null === ED.unlockedAt;
-       return (0, yD.jsxs)(vD.c, {
-         level: 2,
-         surface: mD ? "panel" : "card",
-         className: kD()("AchievementRow", {
-           Locked: mD
-         }),
- ... (25 more removed lines; see GitHub link above)
+     })), (0, HU.l)((() => {
+       sU.clear(), nU({
+         kind: "reset",
+         resume: !0
```

#### 21. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L1713` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L146) · [Before (L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L1713)

```diff
-     }
+     }))
```

#### 22. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L1715-L1717` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L148-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L148-L150) · [Before (L1715-L1717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L1715-L1717)

```diff
-   45337: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => ID
+   56617: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       packetTapSource: () => AU
```

#### 23. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L1719-L1725` → after: `L152-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L152-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L152-L158) · [Before (L1719-L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L1719-L1725)

```diff
-     var cD = aD(1399),
-       mD = aD.n(cD),
-       kD = aD(42397),
-       TD = aD(1522),
-       vD = aD(1911),
-       nD = aD(42854),
-       sD = aD(1435);
+     var EU = aU(2791),
+       cU = aU(44920),
+       XU = aU(8660),
+       dU = aU(45322),
+       HU = aU(42927),
+       sU = aU(28),
+       hU = (aU(1846), aU(43353), aU(8668));
```

#### 24. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L1728-L1850` → after: `L161-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L161-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L161-L179) · [Before (L1728-L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L1728-L1850)

```diff
-       let {
-         level: ED,
-         totalXp: aD,
-         wide: cD = !1
-       } = DD;
-       const {
-         t: ID,
-         selectedLanguage: uD
-       } = (0, TD.H)();
-       if (!kD.e) return null;
-       const yD = uD.code,
-         SD = (0, nD.S)(ID, yD, ED);
-       let CD;
-       return cD ? CD = SD : void 0 !== aD && (CD = ID("achievements:xp", {
-         xp: aD.toLocaleString(yD)
-       })), (0, sD.jsxs)("div", {
- ... (107 more removed lines; see GitHub link above)
+       const pU = UU.host(),
+         aU = [],
+         EU = [NaN, NaN, NaN];
+       let XU = Number.MAX_SAFE_INTEGER,
+         dU = !1;
+       if (null !== pU && void 0 !== pU && pU.isCoreRunning)
+         if (pU.api.readPosition(pU.api.localId, EU)) {
+           dU = pU.chunks.isLoaded(EU[0], EU[1], EU[2]);
+           const UU = pU.api.apiView;
+           XU = Math.max(Math.abs(cU.x.localVel(UU, 0, 0)), Math.abs(cU.x.localVel(UU, 0, 1)), Math.abs(cU.x.localVel(UU, 0, 2))), dU || aU.push("the player's chunk isn't stored")
+         } else aU.push("the local player hasn't spawned");
+       else aU.push("no game session");
+       const HU = UU.header();
+       let DU = !0;
+       if (UU.rendererBound()) {
+         var vU, AU;
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L1852-L1865` → after: `L181-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L181-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L181-L192) · [Before (L1852-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L1852-L1865)

```diff
-     }
-   },
-   45381: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => TD,
-       e: () => kD
-     });
-     var cD = aD(5173);
- 
-     function mD(DD, ED) {
-       let aD = 0;
-       for (const kD in DD.unlocks) {
-         var mD;
-         (null === (mD = (0, cD.k)(kD)) || void 0 === mD ? void 0 : mD.scope) === ED && aD++
+       const nU = dU ? 0 : 1;
+       return {
+         gameState: sU.e.get("gameState"),
+         playerChunkReady: dU,
+         pendingChunks: nU,
+         pendingByQueue: {
+           playerChunk: nU
+         },
+         sceneReady: DU,
+         notReady: aU,
+         playerPosition: EU,
+         playerSpeed: XU
```

#### 26. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L1871-L2063` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L206-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L206-L208) · [Before (L1871-L2063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L1871-L2063)

```diff
-       const {
-         creatorSet: ED
-       } = DD, aD = [];
-       if (ED) {
-         const {
-           scope: kD,
-           name: TD
-         } = ED.game, vD = ED.achievements.map((ED => {
-           const aD = (0, cD.f)(kD, ED.id),
-             mD = Object.hasOwn(DD.unlocks, aD) ? DD.unlocks[aD] : null,
-             TD = Object.hasOwn(DD.counters, aD) ? DD.counters[aD] : 0;
-           return {
-             key: aD,
-             scope: kD,
-             id: ED.id,
-             title: ED.title,
- ... (177 more removed lines; see GitHub link above)
+       const pU = () => {
+           const UU = (0, HU.j)();
+           return null !== UU && void 0 !== UU && UU.isCoreRunning ? UU : null
```

#### 27. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L2065-L2073` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L210) · [Before (L2065-L2073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L2065-L2073)

```diff
-         SD = async DD => {
-           if (DD.length > 0) {
-             const aD = await ED.claim(DD);
-             yD((DD => ({
-               ...DD,
-               claimed: [...DD.claimed, ...aD]
-             })))
-           }
-         };
+         aU = [0, 0, 0];
```

#### 28. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L2075-L2078` → after: `L212-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L212-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L212-L223) · [Before (L2075-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L2075-L2078)

```diff
-         snapshot: uD,
-         saveShowcase: async DD => {
-           const aD = await ED.saveShowcase(DD);
-           yD((DD => ({
+         loadState: () => {
+           const aU = DU({
+               host: HU.j,
+               ...UU
+             }),
+             EU = pU(),
+             [XU, dU, sU] = aU.playerPosition;
+           let hU = 0;
+           if (EU && Number.isFinite(XU) && Number.isFinite(dU) && Number.isFinite(sU))
+             for (const [UU, pU, HU] of vU) EU.chunks.isLoaded(XU + UU * cU.K, dU + pU * cU.K, sU + HU * cU.K) || hU++;
+           else hU = 1;
+           return {
```

#### 29. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L2080-L2081` → after: `L225-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L225-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L225-L235) · [Before (L2080-L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L2080-L2081)

```diff
-             showcase: aD
-           })))
+             pendingChunks: hU,
+             pendingByQueue: {
+               ...aU.pendingByQueue,
+               toRequest: hU,
+               pending: 0
+             }
+           }
+         },
+         ticksRun: () => {
+           var pU, aU;
+           return null !== (pU = null === (aU = UU.header()) || void 0 === aU ? void 0 : aU.tickIndex) && void 0 !== pU ? pU : null
```

#### 30. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L2083-L2087` → after: `L237-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L237-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L237-L244) · [Before (L2083-L2087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L2083-L2087)

```diff
-         claims: {
-           claim: SD,
-           claimAll: () => {
-             var DD;
-             return SD(null !== (DD = null === uD || void 0 === uD ? void 0 : uD.claimable) && void 0 !== DD ? DD : [])
+         pose: () => {
+           const UU = pU();
+           if (null === UU || void 0 === UU || !UU.api.readPosition(UU.api.localId, aU)) return null;
+           const EU = UU.api.apiView;
+           return {
+             p: [aU[0], aU[1], aU[2]],
+             h: cU.x.heading(EU, 0),
+             pi: cU.x.pitch(EU, 0)
```

#### 31. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L2135-L2141` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L247-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L247-L251) · [Before (L2135-L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L2135-L2141)

```diff
-         bD = DD => {
-           var ED;
-           const cD = aD.current,
-             mD = sD.current.get(DD);
-           void 0 !== mD && (!0 !== (null === (ED = VD.current) || void 0 === ED ? void 0 : ED.call(VD, mD)) && (null === mD.previousElementSibling ? cD.scrollTop = 0 : mD.scrollIntoView({
-             block: "start"
-           })), SD.current = cD.scrollTop)
+         eye: () => {
+           const UU = pU();
+           if (!UU) return null;
+           const aU = UU.api.apiView;
+           return [cU.x.PUU(aU, 0, 0), cU.x.PUU(aU, 0, 1), cU.x.PUU(aU, 0, 2)]
```

#### 32. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L2143-L2144` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L253-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L253-L255) · [Before (L2143-L2144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L2143-L2144)

```diff
-         WD = () => {
-           null !== yD.current && bD(yD.current)
+         look: UU => {
+           const aU = pU();
+           return !!aU && (aU.clientApi.turnCamera([UU[0], UU[1], UU[2]], 0), !0)
```

#### 33. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L2146-L2158` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L257-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L257-L260) · [Before (L2146-L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L2146-L2158)

```diff
-         wD = () => {
-           const DD = aD.current,
-             cD = DD.getBoundingClientRect().top,
-             mD = ED.map((DD => {
-               var ED, aD;
-               return (null !== (ED = null === (aD = sD.current.get(DD)) || void 0 === aD ? void 0 : aD.getBoundingClientRect().top) && void 0 !== ED ? ED : 1 / 0) - cD
-             })),
-             kD = null === vD && DD.scrollTop + DD.clientHeight >= DD.scrollHeight - 1;
-           FD(ED[function(DD, ED) {
-             if (ED) return DD.length - 1;
-             const aD = DD.findLastIndex((DD => DD <= 1));
-             return Math.max(0, aD)
-           }(mD, kD)])
+         move: UU => {
+           var aU;
+           const EU = pU();
+           return null !== (aU = null === EU || void 0 === EU ? void 0 : EU.padMove(UU.x, UU.y, UU.speed, UU.headingOffset, UU.padBits, 0)) && void 0 !== aU && aU
```

#### 34. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L2160-L2179` → after: `L262-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L262-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L262-L264) · [Before (L2160-L2179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L2160-L2179)

```diff
-         MD = () => {
-           null !== yD.current && (eD(null), wD())
-         };
-       (0, cD.useLayoutEffect)((() => {
-         null === yD.current || ED.includes(yD.current) || MD()
-       })), (0, cD.useLayoutEffect)((() => {
-         const DD = yD.current;
-         null !== DD && (null === vD || ED.indexOf(vD) < ED.indexOf(DD)) && bD(DD)
-       }), [TD]), (0, cD.useEffect)((() => {
-         const DD = new ResizeObserver(WD);
-         return DD.observe(aD.current), DD.observe(mD.current), () => {
-           DD.disconnect()
-         }
-       }), []);
-       const AD = (0, cD.useRef)(new Map);
-       return {
- ... (4 more removed lines; see GitHub link above)
+         blockAt: (UU, aU, EU) => {
+           const cU = pU();
+           return cU ? cU.chunks.fH(UU, aU, EU) : null
```

#### 35. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L2181-L2186` → after: `L266-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L266-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L266-L270) · [Before (L2181-L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L2181-L2186)

```diff
-         placeHeld: WD,
-         sectionRef: DD => {
-           let ED = AD.current.get(DD);
-           return void 0 === ED && (ED = ED => {
-             ED ? sD.current.set(DD, ED) : sD.current.delete(DD)
-           }, AD.current.set(DD, ED)), ED
+         roomPlayers: () => dU.f.ids().length,
+         otherPlayerNames: () => {
+           var UU;
+           const aU = null === (UU = pU()) || void 0 === UU ? void 0 : UU.api.localId;
+           return dU.f.ids().filter((UU => +UU !== aU)).map((UU => dU.f.getName(UU))).filter((UU => !!UU))
```

#### 36. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L2188-L2201` → after: `L272-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L272-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/354.js#L272-L275) · [Before (L2188-L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/354.js#L2188-L2201)

```diff
-         scrollerProps: {
-           onScroll: () => {
-             null === yD.current ? wD() : Math.abs(aD.current.scrollTop - SD.current) > 1 && MD()
-           },
-           onClick: DD => {
-             var ED;
-             null !== (ED = kD.current) && void 0 !== ED && ED.contains(DD.target) || MD()
-           },
-           onFocus: DD => {
-             var ED;
-             const aD = null === yD.current ? null : sD.current.get(yD.current);
-             !aD || aD.contains(DD.target) || null !== (ED = kD.current) && void 0 !== ED && ED.contains(DD.target) || MD()
-           }
-         }
+         clientOption: UU => EU.e.values[UU],
+         onTicks: UU => (0, XU.F)((pU => {
+           pU > 0 && UU()
+         }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/355.js#L4)

```diff
-   45383: (DD, ED, aD) => {
+   45379: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L6-L9` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/355.js#L6-L9) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/355.js#L6-L9)

```diff
-       AchievementsMenuBody: () => tD,
-       AchievementsTabCount: () => wD,
-       AchievementsTabShown: () => ND,
-       default: () => AD
+       iconPackKib: () => AU,
+       loadIconPack: () => sU,
+       packedBlockTexture: () => DU,
+       packedItemSprite: () => vU
```

#### 3. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L11-L29` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/355.js#L11-L15) · [Before (L11-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/355.js#L11-L29)

```diff
-     aD(42806);
-     var cD = aD(70),
-       mD = aD(442),
-       kD = aD(1407),
-       TD = aD(1522),
-       vD = aD(2040),
-       nD = aD(45266),
-       sD = aD(45263),
-       ID = aD(45352),
-       uD = aD(45361),
-       yD = aD(45337),
-       SD = aD(45366),
-       CD = aD(45343),
-       FD = aD(42866),
-       jD = aD(45389),
-       VD = aD(39851),
- ... (3 more removed lines; see GitHub link above)
+     let EU = null,
+       cU = null,
+       XU = null;
+     const dU = new Map,
+       HU = new Set;
```

#### 4. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L32-L46` → after: `L18-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L18-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/355.js#L18-L43) · [Before (L32-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/355.js#L32-L46)

```diff
-       var DD, ED;
-       const {
-         t: aD,
-         selectedLanguage: cD
-       } = (0, TD.H)(), {
-         claimable: mD
-       } = (0, sD.h)(), kD = (0, sD.k)(), vD = (0, FD.usePlayerAchievements)(kD ? null : CD.e), nD = (0, CD.g)("loaded" === vD.status ? vD.response : null, null), ID = kD ? mD.length : null !== (DD = null === (ED = nD.snapshot) || void 0 === ED ? void 0 : ED.claimable.length) && v … [truncated]
-       return 0 === ID ? null : (0, bD.jsx)("span", {
-         className: "AchievementsTabCount",
-         role: "img",
-         "aria-label": aD("achievements:toClaim", {
-           count: ID.toLocaleString(uD)
-         }),
-         children: ID > WD ? `${WD.toLocaleString(uD)}+` : ID.toLocaleString(uD)
-       })
+       const UU = "static/media/iconpack.edc28d1e9c454a49.bin";
+       return XU ??= (async () => {
+         const pU = await fetch(`${aU.p}${UU}`, {
+           priority: "low"
+         });
+         if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
+         const XU = await pU.blob(),
+           dU = new DataView(await XU.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           HU = JSON.parse(await XU.slice(4, 4 + dU).text());
+         let sU = 4 + dU;
+         const hU = UU => {
+             const pU = new Map;
+             for (const [aU, EU] of UU) pU.set(aU, {
+               start: sU,
+               end: sU + EU
+             }), sU += EU;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L59-L82` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L46-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/355.js#L46-L63) · [Before (L59-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/355.js#L59-L82)

```diff
-     function AD() {
-       const DD = (0, sD.h)(),
-         ED = !0 === DD.hidden;
-       (0, cD.useEffect)((() => {
-         ED && kD.f.openPage(mD.p.SETTINGS)
-       }), [ED]);
-       const aD = (0, sD.k)(),
-         TD = (0, SD.c)(),
-         [nD] = (0, cD.useState)(jD.c);
-       (0, cD.useEffect)((() => {
-         (0, vD.reportAnalyticsClick)({
-           id: "achievements.open_menu"
-         }), (0, jD.b)()
-       }), []);
-       const ID = (0, FD.usePlayerAchievements)(aD ? null : CD.e),
-         uD = (0, CD.g)("loaded" === ID.status ? ID.response : null, CD.b);
- ... (8 more removed lines; see GitHub link above)
+     function hU(UU, pU, aU) {
+       if (null === aU) return null;
+       const XU = `${UU}/${pU}`;
+       if (null === EU || null === cU) return HU.add(XU), aU;
+       const sU = dU.get(XU);
+       if (void 0 !== sU) return sU;
+       const hU = cU[UU].get(pU);
+       if (void 0 === hU || HU.has(XU)) return aU;
+       const DU = URL.createObjectURL(EU.slice(hU.start, hU.end, "image/png"));
+       return dU.set(XU, DU), DU
+     }
+ 
+     function DU(UU, pU) {
+       return hU("blocks", UU, pU)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L86-L189` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/355.js#L67) · [Before (L86-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/355.js#L86-L189)

```diff
-       const {
-         t: DD
-       } = (0, TD.H)();
-       return (0, bD.jsx)(VD.e, {
-         className: "AchievementsMenu",
-         children: (0, bD.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, bD.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: (0, bD.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: DD("achievements:loadFailed")
-             })
-           })
-         })
-       })
- ... (88 more removed lines; see GitHub link above)
+       return null === EU ? 0 : Math.round(EU.size / 1024)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L4-L6)

```diff
-   45396: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       BloxdInformation: () => CD
+   45519: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => wp
```

#### 2. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L8-L17` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L8-L26) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L8-L17)

```diff
-     var cD = aD(7929),
-       mD = aD(1522),
-       kD = aD(70),
-       TD = aD(104),
-       vD = aD(2012),
-       nD = aD(806),
-       sD = aD(1911),
-       ID = aD(1435);
-     const uD = (0, kD.lazy)((() => Promise.all([aD.e(193), aD.e(714)]).then((() => aD(10993))))),
-       yD = (0, kD.lazy)((() => aD.e(196).then((() => aD(11003)))));
+     var EU = aU(76),
+       cU = aU(89),
+       XU = aU(1423),
+       dU = aU.n(XU),
+       HU = aU(5324),
+       sU = aU(43092),
+       hU = aU(1609),
+       DU = aU(40115),
+       vU = aU(2378),
+       AU = aU(45521),
+       nU = aU(45461),
+       MU = aU(2018),
+       KU = aU(1906),
+       VU = aU(1932),
+       bU = aU(45529),
+       CU = aU(45454),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L19` → after: `L28-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L28-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L28-L75) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L19)

```diff
-     function SD() {
+     function WU(UU, pU, aU) {
+       const EU = (0, TU.c)(UU.achHeld, pU);
+       if (!EU) return null;
+       const cU = EU.achNamed.map((pU => UU.achFriends[pU]));
+       null !== EU.achWith && (cU.push(UU.achFriends[EU.achWith]), cU.sort(((UU, pU) => UU.achName.localeCompare(pU.achName))));
+       const XU = UU => qU(UU, aU),
+         dU = cU.some(XU),
+         HU = dU ? EU.achCount - 1 : EU.achCount;
+       if (0 === HU) return null;
+       return {
+         count: HU,
+         named: cU.filter((UU => !XU(UU))).slice(0, fU),
+         others: dU
+       }
+     }
+ 
+ ... (32 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L21-L52` → after: `L77-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L77-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L77-L147) · [Before (L21-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L21-L52)

```diff
-         className: "LegalText",
-         children: [(0, ID.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, ID.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, ID.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, ID.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, ID.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
-         }), (0, ID.jsx)("h3", {
- ... (16 more removed lines; see GitHub link above)
+         className: "AchievementFriendsLine",
+         children: [(0, ZU.jsxs)("span", {
+           className: "AchievementFriendsLineCount",
+           children: [(0, ZU.jsx)(VU.d, {
+             name: "user-group"
+           }), BU(XU, fU.toLocaleString(HU.code), 1 === fU, KU.others)]
+         }), rU.length > 0 && (0, ZU.jsxs)("span", {
+           className: dU()("AchievementFriendsLineNames", {
+             AchievementFriendsLineEveryone: null !== CU
+           }),
+           children: [rU.map((UU => (0, ZU.jsx)(uU, {
+             friend: UU
+           }, UU.achName))), TU > 0 && (0, ZU.jsx)("button", {
+             type: "button",
+             className: "AchievementFriendsLineMore",
+             disabled: AU === aU,
+ ... (55 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L54-L58` → after: `L149-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L149-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L149-L208) · [Before (L54-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L54-L58)

```diff
-         }), (0, ID.jsx)("p", {
-           children: "A: Typically, only the first reporter will receive the reward."
-         }), (0, ID.jsx)("p", {
-           children: (0, ID.jsx)("b", {
-             children: "Q: What is out of scope?"
+         },
+         children: pU.achName
+       })
+     }
+ 
+     function YU(UU) {
+       return {
+         isError: !1,
+         name: UU.achName,
+         urlId: UU.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: rU.b,
+         location: {
+           status: "offline"
+         }
+ ... (44 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L60-L71` → after: `L210-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L210-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L210-L240) · [Before (L60-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L60-L71)

```diff
-         }), (0, ID.jsxs)("p", {
-           children: ["A:", (0, ID.jsxs)("ul", {
-             children: [(0, ID.jsx)("li", {
-               children: "Social engineering / phishing"
-             }), (0, ID.jsx)("li", {
-               children: "DDoS attacks. If an attack requires a large number of computers to hit our servers with packets, it is out of scope. However, if a single computer/script can execute the attack, it is in scope of this programme."
-             }), (0, ID.jsx)("li", {
-               children: "Use of stolen credentials"
-             }), (0, ID.jsx)("li", {
-               children: "Data that is already public or user-supplied (e.g. usernames, chat, etc)"
-             }), (0, ID.jsx)("li", {
-               children: "Non-security related bugs - please report in #report-a-bug in our discord"
+         }), (0, ZU.jsxs)("div", {
+           ref: zU,
+           className: "AchievementCabinetDetailHead",
+           tabIndex: -1,
+           children: [(0, ZU.jsx)(NU.d, {
+             className: "AchievementCabinetDetailIcon",
+             scope: rU.scope,
+             id: rU.id,
+             locked: fU,
+             hidden: rU.hidden
+           }), (0, ZU.jsxs)("div", {
+             className: "AchievementCabinetDetailHeading",
+             children: [(0, ZU.jsx)("span", {
+               className: "AchievementCabinetDetailTitle",
+               children: (0, jU.K)(AU, rU)
+             }), (0, ZU.jsxs)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L74-L79` → after: `L243-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L243-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L243-L287) · [Before (L74-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L74-L79)

```diff
-         }), (0, ID.jsx)("p", {
-           children: (0, ID.jsx)("b", {
-             children: "Q: I'm banned in Bloxd, am I still eligible to submit exploits through this program?"
-           })
-         }), (0, ID.jsx)("p", {
-           children: "A: Yes, as long as you follow the rules laid out with respect to the exploit you are reporting. I.e. don't abuse or share the exploit, etc."
+         }), (WU || null !== lU) && (0, ZU.jsxs)("p", {
+           className: "AchievementCabinetDetailDescription",
+           children: [WU, null !== lU && (0, ZU.jsx)(yU, {
+             text: lU
+           })]
+         }), (0, ZU.jsx)(tU, {
+           view: rU
+         }), RU && (0, ZU.jsx)(iU.c, {
+           rarity: RU
+         }), null !== rU.companion && (0, ZU.jsxs)("span", {
+           className: "AchievementCabinetDetailCompanion",
+           children: [(0, ZU.jsx)(VU.d, {
+             name: "user-group"
+           }), AU("achievements:earnedWith", {
+             name: rU.companion
+           })]
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L84` → after: `L292-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L292-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L292-L394) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L84)

```diff
-     function CD() {
+     function tU(UU) {
+       let {
+         view: pU
+       } = UU;
+       const {
+         t: aU,
+         selectedLanguage: EU
+       } = (0, hU.J)();
+       return null !== pU.unlockedAt ? (0, ZU.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: pU.undated ? aU("achievements:earned") : aU("achievements:unlockedOn", {
+           date: (0, jU.b)(EU.code, pU.unlockedAt)
+         })
+       }) : pU.hidden ? (0, ZU.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: aU("achievements:secretProgress")
+ ... (87 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L87-L94` → after: `L397-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L397-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L397-L416) · [Before (L87-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L87-L94)

```diff
-       } = (0, mD.H)(), [ED, aD] = (0, kD.useState)("partnersAndCredits"), CD = {
-         partnersAndCredits: {
-           title: TD.featureFlags.usePartnerLinks ? DD("homePage:partnersAndCredits") : DD("homePage:credits"),
-           content: (0, ID.jsxs)(ID.Fragment, {
-             children: [(0, ID.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: TD.featureFlags.usePartnerLinks ? DD("homePage:partnersAndCredits") : DD("homePage:credits")
-             }), TD.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+       } = (0, hU.J)(), [dU, HU] = (0, EU.useState)(!1), DU = (0, GU.f)(), [vU, AU] = (0, EU.useState)(null), bU = UU => (0, nU.b)(pU, UU), CU = aU.showcase.some(bU), rU = !CU && aU.showcase.length >= sU.f;
+       return (0, ZU.jsxs)(ZU.Fragment, {
+         children: [(0, ZU.jsx)(KU.g, {
+           tooltipInner: XU("achievements:showcaseFull"),
+           hideTooltip: !rU,
+           children: (0, ZU.jsxs)(MU.V, {
+             className: "AchievementCabinetDetailAction",
+             active: CU,
+             disabled: rU || dU || DU,
+             onClick: () => {
+               const UU = pU.face.key;
+               HU(!0), AU(null), cU(CU ? aU.showcase.filter((UU => !bU(UU))) : [...aU.showcase, UU]).catch((pU => {
+                 console.warn("Couldn't save the achievement showcase", pU), AU(UU)
+               })).finally((() => {
+                 HU(!1)
+               }))
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L97-L103` → after: `L453-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L453-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L453-L639) · [Before (L97-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L97-L103)

```diff
-         bloxdIngameRules: {
-           title: DD("homePage:bloxdIngameRules"),
-           content: (0, ID.jsxs)(ID.Fragment, {
-             children: [(0, ID.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: DD("homePage:bloxdIngameRules")
-             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
+         children: [(0, ZU.jsxs)("span", {
+           className: "AchievementCabinetBadgeTile",
+           children: [(0, ZU.jsx)(NU.d, {
+             scope: AU.scope,
+             id: AU.id,
+             locked: null === AU.unlockedAt,
+             hidden: AU.hidden,
+             lockBadge: !1
+           }), VU && (0, ZU.jsx)("span", {
+             className: dU()("AchievementCabinetBadgeClaim", {
+               Here: VU.here
+             })
+           }), HU && (0, ZU.jsx)("span", {
+             className: "AchievementCabinetBadgeEndsIn",
+             children: (0, jU.H)(DU, vU.code, HU)
+           }), MU && (0, ZU.jsx)("span", {
+ ... (171 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L106-L110` → after: `L687-L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L687-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L687-L833) · [Before (L106-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L106-L110)

```diff
-         privacyPolicy: {
-           title: DD("homePage:privacyPolicy"),
-           content: (0, ID.jsx)(kD.Suspense, {
-             fallback: (0, ID.jsx)(cD.d, {}),
-             children: (0, ID.jsx)(uD, {})
+         children: (0, ZU.jsx)(VU.d, {
+           name: pU < 0 ? "caret-left" : "caret-right"
+         })
+       })
+     }
+     var Xp = aU(45555);
+     const dp = "Held";
+ 
+     function Hp(UU, pU, aU) {
+       const EU = UU.scrollHeight - pU.offsetHeight - aU;
+       return UU.scrollTop + UU.clientHeight - EU
+     }
+ 
+     function sp(UU) {
+       return UU.classList.contains(dp)
+     }
+ ... (131 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L113-L117` → after: `L982-L1089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L982-L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L982-L1089) · [Before (L113-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L113-L117)

```diff
-         termsOfService: {
-           title: DD("homePage:termsOfService"),
-           content: (0, ID.jsx)(kD.Suspense, {
-             fallback: (0, ID.jsx)(cD.d, {}),
-             children: (0, ID.jsx)(yD, {})
+         fU = UU => {
+           switch (UU.type) {
+             case "none":
+               return;
+             case "wait":
+               return void(HU = setTimeout((() => {
+                 WU({
+                   type: "hold"
+                 })
+               }), bp));
+             case "release":
+               return void TU(!1);
+             case "pickUp":
+               return Bp.f.play("badgePickedUp"), vU = Gp(pU), XU().pickUp(aU), CU(UU.x, UU.y), void(hU = requestAnimationFrame((UU => {
+                 DU = UU, rU(UU)
+               })));
+ ... (92 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L120-L122` → after: `L1172-L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R1172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L1172-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L1172-L1275) · [Before (L120-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L120-L122)

```diff
-         securityExploitBounties: {
-           title: DD("homePage:securityExploitBounties"),
-           content: (0, ID.jsx)(SD, {})
+         cancel: vU
+       }), nU = UU.join("\n"), {
+         cancel: MU
+       } = AU;
+       (0, EU.useEffect)((() => {
+         MU(), clearTimeout(DU.current), XU(null), HU(null)
+       }), [nU, MU]);
+       const KU = pU => null === cU ? null : Vp(UU, cU, pU),
+         VU = UU => ({
+           [qp]: zp(UU),
+           onDragOver: pU => {
+             pU.currentTarget.contains(pU.target) && (pU.stopPropagation(), null !== KU(UU) ? (pU.preventDefault(), pU.dataTransfer.dropEffect = "move", HU(UU)) : HU(null))
+           },
+           onDragLeave: pU => {
+             Qp(pU) && HU((pU => pU === UU ? null : pU))
+           },
+ ... (88 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L124` → after: `L1277-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L1277-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L1277-L1430) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L124)

```diff
-       };
+       }), [dU, HU, sU, XU]);
+       const DU = (0, EU.useRef)(null);
+       return (0, EU.useLayoutEffect)((() => {
+         if (null === aU) return;
+         const UU = DU.current;
+         if (DU.current = XU, !1 !== UU || !XU) return;
+         const pU = HU.current,
+           EU = sU.current,
+           cU = hU.current,
+           dU = null === cU || void 0 === cU ? void 0 : cU.querySelector(".AchievementCabinetBadge.Picked");
+         if (pU && EU && cU && dU) {
+           const UU = dU.getBoundingClientRect(),
+             aU = cU.getBoundingClientRect().top - UU.top;
+           aU > 0 && aU < gp(pU, EU) + UU.height && (cU.scrollTop -= aU)
+         }
+       }), [HU, sU, hU, XU, aU]), XU
+ ... (138 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L126-L138` → after: `L1432-L1448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R1432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L1432-L1448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L1432-L1448) · [Before (L126-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L126-L138)

```diff
-         className: "BloxdInformation",
-         children: [(0, ID.jsxs)("div", {
-           className: "BloxdInformationSectionList",
-           children: [Object.keys(CD).map((cD => (0, ID.jsx)(vD.Y, {
-             active: ED === cD,
-             onClick: () => {
-               aD(cD)
-             },
-             children: DD(CD[cD].title)
-           }, cD))), TD.featureFlags.usePartnerLinks && (0, ID.jsx)(ID.Fragment, {
-             children: (0, ID.jsxs)(vD.Y, {
-               onClick: () => {
-                 window.open("https://www.crazygames.com/c/io")
+         ref: WU,
+         className: dU()("AchievementCabinetView", {
+           SheetOpen: yU && null !== dp
+         }),
+         children: [!MU && (0, ZU.jsx)(Ep, {
+           tabs: sp,
+           onPick: Dp
+         }), (0, ZU.jsxs)("div", {
+           className: "AchievementCabinetPanes",
+           children: [(0, ZU.jsxs)("div", {
+             ...YU.off(),
+             ref: TU,
+             className: "AchievementCabinetShelvesColumn",
+             children: [IU && vp, (0, ZU.jsx)("div", {
+               ...hp.scrollerProps,
+               onScroll: () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L140-L142` → after: `L1450-L1789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R1450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L1450-L1789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/356.js#L1450-L1789) · [Before (L140-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/356.js#L140-L142)

```diff
-               children: [(0, ID.jsx)(sD.e, {
-                 name: "arrow-up-right-from-square"
-               }), " Crazy Games"]
+               ref: CU,
+               className: dU()("AchievementCabinetShelves", {
+                 MoreBelow: zU
+               }),
+               children: (0, ZU.jsxs)("div", {
+                 ref: rU,
+                 className: "AchievementCabinetShelvesInner",
+                 children: [MU && (0, ZU.jsx)(DU.c, {
+                   tabs: sp,
+                   value: hp.lit,
+                   ariaLabel: KU("achievementsTab:name"),
+                   reselectable: !0,
+                   onChange: Dp,
+                   rowRef: qU
+                 }), !IU && vp, SU.map((UU => {
+                   let {
+ ... (324 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/357.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/357.js#L4)

```diff
-   45405: (DD, ED, aD) => {
+   45559: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/357.js#L6-L9) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/357.js#L6-L7)

```diff
-       blankPhotoCode: () => nD,
-       reportBlankPhoto: () => sD
+       AchievementsMenuBody: () => PU,
+       AchievementsTabCount: () => fU,
+       AchievementsTabShown: () => RU,
+       default: () => qU
```

#### 3. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L9-L13` → after: `L11-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L11-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/357.js#L11-L29) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/357.js#L9-L13)

```diff
-     var cD = aD(2536),
-       mD = aD(1656),
-       kD = aD(104),
-       TD = aD(938),
-       vD = aD(7602);
+     aU(43047);
+     var EU = aU(76),
+       cU = aU(467),
+       XU = aU(1428),
+       dU = aU(1609),
+       HU = aU(2038),
+       sU = aU(45428),
+       hU = aU(45423),
+       DU = aU(45519),
+       vU = aU(45529),
+       AU = aU(45488),
+       nU = aU(45538),
+       MU = aU(45499),
+       KU = aU(43099),
+       VU = aU(45568),
+       bU = aU(40111),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L15-L16` → after: `L31-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L31-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/357.js#L31-L82) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/357.js#L15-L16)

```diff
-     function nD(DD, ED, aD, cD, mD) {
-       return `${DD}-${ED}-${null===aD?"noloss":aD>=cD?"loss_photo":`loss_${(0,vD.d)(cD-aD)}`}-${mD}`
+     function fU() {
+       var UU, pU;
+       const {
+         t: aU,
+         selectedLanguage: EU
+       } = (0, dU.J)(), {
+         claimable: cU
+       } = (0, hU.f)(), XU = (0, hU.g)(), HU = (0, KU.usePlayerAchievements)(XU ? null : MU.f), sU = (0, MU.g)("loaded" === HU.status ? HU.response : null, null), DU = XU ? cU.length : null !== (UU = null === (pU = sU.snapshot) || void 0 === pU ? void 0 : pU.claimable.length) && v … [truncated]
+       return 0 === DU ? null : (0, rU.jsx)("span", {
+         className: "AchievementsTabCount",
+         role: "img",
+         "aria-label": aU("achievements:toClaim", {
+           count: DU.toLocaleString(vU)
+         }),
+         children: DU > TU ? `${TU.toLocaleString(vU)}+` : DU.toLocaleString(vU)
+       })
+ ... (36 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L19-L24` → after: `L85-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L85-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/357.js#L85-L189) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/357.js#L19-L24)

```diff
-     function sD(DD, ED, aD, vD) {
-       var sD, ID;
-       const uD = (0, kD.getOperatingSystem)(),
-         yD = "ios" === uD ? `ios_${(0,TD.d)()}` : uD,
-         SD = nD(null !== (sD = null === (ID = (0, mD.zb)().gameRender()) || void 0 === ID ? void 0 : ID.renderer) && void 0 !== sD ? sD : "unknown", yD, vD, aD, ED);
-       (0, cD.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${DD} times on ${(0,kD.getBrowserName)()}, then ${ED}`), SD)
+     function lU() {
+       const {
+         t: UU
+       } = (0, dU.J)();
+       return (0, rU.jsx)(bU.c, {
+         className: "AchievementsMenu",
+         children: (0, rU.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, rU.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: (0, rU.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: UU("achievements:loadFailed")
+             })
+           })
+         })
+ ... (89 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/358.js#L4)

```diff
-   46075: (DD, ED, aD) => {
+   45571: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/358.js#L6) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/358.js#L6-L12)

```diff
-       RESET_AFTER_PICK_MS: () => AD,
-       WEBGPU_OFF_RESET_SKIP_VALUES: () => jD,
-       chromiumMajorOf: () => bD,
-       pageGpuClass: () => WD,
-       resetStaleWebGpuOff: () => MD,
-       scheduleWebGpuOffReset: () => ND,
-       webGpuOffResetSkip: () => eD
+       BloxdInformation: () => MU
```

#### 3. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14-L42` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/358.js#L8-L17) · [Before (L14-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/358.js#L14-L42)

```diff
-     var cD = aD(442),
-       mD = aD(2338),
-       kD = aD(918),
-       TD = aD(104),
-       vD = aD(806),
-       nD = aD(771),
-       sD = aD(779),
-       ID = aD(44),
-       uD = aD(765),
-       yD = aD(6718),
-       SD = aD(1036),
-       CD = aD(1032),
-       FD = aD(42506);
-     const jD = {
-         override: "skip:override",
-         webgl_holdback: "skip:webgl_holdback",
- ... (13 more removed lines; see GitHub link above)
+     var EU = aU(8060),
+       cU = aU(1609),
+       XU = aU(76),
+       dU = aU(106),
+       HU = aU(2018),
+       sU = aU(871),
+       hU = aU(1932),
+       DU = aU(1455);
+     const vU = (0, XU.lazy)((() => Promise.all([aU.e(194), aU.e(716)]).then((() => aU(11121))))),
+       AU = (0, XU.lazy)((() => aU.e(197).then((() => aU(11130)))));
```

#### 4. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L44-L86` → after: `L19-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L19-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/358.js#L19-L81) · [Before (L44-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/358.js#L44-L86)

```diff
-     function eD(DD) {
-       if (DD.override()) return "override";
-       if (DD.heldBack()) return "webgl_holdback";
-       const ED = DD.os();
-       if ("ios" === ED) return "ios";
-       if ("windows" === ED) {
-         const ED = DD.chromiumMajor();
-         if (null !== ED && ED <= VD) return "win_old_chromium"
-       }
-       if (!0 === DD.stored(uD.D)) return "intel_gen9";
-       const aD = DD.stored(uD.H);
-       if (!0 === aD || DD.oldIntelSeen()) return "old_intel";
-       const cD = DD.stored(uD.C);
-       if ("string" === typeof cD || !0 === cD) return "gpu_class_verdict";
-       if (!0 === DD.stored(uD.M)) return "webgl_family";
-       const mD = DD.gpuClass();
- ... (27 more removed lines; see GitHub link above)
+     function nU() {
+       return (0, DU.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, DU.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, DU.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, DU.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, DU.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, DU.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (47 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L90-L110` → after: `L85-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L85-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/358.js#L85-L95) · [Before (L90-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/358.js#L90-L110)

```diff
-       var DD;
-       const ED = (0, nD.h)();
-       return "windows" === (0, TD.getOperatingSystem)() ? null === ED ? null : (0, kD.s)(ED) : (0, kD.r)(null !== (DD = null === ED || void 0 === ED ? void 0 : ED.vendor) && void 0 !== DD ? DD : "")
-     }
-     const wD = 2592e6;
- 
-     function MD() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           override: () => null !== (0, FD.V)(),
-           heldBack: () => SD.d,
-           os: TD.getOperatingSystem,
-           chromiumMajor: () => {
-             var DD;
-             const ED = null === (DD = navigator.userAgentData) || void 0 === DD ? void 0 : DD.brands;
-             return bD(navigator.userAgent, ED)
-           },
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: UU
+       } = (0, cU.J)(), [pU, aU] = (0, XU.useState)("partnersAndCredits"), MU = {
+         partnersAndCredits: {
+           title: dU.featureFlags.usePartnerLinks ? UU("homePage:partnersAndCredits") : UU("homePage:credits"),
+           content: (0, DU.jsxs)(DU.Fragment, {
+             children: [(0, DU.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: dU.featureFlags.usePartnerLinks ? UU("homePage:partnersAndCredits") : UU("homePage:credits")
+             }), dU.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
```

#### 6. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L112-L129` → after: `L97-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L97-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/358.js#L97-L122) · [Before (L112-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/358.js#L112-L129)

```diff
-         ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       const aD = ID.h.getItem(cD.Kc);
-       if (null !== aD) return function(DD, ED) {
-         if ("object" !== typeof DD || null === DD) return null;
-         const {
-           at: aD,
-           reset: cD
-         } = DD;
-         if (!0 !== cD || "number" !== typeof aD || !Number.isFinite(aD) || ED - aD >= wD) return null;
-         return `after:${(0,CD.e)(ED-aD)}`
-       }(aD, ED);
-       const mD = !1 === ID.h.getItem(cD.Fc) && "nostamp" === (0, CD.f)(!1, ED);
-       if (mD) {
-         let ED;
-         try {
-           ED = eD(DD)
- ... (2 more removed lines; see GitHub link above)
+         bloxdIngameRules: {
+           title: UU("homePage:bloxdIngameRules"),
+           content: (0, DU.jsxs)(DU.Fragment, {
+             children: [(0, DU.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: UU("homePage:bloxdIngameRules")
+             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
+           })
+         },
+         privacyPolicy: {
+           title: UU("homePage:privacyPolicy"),
+           content: (0, DU.jsx)(XU.Suspense, {
+             fallback: (0, DU.jsx)(EU.b, {}),
+             children: (0, DU.jsx)(vU, {})
+           })
+         },
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L139-L155` → after: `L125-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L125-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/358.js#L125-L152) · [Before (L139-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/358.js#L139-L155)

```diff
-       return ID.h.setItem(cD.Kc, kD), mD ? "reset" : null
-     }
-     const AD = 2e4;
-     let PD = !1;
- 
-     function ND() {
-       PD || (PD = !0, setTimeout((() => {
-         try {
-           const DD = MD();
-           null !== DD && (0, mD.f)({
-             id: "device.webgpu_off_reset",
-             value: DD
-           })
-         } catch (DD) {
-           console.error("The WebGPU setting's off reset failed", DD)
-         }
- ... (1 more removed lines; see GitHub link above)
+       return (0, DU.jsxs)("div", {
+         className: "BloxdInformation",
+         children: [(0, DU.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(MU).map((EU => (0, DU.jsx)(HU.V, {
+             active: pU === EU,
+             onClick: () => {
+               aU(EU)
+             },
+             children: UU(MU[EU].title)
+           }, EU))), dU.featureFlags.usePartnerLinks && (0, DU.jsx)(DU.Fragment, {
+             children: (0, DU.jsxs)(HU.V, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+               children: [(0, DU.jsx)(hU.d, {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/359.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/359.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa)

#### 1. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/359.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/359.js#L4-L6)

```diff
-   46150: (DD, ED, aD) => {
-     aD.d(ED, {
-       reportOffGameLoss: () => CD
+   45575: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       blankPhotoCode: () => sU,
+       reportBlankPhoto: () => hU
```

#### 2. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L8-L22` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/359.js#L9-L13) · [Before (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/359.js#L8-L22)

```diff
-     var cD = aD(2566),
-       mD = aD(7613),
-       kD = aD(7602),
-       TD = aD(44),
-       vD = aD(1254),
-       nD = aD(6959),
-       sD = aD(2536),
-       ID = aD(925);
-     const uD = 5,
-       yD = "offGameLosses";
-     const SD = {
-       rust_webgpu: "WebGPU",
-       rust_webgl2: "WebGL",
-       rust_webgl1: "older WebGL"
-     };
+     var EU = aU(2526),
+       cU = aU(1715),
+       XU = aU(106),
+       dU = aU(1002),
+       HU = aU(7674);
```

#### 3. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L24-L59` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/359.js#L15-L16) · [Before (L24-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/359.js#L24-L59)

```diff
-     function CD(DD) {
-       var ED;
-       const aD = (0, vD.v)(),
-         kD = function() {
-           const DD = TD.j.getItem(yD);
-           return "string" === typeof(null === DD || void 0 === DD ? void 0 : DD.visit) && "number" === typeof DD.losses ? {
-             visit: DD.visit,
-             losses: DD.losses
-           } : null
-         }(),
-         CD = "lost" === DD.what,
-         jD = CD ? aD : null !== (ED = null === kD || void 0 === kD ? void 0 : kD.visit) && void 0 !== ED ? ED : null;
-       if (null === jD) return;
-       const VD = ((null === kD || void 0 === kD ? void 0 : kD.visit) === jD ? kD.losses : 0) + (CD ? 1 : 0);
-       if (CD && TD.j.setItem(yD, {
-           visit: jD,
- ... (20 more removed lines; see GitHub link above)
+     function sU(UU, pU, aU, EU, cU) {
+       return `${UU}-${pU}-${null===aU?"noloss":aU>=EU?"loss_photo":`loss_${(0,HU.d)(EU-aU)}`}-${cU}`
```

#### 4. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L62-L63` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/359.js#L19-L24) · [Before (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/359.js#L62-L63)

```diff
-     function FD(DD) {
-       return "lost" === DD.what && void 0 !== DD.browserMessage ? (0, kD.m)(!1, DD.browserMessage, "destroyed" === DD.reason) : ""
+     function hU(UU, pU, aU, HU) {
+       var hU, DU;
+       const vU = (0, XU.getOperatingSystem)(),
+         AU = "ios" === vU ? `ios_${(0,dU.b)()}` : vU,
+         nU = sU(null !== (hU = null === (DU = (0, cU.Bb)().gameRender()) || void 0 === DU ? void 0 : DU.renderer) && void 0 !== hU ? hU : "unknown", AU, HU, aU, pU);
+       (0, EU.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${UU} times on ${(0,XU.getBrowserName)()}, then ${pU}`), nU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 1. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/360.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/360.js#L4)

```diff
-   55121: (DD, ED, aD) => {
+   46290: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/360.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/360.js#L6)

```diff
-       default: () => cD
+       RESET_AFTER_PICK_MS: () => qU,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => VU,
+       chromiumMajorOf: () => rU,
+       pageGpuClass: () => TU,
+       resetStaleWebGpuOff: () => fU,
+       scheduleWebGpuOffReset: () => RU,
+       webGpuOffResetSkip: () => CU
```

#### 3. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L9-L63` → after: `L28-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L28-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/360.js#L28-L155) · [Before (L9-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/360.js#L9-L63)

```diff
-       welcome: aD.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: aD.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: aD.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: aD.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: aD.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: aD.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: aD.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: aD.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: aD.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: aD.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: aD.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: aD.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: aD.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: aD.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: aD.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
-       blocks_placed_10000: aD.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
- ... (39 more removed lines; see GitHub link above)
+         override: "skip:override",
+         webgl_holdback: "skip:webgl_holdback",
+         ios: "skip:ios",
+         win_old_chromium: "skip:win_old_chromium",
+         intel_gen9: "skip:intel_gen9",
+         old_intel: "skip:old_intel",
+         gpu_class_verdict: "skip:gpu_class_verdict",
+         webgl_family: "skip:webgl_family",
+         nv: "skip:gpu_class",
+         windows_intel_unprobed: "skip:windows_intel_unprobed",
+         windows_qualcomm: "skip:windows_qualcomm",
+         vega_igpu: "skip:vega_igpu",
+         unread: "skip:unread"
+       },
+       bU = 134;
+ 
+ ... (112 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/361.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/361.js#L4-L7)

```diff
-   55453: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       harnessPackFiles: () => TD,
-       harnessPresetPack: () => vD
+   46337: (UU, pU, aU) => {
+     aU.d(pU, {
+       reportOffGameLoss: () => VU
```

#### 2. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L9-L14` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L8-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/361.js#L8-L25) · [Before (L9-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/361.js#L9-L14)

```diff
-     const cD = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function mD(DD) {
-       return [{
-         path: "pack.wgsl",
-         source: (await DD).default
-       }]
+     var EU = aU(2551),
+       cU = aU(7683),
+       XU = aU(7674),
+       dU = aU(6692),
+       HU = aU(43),
+       sU = aU(1274),
+       hU = aU(7081),
+       DU = aU(2526),
+       vU = aU(996);
+     const AU = 5,
+       nU = "offGameLosses";
+ 
+     function MU() {
+       const UU = HU.j.getItem(nU);
+       return "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.visit) && "number" === typeof UU.losses ? {
+         visit: UU.visit,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L17-L51` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/361.js#L28-L30) · [Before (L17-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/361.js#L17-L51)

```diff
-       water: () => mD(Promise.resolve().then((function() {
-         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw DD.code = "MODULE_NOT_FOUND", DD
-       }))),
-       sway: () => mD(Promise.resolve().then((function() {
-         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw DD.code = "MODULE_NOT_FOUND", DD
-       }))),
-       crack: () => mD(Promise.resolve().then((function() {
-         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
-         throw DD.code = "MODULE_NOT_FOUND", DD
-       }))),
-       vivid: () => mD(Promise.resolve().then((function() {
-         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
-         throw DD.code = "MODULE_NOT_FOUND", DD
-       }))),
- ... (19 more removed lines; see GitHub link above)
+       rust_webgpu: "WebGPU",
+       rust_webgl2: "WebGL",
+       rust_webgl1: "older WebGL"
```

#### 4. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L55-L58` → after: `L34-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L34-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/361.js#L34-L58) · [Before (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/361.js#L55-L58)

```diff
-       return "swizzle" === DD ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: cD
-       }]) : kD[DD]()
+       var pU;
+       const aU = (0, sU.x)(),
+         XU = MU(),
+         dU = "lost" === UU.what,
+         hU = dU ? aU : null !== (pU = null === XU || void 0 === XU ? void 0 : XU.visit) && void 0 !== pU ? pU : null;
+       if (null === hU) return;
+       const KU = ((null === XU || void 0 === XU ? void 0 : XU.visit) === hU ? XU.losses : 0) + (dU ? 1 : 0);
+       if (dU && HU.j.setItem(nU, {
+           visit: hU,
+           losses: KU
+         }), KU > AU) return;
+       const VU = hU === aU ? null : hU,
+         rU = pU => {
+           var aU;
+           const EU = {
+             gpuFamily: null !== (aU = (0, vU.i)()) && void 0 !== aU ? aU : "",
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L60-L67` → after: `L60-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L60-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/361.js#L60-L68) · [Before (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/361.js#L60-L67)

```diff
-     async function vD() {
-       const [{
-         checkShaderPackPreset: DD
-       }, {
-         loadShaderPackPreset: ED,
-         toStoredPreset: cD
-       }] = await Promise.all([aD.e(362).then((() => aD(55456))), aD.e(203).then((() => aD(11115)))]);
-       return DD(new URLSearchParams(location.search)), cD(await ED("low"), null, "low")
+ 
+     function bU(UU) {
+       const pU = null === UU.backend ? "3D graphics" : KU[UU.backend],
+         aU = "lost" === UU.what && "hidden" === UU.page ? ", page hidden" : "";
+       return `${pU} ${UU.what} ${"home"===UU.place?"at home":"on the loading screen"}${aU}${!0===UU.idle?", tab idle":""}${(0,hU.b)()}${(0,hU.m)()}${(0,dU.k)()}`
+     }
+ 
+     function CU(UU) {
+       return "lost" === UU.what && void 0 !== UU.browserMessage ? (0, XU.k)(!1, UU.browserMessage, "destroyed" === UU.reason) : ""
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/362.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/362.js#L4)

```diff
-   55456: (DD, ED, aD) => {
+   55297: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/362.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/362.js#L6-L7)

```diff
-       checkShaderPackPreset: () => mD,
-       parseShaderPack: () => kD
+       default: () => EU
```

#### 3. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L9-L35` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L8-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/362.js#L8-L63) · [Before (L9-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/362.js#L9-L35)

```diff
-     var cD = aD(6484);
- 
-     function mD(DD) {
-       if (!DD.has("shaderPackPreset")) return;
-       if (null === (0, cD.q)(DD)) throw new Error(`Unknown shaderPackPreset "${DD.get("shaderPackPreset")}" - use ${cD.e.join(", ")}`);
-       const ED = (0, cD.l)(DD);
-       if (void 0 !== ED) throw new Error(`shaderPackPreset= runs its own pack: drop ${ED}`)
-     }
- 
-     function kD(DD) {
-       var ED;
-       const aD = DD.get("shaderPackUrl"),
-         mD = null !== (ED = DD.get("shaderPackMode")) && void 0 !== ED ? ED : "strict";
-       if (null === aD) {
-         if (DD.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
- ... (11 more removed lines; see GitHub link above)
+     const EU = {
+       welcome: aU.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: aU.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: aU.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: aU.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: aU.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: aU.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: aU.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: aU.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: aU.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: aU.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: aU.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: aU.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: aU.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: aU.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: aU.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/363.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/363.js#L4)

```diff
-   55482: (DD, ED, aD) => {
+   55633: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/363.js#L6-L7) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/363.js#L6-L9)

```diff
-       fetchAndDecode: () => vD,
-       gunzipped: () => TD,
-       moduleBuild: () => kD,
-       reportDataLoadFailureLater: () => nD
+       harnessPackFiles: () => dU,
+       harnessPresetPack: () => HU
```

#### 3. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L11-L12` → after: `L9-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/363.js#L9-L52) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/363.js#L11-L12)

```diff
-     var cD = aD(436);
-     const mD = "[bloxd-wasm-client]";
+     const EU = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function cU(UU) {
+       return [{
+         path: "pack.wgsl",
+         source: (await UU).default
+       }]
+     }
+     const XU = {
+       water: () => cU(Promise.resolve().then((function() {
+         var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw UU.code = "MODULE_NOT_FOUND", UU
+       }))),
+       sway: () => cU(Promise.resolve().then((function() {
+         var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw UU.code = "MODULE_NOT_FOUND", UU
+       }))),
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15-L23` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/363.js#L55-L58) · [Before (L15-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/363.js#L15-L23)

```diff
-       const ED = {
-         wasm: "unknown",
-         client: String(cD.d)
-       };
-       try {
-         var aD;
-         ED.wasm = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.sS()) && void 0 !== aD ? aD : ED.wasm
-       } catch {}
-       return ED
+       return "swizzle" === UU ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: EU
+       }]) : XU[UU]()
```

#### 5. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L25-L67` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/363.js#L60-L67) · [Before (L25-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/363.js#L25-L67)

```diff
-     async function TD(DD) {
-       if (DD.length < 2 || 31 !== DD[0] || 139 !== DD[1]) return DD;
-       if ("undefined" === typeof DecompressionStream) {
-         const {
-           ungzip: ED
-         } = await aD.e(334).then((() => aD(43435)));
-         return ED(DD)
-       }
-       const ED = new Blob([DD]).stream().pipeThrough(new DecompressionStream("gzip"));
-       return new Uint8Array(await new Response(ED).arrayBuffer())
-     }
-     async function vD(DD, ED) {
-       let aD;
-       try {
-         aD = await DD()
-       } catch (cD) {
- ... (27 more removed lines; see GitHub link above)
+     async function HU() {
+       const [{
+         checkShaderPackPreset: UU
+       }, {
+         loadShaderPackPreset: pU,
+         toStoredPreset: EU
+       }] = await Promise.all([aU.e(364).then((() => aU(55635))), aU.e(204).then((() => aU(11259)))]);
+       return UU(new URLSearchParams(location.search)), EU(await pU("low"), null, "low")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/364.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/364.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e)

#### 1. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/364.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/364.js#L4)

```diff
-   55505: (DD, ED, aD) => {
+   55635: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/364.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/364.js#L6)

```diff
-       default: () => mc
+       checkShaderPackPreset: () => cU,
+       parseShaderPack: () => XU
```

#### 3. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L8-L459` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/364.js#L9) · [Before (L8-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/364.js#L8-L459)

```diff
-     var cD = aD(55508),
-       mD = aD(55560),
-       kD = aD(55569),
-       TD = aD(70),
-       vD = aD(85),
-       nD = aD(55582),
-       sD = aD(55584),
-       ID = aD(8535),
-       uD = aD(55590),
-       yD = aD(2729),
-       SD = aD(55597),
-       CD = aD(55606),
-       FD = aD.n(CD),
-       jD = aD(55571),
-       VD = aD(55575),
-       eD = aD(2025),
- ... (436 more removed lines; see GitHub link above)
+     var EU = aU(6598);
```

#### 4. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L462-L568` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/364.js#L12-L15) · [Before (L462-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/364.js#L462-L568)

```diff
-       var ED;
-       return JSON.stringify(null !== (ED = null === DD || void 0 === DD ? void 0 : DD.map((DD => {
-         let {
-           callback: ED,
-           state: aD,
-           runs: cD,
-           errors: mD,
-           ms: kD,
-           fresh: TD,
-           perSecond: vD,
-           agoMs: nD
-         } = DD;
-         return [ED, aD, cD, mD, FE(kD), TD, CE(vD), null === nD ? null : jE(nD)]
-       }))) && void 0 !== ED ? ED : null)
-     }
- 
- ... (91 more removed lines; see GitHub link above)
+       if (!UU.has("shaderPackPreset")) return;
+       if (null === (0, EU.r)(UU)) throw new Error(`Unknown shaderPackPreset "${UU.get("shaderPackPreset")}" - use ${EU.c.join(", ")}`);
+       const pU = (0, EU.j)(UU);
+       if (void 0 !== pU) throw new Error(`shaderPackPreset= runs its own pack: drop ${pU}`)
```

#### 5. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L946-L965` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L20-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/364.js#L20-L24) · [Before (L946-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/364.js#L946-L965)

```diff
-       return null === (aD = sa(DD, ED)) || void 0 === aD ? void 0 : aD.line
-     }
- 
-     function ua(DD, ED) {
-       const aD = sa(DD.code, ED);
-       if (!aD) return;
-       const cD = DD.code.indexOf("\n", DD.code.indexOf("\n", aD.end) + 1),
-         mD = -1 === cD ? DD.code.length : cD;
-       for (const [kD, TD] of DD.closingBrace)
-         if (kD >= aD.end && kD < mD) return {
-           from: kD,
-           to: TD
-         }
-     }
- 
-     function ya(DD, ED, aD, cD) {
- ... (4 more removed lines; see GitHub link above)
+       const aU = UU.get("shaderPackUrl"),
+         cU = null !== (pU = UU.get("shaderPackMode")) && void 0 !== pU ? pU : "strict";
+       if (null === aU) {
+         if (UU.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
```

#### 6. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L967-L988` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L26-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/364.js#L26-L29) · [Before (L967-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/364.js#L967-L988)

```diff
-       if (aD !== yE.g && !mD.has(aD)) return;
-       const kD = DD.logCalls.filter((DD => {
-         if (null !== DD.literal && !ED.startsWith(`"${DD.literal}`)) return !1;
-         for (const [ED, cD] of mD)
-           if (ED !== aD && DD.pos > cD.from && DD.pos < cD.to) return !1;
-         return !0
-       }));
-       return 1 === kD.length ? kD[0].line : void 0
-     }
- 
-     function Sa(DD) {
-       var ED;
-       const aD = DD.runs.at(-1);
-       return "pending" === (null === aD || void 0 === aD ? void 0 : aD.verdict) ? null : null !== (ED = null === aD || void 0 === aD ? void 0 : aD.id) && void 0 !== ED ? ED : 0
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+       if ("lite" !== UU.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
+       if (!dU(cU)) throw new Error(`Unknown shaderPackMode "${cU}" - use strict or allow`);
+       const XU = (0, EU.m)(UU);
+       if (void 0 !== XU) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${XU.trim()}`);
```

#### 7. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L990-L1619` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/364.js#L31-L32) · [Before (L990-L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/364.js#L990-L1619)

```diff
-         line: ED,
-         kind: cD ? "error" : "log",
-         anchor: aD,
-         ...void 0 !== DD.callback ? {
-           callback: DD.callback
-         } : {},
-         text: cD ? (0, ma.d)(DD.text).text : DD.text,
-         raw: DD.text,
-         count: DD.count,
-         lastAt: DD.lastAt,
-         emptyValue: cD && /\b(?:undefined|null)\b/.test(DD.text),
-         entryIds: [DD.id]
-       }
-     }
- 
-     function ja(DD) {
- ... (614 more removed lines; see GitHub link above)
+         url: aU,
+         mode: cU
```

#### 8. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1650-L2093` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/364.js#L37) · [Before (L1650-L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/364.js#L1650-L2093)

```diff
-       let {
-         isLobbyCode: ED,
-         code: aD,
-         onChange: vD,
-         canEditCode: yD,
-         setTemporaryMessage: CD,
-         onEscape: ND,
-         showTooltips: YD,
-         lightMode: UD,
-         collabState: gD,
-         onRemoteDocChange: ZD,
-         files: OD,
-         activePath: dD,
-         pluginName: EE,
-         pluginFile: aE,
-         pluginSource: cE,
- ... (428 more removed lines; see GitHub link above)
+       return "strict" === UU || "allow" === UU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/365.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/365.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999)

#### 1. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L12` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L4-L9) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L4-L12)

```diff
-   55508: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => qE,
-       g: () => PE,
-       i: () => eE,
-       j: () => nD,
-       k: () => BE,
-       o: () => sD,
-       s: () => yE
+   55657: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       fetchAndDecode: () => HU,
+       gunzipped: () => dU,
+       moduleBuild: () => XU,
+       reportDataLoadFailureLater: () => sU
```

#### 2. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14-L14963` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L11-L12) · [Before (L14-L14963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L14-L14963)

```diff
-     var cD = aD(55517),
-       mD = aD(55524),
-       kD = aD(55542);
-     class TD {
-       constructor(DD, ED, aD, cD) {
-         this.state = DD, this.pos = ED, this.explicit = aD, this.view = cD, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(DD) {
-         let ED = (0, kD.ub)(this.state).resolveInner(this.pos, -1);
-         for (; ED && DD.indexOf(ED.name) < 0;) ED = ED.parent;
-         return ED ? {
-           from: ED.from,
-           to: this.pos,
-           text: this.state.sliceDoc(ED.from, this.pos),
-           type: ED.type
-         } : null
- ... (14934 more removed lines; see GitHub link above)
+     var EU = aU(463);
+     const cU = "[bloxd-wasm-client]";
```

#### 3. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L14966-L15223` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L15-L17) · [Before (L14966-L15223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L14966-L15223)

```diff
-       let ED = Object.create(null);
-       for (let aD in DD) {
-         let cD = DD[aD];
-         Array.isArray(cD) || (cD = [cD]);
-         for (let DD of aD.split(" "))
-           if (DD) {
-             let aD = [],
-               mD = 2,
-               kD = DD;
-             for (let ED = 0;;) {
-               if ("..." == kD && ED > 0 && ED + 3 == DD.length) {
-                 mD = 1;
-                 break
-               }
-               let cD = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(kD);
-               if (!cD) throw new RangeError("Invalid path: " + DD);
- ... (242 more removed lines; see GitHub link above)
+       const pU = {
+         wasm: "unknown",
+         client: String(EU.b)
```

#### 4. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L15225-L15370` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L19-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L19-L23) · [Before (L15225-L15370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L15225-L15370)

```diff
-     for (let QD in HD) {
-       let DD = HD[QD];
-       DD instanceof kD && (DD.name = QD)
-     }
-     uD([{
-       tag: HD.link,
-       class: "tok-link"
-     }, {
-       tag: HD.heading,
-       class: "tok-heading"
-     }, {
-       tag: HD.emphasis,
-       class: "tok-emphasis"
-     }, {
-       tag: HD.strong,
-       class: "tok-strong"
- ... (130 more removed lines; see GitHub link above)
+       try {
+         var aU;
+         pU.wasm = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.cn()) && void 0 !== aU ? aU : pU.wasm
+       } catch {}
+       return pU
```

#### 5. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L15372-L15440` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L25-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L25-L31) · [Before (L15372-L15440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L15372-L15440)

```diff
-     const FD = 50;
- 
-     function jD(DD, ED) {
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED.selection.zy,
-         cD = aD.map((DD => CD(ED, DD.from).block));
-       if (!cD.every((DD => DD))) return null;
-       let mD = aD.map(((DD, aD) => function(DD, ED, aD, cD) {
-         let mD, kD, {
-             open: TD,
-             close: vD
-           } = ED,
-           nD = DD.sliceDoc(aD - FD, aD),
-           sD = DD.sliceDoc(cD, cD + FD),
-           ID = /\s*$/.exec(nD)[0].length,
-           uD = /^\s*/.exec(sD)[0].length,
-           yD = nD.length - ID;
- ... (53 more removed lines; see GitHub link above)
+     async function dU(UU) {
+       if (UU.length < 2 || 31 !== UU[0] || 139 !== UU[1]) return UU;
+       if ("undefined" === typeof DecompressionStream) {
+         const {
+           ungzip: pU
+         } = await aU.e(336).then((() => aU(43656)));
+         return pU(UU)
```

#### 6. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L15442` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L33-L34) · [Before (L15442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L15442)

```diff
-       return null
+       const pU = new Blob([UU]).stream().pipeThrough(new DecompressionStream("gzip"));
+       return new Uint8Array(await new Response(pU).arrayBuffer())
```

#### 7. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L15444-L15492` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L36-L40) · [Before (L15444-L15492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L15444-L15492)

```diff
- 
-     function VD(DD, ED) {
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED.selection.zy,
-         cD = [],
-         mD = -1;
-       DD: for (let {
-           from: kD,
-           to: TD
-         }
-         of aD) {
-         let DD, aD = cD.length,
-           vD = 1e9;
-         for (let nD = kD; nD <= TD;) {
-           let aD = ED.doc.lineAt(nD);
-           if (void 0 == DD && (DD = CD(ED, aD.from).line, !DD)) continue DD;
-           if (aD.from > mD && (kD == TD || TD > aD.from)) {
- ... (33 more removed lines; see GitHub link above)
+     async function HU(UU, pU) {
+       let aU;
+       try {
+         aU = await UU()
+       } catch (EU) {
```

#### 8. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L15494-L15495` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L42-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L42-L43) · [Before (L15494-L15495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L15494-L15495)

```diff
-           changes: aD,
-           selection: ED.selection.map(aD, 1)
+           stage: "fetch",
+           error: EU
```

#### 9. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L15498-L15514` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L46-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L46-L49) · [Before (L15498-L15514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L15498-L15514)

```diff
-       if (1 != DD && cD.some((DD => DD.comment >= 0))) {
-         let DD = [];
-         for (let {
-             line: ED,
-             comment: aD,
-             token: mD
-           }
-           of cD)
-           if (aD >= 0) {
-             let cD = ED.from + aD,
-               kD = cD + mD.length;
-             " " == ED.text[kD - ED.from] && kD++, DD.push({
-               from: cD,
-               to: kD
-             })
-           } return {
- ... (1 more removed lines; see GitHub link above)
+       try {
+         return pU(aU) ? null : {
+           stage: "decode",
+           error: null
```

#### 10. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L15516-L15583` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L51) · [Before (L15516-L15583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L15516-L15583)

```diff
-       }
-       return null
-     }
-     const eD = TD.e.define(),
-       bD = TD.e.define(),
-       WD = TD.p.define(),
-       wD = TD.p.define({
-         combine: DD => (0, TD.Q)(DD, {
-           minDepth: 100,
-           newGroupDelay: 500,
-           joinToEvent: (DD, ED) => ED
-         }, {
-           minDepth: Math.max,
-           newGroupDelay: Math.min,
-           joinToEvent: (DD, ED) => (aD, cD) => DD(aD, cD) || ED(aD, cD)
-         })
- ... (52 more removed lines; see GitHub link above)
+       } catch (EU) {
```

#### 11. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L15585-L15598` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L53-L54) · [Before (L15585-L15598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L15585-L15598)

```diff
-           changes: null === (DD = this.changes) || void 0 === DD ? void 0 : DD.toJSON(),
-           mapped: null === (ED = this.mapped) || void 0 === ED ? void 0 : ED.toJSON(),
-           startSelection: null === (aD = this.startSelection) || void 0 === aD ? void 0 : aD.toJSON(),
-           selectionsAfter: this.selectionsAfter.map((DD => DD.toJSON()))
-         }
-       }
-       static fromJSON(DD) {
-         return new KD(DD.changes && TD.ChangeSet.fromJSON(DD.changes), [], DD.mapped && TD.f.fromJSON(DD.mapped), DD.startSelection && TD.n.fromJSON(DD.startSelection), DD.selectionsAfter.map(TD.n.fromJSON))
-       }
-       static fromTransaction(DD, ED) {
-         let aD = rD;
-         for (let cD of DD.startState.facet(WD)) {
-           let ED = cD(DD);
-           ED.length && (aD = aD.concat(ED))
+           stage: "decode",
+           error: EU
```

#### 12. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L15608-L16121` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L60) · [Before (L15608-L16121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L15608-L16121)

```diff
-       let mD = ED + 1 > aD + 20 ? ED - aD - 1 : 0,
-         kD = DD.slice(mD, ED);
-       return kD.push(cD), kD
-     }
- 
-     function QD(DD, ED) {
-       return DD.length ? ED.length ? DD.concat(ED) : DD : ED
-     }
-     const rD = [],
-       qD = 200;
- 
-     function BD(DD, ED) {
-       if (DD.length) {
-         let aD = DD[DD.length - 1],
-           cD = aD.selectionsAfter.slice(Math.max(0, aD.selectionsAfter.length - qD));
-         return cD.length && cD[cD.length - 1].eq(ED) ? DD : (cD.push(ED), HD(DD, DD.length - 1, 1e9, aD.setSelAfter(cD)))
- ... (498 more removed lines; see GitHub link above)
+       Promise.all([aU.e(107), aU.e(311), aU.e(153), aU.e(173)]).then((() => aU(42826))).then((aU => {
```

#### 13. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L16123-L16124` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L62) · [Before (L16123-L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L16123-L16124)

```diff
-           state: aD,
-           dispatch: cD
+           reportDataLoadFailure: cU
```

#### 14. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L16126-L16184` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L64-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/365.js#L64-L66) · [Before (L16126-L16184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/365.js#L16126-L16184)

```diff
-         if (aD.readOnly) return !1;
-         let mD = aD.changeByRange((ED => {
-           let {
-             from: cD,
-             to: mD
-           } = ED, kD = aD.doc.lineAt(cD), vD = !DD && cD == mD && function(DD, ED) {
-             if (/\(\)|\[\]|\{\}/.test(DD.sliceDoc(ED - 1, ED + 1))) return {
-               from: ED,
-               to: ED
-             };
-             let aD, cD = (0, nD.ub)(DD).resolveInner(ED),
-               mD = cD.childBefore(ED),
-               kD = cD.childAfter(ED);
-             return mD && kD && mD.to <= ED && kD.from >= ED && (aD = mD.type.prop(sD.h.closedBy)) && aD.indexOf(kD.name) > -1 && DD.doc.lineAt(mD.to).from == DD.doc.lineAt(kD.from).from && !/\S/.test(DD.sliceDoc(mD.to, kD.from)) ? {
-               from: mD.to,
-               to: kD.from
- ... (43 more removed lines; see GitHub link above)
+         cU(UU, pU, EU, XU)
+       }), (pU => {
+         console.warn(`${cU} ${UU} didn't load, and the report couldn't be sent`, EU.error, pU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/366.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/366.js` (105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c)

#### 1. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L4-L6) · [Before (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L4-L28)

```diff
-   55517: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => eE,
-       f: () => rD,
-       ChangeSet: () => qD,
-       j: () => HE,
-       n: () => iD,
-       o: () => BE,
-       p: () => lD,
-       t: () => QD,
-       u: () => mE,
-       z: () => iE,
-       x: () => zE,
-       A: () => RE,
-       E: () => wE,
-       F: () => OD,
- ... (9 more removed lines; see GitHub link above)
+   55707: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       default: () => fE
```

#### 2. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L30-L31` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L8-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L8-L42) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L30-L31)

```diff
-     let cD = [],
-       mD = [];
+     var EU = aU(55715),
+       cU = aU(55753),
+       XU = aU(55762),
+       dU = aU(76),
+       HU = aU(89),
+       sU = aU(55777),
+       hU = aU(55780),
+       DU = aU(8649),
+       vU = aU(55786),
+       AU = aU(2716),
+       nU = aU(55793),
+       MU = aU(55810),
+       KU = aU.n(MU),
+       VU = aU(55768),
+       bU = aU(55770),
+       CU = aU(2027),
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L33-L40` → after: `L44-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L44-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L44-L182) · [Before (L33-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L33-L40)

```diff
-     function kD(DD) {
-       if (DD < 768) return !1;
-       for (let ED = 0, aD = cD.length;;) {
-         let kD = ED + aD >> 1;
-         if (DD < cD[kD]) aD = kD;
-         else {
-           if (!(DD >= mD[kD])) return !0;
-           ED = kD + 1
+     function SU(UU, pU, aU, EU, cU) {
+       let XU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+       const dU = (0, fU.E)(aU),
+         HU = ZU.o.fromClass(class {
+           constructor(UU) {
+             this.view = UU, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns  … [truncated]
+               UU.docKey === dU && UU.type === fU.i.Updates && (UU.updates ? this.applyUpdates(UU.updates) : this.pull())
+             })), this.runToken = BU.n.subscribe("codeCollabRun", (UU => {
+               UU.docKey === dU && (this.queuedRuns.push({
+                 runId: UU.runId,
+                 queuedAt: Date.now()
+               }), this.sendRuns())
+             })), this.pull()
+           }
+           sendRuns() {
+             if ((0, PU.j)(this.view.state).length > 0) return;
+ ... (123 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L42` → after: `L184-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L184-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L184-L193) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L42)

```diff
-         if (ED == aD) return !1
+         return UU
+       }
+       eq(UU) {
+         return this.colour === UU.colour && this.playerName === UU.playerName && this.showName === UU.showName
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       ignoreEvent() {
+         return !0
```

#### 5. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L55-L73` → after: `L198-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L198-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L198-L220) · [Before (L55-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L55-L73)

```diff
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? sD : ID)(DD, ED, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
-     }
- 
-     function sD(DD, ED, aD) {
-       if (ED == DD.length) return ED;
-       ED && yD(DD.charCodeAt(ED)) && SD(DD.charCodeAt(ED - 1)) && ED--;
-       let cD = uD(DD, ED);
-       for (ED += CD(cD); ED < DD.length;) {
-         let mD = uD(DD, ED);
-         if (cD == vD || mD == vD || aD && kD(mD)) ED += CD(mD), cD = mD;
-         else {
-           if (!TD(mD)) break;
-           {
-             let aD = 0,
-               cD = ED - 2;
-             for (; cD >= 0 && TD(uD(DD, cD));) aD++, cD -= 2;
- ... (3 more removed lines; see GitHub link above)
+       const aU = [],
+         EU = [];
+       for (const [, dU] of UU) {
+         const UU = pU - dU.lastMoved < QU;
+         if (aU.push({
+             pos: dU.head,
+             decoration: ZU.b.widget({
+               widget: new kU(dU.colour, dU.playerName, UU),
+               side: 1
+             })
+           }), dU.anchor !== dU.head) {
+           const UU = Math.min(dU.anchor, dU.head),
+             pU = Math.max(dU.anchor, dU.head);
+           EU.push({
+             from: UU,
+             to: pU,
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L76-L77` → after: `L223-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L223-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L223-L278) · [Before (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L76-L77)

```diff
-       return ED
-     }
+       const cU = new IU.E,
+         XU = [];
+       for (const dU of aU) XU.push({
+         bias: 1,
+         deco: dU.decoration,
+         from: dU.pos,
+         to: dU.pos
+       });
+       for (const dU of EU) XU.push({
+         bias: 0,
+         deco: dU.decoration,
+         from: dU.from,
+         to: dU.to
+       });
+       XU.sort(((UU, pU) => UU.from - pU.from || UU.deco.startSide - pU.deco.startSide || UU.bias - pU.bias));
+       for (const dU of XU) cU.add(dU.from, dU.to, dU.deco);
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L79-L83` → after: `L280-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L280-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L280-L329) · [Before (L79-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L79-L83)

```diff
-     function ID(DD, ED, aD) {
-       for (; ED > 0;) {
-         let cD = sD(DD, ED - 2, aD);
-         if (cD < ED) return cD;
-         ED--
+     function mU(UU, pU) {
+       const aU = (0, fU.E)(UU);
+       return {
+         extensions: [gU],
+         connect(UU) {
+           if (pU) {
+             const aU = pU.map((UU => tU.of({
+               playerId: UU.playerId,
+               playerName: UU.playerName,
+               colour: UU.colour,
+               anchor: UU.anchor,
+               head: UU.head,
+               lastMoved: Date.now()
+             })));
+             aU.length > 0 && UU.dispatch({
+               effects: aU
+ ... (34 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L89-L96` → after: `L334-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L334-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L334-L344) · [Before (L89-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L89-L96)

```diff
-       let aD = DD.charCodeAt(ED);
-       if (!SD(aD) || ED + 1 == DD.length) return aD;
-       let cD = DD.charCodeAt(ED + 1);
-       return yD(cD) ? cD - 56320 + (aD - 55296 << 10) + 65536 : aD
-     }
- 
-     function yD(DD) {
-       return DD >= 56320 && DD < 57344
+       if (UU === pU) return null;
+       const aU = Math.min(UU.length, pU.length);
+       let EU = 0;
+       for (; EU < aU && UU[EU] === pU[EU];) EU++;
+       let cU = 0;
+       for (; cU < aU - EU && UU[UU.length - 1 - cU] === pU[pU.length - 1 - cU];) cU++;
+       return {
+         from: EU,
+         to: UU.length - cU,
+         insert: pU.slice(EU, pU.length - cU)
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L100` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L366) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L100)

```diff
-       return DD >= 55296 && DD < 56320
+       return UU.field(ap)
```

#### 10. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L103-L168` → after: `L369-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L369-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L369-L390) · [Before (L103-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L103-L168)

```diff
-     function CD(DD) {
-       return DD < 65536 ? 1 : 2
-     }
-     class FD {
-       lineAt(DD) {
-         if (DD < 0 || DD > this.length) throw new RangeError(`Invalid position ${DD} in document of length ${this.length}`);
-         return this.lineInner(DD, !1, 1, 0)
-       }
-       line(DD) {
-         if (DD < 1 || DD > this.lines) throw new RangeError(`Invalid line number ${DD} in ${this.lines}-line document`);
-         return this.lineInner(DD, !0, 1, 0)
-       }
-       replace(DD, ED, aD) {
-         [DD, ED] = PD(this, DD, ED);
-         let cD = [];
-         return this.decompose(0, DD, cD, 2), aD.length && aD.decompose(0, aD.length, cD, 3), this.decompose(ED, this.length, cD, 1), VD.from(cD, this.length - (ED - DD) + aD.length)
- ... (50 more removed lines; see GitHub link above)
+     function Xp(UU, pU) {
+       if (!cp(UU)) return null;
+       const {
+         from: aU,
+         to: EU
+       } = UU.selection.main, cU = aU + pU.length;
+       return {
+         changes: {
+           from: aU,
+           to: EU,
+           insert: pU
+         },
+         selection: {
+           anchor: cU
+         },
+         effects: [ZU.i.scrollIntoView(cU, {
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L171-L191` → after: `L393-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L393-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L393-L397) · [Before (L171-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L171-L191)

```diff
-     class jD extends FD {
-       constructor(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(DD) {
-           let ED = -1;
-           for (let aD of DD) ED += aD.length + 1;
-           return ED
-         }(DD);
-         super(), this.text = DD, this.length = ED
-       }
-       get lines() {
-         return this.text.length
-       }
-       get children() {
-         return null
-       }
-       lineInner(DD, ED, aD, cD) {
- ... (5 more removed lines; see GitHub link above)
+     const dp = IU.L.define(),
+       Hp = ["CodeLineFlash", "CodeLineFlashAgain"].map((UU => ZU.b.line({
+         class: "CodeLineFlash",
+         attributes: {
+           style: `animation: ${UU} 1500ms ease-out`
```

#### 12. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L193-L221` → after: `L399-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L399-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L399-L413) · [Before (L193-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L193-L221)

```diff
-       }
-       decompose(DD, ED, aD, cD) {
-         let mD = DD <= 0 && ED >= this.length ? this : new jD(bD(this.text, DD, ED), Math.min(ED, this.length) - Math.max(0, DD));
-         if (1 & cD) {
-           let DD = aD.pop(),
-             ED = eD(mD.text, DD.text.slice(), 0, mD.length);
-           if (ED.length <= 32) aD.push(new jD(ED, DD.length + mD.length));
-           else {
-             let DD = ED.length >> 1;
-             aD.push(new jD(ED.slice(0, DD)), new jD(ED.slice(DD)))
-           }
-         } else aD.push(mD)
-       }
-       replace(DD, ED, aD) {
-         if (!(aD instanceof jD)) return super.replace(DD, ED, aD);
-         [DD, ED] = PD(this, DD, ED);
- ... (13 more removed lines; see GitHub link above)
+       }))),
+       sp = [IU.P.define({
+         create: () => ZU.b.none,
+         update(UU, pU) {
+           let aU = UU.map(pU.changes);
+           for (const EU of pU.effects)
+             if (EU.is(dp)) {
+               const UU = Hp[aU.iter().value === Hp[0] ? 1 : 0];
+               aU = null === EU.value ? ZU.b.none : ZU.b.set(UU.range(EU.value))
+             } return aU
+         },
+         provide: UU => ZU.i.Gc.from(UU)
+       }), ZU.o.fromClass(class {
+         constructor(UU) {
+           this.view = UU, this.timer = void 0
```

#### 13. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L223-L249` → after: `L415-L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L415-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L415-L420) · [Before (L223-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L223-L249)

```diff
-         return cD
-       }
-       flatten(DD) {
-         for (let ED of this.text) DD.push(ED)
-       }
-       scanIdentical() {
-         return 0
-       }
-       static split(DD, ED) {
-         let aD = [],
-           cD = -1;
-         for (let mD of DD) aD.push(mD), cD += mD.length + 1, 32 == aD.length && (ED.push(new jD(aD, cD)), aD = [], cD = -1);
-         return cD > -1 && ED.push(new jD(aD, cD)), ED
-       }
-     }
-     class VD extends FD {
- ... (11 more removed lines; see GitHub link above)
+         update(UU) {
+           UU.transactions.some((UU => UU.effects.some((UU => UU.is(dp) && null !== UU.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
+             this.view.dispatch({
+               effects: dp.of(null)
+             })
+           }), 1500))
```

#### 14. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L251-L260` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L422-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L422-L423) · [Before (L251-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L251-L260)

```diff
-       }
-       decompose(DD, ED, aD, cD) {
-         for (let mD = 0, kD = 0; kD <= ED && mD < this.children.length; mD++) {
-           let TD = this.children[mD],
-             vD = kD + TD.length;
-           if (DD <= vD && ED >= kD) {
-             let mD = cD & ((kD <= DD ? 1 : 0) | (vD >= ED ? 2 : 0));
-             kD >= DD && vD <= ED && !mD ? aD.push(TD) : TD.decompose(DD - kD, ED - kD, aD, mD)
-           }
-           kD = vD + 1
+         destroy() {
+           window.clearTimeout(this.timer)
```

#### 15. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L262-L289` → after: `L425-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L425-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L425-L447) · [Before (L262-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L262-L289)

```diff
-       }
-       replace(DD, ED, aD) {
-         if ([DD, ED] = PD(this, DD, ED), aD.lines < this.lines)
-           for (let cD = 0, mD = 0; cD < this.children.length; cD++) {
-             let kD = this.children[cD],
-               TD = mD + kD.length;
-             if (DD >= mD && ED <= TD) {
-               let vD = kD.replace(DD - mD, ED - mD, aD),
-                 nD = this.lines - kD.lines + vD.lines;
-               if (vD.lines < nD >> 4 && vD.lines > nD >> 6) {
-                 let mD = this.children.slice();
-                 return mD[cD] = vD, new VD(mD, this.length - (ED - DD) + aD.length)
-               }
-               return super.replace(mD, TD, vD)
-             }
-             mD = TD + 1
- ... (12 more removed lines; see GitHub link above)
+       })],
+       hp = 3e4;
+ 
+     function Dp(UU, pU) {
+       const aU = (0, dU.useRef)(null);
+       (0, dU.useEffect)((() => {
+         var UU;
+         (null === (UU = aU.current) || void 0 === UU ? void 0 : UU.path) !== pU && (aU.current = null)
+       }), [pU]);
+       const EU = UU => {
+         var EU;
+         const cU = aU.current;
+         if (null === UU || void 0 === UU || !UU.dom.isConnected || !cU || cU.path !== pU) return;
+         aU.current = null;
+         const {
+           pA: dU
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L291-L305` → after: `L449-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L449-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L449-L482) · [Before (L291-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L291-L305)

```diff
-         return cD
-       }
-       flatten(DD) {
-         for (let ED of this.children) ED.flatten(DD)
-       }
-       scanIdentical(DD, ED) {
-         if (!(DD instanceof VD)) return 0;
-         let aD = 0,
-           [cD, mD, kD, TD] = ED > 0 ? [0, 0, this.children.length, DD.children.length] : [this.children.length - 1, DD.children.length - 1, -1, -1];
-         for (;; cD += ED, mD += ED) {
-           if (cD == kD || mD == TD) return aD;
-           let vD = this.children[cD],
-             nD = DD.children[mD];
-           if (vD != nD) return aD + vD.scanIdentical(nD, ED);
-           aD += vD.length + 1
+         const {
+           doc: HU
+         } = UU.state, sU = HU.line(Math.min(Math.max(cU.line, 1), HU.lines)), hU = sU.from + Math.min(null !== (EU = cU.column) && void 0 !== EU ? EU : 0, sU.length), DU = [XU.d.scrollIntoView(hU, {
+           y: "center"
+         }), ...dU ? [] : [dp.of(sU.from)]];
+         UU.dispatch({
+           selection: {
+             anchor: hU
+           },
+           effects: DU,
+           userEvent: null !== dU && void 0 !== dU && dU.placed ? "select" : void 0
+         }), !1 !== (null === dU || void 0 === dU ? void 0 : dU.focused) && UU.focus()
+       };
+       return (0, qU.c)("CodeEditorGoToLine", (pU => {
+         aU.current = pU, EU(UU.current)
+       })), (0, qU.c)("CodeEditorKeepEdits", (() => {
+ ... (18 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L308-L330` → after: `L489-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L489-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L489-L491) · [Before (L308-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L308-L330)

```diff
-       static from(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.reduce(((DD, ED) => DD + ED.length + 1), -1),
-           aD = 0;
-         for (let yD of DD) aD += yD.lines;
-         if (aD < 32) {
-           let aD = [];
-           for (let ED of DD) ED.flatten(aD);
-           return new jD(aD, ED)
-         }
-         let cD = Math.max(32, aD >> 5),
-           mD = cD << 1,
-           kD = cD >> 1,
-           TD = [],
-           vD = 0,
-           nD = -1,
-           sD = [];
- ... (7 more removed lines; see GitHub link above)
+     }
+     var vp = aU(5157),
+       Ap = aU(1609);
```

#### 18. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L332-L337` → after: `L493-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L493-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L493-L523) · [Before (L332-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L332-L337)

```diff
-         function uD() {
-           0 != vD && (TD.push(1 == sD.length ? sD[0] : VD.from(sD, nD)), nD = -1, vD = sD.length = 0)
-         }
-         for (let yD of DD) ID(yD);
-         return uD(), 1 == TD.length ? TD[0] : new VD(TD, ED)
-       }
+     function np(UU, pU) {
+       const {
+         t: aU
+       } = (0, Ap.J)();
+       (0, qU.c)("CodeEditorInsertText", (EU => {
+         let {
+           text: cU,
+           focus: XU
+         } = EU;
+         const dU = UU.current,
+           HU = null !== dU && void 0 !== dU && dU.dom.isConnected ? Xp(dU.state, cU) : null;
+         null !== dU && null !== HU ? (dU.dispatch(HU), XU && dU.focus(), setTimeout((() => {
+           dU.dom.isConnected && dU.dispatch({
+             effects: OU.of(null)
+           })
+         }), 1500)) : (0, vp.h)(cU).then((() => {
+ ... (15 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L341-L346` → after: `L528-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L528-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L528-L532) · [Before (L341-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L341-L346)

```diff
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let mD = 0, kD = 0, TD = !0; kD < DD.length && mD <= cD; kD++) {
-         let vD = DD[kD],
-           nD = mD + vD.length;
-         nD >= aD && (nD > cD && (vD = vD.slice(0, cD - mD)), mD < aD && (vD = vD.slice(aD - mD)), TD ? (ED[ED.length - 1] += vD, TD = !1) : ED.push(vD)), mD = nD + 1
+       var aU;
+       if ("ExportDeclaration" === UU.name) {
+         var EU;
+         const aU = null !== (EU = UU.getChild("FunctionDeclaration")) && void 0 !== EU ? EU : UU.getChild("VariableDeclaration");
+         return aU ? Kp(aU, pU) : []
```

#### 20. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L348` → after: `L534-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L534-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L534-L536) · [Before (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L348)

```diff
-       return ED
+       if ("FunctionDeclaration" === UU.name || "VariableDeclaration" === UU.name) return UU.getChildren("VariableDefinition");
+       const cU = "ExpressionStatement" === UU.name ? null === (aU = UU.getChild("AssignmentExpression")) || void 0 === aU ? void 0 : aU.firstChild : null;
+       return "VariableName" === (null === cU || void 0 === cU ? void 0 : cU.name) ? [cU] : "MemberExpression" === (null === cU || void 0 === cU ? void 0 : cU.name) && "globalThis." === pU(cU.from, cU.from + 11) && cU.lastChild ? [cU.lastChild] : []
```

#### 21. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L352-L380` → after: `L540-L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L540-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L540-L548) · [Before (L352-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L352-L380)

```diff
-       return eD(DD, [""], ED, aD)
-     }
-     FD.empty = new jD([""], 0);
-     class WD {
-       constructor(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = ED, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [DD], this.offsets = [ED > 0 ? 1 : (DD instanceof jD ? DD.text.length : DD.children.length) << 1]
-       }
-       nextInner(DD, ED) {
-         for (this.done = this.lineBreak = !1;;) {
-           let aD = this.nodes.length - 1,
-             cD = this.nodes[aD],
-             mD = this.offsets[aD],
-             kD = mD >> 1,
-             TD = cD instanceof jD ? cD.text.length : cD.children.length;
-           if (kD == (ED > 0 ? TD : 0)) {
- ... (13 more removed lines; see GitHub link above)
+       const EU = new Map;
+       for (let cU = UU.topNode.firstChild; null !== cU; cU = cU.nextSibling)
+         for (const UU of Kp(cU, pU)) {
+           const XU = pU(UU.from, UU.to);
+           aU.has(XU) && (EU.delete(XU), EU.set(XU, {
+             callback: XU,
+             from: cU.from,
+             to: cU.to
+           }))
```

#### 22. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L382-L386` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L550) · [Before (L382-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L382-L386)

```diff
-       }
-       next() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return DD < 0 && (this.nextInner(-DD, -this.dir), DD = this.value.length), this.nextInner(DD, this.dir)
-       }
+       return [...EU.values()]
```

#### 23. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L388-L396` → after: `L552-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L552-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L552-L557) · [Before (L388-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L388-L396)

```diff
-     class wD {
-       constructor(DD, ED, aD) {
-         this.value = "", this.done = !1, this.cursor = new WD(DD, ED > aD ? -1 : 1), this.pos = ED > aD ? DD.length : 0, this.from = Math.min(ED, aD), this.to = Math.max(ED, aD)
-       }
-       nextInner(DD, ED) {
-         if (ED < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         DD += Math.max(0, ED < 0 ? this.pos - this.to : this.from - this.pos);
-         let aD = ED < 0 ? this.pos - this.from : this.to - this.pos;
-         DD > aD && (DD = aD), aD -= DD;
+     var bp = aU(43507);
+     const Cp = 3e3;
+ 
+     function rp(UU, pU) {
+       const aU = Math.max(1, UU.windowMs / 1e3);
+       return UU.callbacks.filter((UU => {
```

#### 24. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L398-L408` → after: `L559-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L559-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L559-L584) · [Before (L398-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L398-L408)

```diff
-           value: cD
-         } = this.cursor.next(DD);
-         return this.pos += (cD.length + DD) * ED, this.value = cD.length <= aD ? cD : ED < 0 ? cD.slice(cD.length - aD) : cD.slice(0, aD), this.done = !this.value, this
-       }
-       next() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return DD < 0 ? DD = Math.max(DD, this.from - this.pos) : DD > 0 && (DD = Math.min(DD, this.to - this.pos)), this.nextInner(DD, this.cursor.dir)
-       }
-       get lineBreak() {
-         return this.cursor.lineBreak && "" != this.value
-       }
+           callback: pU
+         } = UU;
+         return pU !== bp.j
+       })).map((UU => {
+         let {
+           callback: EU,
+           runs: cU,
+           recentRuns: XU,
+           errors: dU,
+           ms: HU,
+           lastRanAt: sU
+         } = UU;
+         const hU = null === sU ? null : Math.max(0, pU - sU),
+           DU = XU / aU;
+         let vU = "waiting";
+         return null !== hU && (vU = DU > 1 ? "running" : "ran"), {
+ ... (10 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L410-L425` → after: `L586-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L586-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L586-L588) · [Before (L410-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L410-L425)

```diff
-     class MD {
-       constructor(DD) {
-         this.inner = DD, this.afterBreak = !0, this.value = "", this.done = !1
-       }
-       next() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           {
-             done: ED,
-             lineBreak: aD,
-             value: cD
-           } = this.inner.next(DD);
-         return ED && this.afterBreak ? (this.value = "", this.afterBreak = !1) : ED ? (this.done = !0, this.value = "") : aD ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = cD, this.afterBreak = !1), this
-       }
-       get lineBreak() {
-         return !1
-       }
+ 
+     function Tp(UU) {
+       return UU >= 10 ? 5 * Math.round(UU / 5) : Math.max(1, Math.round(UU))
```

#### 26. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L427-L437` → after: `L590-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L590-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L590-L602) · [Before (L427-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L427-L437)

```diff
-     "undefined" != typeof Symbol && (FD.prototype[Symbol.iterator] = function() {
-       return this.iter()
-     }, WD.prototype[Symbol.iterator] = wD.prototype[Symbol.iterator] = MD.prototype[Symbol.iterator] = function() {
-       return this
-     });
-     class AD {
-       constructor(DD, ED, aD, cD) {
-         this.from = DD, this.to = ED, this.number = aD, this.text = cD
-       }
-       get length() {
-         return this.to - this.from
+ 
+     function fp(UU) {
+       return UU < 10 ? Math.round(10 * UU) / 10 : UU < 1e3 ? Math.round(UU) : 100 * Math.round(UU / 100)
+     }
+ 
+     function Wp(UU) {
+       const pU = Math.floor(UU / 1e3);
+       return pU < 60 ? {
+         unit: "s",
+         count: pU
+       } : {
+         unit: "min",
+         count: Math.floor(pU / 60)
```

#### 27. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L441-L442` → after: `L608-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L608-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L608-L613) · [Before (L441-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L441-L442)

```diff
-     function PD(DD, ED, aD) {
-       return [ED = Math.max(0, Math.min(DD.length, ED)), Math.max(ED, Math.min(DD.length, aD))]
+     function Rp(UU, pU) {
+       return (0, Ap.G)(lp.f.get().getCurrentLanguageCode(), UU, pU)
+     }
+ 
+     function Fp() {
+       return lp.f.get().getCurrentLanguageCode() === lp.c.ENGLISH ? qp.s : new Map
```

#### 28. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L446` → after: `L617-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L617-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L617-L627) · [Before (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L446)

```diff
-       return nD(DD, ED, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+       let {
+         agoMs: aU
+       } = UU;
+       if (null === aU || aU < 1e3) return pU("codeEditorWhatRan:justNow");
+       const {
+         unit: EU,
+         count: cU
+       } = Wp(aU);
+       return pU("s" === EU ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
+         count: String(cU)
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L450-L456` → after: `L631-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L631-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L631-L648) · [Before (L450-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L450-L456)

```diff
-       let aD = DD.charCodeAt(ED);
-       if (!((cD = aD) >= 55296 && cD < 56320) || ED + 1 == DD.length) return aD;
-       var cD;
-       let mD = DD.charCodeAt(ED + 1);
-       return function(DD) {
-         return DD >= 56320 && DD < 57344
-       }(mD) ? mD - 56320 + (aD - 55296 << 10) + 65536 : aD
+       let {
+         errors: aU
+       } = UU;
+       return 1 === aU ? pU("codeEditorConsole:activityErrorsOne") : pU("codeEditorConsole:activityErrors", {
+         count: String(aU)
+       })
+     }
+ 
+     function Zp(UU, pU) {
+       let {
+         ms: aU
+       } = UU;
+       const EU = fp(aU);
+       return EU < 1e3 ? pU("codeEditorWhatRan:msTotal", {
+         ms: String(EU)
+       }) : pU("codeEditorWhatRan:secondsTotal", {
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L460` → after: `L687-L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L687-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L687-L700) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L460)

```diff
-       return DD <= 65535 ? String.fromCharCode(DD) : (DD -= 65536, String.fromCharCode(55296 + (DD >> 10), 56320 + (1023 & DD)))
+       var pU;
+       return JSON.stringify(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.map((UU => {
+         let {
+           callback: pU,
+           state: aU,
+           runs: EU,
+           errors: cU,
+           ms: XU,
+           fresh: dU,
+           perSecond: HU,
+           agoMs: sU
+         } = UU;
+         return [pU, aU, EU, cU, fp(XU), dU, Tp(HU), null === sU ? null : Wp(sU)]
+       }))) && void 0 !== pU ? pU : null)
```

#### 31. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L464` → after: `L704-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L704-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L704-L713) · [Before (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L464)

```diff
-       return DD < 65536 ? 1 : 2
+       var pU;
+       let {
+         source: aU,
+         now: EU
+       } = UU;
+       const {
+         activity: cU,
+         runs: XU
+       } = aU.getState();
+       return null === cU || "notStarted" === (null === (pU = (0, Mp.h)(XU)) || void 0 === pU ? void 0 : pU.verdict) ? null : rp(cU, EU())
```

#### 32. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L466-L533` → after: `L715-L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L715-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L715-L723) · [Before (L466-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L466-L533)

```diff
-     const HD = /\r\n?|\n/;
-     var QD = function(DD) {
-       return DD[DD.Simple = 0] = "Simple", DD[DD.TrackDel = 1] = "TrackDel", DD[DD.TrackBefore = 2] = "TrackBefore", DD[DD.TrackAfter = 3] = "TrackAfter", DD
-     }(QD || (QD = {}));
-     class rD {
-       constructor(DD) {
-         this.sections = DD
-       }
-       get length() {
-         let DD = 0;
-         for (let ED = 0; ED < this.sections.length; ED += 2) DD += this.sections[ED];
-         return DD
-       }
-       get newLength() {
-         let DD = 0;
-         for (let ED = 0; ED < this.sections.length; ED += 2) {
- ... (52 more removed lines; see GitHub link above)
+ 
+     function ip(UU) {
+       return ZU.o.fromClass(class {
+         constructor(pU) {
+           this.view = pU, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Gp(pU.state.field(Lp)), this.unsubscribe = UU.source.subscribe((() => {
+             this.refresh()
+           })), this.clock = window.setInterval((() => {
+             this.refresh()
+           }), Bp)
```

#### 33. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L535-L543` → after: `L725-L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L725-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L725-L732) · [Before (L535-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L535-L543)

```diff
-         if (DD > cD) throw new RangeError(`Position ${DD} is out of range for changeset of length ${cD}`);
-         return mD
-       }
-       touchesRange(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
-         for (let aD = 0, cD = 0; aD < this.sections.length && cD <= ED;) {
-           let mD = cD + this.sections[aD++];
-           if (this.sections[aD++] >= 0 && cD <= ED && mD >= DD) return !(cD < DD && mD > ED) || "cover";
-           cD = mD
+         refresh() {
+           let pU = Sp(UU);
+           const aU = this.view.state.field(Lp);
+           null === pU && null !== aU ? (this.clearedAt ??= UU.now(), UU.now() - this.clearedAt < Yp && (pU = aU)) : this.clearedAt = null;
+           const EU = Gp(pU);
+           EU !== this.shown && (this.shown = EU, this.view.dispatch({
+             effects: Np.of(pU)
+           }))
```

#### 34. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L545-L552` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L734-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L734-L735) · [Before (L545-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L545-L552)

```diff
-         return !1
-       }
-       toString() {
-         let DD = "";
-         for (let ED = 0; ED < this.sections.length;) {
-           let aD = this.sections[ED++],
-             cD = this.sections[ED++];
-           DD += (DD ? " " : "") + aD + (cD >= 0 ? ":" + cD : "")
+         destroy() {
+           this.unsubscribe(), window.clearInterval(this.clock)
```

#### 35. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L554-L565` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L737) · [Before (L554-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L554-L565)

```diff
-         return DD
-       }
-       toJSON() {
-         return this.sections
-       }
-       static fromJSON(DD) {
-         if (!Array.isArray(DD) || DD.length % 2 || DD.some((DD => "number" != typeof DD))) throw new RangeError("Invalid JSON representation of ChangeDesc");
-         return new rD(DD)
-       }
-       static create(DD) {
-         return new rD(DD)
-       }
+       })
```

#### 36. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L567` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L739) · [Before (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L567)

```diff
-     class qD extends rD {
+     class jp extends ZU.r {
```

#### 37. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L569-L631` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L741) · [Before (L569-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L569-L631)

```diff
-         super(DD), this.inserted = ED
-       }
-       apply(DD) {
-         if (this.length != DD.length) throw new RangeError("Applying change set to a document with the wrong length");
-         return RD(this, ((ED, aD, cD, mD, kD) => DD = DD.replace(cD, cD + (aD - ED), kD)), !1), DD
-       }
-       mapDesc(DD) {
-         return XD(this, DD, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
-       }
-       invert(DD) {
-         let ED = this.sections.slice(),
-           aD = [];
-         for (let cD = 0, mD = 0; cD < ED.length; cD += 2) {
-           let kD = ED[cD],
-             TD = ED[cD + 1];
-           if (TD >= 0) {
- ... (47 more removed lines; see GitHub link above)
+         super(), this.text = UU, this.className = pU
```

#### 38. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L633-L640` → after: `L743-L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L743-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L743-L744) · [Before (L633-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L633-L640)

```diff
-       toJSON() {
-         let DD = [];
-         for (let ED = 0; ED < this.sections.length; ED += 2) {
-           let aD = this.sections[ED],
-             cD = this.sections[ED + 1];
-           cD < 0 ? DD.push(aD) : 0 == cD ? DD.push([aD]) : DD.push([aD].concat(this.inserted[ED >> 1].toJSON()))
-         }
-         return DD
+       eq(UU) {
+         return UU.text === this.text && UU.className === this.className
```

#### 39. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L642-L672` → after: `L746-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L746-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L746-L748) · [Before (L642-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L642-L672)

```diff
-       static of (DD, ED, aD) {
-         let cD = [],
-           mD = [],
-           kD = 0,
-           TD = null;
- 
-         function vD() {
-           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !cD.length) return;
-           kD < ED && BD(cD, ED - kD, -1);
-           let DD = new qD(cD, mD);
-           TD = TD ? TD.compose(DD.map(TD)) : DD, cD = [], mD = [], kD = 0
-         }
-         return function DD(nD) {
-           if (Array.isArray(nD))
-             for (let ED of nD) DD(ED);
-           else if (nD instanceof qD) {
- ... (15 more removed lines; see GitHub link above)
+       toDOM() {
+         const UU = document.createElement("span");
+         return UU.className = this.className, UU.textContent = this.text, UU
```

#### 40. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L674-L675` → after: `L750-L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L750-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L750-L753) · [Before (L674-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L674-L675)

```diff
-       static empty(DD) {
-         return new qD(DD ? [DD, -1] : [], [])
+     }
+     class ep extends ZU.r {
+       constructor(UU, pU) {
+         super(), this.title = UU, this.text = pU
```

#### 41. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L677-L693` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L755-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L755-L756) · [Before (L677-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L677-L693)

```diff
-       static fromJSON(DD) {
-         if (!Array.isArray(DD)) throw new RangeError("Invalid JSON representation of ChangeSet");
-         let ED = [],
-           aD = [];
-         for (let cD = 0; cD < DD.length; cD++) {
-           let mD = DD[cD];
-           if ("number" == typeof mD) ED.push(mD, -1);
-           else {
-             if (!Array.isArray(mD) || "number" != typeof mD[0] || mD.some(((DD, ED) => ED && "string" != typeof DD))) throw new RangeError("Invalid JSON representation of ChangeSet");
-             if (1 == mD.length) ED.push(mD[0], 0);
-             else {
-               for (; aD.length < cD;) aD.push(FD.empty);
-               aD[cD] = FD.of(mD.slice(1)), ED.push(mD[0], aD[cD].length)
-             }
-           }
-         }
- ... (1 more removed lines; see GitHub link above)
+       eq(UU) {
+         return UU.title === this.title && UU.text === this.text
```

#### 42. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L695-L696` → after: `L758-L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L758-L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L758-L762) · [Before (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L695-L696)

```diff
-       static createSet(DD, ED) {
-         return new qD(DD, ED)
+       toDOM() {
+         const UU = document.createElement("div");
+         UU.className = "WhatRanWaitingBox";
+         const pU = document.createElement("strong");
+         return pU.textContent = this.title, UU.append(pU, ` ${this.text}`), UU
```

#### 43. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L700-L714` → after: `L766-L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L766-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L766-L772) · [Before (L700-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L700-L714)

```diff
-     function BD(DD, ED, aD) {
-       let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == ED && aD <= 0) return;
-       let mD = DD.length - 2;
-       mD >= 0 && aD <= 0 && aD == DD[mD + 1] ? DD[mD] += ED : mD >= 0 && 0 == ED && 0 == DD[mD] ? DD[mD + 1] += aD : cD ? (DD[mD] += ED, DD[mD + 1] += aD) : DD.push(ED, aD)
-     }
- 
-     function JD(DD, ED, aD) {
-       if (0 == aD.length) return;
-       let cD = ED.length - 2 >> 1;
-       if (cD < DD.length) DD[DD.length - 1] = DD[DD.length - 1].append(aD);
-       else {
-         for (; DD.length < cD;) DD.push(FD.empty);
-         DD.push(aD)
-       }
+     function Qp(UU) {
+       let {
+         state: pU,
+         fresh: aU,
+         errors: EU
+       } = UU;
+       return `WhatRan-${pU}${aU?" WhatRanFresh":""}${EU>0?" WhatRanErrors":""}`
```

#### 44. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L717-L728` → after: `L775-L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L775-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L775-L810) · [Before (L717-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L717-L728)

```diff
-     function RD(DD, ED, aD) {
-       let cD = DD.inserted;
-       for (let mD = 0, kD = 0, TD = 0; TD < DD.sections.length;) {
-         let vD = DD.sections[TD++],
-           nD = DD.sections[TD++];
-         if (nD < 0) mD += vD, kD += vD;
-         else {
-           let sD = mD,
-             ID = kD,
-             uD = FD.empty;
-           for (; sD += vD, ID += nD, nD && cD && (uD = uD.append(cD[TD - 2 >> 1])), !(aD || TD == DD.sections.length || DD.sections[TD + 1] < 0);) vD = DD.sections[TD++], nD = DD.sections[TD++];
-           ED(mD, sD, kD, ID, uD), mD = sD, kD = ID
+     function tp(UU, pU) {
+       let {
+         translate: aU,
+         plainWords: EU
+       } = pU;
+       const cU = UU.field(Lp);
+       if (null === cU) return ZU.b.none;
+       const XU = new Map(cU.map((UU => [UU.callback, UU]))),
+         dU = (pU, aU) => UU.sliceDoc(pU, aU),
+         HU = EU(),
+         sU = [];
+       for (const {
+           callback: hU,
+           from: DU,
+           to: vU
+         }
+ ... (20 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L733-L795` → after: `L816-L900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L816-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L816-L900) · [Before (L733-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L733-L795)

```diff
-     function XD(DD, ED, aD) {
-       let cD = [],
-         mD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         kD = new LD(DD),
-         TD = new LD(ED),
-         vD = 0;
-       for (let nD = -1;;) {
-         if (++vD > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (kD.done && TD.len || TD.done && kD.len) throw new Error("Mismatched change set lengths");
-         if (-1 == kD.ins && -1 == TD.ins) {
-           let DD = Math.min(kD.len, TD.len);
-           BD(cD, DD, -1), kD.forward(DD), TD.forward(DD)
-         } else if (TD.ins >= 0 && (kD.ins < 0 || nD == kD.i || 0 == kD.off && (TD.len < kD.len || TD.len == kD.len && !aD))) {
-           let DD = TD.len;
-           for (BD(cD, TD.ins, -1); DD;) {
-             if (++vD > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
- ... (47 more removed lines; see GitHub link above)
+     function Jp(UU) {
+       return IU.P.define({
+         create: pU => tp(pU, UU),
+         update: (pU, aU) => aU.state.field(Lp) !== aU.startState.field(Lp, !1) || aU.docChanged || (0, iU.hb)(aU.state) !== (0, iU.hb)(aU.startState) ? tp(aU.state, UU) : pU,
+         provide: UU => ZU.i.Gc.from(UU)
+       })
+     }
+     var yp = aU(55748);
+     const kp = "#e45649",
+       op = "#383a42",
+       gp = "#696c77",
+       mp = "#986801",
+       wp = "#e5e5e6",
+       Op = "#fafafa",
+       Ua = "#eaeaeb",
+       pa = "#526fff",
+ ... (69 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L923-L938` → after: `L903-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L903-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L903-L965) · [Before (L923-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L923-L938)

```diff
-       }
-       static fromJSON(DD) {
-         if (!DD || !Array.isArray(DD.zy) || "number" != typeof DD.main || DD.main >= DD.zy.length) throw new RangeError("Invalid JSON representation for EditorSelection");
-         return new iD(DD.zy.map((DD => xD.fromJSON(DD))), DD.main)
-       }
-       static single(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
-         return new iD([iD.range(DD, ED)], 0)
-       }
-       static create(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (0 == DD.length) throw new RangeError("A selection needs at least one range");
-         for (let aD = 0, cD = 0; cD < DD.length; cD++) {
-           let mD = DD[cD];
-           if (mD.empty ? mD.from <= aD : mD.from < aD) return iD.normalized(DD.slice(), ED);
-           aD = mD.to
+       }, {
+         dark: !1
+       }),
+       Ea = iU.c.define([{
+         tag: yp.o.keyword,
+         color: "#a626a4"
+       }, {
+         tag: [yp.o.name, yp.o.deleted, yp.o.character, yp.o.propertyName, yp.o.macroName],
+         color: kp
+       }, {
+         tag: [yp.o.function(yp.o.variableName), yp.o.labelName],
+         color: "#4078f2"
+       }, {
+         tag: [yp.o.color, yp.o.constant(yp.o.name), yp.o.standard(yp.o.name)],
+         color: mp
+       }, {
+ ... (47 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L940-L962` → after: `L967-L1014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L967-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L967-L1014) · [Before (L940-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L940-L962)

```diff
-         return new iD(DD, ED)
-       }
-       static cursor(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           aD = arguments.length > 2 ? arguments[2] : void 0,
-           cD = arguments.length > 3 ? arguments[3] : void 0;
-         return xD.create(DD, DD, (0 == ED ? 0 : ED < 0 ? 8 : 16) | (null == aD ? 7 : Math.min(6, aD)) | (null !== cD && void 0 !== cD ? cD : 16777215) << 6)
-       }
-       static range(DD, ED, aD, cD, mD) {
-         let kD = (null !== aD && void 0 !== aD ? aD : 16777215) << 6 | (null == cD ? 7 : Math.min(6, cD));
-         return mD || DD == ED || (mD = ED < DD ? 1 : -1), ED < DD ? xD.create(ED, DD, 48 | kD) : xD.create(DD, ED, (mD ? mD < 0 ? 8 : 16 : 0) | kD)
-       }
-       static normalized(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           aD = DD[ED];
-         DD.sort(((DD, ED) => DD.from - ED.from)), ED = DD.indexOf(aD);
- ... (7 more removed lines; see GitHub link above)
+       }),
+       ha = [{
+         action: "explain",
+         label: "Explain this"
+       }, {
+         action: "fix",
+         label: "Fix this"
+       }, {
+         action: "change",
+         label: "Change this\u2026"
+       }];
+ 
+     function Da(UU, pU, aU) {
+       const EU = UU.selection.main;
+       return EU.empty || UU.field(sa) || UU.sliceDoc(EU.from, EU.to).trim().length < 2 ? null : {
+         pos: EU.from,
+ ... (32 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L970-L986` → after: `L1028-L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1028-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1028-L1042) · [Before (L970-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L970-L986)

```diff
-       for (let aD of DD.zy)
-         if (aD.to > ED) throw new RangeError("Selection points outside of document")
-     }
-     let fD = 0;
-     class lD {
-       constructor(DD, ED, aD, cD, mD) {
-         this.combine = DD, this.compareInput = ED, this.compare = aD, this.isStatic = cD, this.id = fD++, this.default = DD([]), this.extensions = "function" == typeof mD ? mD(this) : mD
-       }
-       get reader() {
-         return this
-       }
-       static define() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         return new lD(DD.combine || (DD => DD), DD.compareInput || ((DD, ED) => DD === ED), DD.compare || (DD.combine ? (DD, ED) => DD === ED : hD), !!DD.static, DD.enables)
-       }
-       of(DD) {
- ... (1 more removed lines; see GitHub link above)
+       const aU = UU[pU];
+       let EU = "",
+         cU = !1,
+         XU = pU + 1;
+       for (; XU < UU.length && UU[XU] !== aU && ("`" === aU || "\n" !== UU[XU]);)
+         if ("\\" !== UU[XU]) "`" === aU && "$" === UU[XU] && "{" === UU[XU + 1] && (cU = !0), cU || (EU += UU[XU]), XU++;
+         else {
+           var dU;
+           const pU = null !== (dU = UU[XU + 1]) && void 0 !== dU ? dU : "";
+           var HU;
+           cU || (EU += null !== (HU = na[pU]) && void 0 !== HU ? HU : pU), XU += 2
+         } return {
+         end: XU + 1,
+         text: EU,
+         dynamic: cU
```

#### 49. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L988-L990` → after: `L1044-L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1044-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1044-L1084) · [Before (L988-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L988-L990)

```diff
-       compute(DD, ED) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new YD(DD, this, 1, ED)
+     }
+ 
+     function Ka(UU) {
+       const pU = [],
+         aU = new Map,
+         EU = [];
+       let cU = 1,
+         XU = 0;
+       for (; XU < UU.length;) {
+         const HU = UU[XU];
+         if ("\n" === HU) cU++, XU++;
+         else if ("/" === HU && "/" === UU[XU + 1]) XU = UU.indexOf("\n", XU), XU = -1 === XU ? UU.length : XU;
+         else if ("/" === HU && "*" === UU[XU + 1]) {
+           const pU = UU.indexOf("*/", XU + 2),
+             aU = -1 === pU ? UU.length : pU + 2;
+           cU += UU.slice(XU, aU).split("\n").length - 1, XU = aU
+ ... (25 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L992-L994` → after: `L1086-L1089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1086-L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1086-L1089) · [Before (L992-L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L992-L994)

```diff
-       computeN(DD, ED) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new YD(DD, this, 2, ED)
+       return {
+         code: UU,
+         logCalls: pU,
+         closingBrace: aU
```

#### 51. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L996-L997` → after: `L1091-L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1091-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1091-L1104) · [Before (L996-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L996-L997)

```diff
-       from(DD, ED) {
-         return ED || (ED = DD => DD), this.compute([DD], (aD => ED(aD.field(DD))))
+     }
+ 
+     function Va(UU, pU) {
+       const aU = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${EU=pU,EU.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
+       var EU;
+       const cU = [...UU.matchAll(aU)];
+       if (1 !== cU.length) return;
+       const {
+         index: XU
+       } = cU[0];
+       return {
+         line: UU.slice(0, XU).split("\n").length,
+         index: XU,
+         end: XU + cU[0][0].length
```

#### 52. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1002` → after: `L1109-L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1109-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1109-L1110) · [Before (L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1002)

```diff
-       return DD == ED || DD.length == ED.length && DD.every(((DD, aD) => DD === ED[aD]))
+       var aU;
+       return null === (aU = Va(UU, pU)) || void 0 === aU ? void 0 : aU.line
```

#### 53. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1004-L1035` → after: `L1112-L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1112-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1112-L1121) · [Before (L1004-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1004-L1035)

```diff
-     class YD {
-       constructor(DD, ED, aD, cD) {
-         this.dependencies = DD, this.facet = ED, this.type = aD, this.value = cD, this.id = fD++
-       }
-       dynamicSlot(DD) {
-         var ED;
-         let aD = this.value,
-           cD = this.facet.compareInput,
-           mD = this.id,
-           kD = DD[mD] >> 1,
-           TD = 2 == this.type,
-           vD = !1,
-           nD = !1,
-           sD = [];
-         for (let ID of this.dependencies) "doc" == ID ? vD = !0 : "selection" == ID ? nD = !0 : 0 == (1 & (null !== (ED = DD[ID.id]) && void 0 !== ED ? ED : 1)) && sD.push(DD[ID.id]);
-         return {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function Ca(UU, pU) {
+       const aU = Va(UU.code, pU);
+       if (!aU) return;
+       const EU = UU.code.indexOf("\n", UU.code.indexOf("\n", aU.end) + 1),
+         cU = -1 === EU ? UU.code.length : EU;
+       for (const [XU, dU] of UU.closingBrace)
+         if (XU >= aU.end && XU < cU) return {
+           from: XU,
+           to: dU
```

#### 54. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1040-L1044` → after: `L1125-L1149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1125-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1125-L1149) · [Before (L1040-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1040-L1044)

```diff
-     function UD(DD, ED, aD) {
-       if (DD.length != ED.length) return !1;
-       for (let cD = 0; cD < DD.length; cD++)
-         if (!aD(DD[cD], ED[cD])) return !1;
-       return !0
+     function ra(UU, pU, aU, EU) {
+       const cU = new Map;
+       for (const dU of new Set([...EU, aU])) {
+         const pU = Ca(UU, dU);
+         pU && cU.set(dU, pU)
+       }
+       if (aU !== bp.j && !cU.has(aU)) return;
+       const XU = UU.logCalls.filter((UU => {
+         if (null !== UU.literal && !pU.startsWith(`"${UU.literal}`)) return !1;
+         for (const [pU, EU] of cU)
+           if (pU !== aU && UU.pos > EU.from && UU.pos < EU.to) return !1;
+         return !0
+       }));
+       return 1 === XU.length ? XU[0].line : void 0
+     }
+ 
+ ... (9 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1048-L1050` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1153) · [Before (L1048-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1048-L1050)

```diff
-       let aD = !1;
-       for (let cD of ED) 1 & sE(DD, cD) && (aD = !0);
-       return aD
+       return "notStarted" === UU.kind || "notStarted" !== (null === pU || void 0 === pU ? void 0 : pU.verdict) && ("error" === UU.kind || "log" === UU.kind)
```

#### 56. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1054-L1068` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1157) · [Before (L1054-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1054-L1068)

```diff
-       let cD = aD.map((ED => DD[ED.id])),
-         mD = aD.map((DD => DD.type)),
-         kD = cD.filter((DD => !(1 & DD))),
-         TD = DD[ED.id] >> 1;
- 
-       function vD(DD) {
-         let aD = [];
-         for (let ED = 0; ED < cD.length; ED++) {
-           let kD = IE(DD, cD[ED]);
-           if (2 == mD[ED])
-             for (let DD of kD) aD.push(DD);
-           else aD.push(kD)
-         }
-         return ED.combine(aD)
-       }
+       const EU = (0, bp.q)(UU.kind);
```

#### 57. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1070-L1086` → after: `L1159-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1159-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1159-L1170) · [Before (L1070-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1070-L1086)

```diff
-         create(DD) {
-           for (let ED of cD) sE(DD, ED);
-           return DD.values[TD] = vD(DD), 1
-         },
-         update(DD, aD) {
-           if (!pD(DD, kD)) return 0;
-           let cD = vD(DD);
-           return ED.compare(cD, DD.values[TD]) ? 0 : (DD.values[TD] = cD, 1)
-         },
-         reconfigure(DD, mD) {
-           let kD = pD(DD, cD),
-             nD = mD.config.facets[ED.id],
-             sD = mD.facet(ED);
-           if (nD && !kD && hD(aD, nD)) return DD.values[TD] = sD, 0;
-           let ID = vD(DD);
-           return ED.compare(ID, sD) ? (DD.values[TD] = sD, 0) : (DD.values[TD] = ID, 1)
- ... (1 more removed lines; see GitHub link above)
+         line: pU,
+         kind: EU ? "error" : "log",
+         anchor: aU,
+         ...void 0 !== UU.callback ? {
+           callback: UU.callback
+         } : {},
+         text: EU ? (0, va.b)(UU.text).text : UU.text,
+         raw: UU.text,
+         count: UU.count,
+         lastAt: UU.lastAt,
+         emptyValue: EU && /\b(?:undefined|null)\b/.test(UU.text),
+         entryIds: [UU.id]
```

#### 58. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1089-L1102` → after: `L1173-L1184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1173-L1184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1173-L1184) · [Before (L1089-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1089-L1102)

```diff
-     const ZD = lD.define({
-       static: !0
-     });
-     class OD {
-       constructor(DD, ED, aD, cD, mD) {
-         this.id = DD, this.createF = ED, this.updateF = aD, this.compareF = cD, this.spec = mD, this.provides = void 0
-       }
-       static define(DD) {
-         let ED = new OD(fD++, DD.create, DD.update, DD.compare || ((DD, ED) => DD === ED), DD);
-         return DD.provide && (ED.provides = DD.provide(ED)), ED
-       }
-       create(DD) {
-         let ED = DD.facet(ZD).find((DD => DD.field == this));
-         return ((null === ED || void 0 === ED ? void 0 : ED.create) || this.createF)(DD)
+ 
+     function la(UU) {
+       return ("error" === UU.kind ? 2 : 0) + ("line" === UU.anchor ? 1 : 0)
+     }
+ 
+     function Ra(UU, pU) {
+       const [aU, EU] = la(pU) > la(UU) || la(pU) === la(UU) && pU.lastAt >= UU.lastAt ? [pU, UU] : [UU, pU];
+       return {
+         ...aU,
+         count: aU.kind === EU.kind ? aU.count + EU.count : aU.count,
+         lastAt: Math.max(aU.lastAt, EU.lastAt),
+         entryIds: [...aU.entryIds, ...EU.entryIds]
```

#### 59. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1104-L1117` → after: `L1186-L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1186-L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1186-L1202) · [Before (L1104-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1104-L1117)

```diff
-       slot(DD) {
-         let ED = DD[this.id] >> 1;
-         return {
-           create: DD => (DD.values[ED] = this.create(DD), 1),
-           update: (DD, aD) => {
-             let cD = DD.values[ED],
-               mD = this.updateF(cD, aD);
-             return this.compareF(cD, mD) ? 0 : (DD.values[ED] = mD, 1)
-           },
-           reconfigure: (DD, aD) => {
-             let cD, mD = DD.facet(ZD),
-               kD = aD.facet(ZD);
-             return (cD = mD.find((DD => DD.field == this))) && cD != kD.find((DD => DD.field == this)) ? (DD.values[ED] = cD.create(DD), 1) : null != aD.config.address[this.id] ? (DD.values[ED] = aD.field(this), 0) : (DD.values[ED] = this.create(DD), 1)
-           }
+     }
+ 
+     function Fa(UU, pU, aU, EU) {
+       var cU;
+       const XU = UU.runs.at(-1),
+         dU = null !== (cU = null === XU || void 0 === XU ? void 0 : XU.callbacks) && void 0 !== cU ? cU : [],
+         HU = new Map,
+         sU = UU => {
+           const pU = HU.get(UU.line);
+           HU.set(UU.line, pU ? Ra(pU, UU) : UU)
+         };
+       let hU;
+       for (const DU of fa(UU)) {
+         if (!Wa(DU, XU) || !((0, bp.q)(DU.kind) ? EU.errors : EU.logs)) continue;
+         if (DU.location) {
+           DU.location.path === pU && sU(qa(DU, DU.location.line, "line"));
+ ... (1 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1120-L1128` → after: `L1215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1215) · [Before (L1120-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1120-L1128)

```diff
-       init(DD) {
-         return [this, ZD.of({
-           field: this,
-           create: DD
-         })]
-       }
-       get extension() {
-         return this
-       }
+       return [...HU.values()].sort(((UU, pU) => UU.line - pU.line))
```

#### 61. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1136-L1148` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1219) · [Before (L1136-L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1136-L1148)

```diff
-       return ED => new kE(ED, DD)
-     }
-     const mE = {
-       highest: cE(0),
-       high: cE(aE),
-       default: cE(EE),
-       low: cE(DE),
-       lowest: cE(dD)
-     };
-     class kE {
-       constructor(DD, ED) {
-         this.inner = DD, this.prec = ED
-       }
+       return "log" === UU.kind ? UU.text : (0, va.b)(UU.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
```

#### 62. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1150-L1162` → after: `L1221-L1223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1221-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1221-L1223) · [Before (L1150-L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1150-L1162)

```diff
-     class TE {
-       of(DD) {
-         return new vE(this, DD)
-       }
-       reconfigure(DD) {
-         return TE.reconfigure.of({
-           compartment: this,
-           extension: DD
-         })
-       }
-       get(DD) {
-         return DD.config.compartments.get(this)
-       }
+ 
+     function Ia(UU) {
+       return "log" === UU.kind ? "whereLog" : "callback" === UU.anchor ? "whereCallback" : UU.emptyValue ? "whereEmpty" : "whereLine"
```

#### 63. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1164-L1167` → after: `L1225-L1228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1225-L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1225-L1228) · [Before (L1164-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1164-L1167)

```diff
-     class vE {
-       constructor(DD, ED) {
-         this.compartment = DD, this.inner = ED
-       }
+ 
+     function Za(UU, pU, aU) {
+       const EU = UU.filter(pU).sort(((UU, pU) => la(pU) - la(UU) || UU.line - pU.line));
+       return new Set(EU.slice(0, aU))
```

#### 64. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1169-L1236` → after: `L1230-L1239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1230-L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1230-L1239) · [Before (L1169-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1169-L1236)

```diff
-     class nE {
-       constructor(DD, ED, aD, cD, mD, kD) {
-         for (this.base = DD, this.compartments = ED, this.dynamicSlots = aD, this.address = cD, this.staticValues = mD, this.facets = kD, this.statusTemplate = []; this.statusTemplate.length < aD.length;) this.statusTemplate.push(0)
-       }
-       staticFacet(DD) {
-         let ED = this.address[DD.id];
-         return null == ED ? DD.default : this.staticValues[ED >> 1]
-       }
-       static resolve(DD, ED, aD) {
-         let cD = [],
-           mD = Object.create(null),
-           kD = new Map;
-         for (let uD of function(DD, ED, aD) {
-             let cD = [
-                 [],
-                 [],
- ... (52 more removed lines; see GitHub link above)
+ 
+     function xa(UU, pU, aU) {
+       if (aU < 1 || aU > UU.lines) return null;
+       const {
+         from: EU,
+         to: cU
+       } = UU.line(aU);
+       return {
+         pos: pU.mapPos(EU, 1),
+         stale: !1 !== pU.touchesRange(EU, cU)
```

#### 65. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1241-L1248` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1244) · [Before (L1241-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1241-L1248)

```diff
-       if (1 & ED) return 2;
-       let aD = ED >> 1,
-         cD = DD.status[aD];
-       if (4 == cD) throw new Error("Cyclic dependency between fields and/or facets");
-       if (2 & cD) return cD;
-       DD.status[aD] = 4;
-       let mD = DD.computeSlot(DD, DD.config.dynamicSlots[aD]);
-       return DD.status[aD] = 2 | mD
+       return (0, Ap.G)(lp.f.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${UU}`, pU)
```

#### 66. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1251-L1280` → after: `L1247-L1249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1247-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1247-L1249) · [Before (L1251-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1251-L1280)

```diff
-     function IE(DD, ED) {
-       return 1 & ED ? DD.config.staticValues[ED >> 1] : DD.values[ED >> 1]
-     }
-     const uE = lD.define(),
-       yE = lD.define({
-         combine: DD => DD.some((DD => DD)),
-         static: !0
-       }),
-       SE = lD.define({
-         combine: DD => DD.length ? DD[0] : void 0,
-         static: !0
-       }),
-       CE = lD.define(),
-       FE = lD.define(),
-       jE = lD.define(),
-       VE = lD.define({
- ... (14 more removed lines; see GitHub link above)
+     function Ba(UU, pU, aU) {
+       const EU = document.createElement(UU);
+       return EU.className = pU, aU.appendChild(EU), EU
```

#### 67. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1284-L1288` → after: `L1253-L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1253-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1253-L1286) · [Before (L1284-L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1284-L1288)

```diff
-         this.map = DD
-       }
-       of(DD) {
-         return new wE(this, DD)
-       }
+         this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
+         const pU = Ba("div", "cm-codeNotePopoverHeader", this.dom);
+         this.title = Ba("strong", "cm-codeNotePopoverTitle", pU);
+         const aU = Ba("button", "cm-codeNotePopoverClose", pU);
+         aU.type = "button", aU.textContent = "\xd7", aU.setAttribute("aria-label", za("close")), aU.addEventListener("mousedown", (UU => {
+           UU.preventDefault()
+         })), aU.addEventListener("click", UU), this.value = Ba("pre", "cm-codeNotePopoverValue", this.dom), this.count = Ba("div", "cm-codeNotePopoverCount", this.dom), this.where = Ba("div", "cm-codeNotePopoverWhere", this.dom), this.stale = Ba("div", "cm-codeNotePopoverStale",  … [truncated]
+       }
+       show(UU) {
+         var pU;
+         const aU = "error" === UU.kind;
+         this.dom.classList.toggle("cm-codeNotePopoverError", aU), this.title.textContent = aU ? UU.text : za("logTitle"), this.value.hidden = aU, this.value.textContent = aU ? "" : UU.text, this.count.hidden = UU.count < 2, this.count.textContent = za(aU ? "happened" : "printed", … [truncated]
+           count: String(UU.count)
+         }), this.where.textContent = za(Ia(UU), {
+           callback: null !== (pU = UU.callback) && void 0 !== pU ? pU : ""
+         }), this.stale.hidden = !UU.stale, this.raw.hidden = !aU || UU.raw === UU.text, this.rawText.textContent = UU.raw
+ ... (18 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1290` → after: `L1288-L1301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1288-L1301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1288-L1301) · [Before (L1290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1290)

```diff
-     class wE {
+ 
+     function ja(UU) {
+       return JSON.stringify(UU.map((UU => {
+         let {
+           line: pU,
+           kind: aU,
+           anchor: EU,
+           count: cU,
+           text: XU
+         } = UU;
+         return [pU, aU, EU, cU, XU]
+       })))
+     }
+     class ea extends ZU.r {
```

#### 69. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1292-L1296` → after: `L1303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1303) · [Before (L1292-L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1292-L1296)

```diff
-         this.type = DD, this.value = ED
-       }
-       map(DD) {
-         let ED = this.type.map(this.value, DD);
-         return void 0 === ED ? void 0 : ED == this.value ? this : new wE(this.type, ED)
+         super(), this.note = UU, this.toggle = pU
```

#### 70. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1299-L1309` → after: `L1306-L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1306-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1306-L1317) · [Before (L1299-L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1299-L1309)

```diff
-         return this.type == DD
-       }
-       static define() {
-         return new WE((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (DD => DD))
-       }
-       static mapEffects(DD, ED) {
-         if (!DD.length) return DD;
-         let aD = [];
-         for (let cD of DD) {
-           let DD = cD.map(ED);
-           DD && aD.push(DD)
+         const [pU, aU] = [this.note, UU.note];
+         return pU.line === aU.line && pU.kind === aU.kind && pU.anchor === aU.anchor && pU.text === aU.text && pU.count === aU.count && pU.stale === aU.stale
+       }
+       toDOM() {
+         const {
+           note: UU
+         } = this, pU = document.createElement("span");
+         pU.className = `cm-codeNoteChip cm-codeNote-${UU.kind}`, pU.classList.toggle("cm-codeNoteSomewhere", "callback" === UU.anchor), pU.classList.toggle("cm-codeNoteStale", UU.stale), pU.setAttribute("role", "button"), pU.title = UU.text;
+         const aU = document.createElement("span");
+         if (aU.className = "cm-codeNoteChipText", aU.textContent = Pa(UU), pU.appendChild(aU), UU.count > 1) {
+           const aU = document.createElement("span");
+           aU.className = "cm-codeNoteChipCount", aU.textContent = `\xd7${UU.count}`, pU.appendChild(aU)
```

#### 71. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1311` → after: `L1319-L1323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1319-L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1319-L1323) · [Before (L1311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1311)

```diff
-         return aD
+         return pU.addEventListener("mousedown", (UU => {
+           UU.preventDefault()
+         })), pU.addEventListener("click", (() => {
+           this.toggle(UU.line)
+         })), pU
```

#### 72. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1314-L1339` → after: `L1326-L1328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1326-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1326-L1328) · [Before (L1314-L1339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1314-L1339)

```diff
-     wE.reconfigure = wE.define(), wE.appendConfig = wE.define();
-     class ME {
-       constructor(DD, ED, aD, cD, mD, kD) {
-         this.startState = DD, this.changes = ED, this.selection = aD, this.effects = cD, this.annotations = mD, this.scrollIntoView = kD, this._doc = null, this._state = null, aD && zD(aD, ED.newLength), mD.some((DD => DD.type == ME.time)) || (this.annotations = mD.concat(ME.time … [truncated]
-       }
-       static create(DD, ED, aD, cD, mD, kD) {
-         return new ME(DD, ED, aD, cD, mD, kD)
-       }
-       get newDoc() {
-         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
-       }
-       get newSelection() {
-         return this.selection || this.startState.selection.map(this.changes)
-       }
-       get state() {
-         return this._state || this.startState.applyTransaction(this), this._state
- ... (10 more removed lines; see GitHub link above)
+     class Qa extends ZU.l {
+       constructor(UU) {
+         super(), this.note = UU
```

#### 73. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1341-L1343` → after: `L1330-L1332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1330-L1332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1330-L1332) · [Before (L1341-L1343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1341-L1343)

```diff
-       isUserEvent(DD) {
-         let ED = this.annotation(ME.userEvent);
-         return !(!ED || !(ED == DD || ED.length > DD.length && ED.slice(0, DD.length) == DD && "." == ED[DD.length]))
+       eq(UU) {
+         var pU, aU, EU, cU, XU, dU;
+         return (null === (pU = this.note) || void 0 === pU ? void 0 : pU.kind) === (null === (aU = UU.note) || void 0 === aU ? void 0 : aU.kind) && (null === (EU = this.note) || void 0 === EU ? void 0 : EU.anchor) === (null === (cU = UU.note) || void 0 === cU ? void 0 : cU.anchor … [truncated]
```

#### 74. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1345-L1355` → after: `L1334-L1339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1334-L1339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1334-L1339) · [Before (L1345-L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1345-L1355)

```diff
-     }
- 
-     function AE(DD, ED) {
-       let aD = [];
-       for (let cD = 0, mD = 0;;) {
-         let kD, TD;
-         if (cD < DD.length && (mD == ED.length || ED[mD] >= DD[cD])) kD = DD[cD++], TD = DD[cD++];
-         else {
-           if (!(mD < ED.length)) return aD;
-           kD = ED[mD++], TD = ED[mD++]
-         }!aD.length || aD[aD.length - 1] < kD ? aD.push(kD, TD) : aD[aD.length - 1] < TD && (aD[aD.length - 1] = TD)
+       toDOM() {
+         const UU = document.createElement("span"),
+           {
+             note: pU
+           } = this;
+         return UU.className = pU ? `cm-codeNoteDot cm-codeNote-${pU.kind}` : "cm-codeNoteDot", UU.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === pU || void 0 === pU ? void 0 : pU.anchor)), UU.classList.toggle("cm-codeNoteStale", !0 === (null === pU || void 0 == … [truncated]
```

#### 75. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1361-L1381` → after: `L1345-L1421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1345-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1345-L1421) · [Before (L1361-L1381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1361-L1381)

```diff
-       let mD, kD, TD;
-       return aD ? (mD = ED.changes, kD = qD.empty(ED.changes.length), TD = DD.changes.compose(ED.changes)) : (mD = ED.changes.map(DD.changes), kD = DD.changes.mapDesc(ED.changes, !0), TD = DD.changes.compose(mD)), {
-         changes: TD,
-         selection: ED.selection ? ED.selection.map(kD) : null === (cD = DD.selection) || void 0 === cD ? void 0 : cD.map(mD),
-         effects: wE.mapEffects(DD.effects, mD).concat(wE.mapEffects(ED.effects, kD)),
-         annotations: DD.annotations.length ? DD.annotations.concat(ED.annotations) : ED.annotations,
-         scrollIntoView: DD.scrollIntoView || ED.scrollIntoView
-       }
-     }
- 
-     function NE(DD, ED, aD) {
-       let cD = ED.selection,
-         mD = KE(ED.annotations);
-       return ED.userEvent && (mD = mD.concat(ME.userEvent.of(ED.userEvent))), {
-         changes: ED.changes instanceof qD ? ED.changes : qD.of(ED.changes || [], aD, DD.facet(SE)),
-         selection: cD && (cD instanceof iD ? cD : iD.single(cD.anchor, cD.head)),
- ... (5 more removed lines; see GitHub link above)
+       if (!pU.errors && !pU.logs) return [];
+       const cU = null !== (EU = La.get(aU)) && void 0 !== EU ? EU : new Map;
+       La.set(aU, cU);
+       const XU = IU.P.define({
+           create(EU) {
+             const XU = aU.getState(),
+               dU = Ta(XU),
+               HU = cU.get(UU),
+               sU = {
+                 ran: EU.doc,
+                 changes: IU.ChangeSet.empty(EU.doc.length),
+                 lostEdits: !1
+               };
+             let hU = sU;
+             HU && HU.runKey === dU && (hU = HU.changes.apply(HU.ran).eq(EU.doc) ? HU : {
+               ...sU,
+ ... (61 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1383-L1408` → after: `L1423-L1439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1423-L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1423-L1439) · [Before (L1383-L1408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1383-L1408)

```diff
-     function GE(DD, ED, aD) {
-       let cD = NE(DD, ED.length ? ED[0] : {}, DD.doc.length);
-       ED.length && !1 === ED[0].filter && (aD = !1);
-       for (let kD = 1; kD < ED.length; kD++) {
-         !1 === ED[kD].filter && (aD = !1);
-         let mD = !!ED[kD].sequential;
-         cD = PE(cD, NE(DD, ED[kD], mD ? cD.changes.newLength : DD.doc.length), mD)
-       }
-       let mD = ME.create(DD, cD.changes, cD.selection, cD.effects, cD.annotations, cD.scrollIntoView);
-       return function(DD) {
-         let ED = DD.startState,
-           aD = ED.facet(jE),
-           cD = DD;
-         for (let mD = aD.length - 1; mD >= 0; mD--) {
-           let kD = aD[mD](DD);
-           kD && Object.keys(kD).length && (cD = PE(cD, NE(ED, kD, DD.changes.newLength), !0))
- ... (10 more removed lines; see GitHub link above)
+       function HU(UU) {
+         let pU = dU.get(UU);
+         return pU || (pU = pU => {
+           const aU = new ua((() => {
+               pU.dispatch({
+                 effects: Sa.of(null)
+               })
+             })),
+             EU = pU => {
+               const EU = pU.field(XU).placed.find((pU => pU.line === UU));
+               EU && aU.show(EU)
+             };
+           return EU(pU.state), {
+             dom: aU.dom,
+             update: UU => {
+               EU(UU.state)
+ ... (1 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1410-L1417` → after: `L1441-L1522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1441-L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1441-L1522) · [Before (L1410-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1410-L1417)

```diff
-           Array.isArray(ED) && (aD = !0 === aD ? ED : AE(aD, ED))
-         }
-         if (!0 !== aD) {
-           let cD, mD;
-           if (!1 === aD) mD = DD.changes.invertedDesc, cD = qD.empty(ED.doc.length);
-           else {
-             let ED = DD.changes.filter(aD);
-             cD = ED.changes, mD = ED.filtered.mapDesc(ED.changes).invertedDesc
+         }, dU.set(UU, pU)), pU
+       }
+       const sU = ZU.o.fromClass(class {
+           constructor(UU) {
+             this.view = UU, this.Gc = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = UU => {
+               const pU = this.view.state.field(XU).openLine;
+               this.view.dispatch({
+                 effects: Sa.of(pU === UU ? null : UU)
+               })
+             }, this.Gc = this.chips(), this.unsubscribe = aU.subscribe((() => {
+               this.schedule()
+             }))
+           }
+           update(pU) {
+             const aU = pU.state.field(XU);
+             (pU.docChanged || pU.viewportChanged || pU.startState.field(XU) !== aU) && (this.Gc = this.chips()), pU.docChanged && this.schedule(), cU.set(UU, aU)
+ ... (66 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1426-L1427` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1525) · [Before (L1426-L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1426-L1427)

```diff
-         return DD
-       }(mD) : mD)
+       })]
```

#### 79. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1429-L1430` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1527) · [Before (L1429-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1429-L1430)

```diff
-     ME.time = eE.define(), ME.userEvent = eE.define(), ME.addToHistory = eE.define(), ME.remote = eE.define();
-     const tE = [];
+     var Ja = aU(43570);
```

#### 80. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1432-L1433` → after: `L1529-L1532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1529-L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1529-L1532) · [Before (L1432-L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1432-L1433)

```diff
-     function KE(DD) {
-       return null == DD ? tE : Array.isArray(DD) ? DD : [DD]
+     function ya(UU, pU, aU) {
+       const EU = aU || "\n",
+         cU = UU.getSourceFile(pU);
+       (null === cU || void 0 === cU ? void 0 : cU.text) !== EU && (cU && UU.deleteFile(pU), UU.createFile(pU, EU))
```

#### 81. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1435-L1442` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1534) · [Before (L1435-L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1435-L1442)

```diff
-     var HE = function(DD) {
-       return DD[DD.Word = 0] = "Word", DD[DD.Space = 1] = "Space", DD[DD.Other = 2] = "Other", DD
-     }(HE || (HE = {}));
-     const QE = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
-     let rE;
-     try {
-       rE = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
-     } catch (aa) {}
+     const ka = new WeakMap;
```

#### 82. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1444` → after: `L1536-L1538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1536-L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1536-L1538) · [Before (L1444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1444)

```diff
-     function qE(DD) {
+     function oa(UU, pU) {
+       let aU;
+       const EU = new Map;
```

#### 83. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1446-L1512` → after: `L1540-L1552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1540-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1540-L1552) · [Before (L1446-L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1446-L1512)

```diff
-         if (!/\S/.test(ED)) return HE.Space;
-         if (function(DD) {
-             if (rE) return rE.test(DD);
-             for (let ED = 0; ED < DD.length; ED++) {
-               let aD = DD[ED];
-               if (/\w/.test(aD) || aD > "\x80" && (aD.toUpperCase() != aD.toLowerCase() || QE.test(aD))) return !0
-             }
-             return !1
-           }(ED)) return HE.Word;
-         for (let aD = 0; aD < DD.length; aD++)
-           if (ED.indexOf(DD[aD]) > -1) return HE.Word;
-         return HE.Other
-       }
-     }
-     class BE {
-       constructor(DD, ED, aD, cD, mD, kD) {
- ... (51 more removed lines; see GitHub link above)
+         var XU, dU, HU;
+         null === (XU = aU) || void 0 === XU || XU.disconnect(), aU = new ma;
+         const sU = aU.whenVisible,
+           hU = UU.languageService.getCompletionsAtPosition(pU, cU.pos, {}),
+           DU = UU.getSourceFile(pU);
+         if (!hU) return {
+           from: cU.pos,
+           options: []
+         };
+         let vU = null !== (dU = null === (HU = hU.optionalReplacementSpan) || void 0 === HU ? void 0 : HU.start) && void 0 !== dU ? dU : cU.pos;
+         if (!hU.optionalReplacementSpan) {
+           const UU = cU.state.doc.sliceString(0, cU.pos);
+           for (; vU > 0 && /[\w$]/.test(UU[vU - 1]);) vU--
```

#### 84. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1515-L1517` → after: `L1556-L1590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1556-L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1556-L1590) · [Before (L1515-L1517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1515-L1517)

```diff
-           changes: cD,
-           selection: iD.create(mD, ED.mainIndex),
-           effects: kD
+           from: vU,
+           options: AU.map((aU => {
+             var XU, dU, HU, hU;
+             const AU = null !== (XU = null === (dU = aU.replacementSpan) || void 0 === dU ? void 0 : dU.start) && void 0 !== XU ? XU : vU,
+               nU = aU.replacementSpan ? aU.replacementSpan.start + aU.replacementSpan.length : cU.pos,
+               MU = null !== (HU = aU.insertText) && void 0 !== HU ? HU : aU.name;
+             let VU;
+             const bU = () => (VU || UU.getSourceFile(pU) !== DU || (VU = UU.languageService.getCompletionEntryDetails(pU, cU.pos, aU.name, {}, aU.source, {}, aU.data)), VU),
+               CU = {
+                 label: aU.name,
+                 info: () => {
+                   var UU;
+                   const pU = KU().displayPartsToString(null === (UU = bU()) || void 0 === UU ? void 0 : UU.documentation);
+                   return pU ? document.createTextNode(pU) : null
+                 },
+                 apply: UU => {
+ ... (19 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1520-L1544` → after: `L1593-L1604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1593-L1604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1593-L1604) · [Before (L1520-L1544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1520-L1544)

```diff
-       changes() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-         return DD instanceof qD ? DD : qD.of(DD, this.doc.length, this.facet(BE.lineSeparator))
-       }
-       toText(DD) {
-         return FD.of(DD.split(this.facet(BE.lineSeparator) || HD))
-       }
-       sliceDoc() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
-         return this.doc.sliceString(DD, ED, this.lineBreak)
-       }
-       facet(DD) {
-         let ED = this.config.address[DD.id];
-         return null == ED ? DD.default : (sE(this, ED), IE(this, ED))
-       }
- ... (9 more removed lines; see GitHub link above)
+     }
+     const ga = {
+       position: 80,
+       render(UU) {
+         const pU = ka.get(UU);
+         if (!pU) return null;
+         const aU = document.createElement("span");
+         return aU.className = "cm-completionDetail", aU.textContent = pU.knownType.get(pU.typeKey) || "\xa0", pU.whenVisible(aU, (() => {
+           const UU = pU.details();
+           if (UU) {
+             const EU = KU().displayPartsToString(UU.displayParts);
+             pU.knownType.set(pU.typeKey, EU), aU.textContent = EU || "\xa0"
```

#### 86. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1546` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1606) · [Before (L1546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1546)

```diff
-         return ED
+         })), aU
```

#### 87. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1548-L1591` → after: `L1608-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1608-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1608-L1618) · [Before (L1548-L1591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1548-L1591)

```diff
-       static fromJSON(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           aD = arguments.length > 2 ? arguments[2] : void 0;
-         if (!DD || "string" != typeof DD.doc) throw new RangeError("Invalid JSON representation for EditorState");
-         let cD = [];
-         if (aD)
-           for (let mD in aD)
-             if (Object.prototype.hasOwnProperty.call(DD, mD)) {
-               let ED = aD[mD],
-                 kD = DD[mD];
-               cD.push(ED.init((DD => ED.spec.fromJSON(kD, DD))))
-             } return BE.create({
-           doc: DD.doc,
-           selection: iD.fromJSON(DD.selection),
-           extensions: ED.extensions ? cD.concat([ED.extensions]) : cD
-         })
- ... (28 more removed lines; see GitHub link above)
+     };
+     class ma {
+       constructor() {
+         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((UU => {
+           for (const EU of UU) {
+             var pU, aU;
+             if (EU.isIntersecting) null === (pU = this.observer) || void 0 === pU || pU.unobserve(EU.target), null === (aU = this.callbacks.get(EU.target)) || void 0 === aU || aU()
+           }
+         })), this.whenVisible = (UU, pU) => {
+           this.observer ? (this.callbacks.set(UU, pU), this.observer.observe(UU)) : pU()
+         }
```

#### 88. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1593-L1597` → after: `L1620-L1651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1620-L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1620-L1651) · [Before (L1593-L1597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1593-L1597)

```diff
-       languageDataAt(DD, ED) {
-         let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
-           cD = [];
-         for (let mD of this.facet(uE))
-           for (let kD of mD(this, ED, aD)) Object.prototype.hasOwnProperty.call(kD, DD) && cD.push(kD[DD]);
+       disconnect() {
+         var UU;
+         null === (UU = this.observer) || void 0 === UU || UU.disconnect()
+       }
+     }
+     var wa = aU(1455);
+     const Oa = new Set(["(", "{", "[", "<"]),
+       UE = new Set([")", "}", "]", ">"]),
+       pE = {
+         text: "var(--codeTooltipText, white)",
+         parameterName: "var(--codeTooltipParameterName, orange)",
+         parameter: "var(--codeTooltipParameter, cyan)",
+         suffix: "var(--codeTooltipSuffix, pink)",
+         docs: "var(--codeTooltipDocs, gray)"
+       };
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1600-L1618` → after: `L1654-L1659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1654-L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1654-L1659) · [Before (L1600-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1600-L1618)

```diff
-       charCategorizer(DD) {
-         let ED = this.languageDataAt("wordChars", DD);
-         return qE(ED.length ? ED[0] : "")
-       }
-       wordAt(DD) {
-         let {
-           text: ED,
-           from: aD,
-           length: cD
-         } = this.doc.lineAt(DD), mD = this.charCategorizer(DD), kD = DD - aD, TD = DD - aD;
-         for (; kD > 0;) {
-           let DD = ND(ED, kD, !1);
-           if (mD(ED.slice(DD, kD)) != HE.Word) break;
-           kD = DD
-         }
-         for (; TD < cD;) {
- ... (3 more removed lines; see GitHub link above)
+       const EU = [];
+       if (EU.push(...aU(UU.prefixDisplayParts, pE.text)), UU.parameters.length > 0) {
+         EU.push("\n");
+         for (let cU = 0; cU < UU.parameters.length; cU++) {
+           const XU = UU.parameters[cU];
+           EU.push("\t"), EU.push(...aU(XU.displayParts, pE.parameter, null !== pU && cU !== pU)), EU.push("\n")
```

#### 90. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1624-L1657` → after: `L1672-L1673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1672-L1673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1672-L1673) · [Before (L1624-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1624-L1657)

```diff
-     function JE(DD, ED) {
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         cD = {};
-       for (let mD of DD)
-         for (let DD of Object.keys(mD)) {
-           let ED = mD[DD],
-             kD = cD[DD];
-           if (void 0 === kD) cD[DD] = ED;
-           else if (kD === ED || void 0 === ED);
-           else {
-             if (!Object.hasOwnProperty.call(aD, DD)) throw new Error("Config merge conflict for field " + DD);
-             cD[DD] = aD[DD](kD, ED)
-           }
-         }
-       for (let mD in ED) void 0 === cD[mD] && (cD[mD] = ED[mD]);
-       return cD
- ... (18 more removed lines; see GitHub link above)
+     function sE(UU) {
+       return "/" + UU
```

#### 91. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1660-L1661` → after: `L1676-L1677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1676-L1677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1676-L1677) · [Before (L1660-L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1660-L1661)

```diff
-     function XE(DD, ED) {
-       return DD == ED || DD.constructor == ED.constructor && DD.eq(ED)
+     function hE(UU, pU, aU, EU) {
+       return aU ? `/plugin-preview/${aU}/${null!==EU&&void 0!==EU?EU:"index.ts"}` : UU ? sE(null !== pU && void 0 !== pU ? pU : TU.f) : HE
```

#### 92. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1663-L1669` → after: `L1679-L1692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1679-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1679-L1692) · [Before (L1663-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1663-L1669)

```diff
-     RE.prototype.startSide = RE.prototype.endSide = 0, RE.prototype.point = !1, RE.prototype.mapMode = QD.TrackDel;
-     class oE {
-       constructor(DD, ED, aD) {
-         this.from = DD, this.to = ED, this.value = aD
-       }
-       static create(DD, ED, aD) {
-         return new oE(DD, ED, aD)
+ 
+     function DE(UU, pU, aU, EU) {
+       if (UU.getSourceFile(aU)) return;
+       const cU = EU || "\n";
+       pU.set(aU, cU), UU.createFile(aU, cU)
+     }
+ 
+     function vE(UU, pU, aU) {
+       const EU = new Set;
+       for (const [cU, XU] of Object.entries(aU)) {
+         const aU = sE(cU);
+         EU.add(aU);
+         const dU = XU || "\n";
+         pU.get(aU) !== dU && (pU.set(aU, dU), ya(UU, aU, dU))
```

#### 93. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1673-L1674` → after: `L1697-L1698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1697-L1698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1697-L1698) · [Before (L1673-L1674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1673-L1674)

```diff
-     function LE(DD, ED) {
-       return DD.from - ED.from || DD.value.startSide - ED.value.startSide
+     function AE(UU) {
+       return !!UU && ((0, fU.w)(UU) || (0, fU.s)(UU))
```

#### 94. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1676-L1718` → after: `L1700-L1709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1700-L1709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1700-L1709) · [Before (L1676-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1676-L1718)

```diff
-     class xE {
-       constructor(DD, ED, aD, cD) {
-         this.from = DD, this.to = ED, this.value = aD, this.maxPoint = cD
-       }
-       get length() {
-         return this.to[this.to.length - 1]
-       }
-       findIndex(DD, ED, aD) {
-         let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           mD = aD ? this.to : this.from;
-         for (let kD = cD, TD = mD.length;;) {
-           if (kD == TD) return kD;
-           let cD = kD + TD >> 1,
-             vD = mD[cD] - DD || (aD ? this.value[cD].endSide : this.value[cD].startSide) - ED;
-           if (cD == kD) return vD >= 0 ? kD : TD;
-           vD >= 0 ? TD = cD : kD = cD + 1
- ... (27 more removed lines; see GitHub link above)
+ 
+     function nE(UU, pU, aU) {
+       return () => {
+         let EU = [...pU.languageService.getSemanticDiagnostics(aU), ...pU.languageService.getSyntacticDiagnostics(aU)];
+         return EU = EU.filter((UU => !(0, RU.I)(UU.start) && !(0, RU.I)(UU.length) && !cE.has(UU.code))), UU || (EU = EU.filter((UU => !XE.has(UU.code)))), EU.map((UU => ({
+           from: UU.start,
+           to: UU.start + UU.length,
+           message: "string" === typeof UU.messageText ? UU.messageText : UU.messageText.messageText,
+           severity: dE.has(UU.code) ? "warning" : "error"
+         })))
```

#### 95. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1721-L1792` → after: `L1712-L1727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1712-L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1712-L1727) · [Before (L1721-L1792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1721-L1792)

```diff
-     class iE {
-       constructor(DD, ED, aD, cD) {
-         this.chunkPos = DD, this.chunk = ED, this.nextLayer = aD, this.maxPoint = cD
-       }
-       static create(DD, ED, aD, cD) {
-         return new iE(DD, ED, aD, cD)
-       }
-       get length() {
-         let DD = this.chunk.length - 1;
-         return DD < 0 ? 0 : Math.max(this.chunkEnd(DD), this.nextLayer.length)
-       }
-       get size() {
-         if (this.isEmpty) return 0;
-         let DD = this.nextLayer.size;
-         for (let ED of this.chunk) DD += ED.value.length;
-         return DD
- ... (56 more removed lines; see GitHub link above)
+ 
+     function ME(UU) {
+       return pU => {
+         const aU = document.createElement("div");
+         aU.className = "CodeEditorTooltip";
+         let EU = !1;
+         return queueMicrotask((() => {
+           EU || (HU.render((0, wa.jsx)(AU.c, {
+             text: UU
+           }), aU), pU.requestMeasure())
+         })), {
+           dom: aU,
+           destroy() {
+             EU = !0, queueMicrotask((() => {
+               HU.unmountComponentAtNode(aU)
+             }))
```

#### 96. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1904-L1928` → after: `L1734-L1752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1734-L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1734-L1752) · [Before (L1904-L1928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1904-L1928)

```diff
-       let cD = new Map;
-       for (let kD of DD)
-         for (let DD = 0; DD < kD.chunk.length; DD++) kD.chunk[DD].maxPoint <= 0 && cD.set(kD.chunk[DD], kD.chunkPos[DD]);
-       let mD = new Set;
-       for (let kD of ED)
-         for (let DD = 0; DD < kD.chunk.length; DD++) {
-           let ED = cD.get(kD.chunk[DD]);
-           null == ED || (aD ? aD.mapPos(ED) : ED) != kD.chunkPos[DD] || (null === aD || void 0 === aD ? void 0 : aD.touchesRange(ED, ED + kD.chunk[DD].length)) || mD.add(kD.chunk[DD])
-         }
-       return mD
-     }
-     class lE {
-       constructor(DD, ED, aD) {
-         let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.layer = DD, this.skip = ED, this.minPoint = aD, this.rank = cD
-       }
- ... (9 more removed lines; see GitHub link above)
+       return EU => {
+         var cU;
+         if (!pU) return [];
+         const XU = null === (cU = EU.selection.LA[0]) || void 0 === cU ? void 0 : cU.head;
+         if (void 0 === XU) return [];
+         const dU = UU.languageService.getSignatureHelpItems(aU, XU, {});
+         if (!dU || !dU.items.length) return [];
+         const HU = dU.applicableSpan.start - dU.items[0].prefixDisplayParts.map((UU => UU.text)).join("").length,
+           sU = dU.applicableSpan.start,
+           hU = EU.doc.lineAt(XU),
+           DU = hU.from,
+           vU = Math.min(hU.to, XU);
+         let AU, nU;
+         return HU < DU ? (AU = DU, nU = vU) : (AU = HU, nU = sU), [{
+           pos: AU,
+           end: nU,
+ ... (3 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1930-L1938` → after: `L1754-L1794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1754-L1794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1754-L1794) · [Before (L1930-L1938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1930-L1938)

```diff
-       gotoInner(DD, ED, aD) {
-         for (; this.chunkIndex < this.layer.chunk.length;) {
-           let ED = this.layer.chunk[this.chunkIndex];
-           if (!(this.skip && this.skip.has(ED) || this.layer.chunkEnd(this.chunkIndex) < DD || ED.maxPoint < this.minPoint)) break;
-           this.chunkIndex++, aD = !1
-         }
-         if (this.chunkIndex < this.layer.chunk.length) {
-           let cD = this.layer.chunk[this.chunkIndex].findIndex(DD - this.layer.chunkPos[this.chunkIndex], ED, !0);
-           (!aD || this.rangeIndex < cD) && this.setRangeIndex(cD)
+     }
+ 
+     function VE(UU, pU) {
+       return (aU, EU, cU) => {
+         const XU = UU.languageService.getQuickInfoAtPosition(pU, EU);
+         if (!XU) return [];
+         const dU = XU.textSpan.start,
+           HU = XU.textSpan.start + XU.textSpan.length;
+         if (EU < dU || EU >= HU) return [];
+         if (XU.kind === KU().ScriptElementKind.memberFunctionElement || XU.kind === KU().ScriptElementKind.variableElement && "declare" === XU.kindModifiers) {
+           const UU = XU.displayParts.findIndex((UU => "space" === UU.kind)); - 1 !== UU && (XU.displayParts = XU.displayParts.slice(UU));
+           const pU = {
+               prefixDisplayParts: [],
+               parameters: [],
+               suffixDisplayParts: [],
+               documentation: []
+ ... (25 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1940-L1954` → after: `L1796-L1800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1796-L1800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1796-L1800) · [Before (L1940-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1940-L1954)

```diff
-         this.next()
-       }
-       forward(DD, ED) {
-         (this.to - DD || this.endSide - ED) < 0 && this.gotoInner(DD, ED, !0)
-       }
-       next() {
-         for (;;) {
-           if (this.chunkIndex == this.layer.chunk.length) {
-             this.from = this.to = 1e9, this.value = null;
-             break
-           } {
-             let DD = this.layer.chunkPos[this.chunkIndex],
-               ED = this.layer.chunk[this.chunkIndex],
-               aD = DD + ED.from[this.rangeIndex];
-             if (this.from = aD, this.to = DD + ED.to[this.rangeIndex], this.value = ED.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
+         const sU = [];
+         for (const UU of XU.displayParts) sU.push({
+           str: UU.text,
+           style: {
+             color: pE.text
```

#### 99. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1957-L2003` → after: `L1812-L1817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1812-L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1812-L1817) · [Before (L1957-L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L1957-L2003)

```diff
-       }
-       setRangeIndex(DD) {
-         if (DD == this.layer.chunk[this.chunkIndex].value.length) {
-           if (this.chunkIndex++, this.skip)
-             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
-           this.rangeIndex = 0
-         } else this.rangeIndex = DD
-       }
-       nextChunk() {
-         this.chunkIndex++, this.rangeIndex = 0, this.next()
-       }
-       compare(DD) {
-         return this.from - DD.from || this.startSide - DD.startSide || this.rank - DD.rank || this.to - DD.to || this.endSide - DD.endSide
-       }
-     }
-     class hE {
- ... (31 more removed lines; see GitHub link above)
+         return [{
+           pos: dU,
+           end: HU,
+           above: !0,
+           create: ME(sU)
+         }]
```

#### 100. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L2007-L2051` → after: `L1842-L1915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1842-L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1842-L1915) · [Before (L2007-L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L2007-L2051)

```diff
-     function YE(DD, ED) {
-       for (let aD = DD[ED];;) {
-         let cD = 1 + (ED << 1);
-         if (cD >= DD.length) break;
-         let mD = DD[cD];
-         if (cD + 1 < DD.length && mD.compare(DD[cD + 1]) >= 0 && (mD = DD[cD + 1], cD++), aD.compare(mD) < 0) break;
-         DD[cD] = aD, DD[ED] = mD, ED = cD
-       }
-     }
-     class UE {
-       constructor(DD, ED, aD) {
-         this.minPoint = aD, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = hE.from(DD, ED, aD)
-       }
-       goto(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.cursor.goto(DD, ED), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = DD, this.endSide = ED, this.openStart = -1, this.next(), this
- ... (29 more removed lines; see GitHub link above)
+     function CE(UU, pU, aU, EU, cU) {
+       const XU = UU.languageService.getFormattingEditsForDocument(EU, bE);
+       if (!XU.length) return FU.c.error("Code is already formatted.");
+       XU.sort(((UU, pU) => pU.span.start - UU.span.start));
+       let dU = UU.getSourceFile(EU).getFullText();
+       for (const HU of XU) dU = dU.slice(0, HU.span.start) + HU.nh + dU.slice(HU.span.start + HU.span.length);
+       return dU !== (aU ? (0, WU.p)(dU, cU) : (0, WU.n)(dU)) ? FU.c.error("Formatting the code will go beyond the character limit.") : FU.c.value(dU)
+     }
+     const rE = XU.h.define(),
+       TE = {
+         lineNumbers: !0,
+         tabSize: 4
+       };
+ 
+     function fE(UU) {
+       let {
+ ... (58 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L2053-L2057` → after: `L1917-L1924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1917-L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1917-L1924) · [Before (L2053-L2057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L2053-L2057)

```diff
-             this.removeActive(cD), aD && ZE(aD, cD)
-           } else {
-             if (!this.cursor.value) {
-               this.to = this.endSide = 1e9;
-               break
+           }, XU = new Map, dU = [];
+           if (UU) {
+             const UU = null !== pU && void 0 !== pU ? pU : {
+               [TU.f]: aU || "\n"
+             };
+             for (const [pU, aU] of Object.entries(UU)) {
+               const UU = sE(pU);
+               XU.set(UU, aU || "\n"), dU.push(UU)
```

#### 102. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L2059-L2070` → after: `L1926-L1933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1926-L1933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1926-L1933) · [Before (L2059-L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L2059-L2070)

```diff
-             if (this.cursor.from > DD) {
-               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
-               break
-             } {
-               let DD = this.cursor.value;
-               if (DD.point) {
-                 if (!(ED && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
-                   this.point = DD, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = DD.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
-                   break
-                 }
-                 this.cursor.next()
-               } else this.addActive(aD), this.cursor.next()
+             const cU = sE(null !== EU && void 0 !== EU ? EU : TU.f);
+             XU.has(cU) ? XU.set(cU, aU || "\n") : (XU.set(cU, aU || "\n"), dU.push(cU)), XU.set("/node_modules/@bloxd/index.d.ts", DU.default), dU.push("/node_modules/@bloxd/index.d.ts");
+             for (const pU of Object.values(rU.e)) {
+               XU.set(pU.typesVfsPath, pU.types), dU.push(pU.typesVfsPath);
+               for (const [UU, aU] of Object.entries(pU.files)) {
+                 const EU = `/plugin-preview/${pU.name}/${UU}`;
+                 XU.set(EU, aU || "\n"), dU.push(EU)
+               }
```

#### 103. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L2073-L2085` → after: `L1977-L1988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1977-L1988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1977-L1988) · [Before (L2073-L2085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L2073-L2085)

```diff
-         }
-         if (aD) {
-           this.openStart = 0;
-           for (let ED = aD.length - 1; ED >= 0 && aD[ED] < DD; ED--) this.openStart++
-         }
-       }
-       activeForPoint(DD) {
-         if (!this.active.length) return this.active;
-         let ED = [];
-         for (let aD = this.active.length - 1; aD >= 0 && !(this.activeRank[aD] < this.pointRank); aD--)(this.activeTo[aD] > DD || this.activeTo[aD] == DD && this.active[aD].endSide >= this.point.endSide) && ED.push(this.active[aD]);
-         return ED.reverse()
-       }
-       openEnd(DD) {
+         }), !0
+       })), () => {
+         OU.current = null, pp.current = null, LU(null)
+       })), [LU, BU]);
+       const Kp = pU ? BU ? null : null !== zU && void 0 !== zU ? zU : TU.f : Xa.d,
+         Vp = Dp(OU, Kp);
+       np(OU, MU), (0, qU.c)("FormatCode", (() => {
+         if (!JU || !OU.current || BU) return;
+         const {
+           MA: UU,
+           fsMap: aU
+         } = JU, EU = UU.getSourceFile(Mp).getFullText();
```

#### 104. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L2087` → after: `L1990-L2103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1990-L2103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L1990-L2103) · [Before (L2087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L2087)

```diff
-         for (let aD = this.activeTo.length - 1; aD >= 0 && this.activeTo[aD] > DD; aD--) ED++;
+         if (pU && xU)
+           for (const [pU, HU] of Object.entries(xU)) pU !== (null !== zU && void 0 !== zU ? zU : TU.f) && (cU += HU.length);
+         const XU = CE(UU, 0, pU, Mp, cU);
+         if (XU.isError()) return void MU({
+           message: XU.asError().message,
+           type: "warning"
+         });
+         const dU = XU.getValue();
+         dU && (OU.current.dispatch({
+           changes: {
+             from: 0,
+             to: EU.length,
+             insert: dU
+           },
+           selection: {
+             anchor: dU.length
+ ... (98 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L2089-L2145` → after: `L2105-L2123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR2105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L2105-L2123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/366.js#L2105-L2123) · [Before (L2089-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/366.js#L2089-L2145)

```diff
-       }
-     }
- 
-     function pE(DD, ED, aD, cD, mD, kD) {
-       DD.goto(ED), aD.goto(cD);
-       let TD = cD + mD,
-         vD = cD,
-         nD = cD - ED,
-         sD = !!kD.boundChange;
-       for (let ID = !1;;) {
-         let ED = DD.to + nD - aD.to,
-           cD = ED || DD.endSide - aD.endSide,
-           mD = cD < 0 ? DD.to + nD : aD.to,
-           uD = Math.min(mD, TD);
-         if (DD.point || aD.point ? (DD.point && aD.point && XE(DD.point, aD.point) && gE(DD.activeForPoint(DD.to), aD.activeForPoint(aD.to)) || kD.comparePoint(vD, uD, DD.point, aD.point), ID = !1) : (ID && kD.boundChange(vD), uD > vD && !gE(DD.active, aD.active) && kD.compareRan … [truncated]
-         vD = mD, cD <= 0 && DD.next(), cD >= 0 && aD.next()
- ... (41 more removed lines; see GitHub link above)
+       }), [pU, JU, RU, kU, oU, Mp, zU, BU, uU, AU, GU, QU, hp, vp, Ap, tU]);
+       if (!JU || !PU && !BU) return (0, wa.jsx)("div", {
+         className: "CodeEditorContent",
+         children: (0, wa.jsx)(CU.c, {})
+       });
+       const Cp = BU ? `plugin-${BU}-${null!==uU&&void 0!==uU?uU:"index.ts"}` : PU ? `collab-${PU.clientID}` : `local-${pU}`;
+       return (0, wa.jsx)(XU.q, {
+         value: BU ? null !== NU && void 0 !== NU ? NU : "" : aU,
+         onChange: HU,
+         extensions: bp,
+         className: "CodeEditorContent",
+         theme: FU ? ca : "dark",
+         editable: AU && !BU,
+         basicSetup: TE,
+         onCreateEditor: UU => {
+           var pU;
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/367.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/367.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4)

#### 1. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L4)

```diff
-   55590: (DD, ED, aD) => {
+   55715: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6` → after: `L6-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L6-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L6-L258) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6)

```diff
-       e: () => cD
+       e: () => Qp,
+       i: () => xp,
+       l: () => lp,
+       o: () => hU,
+       q: () => tp,
+       u: () => DU,
+       v: () => Cp
+     });
+     var EU = aU(55719),
+       cU = aU(55725),
+       XU = aU(55736);
+     class dU {
+       constructor(UU, pU, aU, EU) {
+         this.state = UU, this.pos = pU, this.explicit = aU, this.view = EU, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(UU) {
+ ... (237 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6359-L6360` → after: `L261-L1287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L261-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L261-L1287) · [Before (L6359-L6360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6359-L6360)

```diff
- /** An intrinsic object that provides basic mathematics functionality and constants. */
- declare var Math: Math;
+     function qU(UU, pU) {
+       return UU ? pU ? UU + " " + pU : UU : pU
+     }
+ 
+     function lU(UU, pU, aU, EU, XU, dU) {
+       let HU, sU, hU = UU.textDirection == cU.f.RTL,
+         DU = hU,
+         vU = !1,
+         AU = "top",
+         nU = pU.left - XU.left,
+         MU = XU.right - pU.right,
+         KU = EU.right - EU.left,
+         VU = EU.bottom - EU.top;
+       if (DU && nU < Math.min(KU, MU) ? DU = !1 : !DU && MU < Math.min(KU, nU) && (DU = !0), KU <= (DU ? nU : MU)) HU = Math.max(XU.top, Math.min(aU.top, XU.bottom - VU)) - pU.top, sU = Math.min(400, DU ? nU : MU);
+       else {
+         vU = !0, sU = Math.min(400, (hU ? pU.right : XU.right - pU.left) - 30);
+ ... (1011 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6362` → after: `L1289-L4058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L1289-L4058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L1289-L4058) · [Before (L6362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6362)

```diff
- declare var RegExp: RegExpConstructor;
+     function lp() {
+       return [Zp, qp]
+     }
+     const Rp = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";
+ 
+     function Fp(UU) {
+       for (let pU = 0; pU < 16; pU += 2)
+         if (Rp.charCodeAt(pU) == UU) return Rp.charAt(pU + 1);
+       return (0, EU.mb)(UU < 128 ? UU : UU + 1)
+     }
+ 
+     function Pp(UU, pU) {
+       return UU.languageDataAt("closeBrackets", pU)[0] || Tp
+     }
+     const Ip = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
+       Zp = cU.i.inputHandler.of(((UU, pU, aU, cU) => {
+ ... (2754 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6364` → after: `L4060-L4777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4060-L4777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L4060-L4777) · [Before (L6364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6364)

```diff
- declare var Error: ErrorConstructor;
+     function hp(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU,
+         EU = !1;
+       return UU.between(pU, aU, ((UU, cU) => {
+         UU < aU && cU > pU && (EU = !0)
+       })), EU ? UU.update({
+         filterFrom: pU,
+         filterTo: aU,
+         filter: (UU, EU) => UU >= aU || EU <= pU
+       }) : UU
+     }
+ 
+     function Dp(UU, pU, aU) {
+       var EU;
+       let cU = null;
+       return null === (EU = UU.field(sp, !1)) || void 0 === EU || EU.between(pU, aU, ((UU, pU) => {
+ ... (702 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6366-L6369` → after: `L4779-L4903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4779-L4903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L4779-L4903) · [Before (L6366-L6369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6366-L6369)

```diff
- /**
-  * An intrinsic object that provides functions to convert JavaScript values to and from the JavaScript Object Notation (JSON) format.
-  */
- declare var JSON: JSON;
+     function bU(UU, pU, aU) {
+       let EU, {
+           diagnostics: cU
+         } = UU.state.field(KU),
+         XU = -1,
+         dU = -1;
+       cU.between(pU - (aU < 0 ? 1 : 0), pU + (aU > 0 ? 1 : 0), ((UU, cU, HU) => {
+         let {
+           spec: sU
+         } = HU;
+         if (pU >= UU && pU <= cU && (UU == cU || (pU > UU || aU > 0) && (pU < cU || aU < 0))) return EU = sU.diagnostics, XU = UU, dU = cU, !1
+       }));
+       let HU = UU.state.facet(qU).tooltipFilter;
+       return EU && HU && (EU = HU(EU, UU.state)), EU ? {
+         pos: XU,
+         end: dU,
+ ... (109 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6371` → after: `L4905-L5239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4905-L5239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L4905-L5239) · [Before (L6371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6371)

```diff
- declare var Array: ArrayConstructor;
+     function lU(UU, pU) {
+       return UU ? pU ? (aU, EU) => pU(UU(aU, EU), EU) : UU : pU
+     }
+ 
+     function RU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       return [qU.of({
+         source: UU,
+         config: pU
+       }), fU, LU]
+     }
+ 
+     function FU(UU) {
+       let pU = [];
+       if (UU) UU: for (let {
+           name: aU
+ ... (319 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6373` → after: `L5241-L6335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R5241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L5241-L6335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L5241-L6335) · [Before (L6373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6373)

```diff
- declare var ArrayBuffer: ArrayBufferConstructor;
+     function YU(UU) {
+       return "error" == UU ? 4 : "warning" == UU ? 3 : "info" == UU ? 2 : 1
+     }
+ 
+     function NU(UU) {
+       let pU = "hint",
+         aU = 1;
+       for (let EU of UU) {
+         let UU = YU(EU.severity);
+         UU > aU && (aU = UU, pU = EU.severity)
+       }
+       return pU
+     }
+     EU.l;
+     const LU = [KU, EU.i.Gc.compute([KU], (UU => {
+       let {
+ ... (1079 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6375` → after: `L6337-L8123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R6337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L6337-L8123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L6337-L8123) · [Before (L6375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6375)

```diff
- declare var Int8Array: Int8ArrayConstructor;
+     function RU(UU, pU) {
+       for (let aU in UU) "class" == aU && pU.class ? pU.class += " " + UU.class : "style" == aU && pU.style ? pU.style += ";" + UU.style : pU[aU] = UU[aU];
+       return pU
+     }
+     const FU = Object.create(null);
+ 
+     function PU(UU, pU, aU) {
+       if (UU == pU) return !0;
+       UU || (UU = FU), pU || (pU = FU);
+       let EU = Object.keys(UU),
+         cU = Object.keys(pU);
+       if (EU.length - (aU && EU.indexOf(aU) > -1 ? 1 : 0) != cU.length - (aU && cU.indexOf(aU) > -1 ? 1 : 0)) return !1;
+       for (let XU of EU)
+         if (XU != aU && (-1 == cU.indexOf(XU) || UU[XU] !== pU[XU])) return !1;
+       return !0
+     }
+ ... (1771 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6377` → after: `L8125-L8606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R8125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L8125-L8606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L8125-L8606) · [Before (L6377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6377)

```diff
- declare var Uint8Array: Uint8ArrayConstructor;
+     function ta(UU, pU) {
+       let aU = pU.spec.attributes,
+         EU = pU.spec.class;
+       return aU || EU ? (UU || (UU = {
+         class: "cm-line"
+       }), aU && RU(aU, UU), EU && (UU.class += " " + EU), UU) : UU
+     }
+ 
+     function Ja(UU) {
+       let pU = [];
+       for (let aU = UU.parents.length; aU > 1; aU--) {
+         let EU = aU == UU.parents.length ? UU.tile : UU.parents[aU].tile;
+         EU instanceof Za && pU.push(EU.mark)
+       }
+       return pU
+     }
+ ... (466 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6379` → after: `L8608-L10770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R8608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L8608-L10770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L8608-L10770) · [Before (L6379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6379)

```diff
- declare var Int16Array: Int16ArrayConstructor;
+     function aE(UU, pU, aU) {
+       let cU = new pE;
+       return EU.F.compare(UU, pU, aU, cU), cU.changes
+     }
+     class EE {
+       constructor() {
+         this.changes = []
+       }
+       compareRange(UU, pU) {
+         SU(UU, pU, this.changes)
+       }
+       comparePoint() {}
+       boundChange(UU) {
+         SU(UU, UU, this.changes)
+       }
+     }
+ ... (2147 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6381` → after: `L10772-L12357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R10772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L10772-L12357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L10772-L12357) · [Before (L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6381)

```diff
- declare var Uint16Array: Uint16ArrayConstructor;
+     function mc(UU) {
+       let pU = UU.facet(ha).filter((UU => "function" != typeof UU)),
+         aU = UU.facet(va).filter((UU => "function" != typeof UU));
+       return aU.length && pU.push(EU.F.join(aU)), pU
+     }
+     class wc {
+       constructor(UU, pU, aU) {
+         let EU = 0,
+           cU = 0,
+           XU = 0;
+         this.viewports = aU.map((aU => {
+           let {
+             from: cU,
+             to: XU
+           } = aU, dU = pU.lineAt(cU, lc.ByPos, UU, 0, 0).top, HU = pU.lineAt(XU, lc.ByPos, UU, 0, 0).bottom;
+           return EU += HU - dU, {
+ ... (1570 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6383` → after: `L12359-L12392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R12359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L12359-L12392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L12359-L12392) · [Before (L6383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6383)

```diff
- declare var Int32Array: Int32ArrayConstructor;
+     function eX() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [jX.of(UU), tX, yX, kX, gp.of(!0)]
+     }
+ 
+     function QX(UU) {
+       return UU.startState.facet(jX) != UU.state.facet(jX)
+     }
+     const tX = iX({
+       above: !0,
+       markers(UU) {
+         let {
+           state: pU
+         } = UU, aU = pU.facet(jX), cU = [];
+         for (let XU of pU.selection.LA) {
+           let dU = XU == pU.selection.main;
+ ... (18 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6385` → after: `L12394-L12646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R12394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L12394-L12646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L12394-L12646) · [Before (L6385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6385)

```diff
- declare var Uint32Array: Uint32ArrayConstructor;
+     function JX(UU, pU) {
+       pU.style.animationDuration = UU.facet(jX).cursorBlinkRate + "ms"
+     }
+     const yX = iX({
+         above: !1,
+         markers(UU) {
+           let pU = [],
+             {
+               main: aU,
+               LA: cU
+             } = UU.state.selection;
+           for (let EU of cU)
+             if (!EU.empty)
+               for (let aU of uX.forRange(UU, "cm-selectionBackground", EU)) pU.push(aU);
+           if (lU.ios && !aU.empty && UU.state.facet(jX).iosSelectionHandles) {
+             for (let cU of uX.forRange(UU, "cm-selectionHandle cm-selectionHandle-start", EU.n.cursor(aU.from, 1))) pU.push(cU);
+ ... (237 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6387` → after: `L12648-L13454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R12648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L12648-L13454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L12648-L13454) · [Before (L6387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6387)

```diff
- declare var Float32Array: Float32ArrayConstructor;
+     function hd() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [sd.of(UU), Dd || (Dd = Xa.fromClass(class {
+         constructor(UU) {
+           this.view = UU, this.Gc = uU.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(UU.state.facet(sd)), this.Gc = this.decorator.createDeco(UU)
+         }
+         makeDecorator(UU) {
+           return new pd({
+             regexp: UU.specialChars,
+             decoration: (pU, aU, cU) => {
+               let {
+                 doc: XU
+               } = aU.state, dU = (0, EU.Y)(pU[0], 0);
+               if (9 == dU) {
+                 let UU = XU.lineAt(cU),
+                   pU = aU.state.tabSize,
+ ... (791 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6389` → after: `L13456-L13539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R13456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L13456-L13539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L13456-L13539) · [Before (L6389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6389)

```diff
- declare var Float64Array: Float64ArrayConstructor;
+     function wd(UU, pU) {
+       let aU = UU.plugin(Od),
+         EU = aU ? aU.specs.indexOf(pU) : -1;
+       return EU > -1 ? aU.panels[EU] : null
+     }
+     const Od = Xa.fromClass(class {
+       constructor(UU) {
+         this.input = UU.state.facet(aH), this.specs = this.input.filter((UU => UU)), this.panels = this.specs.map((pU => pU(UU)));
+         let pU = UU.state.facet(md);
+         this.top = new UH(UU, !0, pU.topContainer), this.bottom = new UH(UU, !1, pU.bottomContainer), this.top.sync(this.panels.filter((UU => UU.top))), this.bottom.sync(this.panels.filter((UU => !UU.top)));
+         for (let aU of this.panels) aU.dom.classList.add("cm-panel"), aU.mount && aU.mount()
+       }
+       update(UU) {
+         let pU = UU.state.facet(md);
+         this.top.container != pU.topContainer && (this.top.sync([]), this.top = new UH(UU.view, !0, pU.topContainer)), this.bottom.container != pU.bottomContainer && (this.bottom.sync([]), this.bottom = new UH(UU.view, !1, pU.bottomContainer)), this.top.syncClasses(), this.bottom … [truncated]
+         let aU = UU.state.facet(aH);
+ ... (68 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6391-L6395` → after: `L13541-L13647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R13541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L13541-L13647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L13541-L13647) · [Before (L6391-L6395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6391-L6395)

```diff
- /**
-  * Evaluates JavaScript code and executes it.
-  * @param x A String value that contains valid JavaScript code.
-  */
- declare function eval(x: string): any;
+     function EH(UU, pU) {
+       let aU, cU = new Promise((UU => aU = UU)),
+         XU = UU => HH(UU, pU, aU);
+       UU.state.field(cH, !1) ? UU.dispatch({
+         effects: XH.of(XU)
+       }) : UU.dispatch({
+         effects: EU.L.appendConfig.of(cH.init((() => [XU])))
+       });
+       let dU = dH.of(XU);
+       return {
+         close: dU,
+         result: cU.then((pU => ((UU.win.queueMicrotask || (pU => UU.win.setTimeout(pU, 10)))((() => {
+           UU.state.field(cH).indexOf(XU) > -1 && UU.dispatch({
+             effects: dU
+           })
+         })), pU)))
+ ... (91 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6397-L6402` → after: `L13649-L13736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R13649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L13649-L13736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L13649-L13736) · [Before (L6397-L6402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6397-L6402)

```diff
- interface ErrorConstructor {
-     /**
-      * Indicates whether the argument provided is a built-in Error instance or not.
-      */
-     isError(error: unknown): error is Error;
- }
+     function KH(UU) {
+       let pU = [VH];
+       return UU && !1 === UU.fixed && pU.push(MH.of(!0)), pU
+     }
+     const VH = Xa.fromClass(class {
+       constructor(UU) {
+         this.view = UU, this.domAfter = null, this.prevViewport = UU.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.vi … [truncated]
+         for (let pU of this.gutters) "after" == pU.config.side ? this.getDOMAfter().appendChild(pU.dom) : this.dom.appendChild(pU.dom);
+         this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), UU.scrollDOM.insertBefore(this.dom, UU.contentDOM)
+       }
+       getDOMAfter() {
+         return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domA … [truncated]
+       }
+       update(UU) {
+         if (this.updateGutters(UU)) {
+           let pU = this.prevViewport,
+ ... (72 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6404-L6410` → after: `L13738-L13941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R13738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L13738-L13941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L13738-L13941) · [Before (L6404-L6410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6404-L6410)

```diff
- interface Math {
-     /**
-      * Returns the nearest half precision float representation of a number.
-      * @param x A numeric expression.
-      */
-     f16round(x: number): number;
- }`
+     function bH(UU) {
+       return Array.isArray(UU) ? UU : [UU]
+     }
+ 
+     function CH(UU, pU, aU) {
+       for (; UU.value && UU.from <= aU;) UU.from == aU && pU.push(UU.value), UU.next()
+     }
+     class rH {
+       constructor(UU, pU, aU) {
+         this.gutter = UU, this.height = aU, this.i = 0, this.cursor = EU.F.iter(UU.markers, pU.from)
+       }
+       addElement(UU, pU, aU) {
+         let {
+           gutter: EU
+         } = this, cU = (pU.top - this.height) / UU.scaleY, XU = pU.height / UU.scaleY;
+         if (this.i == EU.elements.length) {
+ ... (188 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6412` → after: `L13943-L17302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R13943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L13943-L17302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L13943-L17302) · [Before (L6412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6412)

```diff
-   55584: (DD, ED, aD) => {
+   55741: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => EU,
+       f: () => nU,
+       i: () => dU,
+       l: () => DU,
+       m: () => hU,
+       n: () => YU,
+       o: () => LU,
+       q: () => NU,
+       s: () => MU
+     });
+     const EU = 1024;
+     let cU = 0;
+     class XU {
+       constructor(UU, pU) {
+ ... (3344 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6416-L7475` → after: `L17311-L17393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R17311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L17311-L17393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/367.js#L17311-L17393) · [Before (L6416-L7475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/367.js#L6416-L7475)

```diff
-     const cD = String.raw`import type {
- 	GameApi,
- 	Console,
- 	EntityId,
- 	Pos,
- 	LifeformId,
- 	PlayerId,
- 	PlayerDbId,
- 	LifeformBodyPart,
- 	PlayerAttemptDamageOtherPlayerOpts,
- 	HittingSoundOverride,
- 	DamageCause,
- 	ItemName,
- 	EnchantmentAttributes,
- 	EnchantmentPerk,
- 	EnchantmentTier,
- ... (1044 more removed lines; see GitHub link above)
+     const EU = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
+       cU = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
+       XU = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
+     class dU {
+       constructor(UU, pU) {
+         this.rules = [];
+         let {
+           finish: aU
+         } = pU || {};
+ 
+         function EU(UU) {
+           return /^@/.test(UU) ? [UU] : UU.split(/,\s*/)
+         }
+ 
+         function cU(UU, pU, XU, dU) {
+           let HU = [],
+ ... (67 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/368.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/368.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64)

#### 1. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L9` → after: `L4-L1313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L4-L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/368.js#L4-L1313) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/368.js#L4-L9)

```diff
-   55597: (DD, ED, aD) => {
-     function cD() {
-       return cD = Object.assign ? Object.assign.bind() : function(DD) {
-         for (var ED = 1; ED < arguments.length; ED++) {
-           var aD = arguments[ED];
-           for (var cD in aD)({}).hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
+   55719: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => fp,
+       f: () => uU,
+       ChangeSet: () => YU,
+       j: () => Np,
+       n: () => QU,
+       o: () => ip,
+       s: () => yU,
+       w: () => BU,
+       A: () => dp,
+       F: () => kp,
+       E: () => gp,
+       I: () => ep,
+       L: () => lp,
+       P: () => Up,
+ ... (1294 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L12` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/368.js#L1316) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/368.js#L12)

```diff
-       }, cD.apply(null, arguments)
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L14-L18` → after: `L1318-L1447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1318-L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/368.js#L1318-L1447) · [Before (L14-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/368.js#L14-L18)

```diff
-     aD.d(ED, {
-       b: () => yD,
-       f: () => vD
-     });
-     var mD = !1;
+     lp.reconfigure = lp.define(), lp.appendConfig = lp.define();
+     class Rp {
+       constructor(UU, pU, aU, EU, cU, XU) {
+         this.startState = UU, this.changes = pU, this.selection = aU, this.effects = EU, this.annotations = cU, this.scrollIntoView = XU, this._doc = null, this._state = null, aU && tU(aU, pU.newLength), cU.some((UU => UU.type == Rp.time)) || (this.annotations = cU.concat(Rp.time … [truncated]
+       }
+       static create(UU, pU, aU, EU, cU, XU) {
+         return new Rp(UU, pU, aU, EU, cU, XU)
+       }
+       get newDoc() {
+         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
+       }
+       get newSelection() {
+         return this.selection || this.startState.selection.map(this.changes)
+       }
+       get state() {
+         return this._state || this.startState.applyTransaction(this), this._state
+ ... (114 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L20` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/368.js#L1449) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/368.js#L20)

```diff
-       mD = "undefined" !== typeof localStorage
+       Gp = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
```

#### 5. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L22-L87` → after: `L1451-L1456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1451-L1456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/368.js#L1451-L1456) · [Before (L22-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/368.js#L22-L87)

```diff
-     var kD = "undefined" !== typeof process,
-       TD = mD && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || kD && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(DD) {
-         return ""
-       };
- 
-     function vD(DD, ED, aD, mD, kD) {
-       void 0 === mD && (mD = {});
-       var TD = cD({}, ID(aD), mD),
- ... (50 more removed lines; see GitHub link above)
+ 
+     function Sp(UU) {
+       if (Gp) return Gp.test(UU);
+       for (let pU = 0; pU < UU.length; pU++) {
+         let aU = UU[pU];
+         if (/\w/.test(aU) || aU > "\x80" && (aU.toUpperCase() != aU.toLowerCase() || Lp.test(aU))) return !0
```

#### 6. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L89-L114` → after: `L1458-L1620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1458-L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/368.js#L1458-L1620) · [Before (L89-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/368.js#L89-L114)

```diff
-       return {
-         name: "vfs",
-         sys: DD,
-         languageService: yD,
-         getSourceFile: function(DD) {
-           var ED;
-           return null == (ED = yD.getProgram()) ? void 0 : ED.getSourceFile(DD)
-         },
-         createFile: function(DD, ED) {
-           sD(aD.createSourceFile(DD, ED, TD.target, !1))
-         },
-         updateFile: function(DD, ED, cD) {
-           var mD = yD.getProgram().getSourceFile(DD);
-           if (!mD) throw new Error("Did not find a source file for " + DD);
-           var kD = mD.text,
-             TD = null != cD ? cD : aD.createTextSpan(0, kD.length),
- ... (10 more removed lines; see GitHub link above)
+       return !1
+     }
+     class ip {
+       constructor(UU, pU, aU, EU, cU, XU) {
+         this.config = UU, this.doc = pU, this.selection = aU, this.values = EU, this.status = UU.statusTemplate.slice(), this.computeSlot = cU, XU && (XU._state = this);
+         for (let dU = 0; dU < this.config.dynamicSlots.length; dU++) Ap(this, dU << 1);
+         this.computeSlot = null
+       }
+       field(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           aU = this.config.address[UU.id];
+         if (null != aU) return Ap(this, aU), np(this, aU);
+         if (pU) throw new RangeError("Field is not present in this state")
+       }
+       update() {
+         for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
+ ... (147 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L119-L120` → after: `L1631-L1664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1631-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/368.js#L1631-L1664) · [Before (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/368.js#L119-L120)

```diff
-     function nD(DD) {
-       throw new Error("Method '" + DD + "' is not implemented.")
+     function jp(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         EU = {};
+       for (let cU of UU)
+         for (let UU of Object.keys(cU)) {
+           let pU = cU[UU],
+             XU = EU[UU];
+           if (void 0 === XU) EU[UU] = pU;
+           else if (XU === pU || void 0 === pU);
+           else {
+             if (!Object.hasOwnProperty.call(aU, UU)) throw new Error("Config merge conflict for field " + UU);
+             EU[UU] = aU[UU](XU, pU)
+           }
+         }
+       for (let cU in pU) void 0 === EU[cU] && (EU[cU] = pU[cU]);
+       return EU
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L124-L128` → after: `L1668-L1867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1668-L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/368.js#L1668-L1867) · [Before (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/368.js#L124-L128)

```diff
-       return function() {
-         for (var aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
-         var kD = ED.apply(void 0, cD),
-           vD = "string" === typeof kD ? kD.slice(0, 80) + "..." : kD;
-         return TD.apply(void 0, ["> " + DD].concat(cD)), TD("< " + vD), kD
+       return UU == pU || UU.constructor == pU.constructor && UU.eq(pU)
+     }
+     ep.prototype.startSide = ep.prototype.endSide = 0, ep.prototype.point = !1, ep.prototype.mapMode = BU.TrackDel;
+     class tp {
+       constructor(UU, pU, aU) {
+         this.from = UU, this.to = pU, this.value = aU
+       }
+       static create(UU, pU, aU) {
+         return new tp(UU, pU, aU)
+       }
+     }
+ 
+     function Jp(UU, pU) {
+       return UU.from - pU.from || UU.value.startSide - pU.value.startSide
+     }
+     class yp {
+ ... (184 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L151-L195` → after: `L1872-L1876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1872-L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/368.js#L1872-L1876) · [Before (L151-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/368.js#L151-L195)

```diff
-       return {
-         args: [],
-         createDirectory: function() {
-           return nD("createDirectory")
-         },
-         directoryExists: sD("directoryExists", (function(ED) {
-           return Array.from(DD.keys()).some((function(DD) {
-             return DD.startsWith(ED)
-           }))
-         })),
-         exit: function() {
-           return nD("exit")
-         },
-         fileExists: sD("fileExists", (function(ED) {
-           return DD.has(ED) || DD.has(uD(ED))
-         })),
- ... (29 more removed lines; see GitHub link above)
+       if (UU.length > 1)
+         for (let pU = UU[0], aU = 1; aU < UU.length; aU++) {
+           let EU = UU[aU];
+           if (Jp(pU, EU) > 0) return UU.slice().sort(Jp);
+           pU = EU
```

#### 10. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L201-L218` → after: `L1913-L1963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1913-L1963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/368.js#L1913-L1963) · [Before (L201-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/368.js#L201-L218)

```diff
-       var mD = new Map;
-       return {
-         compilerHost: cD({}, DD, {
-           getCanonicalFileName: function(DD) {
-             return DD
-           },
-           getDefaultLibFileName: function() {
-             return "/" + aD.getDefaultLibFileName(ED)
-           },
-           getNewLine: function() {
-             return DD.newLine
-           },
-           getSourceFile: function(cD, kD) {
-             var TD, vD;
-             return mD.get(cD) || (vD = aD.createSourceFile(cD, DD.readFile(cD), null != (TD = null != kD ? kD : ED.target) ? TD : ID(aD).target, !1), mD.set(vD.fileName, vD), vD)
-           },
- ... (2 more removed lines; see GitHub link above)
+       let EU = new Map;
+       for (let XU of UU)
+         for (let UU = 0; UU < XU.chunk.length; UU++) XU.chunk[UU].maxPoint <= 0 && EU.set(XU.chunk[UU], XU.chunkPos[UU]);
+       let cU = new Set;
+       for (let XU of pU)
+         for (let UU = 0; UU < XU.chunk.length; UU++) {
+           let pU = EU.get(XU.chunk[UU]);
+           null == pU || (aU ? aU.mapPos(pU) : pU) != XU.chunkPos[UU] || (null === aU || void 0 === aU ? void 0 : aU.touchesRange(pU, pU + XU.chunk[UU].length)) || cU.add(XU.chunk[UU])
+         }
+       return cU
+     }
+     class wp {
+       constructor(UU, pU, aU) {
+         let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = UU, this.skip = pU, this.minPoint = aU, this.rank = EU
+       }
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/369.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/369.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c)

#### 1. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L22973` → after: `L4-L6291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4-L6291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/369.js#L4-L6291) · [Before (L4-L22973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/369.js#L4-L22973)

```diff
-   55606: (DD, ED, aD) => {
-     var cD = "/index.js",
-       mD = {};
-     (DD => {
-       var ED = Object.defineProperty,
-         mD = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (DD, aD) => {
-           for (var cD in aD) ED(DD, cD, {
-             get: aD[cD],
-             enumerable: !0
-           })
-         }),
-         kD = {};
-       mD(kD, {
-         ANONYMOUS: () => p5,
-         AccessFlags: () => vk,
-         AssertionLevel: () => ba,
- ... (22954 more removed lines; see GitHub link above)
+   55786: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => EU
+     });
+     const EU = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+ ... (6272 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L22975-L22977` → after: `L6293-L6298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR6293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L6293-L6298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/369.js#L6293-L6298) · [Before (L22975-L22977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/369.js#L22975-L22977)

```diff
-       function UB(DD) {
-         return 321 === DD.kind
-       }
+ /**
+  * Make all properties in T required
+  */
+ type Required<T> = {
+     [P in keyof T]-?: T[P];
+ };
```

#### 3. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L22979-L22981` → after: `L6300-L6305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR6300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L6300-L6305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/369.js#L6300-L6305) · [Before (L22979-L22981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/369.js#L22979-L22981)

```diff
-       function pB(DD) {
-         return 323 === DD.kind
-       }
+ /**
+  * Make all properties in T readonly
+  */
+ type Readonly<T> = {
+     readonly [P in keyof T]: T[P];
+ };
```

#### 4. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L22983-L22985` → after: `L6307-L6312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR6307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L6307-L6312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/369.js#L6307-L6312) · [Before (L22983-L22985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/369.js#L22983-L22985)

```diff
-       function gB(DD) {
-         return 324 === DD.kind
-       }
+ /**
+  * From T, pick a set of properties whose keys are in the union K
+  */
+ type Pick<T, K extends keyof T> = {
+     [P in K]: T[P];
+ };
```

#### 5. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L22987-L22989` → after: `L6314-L6319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR6314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L6314-L6319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/369.js#L6314-L6319) · [Before (L22987-L22989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/369.js#L22987-L22989)

```diff
-       function ZB(DD) {
-         return 329 === DD.kind
-       }
+ /**
+  * Construct a type with a set of properties K of type T
+  */
+ type Record<K extends keyof any, T> = {
+     [P in K]: T;
+ };
```

#### 6. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L22991-L22993` → after: `L6321-L6324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR6321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L6321-L6324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/369.js#L6321-L6324) · [Before (L22991-L22993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/369.js#L22991-L22993)

```diff
-       function OB(DD) {
-         return 331 === DD.kind
-       }
+ /**
+  * Exclude from T those types that are assignable to U
+  */
+ type Exclude<T, U> = T extends U ? never : T;
```

#### 7. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L22995-L22997` → after: `L6326-L6329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR6326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L6326-L6329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/369.js#L6326-L6329) · [Before (L22995-L22997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/369.js#L22995-L22997)

```diff
-       function dB(DD) {
-         return 333 === DD.kind
-       }
+ /**
+  * Extract from T those types that are assignable to U
+  */
+ type Extract<T, U> = T extends U ? T : never;
```

#### 8. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L22999-L125586` → after: `L6331-L7475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR6331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L6331-L7475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/369.js#L6331-L7475) · [Before (L22999-L125586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/369.js#L22999-L125586)

```diff
-       function DJ(DD) {
-         return 339 === DD.kind
-       }
- 
-       function EJ(DD) {
-         return 334 === DD.kind
-       }
- 
-       function aJ(DD) {
-         return 335 === DD.kind
-       }
- 
-       function cJ(DD) {
-         return 336 === DD.kind
-       }
- 
- ... (102572 more removed lines; see GitHub link above)
+ /**
+  * Construct a type with the properties of T except for those in type K.
+  */
+ type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
+ 
+ type ArrayBufferLike = ArrayBufferTypes[keyof ArrayBufferTypes];
+ 
+ declare var NaN: number;
+ 
+ declare var Infinity: number;
+ 
+ /**
+  * Provides functionality common to all JavaScript objects.
+  */
+ declare var Object: ObjectConstructor;
+ 
+ ... (1129 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/370.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/370.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4)

#### 1. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/370.js#L4-L13) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/370.js#L4)

```diff
-   55905: (DD, ED, aD) => {
+   55793: (UU, pU, aU) => {
+     function EU() {
+       return EU = Object.assign ? Object.assign.bind() : function(UU) {
+         for (var pU = 1; pU < arguments.length; pU++) {
+           var aU = arguments[pU];
+           for (var EU in aU)({}).hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
+         }
+         return UU
+       }, EU.apply(null, arguments)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/370.js#L15-L16) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/370.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => sD
+       b: () => AU,
+       c: () => HU
```

#### 3. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L8-L11` → after: `L18-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L18-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/370.js#L18-L76) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/370.js#L8-L11)

```diff
-     var cD = aD(4958),
-       mD = aD(43290),
-       kD = aD(55606),
-       TD = aD.n(kD);
+     var cU = !1;
+     try {
+       cU = "undefined" !== typeof localStorage
+     } catch (KU) {}
+     var XU = "undefined" !== typeof process,
+       dU = cU && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || XU && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(UU) {
+         return ""
+       };
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L14-L22` → after: `L79-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L79-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/370.js#L79-L156) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/370.js#L14-L22)

```diff
-       return TD().isImportDeclaration(DD) && TD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
-         const ED = DD.importClause;
-         if (!ED) return !0;
-         if (ED.isTypeOnly) return !1;
-         const aD = ED.namedBindings;
-         return !(aD && !TD().isNamespaceImport(aD)) || !!ED.name || aD.elements.some((DD => !DD.isTypeOnly))
-       }(DD) || TD().isExportDeclaration(DD) && DD.moduleSpecifier && TD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
-         return !DD.isTypeOnly && (!DD.exportClause || !TD().isNamedExports(DD.exportClause) || 0 === DD.exportClause.elements.length || DD.exportClause.elements.some((DD => !DD.isTypeOnly)))
-       }(DD) ? DD.moduleSpecifier.text : TD().isImportEqualsDeclaration(DD) && !DD.isTypeOnly && TD().isExternalModuleReference(DD.moduleReference) && DD.moduleReference.expression && TD().isStringLiteral(DD.moduleReference.expression) ? DD.moduleReference.expression.text : TD().i … [truncated]
+       throw new Error("Method '" + UU + "' is not implemented.")
+     }
+ 
+     function hU(UU, pU) {
+       return function() {
+         for (var aU = arguments.length, EU = new Array(aU), cU = 0; cU < aU; cU++) EU[cU] = arguments[cU];
+         var XU = pU.apply(void 0, EU),
+           HU = "string" === typeof XU ? XU.slice(0, 80) + "..." : XU;
+         return dU.apply(void 0, ["> " + UU].concat(EU)), dU("< " + HU), XU
+       }
+     }
+     var DU = function(UU) {
+         return EU({}, UU.getDefaultCompilerOptions(), {
+           jsx: UU.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (62 more added lines; see GitHub link above)
```
