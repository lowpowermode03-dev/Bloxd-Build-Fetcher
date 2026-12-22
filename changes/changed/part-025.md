# Changed — Bundle Modifications Report (Part 025 / 091)

- **Updated at**: `2026-12-23T01:02 JST`
- **Part**: `25 / 91` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 47. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3951-L3953` → after: `L783-L895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L783-L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L783-L895) · [Before (L3951-L3953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3951-L3953)

```diff
-     var uE = XE(129),
-       OE = XE(6894);
-     const pE = "webgpuPipeline";
+     var Qk = Gk(27);
+     const hk = 1500,
+       ck = 1e3,
+       xk = {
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
+ ... (97 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3956` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L898) · [Before (L3956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3956)

```diff
-       return EE.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+       return kk instanceof Error && Hk.has(kk.message) ? kk.message : void 0
```

#### 49. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3960-L3967` → after: `L901-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L901-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L901-L902) · [Before (L3960-L3967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3960-L3967)

```diff
-     function DE() {
-       if (null === UE) try {
-         EE = (0, uE.getBrowserName)(), mE = (0, uE.getBrowserVersion)(), XE = (0, uE.getOperatingSystem)(), OE = (0, uE.getOperatingSystemVersion)(), UE = `${EE.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===mE?"unknown":lE(mE)}-${XE}${void 0===OE?"":`_${lE(OE)}`}`
-       } catch (pE) {
-         console.warn("The user agent couldn't be read for its browser code", pE), UE = "unknown"
-       }
-       var EE, mE, XE, OE;
-       return UE
+     function dk(kk) {
+       Qk.l.Ij("hideBottomMessage", kk.text)
```

#### 50. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3970-L4012` → after: `L905-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L905-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L905-L912) · [Before (L3970-L4012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3970-L4012)

```diff
-     function qE() {
-       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const mE = `WGPU-${DE()}`,
-         uE = (EE, uE) => {
-           const {
-             reason: lE,
-             message: UE
-           } = uE, DE = String(UE);
-           if ((0, OE.v)(lE, DE)) return;
-           const qE = {
-             pipeline: null !== EE && void 0 !== EE ? EE : "",
-             reason: String(lE),
-             browserMessage: DE
-           };
-           Promise.resolve().then((() => XE(41354))).then((EE => {
-             let {
- ... (27 more removed lines; see GitHub link above)
+     function Zk(kk) {
+       var mk;
+       const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
+       Qk.l.Ij("showBottomMessage", {
+         message: kk.text,
+         timeoutLength: Gk,
+         type: kk.type
+       })
```

#### 51. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4015` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L915) · [Before (L4015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4015)

```diff
-   10112: (EE, mE, XE) => {
+   13145: (kk, mk, Gk) => {
```

#### 52. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4017-L4018` → after: `L917-L918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L917-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L917-L918) · [Before (L4017-L4018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4017-L4018)

```diff
-       c: () => QE,
-       d: () => SE,
+       b: () => Jk,
+       f: () => xk,
```

#### 53. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4020` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L920) · [Before (L4020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4020)

```diff
-       i: () => HE
+       j: () => ck
```

#### 54. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4022-L4039` → after: `L922-L923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L922-L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L922-L923) · [Before (L4022-L4039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4022-L4039)

```diff
-     var uE = XE(5755);
-     const OE = 8,
-       pE = 3,
-       lE = 1,
-       UE = 2,
-       DE = 4,
-       qE = 8,
-       CE = 16,
-       IE = 32,
-       cE = 64,
-       LE = 128,
-       ME = 256,
-       eE = 512,
-       AE = 1024,
-       PE = 2048,
-       oE = 16384,
- ... (2 more removed lines; see GitHub link above)
+     let Qk = Promise.resolve(),
+       hk = !1;
```

#### 55. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4042-L4044` → after: `L926-L933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L926-L933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L926-L933) · [Before (L4042-L4044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4042-L4044)

```diff
-       if (!EE) return 0;
-       const mE = TE.indexOf(EE);
-       if (mE <= 0) throw new Error(`"${EE}" is not a shader pack hook function`);
+       Qk = kk, hk = !1;
+       const mk = () => {
+         Qk === kk && (hk = !1)
+       };
+       kk.then(mk, mk)
+     }
+ 
+     function xk() {
```

#### 56. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4048-L4051` → after: `L937-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L937-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L937-L941) · [Before (L4048-L4051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4048-L4051)

```diff
-     function bE(EE) {
-       if (0 === EE) return null;
-       const mE = TE[EE];
-       if (void 0 === mE) throw new Error(`${EE} is not a shader pack hook function id`);
+     function Hk() {
+       hk = !0
+     }
+ 
+     function Jk() {
```

#### 57. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4056-L4060` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L959) · [Before (L4056-L4060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4056-L4060)

```diff
-       const mE = uE.b.length;
-       return {
-         strict: EE >= mE,
-         program: uE.b[EE % mE]
-       }
+       return xk(kk) === Qk.c.gameOrPluginOnPlayerAuthRejected.code
```

#### 58. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4064` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L963) · [Before (L4064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4064)

```diff
-       return Number(EE.strict) * uE.b.length + uE.b.indexOf(EE.program)
+       return "object" === typeof kk && null !== kk ? kk.code : void 0
```

#### 59. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4068` → after: `L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L968) · [Before (L4068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4068)

```diff
-       return "" === EE ? [] : EE.split(" ")
+       return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && Hk.has(kk.code)
```

#### 60. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4071-L4075` → after: `L972-L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L972-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L972-L973) · [Before (L4071-L4075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4071-L4075)

```diff
-     function zE(EE) {
-       if (null === EE) return 0;
-       if (EE === uE.e) return ME;
-       if (EE === uE.d) return eE;
-       throw new Error(`"${EE}" is not what bloxdSky calls`)
+     function Zk() {
+       return dk++, 1 === dk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 61. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4079-L4095` → after: `L977-L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L977-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L977-L978) · [Before (L4079-L4095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4079-L4095)

```diff
-       const mE = {
-         variantFlags: new Uint16Array(OE),
-         hooks: new Uint8Array(OE * pE),
-         moduleCodes: Array(OE).fill(""),
-         reads: Array(2 * OE).fill("")
-       };
-       for (const XE of EE) {
-         const EE = hE(XE.key),
-           uE = (EE, mE) => null === XE.hooks.surface || XE.reads.fragment.includes(EE) ? 0 : mE;
-         mE.variantFlags[EE] = (XE.sceneDepth ? lE : 0) | (XE.movesVertices ? UE : 0) | (XE.sunShadow ? DE : 0) | (XE.airShadow ? qE : 0) | (XE.discards ? CE : 0) | uE("localPosition", IE) | uE("enchantSpeed", cE) | uE("enchantTier", LE) | zE(XE.sky) | (XE.noise ? AE : 0) | (XE.st … [truncated]
-       }
-       if (EE.some((EE => void 0 !== EE.retryModuleCode))) {
-         const XE = Array(OE).fill("");
-         for (const mE of EE) XE[hE(mE.key)] = mE.retryModuleCode ?? "";
-         mE.moduleCodes.push(...XE)
-       }
- ... (1 more removed lines; see GitHub link above)
+       var mk;
+       return null !== (mk = Object.keys(hk.b).find((mk => hk.b[mk] === kk))) && void 0 !== mk ? mk : null
```

#### 62. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4099-L4134` → after: `L982-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L982-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L982-L988) · [Before (L4099-L4134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4099-L4134)

```diff
-       const {
-         hooks: mE,
-         moduleCodes: XE,
-         reads: IE
-       } = EE;
-       return Array.from(EE.variantFlags, ((EE, cE) => {
-         const LE = cE * pE,
-           TE = XE[OE + cE];
-         return {
-           key: HE(cE),
-           hooks: {
-             vertex: bE(mE[LE]),
-             surface: bE(mE[LE + 1]),
-             light: bE(mE[LE + 2])
-           },
-           moduleCode: XE[cE],
- ... (20 more removed lines; see GitHub link above)
+       return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const nk = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 63. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4137` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L991) · [Before (L4137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4137)

```diff
-   41448: (EE, mE, XE) => {
+   13151: (kk, mk, Gk) => {
```

#### 64. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4139-L4154` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L993) · [Before (L4139-L4154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4139-L4154)

```diff
-       B: () => JE,
-       C: () => AE,
-       E: () => PE,
-       H: () => oE,
-       d: () => OE,
-       e: () => uE,
-       g: () => eE,
-       i: () => LE,
-       l: () => TE,
-       p: () => CE,
-       q: () => IE,
-       t: () => pE,
-       u: () => qE,
-       v: () => UE,
-       y: () => DE,
-       z: () => lE
+       b: () => xk
```

#### 65. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4156-L4209` → after: `L995-L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L995-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L995-L997) · [Before (L4156-L4209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4156-L4209)

```diff
-     const uE = 3,
-       OE = 0,
-       pE = 1,
-       lE = 2,
-       UE = {
-         uniform: 3,
-         dc: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       DE = 10,
-       qE = {
-         uniform: 11,
- ... (38 more removed lines; see GitHub link above)
+     var Qk = Gk(19),
+       hk = Gk(1109),
+       ck = Gk(110);
```

#### 66. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4212-L4221` → after: `L1000-L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1000-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L1000-L1001) · [Before (L4212-L4221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4212-L4221)

```diff
-       const EE = ME.map((EE => {
-           let {
-             name: mE,
-             type: XE
-           } = EE;
-           return `    ${mE}: ${XE},\n`
-         })).join(""),
-         mE = `@group(${uE})`,
-         XE = CE;
-       return `struct ${cE} {\n${EE}}\n${mE} @binding(${OE}) var<uniform> ${LE}: ${cE};\n${mE} @binding(${XE.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${mE} @binding(${XE.sampler}) var bloxdNoiseSampler: sampler;\n`
+       const kk = Qk.b.get("clientEscMenuOptions");
+       return Qk.b.get("isTouchScreen") || (0, ck.isMobile)() ? (0, hk.s)(kk) : kk.mouseSensitivity
```

#### 67. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4224-L4228` → after: `L1011-L1017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1011-L1017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L1011-L1017) · [Before (L4224-L4228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4224-L4228)

```diff
-     function PE() {
-       const EE = new Uint8Array(IE * IE * 4);
-       for (let mE = 0; mE < EE.length; mE++) {
-         let XE = mE ^ mE >>> 16;
-         XE = Math.imul(XE, 2146121005), XE ^= XE >>> 15, XE = Math.imul(XE, 2221713035), EE[mE] = (XE ^ XE >>> 16) >>> 24
+     function hk(kk) {
+       if (!kk.startsWith("{")) return kk;
+       let mk;
+       try {
+         mk = JSON.parse(kk)
+       } catch {
+         return kk
```

#### 68. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4230` → after: `L1019-L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1019-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L1019-L1025) · [Before (L4230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4230)

```diff
-       return EE
+       return function(kk) {
+         if (null === (0, Qk.hd)(kk)) return !1;
+         const {
+           params: mk
+         } = kk;
+         return void 0 === mk || "object" === typeof mk && null !== mk && Object.values(mk).every((kk => "string" === typeof kk))
+       }(mk) ? mk : kk
```

#### 69. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4233-L4237` → after: `L1030-L1031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1030-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L1030-L1031) · [Before (L4233-L4237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4233-L4237)

```diff
-     function oE(EE, mE) {
-       const XE = new DataView(EE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, eE),
-         [uE, OE, pE, lE, UE, DE] = ME;
-       XE.setFloat32(uE.offset, mE.seconds, !0), XE.setUint32(OE.offset, mE.lit ? 1 : 0, !0);
-       for (let qE = 0; qE < 3; qE++) XE.setInt32(pE.offset + 4 * qE, mE.renderOffset[qE], !0), XE.setFloat32(lE.offset + 4 * qE, mE.sunDirection[qE], !0), XE.setFloat32(UE.offset + 4 * qE, mE.eyePosition[qE], !0), XE.setFloat32(DE.offset + 4 * qE, mE.shadowDirection[qE], !0)
+     function Hk(kk) {
+       return (0, ck.y)(xk.e.get().getCurrentLanguageCode(), kk.translationKey, kk.params)
```

#### 70. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4241-L4248` → after: `L1035-L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1035-L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L1035-L1036) · [Before (L4241-L4248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4241-L4248)

```diff
-       const mE = new Uint32Array(Math.max(1, EE.length));
-       return EE.forEach(((EE, XE) => {
-         let {
-           id: uE,
-           rotation: OE
-         } = EE;
-         mE[XE] = 65535 & uE | (3 & OE) << 16
-       })), mE
+       const mk = hk(kk);
+       return "string" === typeof mk ? mk : Hk(mk)
```

#### 71. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4250-L4253` → after: `L1038-L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1038-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L1038-L1046) · [Before (L4250-L4253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4250-L4253)

```diff
-     const TE = {
-       off: 0,
-       strict: 1,
-       allow: 2
+ 
+     function dk(kk) {
+       const mk = hk(kk);
+       return "string" === typeof mk ? mk : Hk({
+         translationKey: "moderation:kicked",
+         params: {
+           reason: Hk(mk)
+         }
+       })
```

#### 72. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4256` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L1049) · [Before (L4256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4256)

```diff
-   41509: (EE, mE, XE) => {
+   10177: (kk, mk, Gk) => {
```

#### 73. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4258-L4262` → after: `L1051-L1054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1051-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L1051-L1054) · [Before (L4258-L4262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4258-L4262)

```diff
-       e: () => uE,
-       h: () => pE,
-       j: () => DE,
-       n: () => lE,
-       p: () => OE
+       b: () => Zk,
+       f: () => xk,
+       i: () => hk,
+       k: () => Mk
```

#### 74. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4264-L4268` → after: `L1056-L1058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1056-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L1056-L1058) · [Before (L4264-L4268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4264-L4268)

```diff
-     const uE = /^alloc_failed (\d+) bytes$/;
- 
-     function OE(EE, mE) {
-       return pE(EE, mE) ? `trap=alloc_failed ${mE} bytes` : `trap=${EE}`
-     }
+     const Qk = {
+       reason: "matchNotKept"
+     };
```

#### 75. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4270-L4271` → after: `L1060-L1061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1060-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L1060-L1061) · [Before (L4270-L4271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4270-L4271)

```diff
-     function pE(EE, mE) {
-       return "unreachable" === EE && mE > 0
+     function hk(kk) {
+       return "object" === typeof kk && null !== kk && kk.reason === Qk.reason
```

#### 76. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4274-L4289` → after: `L1068-L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1068-L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L1068-L1069) · [Before (L4274-L4289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4274-L4289)

```diff
-     function lE(EE, mE, XE) {
-       const uE = function(EE) {
-         return EE instanceof WebAssembly.RuntimeError ? /unreachable/i.test(EE.message) ? "unreachable" : /out of bounds/i.test(EE.message) ? "out_of_bounds" : "runtime_error" : (EE instanceof RangeError || EE instanceof Error && "InternalError" === EE.name) && /call stack|recurs … [truncated]
-       }(EE);
-       if ("unreachable" !== uE) return {
-         kind: uE,
-         panic: null,
-         refusedBytes: 0
-       };
-       const OE = mE(),
-         pE = XE();
-       return {
-         kind: uE,
-         panic: pE > 0 ? null : OE,
-         refusedBytes: pE
-       }
+     function dk(kk) {
+       return "string" === typeof kk && Jk.test(kk)
```

#### 77. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4291` → after: `L1071-L1073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1071-L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L1071-L1073) · [Before (L4291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4291)

```diff
-     const UE = 300;
+     const Zk = /^[0-9A-Za-z_-]{1,24}$/;
+     const jk = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
+     new RegExp(`(${Jk.source})|(${jk.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
```

#### 78. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4294` → after: `L1076-L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1076-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L1076-L1078) · [Before (L4294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4294)

```diff
-       return EE.replace(/\s*\n\s*/g, " / ").slice(0, UE)
+       return dk(kk) || function(kk) {
+         return "string" === typeof kk && jk.test(kk)
+       }(kk)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L2)

```diff
- export const ids = [190];
+ export const ids = [190, 191];
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L4)

```diff
-   10112: (EE, mE, XE) => {
+   10273: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L6) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L6-L9)

```diff
-       c: () => QE,
-       d: () => SE,
-       h: () => hE,
-       i: () => HE
+       d: () => hk
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L11-L28` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L8) · [Before (L11-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L11-L28)

```diff
-     var uE = XE(5755);
-     const OE = 8,
-       pE = 3,
-       lE = 1,
-       UE = 2,
-       DE = 4,
-       qE = 8,
-       CE = 16,
-       IE = 32,
-       cE = 64,
-       LE = 128,
-       ME = 256,
-       eE = 512,
-       AE = 1024,
-       PE = 2048,
-       oE = 16384,
- ... (2 more removed lines; see GitHub link above)
+     var Qk = Gk(1322);
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L31-L34` → after: `L11-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L11-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L11-L24) · [Before (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L31-L34)

```diff
-       if (!EE) return 0;
-       const mE = TE.indexOf(EE);
-       if (mE <= 0) throw new Error(`"${EE}" is not a shader pack hook function`);
-       return mE
+       let {
+         href: mk,
+         children: Gk
+       } = kk;
+       return (0, Qk.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: mk,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [Gk, " ", (0, Qk.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L37-L41` → after: `L47-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L47-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L47-L59) · [Before (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L37-L41)

```diff
-     function bE(EE) {
-       if (0 === EE) return null;
-       const mE = TE[EE];
-       if (void 0 === mE) throw new Error(`${EE} is not a shader pack hook function id`);
-       return mE
+     function jk() {
+       const {
+         t: kk
+       } = (0, Qk.F)();
+       return (0, ck.jsxs)(ck.Fragment, {
+         children: [kk("aiHelperSafetyCheck:notice"), " ", (0, ck.jsx)(hk.d, {
+           href: dk,
+           children: kk("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, ck.jsx)(hk.d, {
+           href: Zk,
+           children: kk("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L44-L49` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L62-L71) · [Before (L44-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L44-L49)

```diff
-     function HE(EE) {
-       const mE = uE.b.length;
-       return {
-         strict: EE >= mE,
-         program: uE.b[EE % mE]
-       }
+     function Mk() {
+       const {
+         t: kk
+       } = (0, Qk.F)();
+       return (0, ck.jsxs)(ck.Fragment, {
+         children: [kk("superBotXd:deepSeekNotice"), " ", (0, ck.jsx)(hk.d, {
+           href: xk,
+           children: kk("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L52-L53` → after: `L74-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L74-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L74-L86) · [Before (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L52-L53)

```diff
-     function hE(EE) {
-       return Number(EE.strict) * uE.b.length + uE.b.indexOf(EE.program)
+     function nk() {
+       const {
+         t: kk
+       } = (0, Qk.F)();
+       return (0, ck.jsxs)(ck.Fragment, {
+         children: [kk("aiHelperChatGpt:notice"), " ", (0, ck.jsx)(hk.d, {
+           href: Hk,
+           children: kk("aiHelperChatGpt:terms")
+         }), " ", (0, ck.jsx)(hk.d, {
+           href: Jk,
+           children: kk("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L57` → after: `L108-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L108-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L108-L223) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L57)

```diff
-       return "" === EE ? [] : EE.split(" ")
+       let {
+         allowsPersonalizedAds: mk
+       } = kk;
+       return (0, Xk.jsxs)(Xk.Fragment, {
+         children: [(0, Xk.jsx)("h2", {
+           children: "4. Cookies and Tracking Technologies"
+         }), (0, Xk.jsx)("h3", {
+           children: "4.1 What Are Cookies?"
+         }), (0, Xk.jsx)("p", {
+           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
+         }), (0, Xk.jsx)("h3", {
+           children: "4.2 Types of Cookies We Use"
+         }), (0, Xk.jsx)("p", {
+           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
+         }), (0, Xk.jsxs)("table", {
+           children: [(0, Xk.jsxs)("tr", {
+ ... (100 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L61-L64` → after: `L227-L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L227-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L227-L585) · [Before (L61-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L61-L64)

```diff
-       if (null === EE) return 0;
-       if (EE === uE.e) return ME;
-       if (EE === uE.d) return eE;
-       throw new Error(`"${EE}" is not what bloxdSky calls`)
+       let {
+         allowsPersonalizedAds: mk
+       } = kk;
+       return (0, Xk.jsxs)(Xk.Fragment, {
+         children: [(0, Xk.jsx)("h2", {
+           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
+         }), (0, Xk.jsx)("h3", {
+           children: "2.1 Visitors"
+         }), (0, Xk.jsx)("h4", {
+           children: "2.1.1 Data Collection and Usage"
+         }), (0, Xk.jsxs)("p", {
+           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
+         }), (0, Xk.jsxs)("table", {
+           children: [(0, Xk.jsxs)("tr", {
+             children: [(0, Xk.jsx)("td", {
+               children: (0, Xk.jsx)("p", {
+ ... (343 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L68-L72` → after: `L590-L1527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L590-L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L590-L1527) · [Before (L68-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L68-L72)

```diff
-       const mE = {
-         variantFlags: new Uint16Array(OE),
-         hooks: new Uint8Array(OE * pE),
-         moduleCodes: Array(OE).fill(""),
-         reads: Array(2 * OE).fill("")
+       let {
+         allowsPersonalizedAds: mk
+       } = kk;
+       const Gk = mk ? ", personalized with your consent" : "";
+       return (0, Xk.jsxs)(Xk.Fragment, {
+         children: [(0, Xk.jsx)("h3", {
+           children: "3.3 Service Providers"
+         }), (0, Xk.jsx)("p", {
+           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
+         }), (0, Xk.jsx)("h4", {
+           children: "Hosting and Data Storage"
+         }), (0, Xk.jsxs)("table", {
+           children: [(0, Xk.jsxs)("tr", {
+             children: [(0, Xk.jsx)("td", {
+               children: (0, Xk.jsx)("p", {
+                 children: "Service Provider"
+ ... (922 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L74-L84` → after: `L1529-L1532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1529-L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L1529-L1532) · [Before (L74-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L74-L84)

```diff
-       for (const XE of EE) {
-         const EE = hE(XE.key),
-           uE = (EE, mE) => null === XE.hooks.surface || XE.reads.fragment.includes(EE) ? 0 : mE;
-         mE.variantFlags[EE] = (XE.sceneDepth ? lE : 0) | (XE.movesVertices ? UE : 0) | (XE.sunShadow ? DE : 0) | (XE.airShadow ? qE : 0) | (XE.discards ? CE : 0) | uE("localPosition", IE) | uE("enchantSpeed", cE) | uE("enchantTier", LE) | zE(XE.sky) | (XE.noise ? AE : 0) | (XE.st … [truncated]
-       }
-       if (EE.some((EE => void 0 !== EE.retryModuleCode))) {
-         const XE = Array(OE).fill("");
-         for (const mE of EE) XE[hE(mE.key)] = mE.retryModuleCode ?? "";
-         mE.moduleCodes.push(...XE)
-       }
-       return mE
+     new Set;
+ 
+     function Rk(kk, mk) {
+       return kk.replace(/^the /, "").localeCompare(mk.replace(/^the /, ""))
```

#### 13. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L87` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L1538) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L87)

```diff
-     function SE(EE) {
+     function Lk() {
```

#### 14. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L89-L95` → after: `L1540-L1561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1540-L1561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L1540-L1561) · [Before (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L89-L95)

```diff
-         hooks: mE,
-         moduleCodes: XE,
-         reads: IE
-       } = EE;
-       return Array.from(EE.variantFlags, ((EE, cE) => {
-         const LE = cE * pE,
-           TE = XE[OE + cE];
+         countries: kk,
+         subdivisions: mk
+       } = function(kk) {
+         const mk = [],
+           Gk = [];
+         for (const [Qk, hk] of Object.entries(qk))
+           if ("bySubdivision" === hk.status) {
+             const mk = Object.entries(Ck).filter((mk => {
+               let [Gk, hk] = mk;
+               return Gk.startsWith(`${Qk}-`) && kk(hk)
+             })).map((kk => {
+               let [, mk] = kk;
+               return mk.name
+             }));
+             mk.length > 0 && Gk.push({
+               country: hk.name,
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L97-L121` → after: `L1563-L1564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1563-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L1563-L1564) · [Before (L97-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L97-L121)

```diff
-           key: HE(cE),
-           hooks: {
-             vertex: bE(mE[LE]),
-             surface: bE(mE[LE + 1]),
-             light: bE(mE[LE + 2])
-           },
-           moduleCode: XE[cE],
-           sceneDepth: 0 !== (EE & lE),
-           sunShadow: 0 !== (EE & DE),
-           airShadow: 0 !== (EE & qE),
-           movesVertices: 0 !== (EE & UE),
-           discards: 0 !== (EE & CE),
-           sky: 0 !== (EE & ME) ? uE.e : 0 !== (EE & eE) ? uE.d : null,
-           noise: 0 !== (EE & AE),
-           stars: 0 !== (EE & PE),
-           texel: 0 !== (EE & oE),
- ... (9 more removed lines; see GitHub link above)
+           countries: mk.sort(Rk),
+           subdivisions: Gk.sort(((kk, mk) => Rk(kk.country, mk.country)))
```

#### 16. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L123` → after: `L1566-L1584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1566-L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L1566-L1584) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L123)

```diff
-       }))
+       }((kk => {
+         let {
+           status: mk
+         } = kk;
+         return "off" === mk
+       }));
+       return (0, Xk.jsxs)("ul", {
+         children: [(0, Xk.jsxs)("li", {
+           children: ["Countries and territories: ", Pk.format(kk), "."]
+         }), mk.map((kk => {
+           let {
+             country: mk,
+             names: Gk
+           } = kk;
+           return (0, Xk.jsxs)("li", {
+             children: ["In ", mk, ": ", Pk.format(Gk), "."]
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L201-L210` → after: `L1588-L1621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1588-L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L1588-L1621) · [Before (L201-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L201-L210)

```diff
-       const EE = ME.map((EE => {
-           let {
-             name: mE,
-             type: XE
-           } = EE;
-           return `    ${mE}: ${XE},\n`
-         })).join(""),
-         mE = `@group(${uE})`,
-         XE = CE;
-       return `struct ${cE} {\n${EE}}\n${mE} @binding(${OE}) var<uniform> ${LE}: ${cE};\n${mE} @binding(${XE.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${mE} @binding(${XE.sampler}) var bloxdNoiseSampler: sampler;\n`
+       return (0, Xk.jsxs)(Xk.Fragment, {
+         children: [(0, Xk.jsx)("h3", {
+           id: "session-recordings",
+           children: "2.5 Session Recordings"
+         }), (0, Xk.jsx)("p", {
+           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
+         }), (0, Xk.jsx)("p", {
+           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
+         }), (0, Xk.jsx)("p", {
+           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
+         }), (0, Xk.jsx)("p", {
+           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
+         }), (0, Xk.jsx)("p", {
+           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
+         }), (0, Xk.jsx)("p", {
+           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L214-L219` → after: `L1625-L1633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1625-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L1625-L1633) · [Before (L214-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L214-L219)

```diff
-       const EE = new Uint8Array(IE * IE * 4);
-       for (let mE = 0; mE < EE.length; mE++) {
-         let XE = mE ^ mE >>> 16;
-         XE = Math.imul(XE, 2146121005), XE ^= XE >>> 15, XE = Math.imul(XE, 2221713035), EE[mE] = (XE ^ XE >>> 16) >>> 24
-       }
-       return EE
+       return (0, Xk.jsxs)(Xk.Fragment, {
+         children: [(0, Xk.jsx)("h3", {
+           children: "2.6 Our Staff Analytics Tool"
+         }), (0, Xk.jsx)("p", {
+           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
+         }), (0, Xk.jsx)("p", {
+           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
+         })]
+       })
```

#### 19. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L222-L226` → after: `L1638-L1718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1638-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L1638-L1718) · [Before (L222-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L222-L226)

```diff
-     function oE(EE, mE) {
-       const XE = new DataView(EE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, eE),
-         [uE, OE, pE, lE, UE, DE] = ME;
-       XE.setFloat32(uE.offset, mE.seconds, !0), XE.setUint32(OE.offset, mE.lit ? 1 : 0, !0);
-       for (let qE = 0; qE < 3; qE++) XE.setInt32(pE.offset + 4 * qE, mE.renderOffset[qE], !0), XE.setFloat32(lE.offset + 4 * qE, mE.sunDirection[qE], !0), XE.setFloat32(UE.offset + 4 * qE, mE.eyePosition[qE], !0), XE.setFloat32(DE.offset + 4 * qE, mE.shadowDirection[qE], !0)
+     function Sk() {
+       return (0, Xk.jsxs)(Xk.Fragment, {
+         children: [(0, Xk.jsx)("h2", {
+           children: "8. Your Rights"
+         }), (0, Xk.jsx)("h3", {
+           children: "8.1 Your Choices and Control"
+         }), (0, Xk.jsx)("p", {
+           children: "As a user of Bloxd.io, you have the right to:"
+         }), (0, Xk.jsxs)("ul", {
+           children: [(0, Xk.jsx)("li", {
+             children: "Access Your Data: Request a copy of the personal information we hold about you."
+           }), (0, Xk.jsx)("li", {
+             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
+           }), (0, Xk.jsx)("li", {
+             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
+           }), (0, Xk.jsx)("li", {
+ ... (65 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L230-L237` → after: `L1722-L1761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1722-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L1722-L1761) · [Before (L230-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L230-L237)

```diff
-       const mE = new Uint32Array(Math.max(1, EE.length));
-       return EE.forEach(((EE, XE) => {
-         let {
-           id: uE,
-           rotation: OE
-         } = EE;
-         mE[XE] = 65535 & uE | (3 & OE) << 16
-       })), mE
+       let {
+         section: mk
+       } = kk;
+       return (0, Xk.jsxs)(Xk.Fragment, {
+         children: [(0, Xk.jsxs)("h3", {
+           children: [mk, " The AI Helper in the Code Editor"]
+         }), (0, Xk.jsx)("p", {
+           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
+         }), (0, Xk.jsxs)("ul", {
+           children: [(0, Xk.jsxs)("li", {
+             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
+               href: lk.i,
+               children: "business privacy terms"
+             }), " say."]
+           }), (0, Xk.jsx)("li", {
+             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L239-L242` → after: `L1763-L2065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1763-L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/190.js#L1763-L2065) · [Before (L239-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/190.js#L239-L242)

```diff
-     const TE = {
-       off: 0,
-       strict: 1,
-       allow: 2
+ 
+     function Dk(kk) {
+       let {
+         section: mk
+       } = kk;
+       return (0, Xk.jsxs)(Xk.Fragment, {
+         children: [(0, Xk.jsx)("h4", {
+           children: "AI Helper"
+         }), (0, Xk.jsxs)("table", {
+           children: [(0, Xk.jsxs)("tr", {
+             children: [(0, Xk.jsx)("td", {
+               children: (0, Xk.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, Xk.jsx)("td", {
+               children: (0, Xk.jsx)("p", {
+ ... (287 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4-L8` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/191.js#L4-L13) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/191.js#L4-L8)

```diff
-   38471: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       compilePagePack: () => CE,
-       prefetchCompiler: () => DE,
-       reconcileHint: () => qE
+   10268: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       WorldCodeAiChatGptNotice: () => nk,
+       WorldCodeAiDeepSeekNotice: () => Mk,
+       WorldCodeAiMistralNotice: () => jk,
+       d: () => xk,
+       e: () => Zk,
+       i: () => dk,
+       m: () => Jk,
+       p: () => Hk
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L10-L14` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L15-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/191.js#L15-L22) · [Before (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/191.js#L10-L14)

```diff
-     var uE = XE(10098),
-       OE = XE(10127),
-       pE = XE(5810),
-       lE = XE(10115),
-       UE = XE(10120);
+     var Qk = Gk(1424),
+       hk = Gk(10273),
+       ck = Gk(1322);
+     const xk = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       Hk = "https://openai.com/policies/terms-of-use/",
+       Jk = "https://openai.com/policies/privacy-policy/",
+       dk = "https://openai.com/enterprise-privacy/",
+       Zk = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L47-L90` → after: `L26-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L26-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/191.js#L26-L36) · [Before (L47-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/191.js#L47-L90)

```diff
-         name: ME,
-         keepCircleShadows: eE
-       } = IE.manifest, AE = (0, UE.shippedPresetOf)(IE);
-       return {
-         status: "active",
-         pack: {
-           name: ME,
-           variants: LE.variants,
-           keepCircleShadows: !0 === eE,
-           ...AE && {
-             preset: AE,
-             presetCopy: IE
-           }
-         }
-       }
-     }
- ... (28 more removed lines; see GitHub link above)
+         t: kk
+       } = (0, Qk.F)();
+       return (0, ck.jsxs)(ck.Fragment, {
+         children: [kk("aiHelperSafetyCheck:notice"), " ", (0, ck.jsx)(hk.d, {
+           href: dk,
+           children: kk("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, ck.jsx)(hk.d, {
+           href: Zk,
+           children: kk("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L93-L158` → after: `L39-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L39-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/191.js#L39-L48) · [Before (L93-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/191.js#L93-L158)

```diff
-     function IE(EE, mE, XE) {
-       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, UE.w)();
-       return cE(EE, EE.WG(mE, (0, lE.shaderPackTextures)()), XE, uE)
-     }
-     async function cE(EE, mE, XE, OE) {
-       if (mE.errors.length > 0) return ME(EE, mE.errors, mE);
-       const pE = await
-       function(EE) {
-         return (0, UE.e)(EE, "validate the shader pack")
-       }(OE);
-       if (!pE) return null;
-       if (void 0 !== XE && (0, uE.t)(XE)) return ME(EE, [], mE);
-       const lE = await async function(EE) {
-         try {
-           return await EE.requestDevice()
-         } catch (mE) {
- ... (50 more removed lines; see GitHub link above)
+     function Mk() {
+       const {
+         t: kk
+       } = (0, Qk.F)();
+       return (0, ck.jsxs)(ck.Fragment, {
+         children: [kk("superBotXd:deepSeekNotice"), " ", (0, ck.jsx)(hk.d, {
+           href: xk,
+           children: kk("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L161-L169` → after: `L51-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L51-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/191.js#L51-L63) · [Before (L161-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/191.js#L161-L169)

```diff
-     function ME(EE, mE, XE) {
-       return {
-         headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
-         ok: 0 === mE.length,
-         errors: mE.slice(0, DE),
-         moreErrors: Math.max(0, mE.length - DE),
-         offInStrict: XE.offInStrict,
-         warnings: XE.warnings
-       }
+     function nk() {
+       const {
+         t: kk
+       } = (0, Qk.F)();
+       return (0, ck.jsxs)(ck.Fragment, {
+         children: [kk("aiHelperChatGpt:notice"), " ", (0, ck.jsx)(hk.d, {
+           href: Hk,
+           children: kk("aiHelperChatGpt:terms")
+         }), " ", (0, ck.jsx)(hk.d, {
+           href: Jk,
+           children: kk("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/192.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/192.js#L2)

```diff
- export const ids = [192];
+ export const ids = [191, 192, 707];
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/192.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/192.js#L4)

```diff
-   43482: (EE, mE, XE) => {
+   10273: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/192.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/192.js#L6-L7)

```diff
-       b: () => LE,
-       installListedShaderPack: () => cE
+       d: () => hk
```

#### 4. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L9-L55` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/192.js#L8-L13) · [Before (L9-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/192.js#L9-L55)

```diff
-     var uE = XE(7934),
-       OE = XE(5769),
-       pE = XE(1547),
-       lE = XE(10098),
-       UE = XE(5766),
-       DE = XE(5758),
-       qE = XE(5801),
-       CE = XE(10127),
-       IE = XE(10115);
-     async function cE(EE) {
-       const mE = await (0, lE.loadPageShaderPackCompiler)();
-       if (null === mE) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const XE = await LE(EE, mE);
- ... (31 more removed lines; see GitHub link above)
+     var Qk = Gk(1322);
+ 
+     function hk(kk) {
+       let {
+         href: mk,
+         children: Gk
```

#### 5. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L57-L84` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L15-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/192.js#L15-L24) · [Before (L57-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/192.js#L57-L84)

```diff
-       if (!(0, UE.f)(lE)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const qE = (0, OE.t)(XE.files);
-       if ("string" === typeof qE) return console.error(`A listed shader pack breaks the pack rules: ${qE}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const cE = await (0, IE.m)(mE, qE);
-       if (!1 === (null === cE || void 0 === cE ? void 0 : cE.ok)) return {
-         kind: "failed",
-         reason: "errors"
-       };
-       const LE = {
-         manifest: (0, uE.j)(EE, {
- ... (12 more removed lines; see GitHub link above)
+       return (0, Qk.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: mk,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [Gk, " ", (0, Qk.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L87` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/192.js#L27) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/192.js#L87)

```diff
-   10115: (EE, mE, XE) => {
+   10268: (kk, mk, Gk) => {
```

#### 7. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L91` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/192.js#L35-L36) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/192.js#L91)

```diff
-       m: () => IE
+       m: () => Jk,
+       p: () => Hk
```

#### 8. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L93-L99` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L38-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/192.js#L38-L45) · [Before (L93-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/192.js#L93-L99)

```diff
-     var uE = XE(5741),
-       OE = XE(10120),
-       pE = XE(10127),
-       lE = XE(5810),
-       UE = XE(803);
-     const DE = 100,
-       qE = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var Qk = Gk(1424),
+       hk = Gk(10273),
+       ck = Gk(1322);
+     const xk = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       Hk = "https://openai.com/policies/terms-of-use/",
+       Jk = "https://openai.com/policies/privacy-policy/",
+       dk = "https://openai.com/enterprise-privacy/",
+       Zk = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 9. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L101-L113` → after: `L47-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L47-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/192.js#L47-L59) · [Before (L101-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/192.js#L101-L113)

```diff
-     function CE(EE) {
-       var mE;
-       const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
-         uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
-       return uE ? {
-         forWarnings: uE,
-         errors: XE,
-         warnings: []
-       } : {
-         forWarnings: uE,
-         errors: EE.errors,
-         warnings: XE
-       }
+     function jk() {
+       const {
+         t: kk
+       } = (0, Qk.F)();
+       return (0, ck.jsxs)(ck.Fragment, {
+         children: [kk("aiHelperSafetyCheck:notice"), " ", (0, ck.jsx)(hk.d, {
+           href: dk,
+           children: kk("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, ck.jsx)(hk.d, {
+           href: Zk,
+           children: kk("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L116-L181` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/192.js#L62-L71) · [Before (L116-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/192.js#L116-L181)

```diff
-     function IE(EE, mE, XE) {
-       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, UE.w)();
-       return cE(EE, EE.WG(mE, (0, lE.shaderPackTextures)()), XE, uE)
-     }
-     async function cE(EE, mE, XE, OE) {
-       if (mE.errors.length > 0) return ME(EE, mE.errors, mE);
-       const pE = await
-       function(EE) {
-         return (0, UE.e)(EE, "validate the shader pack")
-       }(OE);
-       if (!pE) return null;
-       if (void 0 !== XE && (0, uE.t)(XE)) return ME(EE, [], mE);
-       const lE = await async function(EE) {
-         try {
-           return await EE.requestDevice()
-         } catch (mE) {
- ... (50 more removed lines; see GitHub link above)
+     function Mk() {
+       const {
+         t: kk
+       } = (0, Qk.F)();
+       return (0, ck.jsxs)(ck.Fragment, {
+         children: [kk("superBotXd:deepSeekNotice"), " ", (0, ck.jsx)(hk.d, {
+           href: xk,
+           children: kk("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L184-L192` → after: `L74-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L74-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/192.js#L74-L86) · [Before (L184-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/192.js#L184-L192)

```diff
-     function ME(EE, mE, XE) {
-       return {
-         headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
-         ok: 0 === mE.length,
-         errors: mE.slice(0, DE),
-         moreErrors: Math.max(0, mE.length - DE),
-         offInStrict: XE.offInStrict,
-         warnings: XE.warnings
-       }
+     function nk() {
+       const {
+         t: kk
+       } = (0, Qk.F)();
+       return (0, ck.jsxs)(ck.Fragment, {
+         children: [kk("aiHelperChatGpt:notice"), " ", (0, ck.jsx)(hk.d, {
+           href: Hk,
+           children: kk("aiHelperChatGpt:terms")
+         }), " ", (0, ck.jsx)(hk.d, {
+           href: Jk,
+           children: kk("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/193.js#L4)

```diff
-   10127: (EE, mE, XE) => {
+   10279: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L6-L22` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/193.js#L6) · [Before (L6-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/193.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => yE,
-       forgetShaderPackActiveHint: () => fE,
-       isOtherApiVersion: () => iE,
-       isShaderPackActive: () => QE,
-       loadOwnShaderPack: () => TE,
-       pageShaderPackValidationVersion: () => sE,
-       reconcileStoredShaderPackHint: () => BE,
-       removeShaderPack: () => jE,
-       removeShaderPackIf: () => zE,
-       replaceShaderPack: () => bE,
-       restoreOwnShaderPack: () => JE,
-       saveShaderPack: () => PE,
-       shaderPackNeedsCheck: () => RE,
-       storedPackOutcome: () => SE,
-       storedShaderPackFiles: () => ME,
-       switchShaderPack: () => oE,
- ... (1 more removed lines; see GitHub link above)
+       default: () => ck
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L24-L83` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/193.js#L8-L9) · [Before (L24-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/193.js#L24-L83)

```diff
-     var uE = XE(5769),
-       OE = XE(5766),
-       pE = XE(51),
-       lE = XE(5741),
-       UE = XE(1120),
-       DE = XE(5782),
-       qE = XE(5777),
-       CE = XE(5810);
-     const IE = "shaderPackOwn";
-     let cE = null;
- 
-     function LE(EE, mE, XE) {
-       return {
-         manifest: EE.manifest,
-         files: (0, uE.w)(EE.files),
-         validation: mE,
- ... (44 more removed lines; see GitHub link above)
+     var Qk = Gk(1424),
+       hk = Gk(1322);
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L86-L177` → after: `L12-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L12-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/193.js#L12-L246) · [Before (L86-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/193.js#L86-L177)

```diff
-       return AE((async () => {
-         await pE.e.removeItem(IE)
-       }))
-     }
- 
-     function bE(EE, mE, XE) {
-       return AE((async () => JSON.stringify(await (0, qE.e)()) === JSON.stringify(EE) && (null === mE ? (await hE(), !0) : HE(mE, XE))))
-     }
-     async function HE(EE, mE) {
-       const XE = await pE.e.setItem(qE.d, EE);
-       return XE && KE(EE, mE), XE
-     }
-     async function hE() {
-       await pE.e.removeItem(qE.d), (0, UE.j)(null)
-     }
- 
- ... (76 more removed lines; see GitHub link above)
+       const {
+         t: kk
+       } = (0, Qk.F)();
+       return (0, hk.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, hk.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: kk("homePage:termsOfService")
+         }), (0, hk.jsx)("p", {
+           children: (0, hk.jsx)("em", {
+             children: "Last updated: December 22, 2026"
+           })
+         }), (0, hk.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, hk.jsx)("h3", {
+           children: "1. General Information"
+ ... (219 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/194.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/194.js#L4-L6)

```diff
-   12764: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => UE
+   10286: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => ek
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L8-L46` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/194.js#L8-L10) · [Before (L8-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/194.js#L8-L46)

```diff
-     var uE = XE(25),
-       OE = XE(1530),
-       pE = XE(10156),
-       lE = XE(1412);
- 
-     function UE(EE) {
-       let {
-         note: mE
-       } = EE;
-       const {
-         t: XE
-       } = (0, OE.F)(), {
-         clientEscMenuOptions: UE
-       } = (0, uE.m)(["clientEscMenuOptions"]);
-       return (0, lE.jsx)(pE.d, {
-         label: XE("touchSettings:actionButtons"),
- ... (23 more removed lines; see GitHub link above)
+     var Qk = Gk(1922),
+       hk = Gk(68),
+       ck = Gk(119),
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L48-L334` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/194.js#L12-L18) · [Before (L48-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/194.js#L48-L334)

```diff
-       IE = XE(25),
-       cE = XE(129),
-       LE = XE(799),
-       ME = XE(10156),
-       eE = XE(4247),
-       AE = XE(2619),
-       PE = XE(2625),
-       oE = XE(12757),
-       JE = XE(12764),
-       TE = XE(452),
-       yE = XE(1412);
-     const bE = {
-       floating: "settingsMenu:joystickFloating",
-       fixed_shown: "settingsMenu:joystickFixed",
-       fixed_hidden: "settingsMenu:joystickHidden"
-     };
- ... (271 more removed lines; see GitHub link above)
+       Hk = Gk(436),
+       Jk = Gk(439),
+       dk = Gk(2418);
+     const Zk = new URL(Hk.m[Jk.b.PRODUCTION]),
+       jk = Zk.origin,
+       Mk = [dk.b, ...[Zk.hostname, ...Jk.C].flatMap((kk => "bloxd.dev" === kk ? [kk] : [kk, `www.${kk}`]))].map((kk => `https://${kk}`));
+     var nk = Gk(1322);
```

#### 4. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L337-L2230` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/194.js#L21) · [Before (L337-L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/194.js#L337-L2230)

```diff
-       const {
-         t: EE
-       } = (0, uE.F)();
-       return (0, yE.jsx)(CE.V, {
-         className: "HudFixJoystickButton",
-         analyticsClick: {
-           id: "hud_layout.fix_joystick"
-         },
-         onClick: EE => {
-           vE(EE.currentTarget), IE.e.setClientEscMenuOptions({
-             joystickMode: "fixed_shown"
-           })
-         },
-         children: EE("hudLayout:fixJoystick")
-       })
-     }
- ... (1878 more removed lines; see GitHub link above)
+       const kk = (0, xk.v)();
```

#### 5. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L2232-L2578` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L23-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/194.js#L23-L27) · [Before (L2232-L2578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/194.js#L2232-L2578)

```diff
-         var EE;
-         const mE = lE ? null === (EE = TE.current) || void 0 === EE ? void 0 : EE.querySelector(`[data-hud-row="${lE}"]`) : null;
-         if (!mE) return;
-         const XE = mE.closest(gX),
-           uE = performance.now();
-         let OE = null;
-         const pE = () => {
-             clearInterval(DE), null === XE || void 0 === XE || XE.removeEventListener("scroll", UE)
-           },
-           UE = () => {
-             DX() || pE()
-           },
-           DE = setInterval((() => {
-             const EE = performance.now();
-             EE - uE > xX ? pE() : DX() ? OE = null : null === OE ? OE = EE : EE - OE >= WX && (pE(), function(EE) {
-               const mE = EE.closest(gX);
- ... (331 more removed lines; see GitHub link above)
+         const mk = ck.currentUrl.getSearchParam("code");
+         ck.currentUrl.removeSearchParam("code"), null === mk && (console.error("No authorization code found in the URL"), window.close());
+         const Gk = {
+           type: `oauth_authentication_${kk.providerName}`,
+           code: mk
```

#### 6. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L2580-L2791` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/194.js#L29) · [Before (L2580-L2791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/194.js#L2580-L2791)

```diff
-       return (0, yE.jsxs)(sX, {
-         layout: pE,
-         orientation: UE,
-         selected: cE,
-         onSelect: PE,
-         onMove: function(EE, mE, XE) {
-           arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? NE.amend((() => kE(EE, {
-             dx: mE,
-             dy: XE
-           }))) : (kE(EE, {
-             dx: mE,
-             dy: XE
-           }), (0, hE.reportAnalyticsClick)({
-             id: "hud_layout.edit",
-             value: `move:${EE}`
-           }))
- ... (196 more removed lines; see GitHub link above)
+         for (const kk of (hk = window.location.origin) === jk ? Mk : [hk]) {
```

#### 7. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L2793` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/194.js#L31) · [Before (L2793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/194.js#L2793)

```diff
-           EE && (null !== (XE = (0, Xu.b)()[mE]) && void 0 !== XE ? XE : UE) === DE && (0, Xu.i)(mE, EE.value, UE)
+           null === (Qk = window.opener) || void 0 === Qk || Qk.postMessage(Gk, kk)
```

#### 8. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L2795-L3486` → after: `L33-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L33-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/194.js#L33-L41) · [Before (L2795-L3486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/194.js#L2795-L3486)

```diff
-       }), [mE, UE, DE]), (0, yE.jsxs)(qE.e, {
-         level: 3,
-         surface: "panel",
-         className: "ControlRow QuickChatPhraseRow",
-         "data-replay-mask-input": !0,
-         children: [(0, yE.jsx)(Ou.e, {
-           domRef: IE,
-           className: "QuickChatPhraseInput",
-           defaultValue: DE,
-           maxLength: Dm.Dc,
-           ariaLabel: lE("quickChat:phraseNumber", {
-             number: XE
-           }),
-           onEnter: () => {
-             var EE;
-             null === (EE = IE.current) || void 0 === EE || EE.blur()
- ... (676 more removed lines; see GitHub link above)
+         var hk;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       })), (0, nk.jsx)("div", {
+         className: "AuthCallback",
+         children: (0, nk.jsx)(Qk.b, {
+           showFace: !0,
+           loading: !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L2)

```diff
- export const ids = [195, 287];
+ export const ids = [195];
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L4-L8)

```diff
-   41531: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => AE,
-       f: () => LE,
-       i: () => eE
+   10291: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => Ok
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L8-L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L10)

```diff
-     var uE = XE(1392),
+     var Qk = Gk(68),
+       hk = Gk(1991),
+       ck = Gk(1291),
```

#### 4. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L12-L18` → after: `L12-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L12-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L12-L33) · [Before (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L12-L18)

```diff
-       pE = XE(4435),
-       lE = XE(41542),
-       UE = XE(41570),
-       DE = XE(1530),
-       qE = XE(41536),
-       CE = XE(41565),
-       IE = XE(1412);
+       Hk = Gk(439),
+       Jk = Gk(7872),
+       dk = Gk(1807),
+       Zk = Gk(1976),
+       jk = Gk(6992),
+       Mk = Gk(1913),
+       nk = Gk(5296),
+       ek = Gk(6999),
+       Xk = Gk(2214),
+       Uk = Gk(6983),
+       gk = Gk(1355),
+       lk = Gk(1298),
+       pk = Gk(1958),
+       qk = Gk(1439),
+       Ck = Gk(110),
+       Rk = Gk(1424),
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L22-L23` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L37-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L37-L40) · [Before (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L22-L23)

```diff
-         achievementKey: mE,
-         unlockedAt: XE
+         pack: mk,
+         view: Gk,
+         favourite: Qk,
+         notice: hk
```

#### 6. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L26-L37` → after: `L43-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L43-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L43-L101) · [Before (L26-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L26-L37)

```diff
-         t: uE,
-         selectedLanguage: OE
-       } = (0, DE.F)(), UE = (0, pE.f)(mE), cE = lE.h.getDefinition(mE);
-       if (!UE || !cE) return null;
-       const LE = null === XE ? cE.title : `${cE.title}\n${uE("achievements:unlockedOn",{date:(0,CE.c)(OE.code,XE)})}`;
-       return (0, IE.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: LE,
-         children: (0, IE.jsx)(qE.d, {
-           scope: UE.scope,
-           id: UE.name,
-           locked: !1
+         width: ck,
+         height: Hk
+       } = Jk.A.thumb, {
+         live: jk
+       } = mk;
+       return (0, vk.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, vk.jsx)(Tk.c, {
+           level: 3,
+           size: "medium",
+           interactive: !0,
+           surface: "raised",
+           className: "ShaderPackCardTile",
+           children: (0, vk.jsxs)("div", {
+             className: "ShaderPackCardClip",
+             children: [(0, vk.jsxs)(Zk.LinkPreserveSearch, {
+ ... (43 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L45-L46` → after: `L109-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L109-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L109-L114) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L45-L46)

```diff
-         unlock: XE,
-         onPick: uE
+         results: mk,
+         loading: Gk,
+         failed: Qk,
+         onRetry: hk,
+         view: ck,
+         previewView: Hk
```

#### 8. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L50-L97` → after: `L118-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L118-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L118-L121) · [Before (L50-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L50-L97)

```diff
-       } = (0, DE.F)(), pE = null === XE.achKey ? null : lE.h.getDefinition(XE.achKey);
-       if (null !== XE.achKey && !pE) return null;
-       const UE = null !== XE.achKey ? (0, IE.jsx)(cE, {
-         achievementKey: XE.achKey,
-         unlockedAt: XE.achUnlockedAt
-       }) : (0, IE.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: OE("achievements:secretTitle"),
-         children: (0, IE.jsx)(ME, {
-           scope: XE.achScope
-         })
-       });
-       return uE ? (0, IE.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (mE = null === pE || void 0 === pE ? void 0 : pE.title) && void 0 !== mE ? mE : OE("achievements:secretTitle"),
- ... (32 more removed lines; see GitHub link above)
+       } = (0, Rk.F)(), dk = (0, uk.k)(), Zk = Date.now(), jk = null === mk ? 0 : "owned" === mk.kind ? mk.packs.length : mk.page.results.length;
+       return (0, vk.jsxs)("div", {
+         className: xk()("ShaderPackBrowseResults", {
+           Loading: Gk && null !== mk
```

#### 9. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L99-L118` → after: `L123-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L123-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L123-L138) · [Before (L99-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L99-L118)

```diff
-         children: Array.from({
-           length: uE ? UE.c : DE.length
-         }, ((EE, mE) => {
-           const uE = mE < DE.length ? DE[mE] : null,
-             UE = null === uE ? null : lE.h.getDefinition(uE),
-             qE = (0, IE.jsxs)(IE.Fragment, {
-               children: [null !== uE && (0, IE.jsx)(cE, {
-                 achievementKey: uE,
-                 unlockedAt: null
-               }), !XE && UE && (0, IE.jsx)("span", {
-                 className: "AchievementShowcaseSlotTitle",
-                 children: UE.title
-               })]
-             });
-           return pE && null !== uE && UE ? (0, IE.jsx)("button", {
-             type: "button",
- ... (4 more removed lines; see GitHub link above)
+         children: [Gk && null === mk && (0, vk.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, vk.jsx)(Pk.b, {})
+         }), Qk && (0, vk.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [Jk("shaderPackListing:loadFailed"), (0, vk.jsx)(Mk.d, {
+             onClick: hk,
+             children: Jk("general:tryAgain")
+           })]
+         }), "listing" === (null === mk || void 0 === mk ? void 0 : mk.kind) && jk > 0 && (0, vk.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+           children: mk.page.results.map((kk => (0, vk.jsx)(Sk, {
+             pack: {
+               packId: kk.packId,
+               name: kk.name,
+               live: kk
```

#### 10. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L120-L205` → after: `L140-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L140-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L140-L160) · [Before (L120-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L120-L205)

```diff
-             children: qE
-           }, uE) : (0, IE.jsx)("div", {
-             className: OE()("AchievementShowcaseSlot", {
-               Empty: null === UE
-             }),
-             children: qE
-           }, null !== uE && void 0 !== uE ? uE : `empty${mE}`)
-         }))
-       })
-     }
-   },
-   44036: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       PlayerProfileAchievements: () => zE,
-       default: () => jE
-     });
- ... (70 more removed lines; see GitHub link above)
+             view: Hk,
+             favourite: {
+               isFavourite: dk.isFavourite(kk.packId),
+               onToggle: () => {
+                 dk.toggle(kk.packId)
+               }
+             }
+           }, kk.packId)))
+         }), "owned" === (null === mk || void 0 === mk ? void 0 : mk.kind) && jk > 0 && (0, vk.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+           children: mk.packs.map((kk => {
+             var mk;
+             return (0, vk.jsx)(Sk, {
+               pack: kk,
+               view: Hk,
+               notice: kk.owner ? (0, ik._)(kk.owner, !(null === (mk = kk.live) || void 0 === mk || !mk.renderId), Zk, Jk)[0] : void 0
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L218-L254` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L166) · [Before (L218-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L218-L254)

```diff
-       let {
-         claim: mE,
-         onClaim: XE
-       } = EE;
-       const {
-         t: uE,
-         selectedLanguage: OE
-       } = (0, pE.F)(), lE = OE.code, UE = (0, HE.g)(mE.keys.join()), DE = mE.keys.length, qE = DE > 0, CE = (0, JE.S)(uE, lE, mE.xp);
-       let IE = null;
-       if (mE.inGames > 0) {
-         const EE = {
-           count: mE.inGames.toLocaleString(lE)
-         };
-         IE = null === mE.inGameScope ? uE(qE ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", EE) : uE(qE ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...EE,
-           game: (0, JE.w)(uE, mE.inGameScope)
- ... (21 more removed lines; see GitHub link above)
+       return "mine" === kk.section ? "shaderPackListing:noOwnPacks" : (0, ik.w)(kk) ? "general:noResults" : "favourites" === kk.section ? "shaderPackListing:noFavourites" : "general:noResults"
```

#### 12. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L256-L290` → after: `L168-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L168-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L168-L176) · [Before (L256-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L256-L290)

```diff
- 
-     function jE(EE) {
-       let {
-         player: mE,
-         isOwnProfile: XE
-       } = EE;
-       const uE = (0, LE.usePlayerAchievements)((0, LE.getPlayerAchievementsRequest)(mE));
-       return (0, ME.jsx)(zE, {
-         state: uE,
-         isOwnProfile: XE,
-         onClaim: UE.b,
-         onSeeAll: EE => {
-           ! function(EE, mE) {
-             let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-             qE.NotificationProvider.showCustomPopup({
-               body: (0, ME.jsx)(eE, {
- ... (19 more removed lines; see GitHub link above)
+     var wk = Gk(10310);
+     const Ek = 24,
+       Yk = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
+ 
+     function Ok() {
+       var kk, mk, Gk, ck;
```

#### 13. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L293-L306` → after: `L179-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L179-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L179-L415) · [Before (L293-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L293-L306)

```diff
-       } = (0, pE.F)(), DE = (0, TE.c)(), qE = "loaded" === XE.status ? XE.response.achView : void 0;
-       if (null === qE || qE && !(0, yE.r)(qE, uE)) return null;
-       const CE = "loaded" === XE.status && uE ? XE.response.achOwnClaimable : null;
-       return (0, ME.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, ME.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
-           children: UE("achievements:tab")
-         }), "loading" === XE.status && (0, ME.jsx)("div", {
-           className: "PlayerProfileAchievementsLoading"
-         }), "failed" === XE.status && (0, ME.jsx)("div", {
-           className: "PlayerProfileAchievementsNote",
-           children: UE("achievements:loadFailed")
-         }), qE && ((null !== (mE = qE.achXp) && void 0 !== mE ? mE : 0) > 0 || (0, yE.n)(qE) ? (0, ME.jsx)(QE, {
+       } = (0, Rk.F)(), Lk = (0, Zk.useNavigatePreserveSearch)(), Ik = (0, hk.n)(), {
+         userContext: Tk,
+         isUserContextUpdating: Sk
+       } = (0, gk.b)(), [ak, Ok] = (0, uk.g)(), [Kk, bk] = (0, uk.e)(), tk = (0, Qk.useRef)(!1), [Bk, Nk] = (0, jk.m)(), Wk = (0, ik.E)(Bk), [Vk, zk] = (0, Qk.useState)(null !== (kk = Wk.searchQuery) && void 0 !== kk ? kk : ""), Ak = (0, Qk.useRef)(null), {
+         searchQuery: yk
+       } = Wk;
+       (0, Qk.useEffect)((() => {
+         zk(null !== yk && void 0 !== yk ? yk : ""), Ak.current && (Ak.current.value = null !== yk && void 0 !== yk ? yk : "")
+       }), [yk]);
+       const [Fk, fk] = (0, Qk.useState)(null), [rk, sk] = (0, Qk.useState)(!1), [km, mm] = (0, Qk.useState)(!1), [Gm, Qm] = (0, Qk.useState)(0), hm = (0, Qk.useRef)(0), cm = JSON.stringify(Wk), xm = (0, ik.p)();
+ 
+       function Hm() {
+         null !== xm ? (Lk(xm.path), xm.onPauseMenu && lk.f.openEscMenu(), lk.f.openPage(Hk.p.SETTINGS, {
+           openSettingsCategory: "un"
+         })) : Lk("/")
+       }
+ ... (221 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L308-L368` → after: `L417-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L417-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L417-L425) · [Before (L308-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L308-L368)

```diff
-           isOwnProfile: uE,
-           claim: CE && (0, yE.h)(CE, DE),
-           onClaim: OE,
-           onSeeAll: lE
-         }) : (0, ME.jsx)("div", {
-           className: "PlayerProfileAchievementsNote",
-           children: UE("achievements:noRecordYet")
-         }))]
-       })
-     }
- 
-     function QE(EE) {
-       var mE;
-       let {
-         view: XE,
-         isOwnProfile: UE,
- ... (45 more removed lines; see GitHub link above)
+           previewView: ak
+         }), "listing" === (null === Fk || void 0 === Fk ? void 0 : Fk.kind) && (0, vk.jsx)(ek.e, {
+           className: "ShaderPackBrowsePagination",
+           page: Fk.page.pageNumber,
+           totalPages: Fk.page.totalPages,
+           onSetPage: kk => {
+             Nk((mk => {
+               (0, jk.j)(mk, kk)
+             }))
```

#### 15. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L370-L393` → after: `L427-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L427-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L427-L432) · [Before (L370-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L370-L393)

```diff
-           children: LE ? IE("achievements:showLess") : IE("achievements:moreGames", {
-             count: (TE.length - bE).toLocaleString(cE.code)
-           })
-         }), HE.length > 0 && (0, ME.jsxs)("div", {
-           className: "PlayerProfileAchievementsRecent",
-           children: [(0, ME.jsx)("span", {
-             className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
-             children: IE("achievements:latest")
-           }), HE.map(((EE, mE) => {
-             var XE;
-             return (0, ME.jsx)(oE.f, {
-               unlock: EE,
-               onPick: () => {
-                 CE(EE.achKey)
-               }
-             }, null !== (XE = EE.achKey) && void 0 !== XE ? XE : `secret${mE}`)
- ... (8 more removed lines; see GitHub link above)
+           getPageHref: function(kk) {
+             const mk = new URLSearchParams(Bk);
+             (0, jk.j)(mk, kk);
+             const Gk = mk.toString();
+             return Gk ? `${Ik.pathname}?${Gk}` : Ik.pathname
+           }
```

#### 16. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L398-L452` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L437) · [Before (L398-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L398-L452)

```diff
-   41582: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => cE,
-       h: () => DE,
-       k: () => IE,
-       l: () => qE,
-       n: () => lE,
-       r: () => UE
-     });
-     var uE = XE(41542),
-       OE = XE(4444),
-       pE = XE(4435);
- 
-     function lE(EE) {
-       return EE.achRecent.length > 0 || EE.achSets.some((EE => EE.achUnlocked > 0))
-     }
- ... (39 more removed lines; see GitHub link above)
+   10297: (kk, mk, Gk) => {
```

#### 17. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L456` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L441) · [Before (L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L456)

```diff
-     var uE = XE(1392),
+     var Qk = Gk(1291),
```

#### 18. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L458-L469` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L443-L444) · [Before (L458-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L458-L469)

```diff
-       pE = XE(86),
-       lE = XE(105),
-       UE = XE(38596),
-       DE = XE(38587),
-       qE = XE(10185),
-       CE = XE(5262),
-       IE = XE(5044),
-       cE = XE(1433),
-       LE = XE(38600),
-       ME = XE(1184),
-       eE = XE(5268),
-       AE = XE(1412);
+       ck = Gk(1424),
+       xk = Gk(1322);
```

#### 19. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L473-L480` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L448-L449) · [Before (L473-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L473-L480)

```diff
-         tabs: mE,
-         value: XE,
-         onChange: uE,
-         ariaLabel: PE,
-         reselectable: oE,
-         rowRef: JE,
-         swipeable: TE = !1,
-         dropdown: yE = !1
+         item: mk,
+         className: Gk
```

#### 20. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L482-L542` → after: `L451-L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L451-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L451-L459) · [Before (L482-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L482-L542)

```diff
-       const bE = (0, pE.useRef)(null),
-         HE = null !== JE && void 0 !== JE ? JE : bE,
-         {
-           tabs: hE,
-           body: jE,
-           pageTabs: zE
-         } = (0, pE.useContext)(DE.f);
-       (0, qE.f)(jE, TE && null !== hE, (EE => {
-         const OE = mE.findIndex((EE => EE.value === XE)),
-           pE = mE[OE + EE];
-         void 0 !== pE && uE(pE.value)
-       }));
-       const QE = (0, ME.q)(cE.r) || yE || zE,
-         SE = zE && mE.length < 2;
-       if ((0, LE.d)(HE, {
-           attached: null !== hE && !SE
- ... (45 more removed lines; see GitHub link above)
+       const {
+         t: Qk
+       } = (0, ck.F)();
+       return null === mk.renderId || mk.previewsOutdated ? (0, xk.jsx)("div", {
+         className: hk()("ShaderPackPreviewsNotice", Gk),
+         children: (0, xk.jsx)("span", {
+           children: Qk(null === mk.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 21. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L545-L611` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L462) · [Before (L545-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L545-L611)

```diff
-   38600: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => OE
-     });
-     var uE = XE(86);
- 
-     function OE(EE) {
-       let {
-         attached: mE = !0,
-         onWheel: XE
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const OE = (0, uE.useRef)(XE);
-       OE.current = XE, (0, uE.useEffect)((() => {
-         if (!mE) return;
-         const XE = EE.current;
- 
- ... (51 more removed lines; see GitHub link above)
+   10310: (kk, mk, Gk) => {
```

#### 22. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L615-L616` → after: `L466-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L466-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L466-L471) · [Before (L615-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L615-L616)

```diff
-     var uE = XE(1897),
-       OE = XE(1412);
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(7872),
+       xk = Gk(1424),
+       Hk = Gk(7863),
+       Jk = Gk(1322);
```

#### 23. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L620` → after: `L475-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L475-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L475-L477) · [Before (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L620)

```diff
-         icon: mE
+         selected: mk,
+         onSelect: Gk,
+         imageUrl: Qk
```

#### 24. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L622-L624` → after: `L479-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L479-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/195.js#L479-L506) · [Before (L622-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/195.js#L622-L624)

```diff
-       return "string" === typeof mE ? (0, OE.jsx)(uE.d, {
-         name: mE
-       }) : (0, OE.jsx)(mE, {})
+       const {
+         t: dk
+       } = (0, xk.F)();
+       return (0, Jk.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: ck.Q.map((kk => {
+           const ck = Qk(kk);
+           return (0, Jk.jsxs)("button", {
+             type: "button",
+             "aria-pressed": kk === mk,
+             className: hk()("ShaderPackViewOption", {
+               Selected: kk === mk
+             }),
+             onClick: () => {
+               Gk(kk)
+             },
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/196.js#L4)

```diff
-   10192: (EE, mE, XE) => {
+   10414: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/196.js#L6-L9) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/196.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => OE
+       b: () => gk,
+       c: () => Pk,
+       g: () => lk,
+       i: () => Rk
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L8-L11` → after: `L11-L1232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L11-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/196.js#L11-L1232) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/196.js#L8-L11)

```diff
-     var uE = XE(3448);
- 
-     function OE(EE) {
-       return uE.i.toBuffer(EE)
+     var Qk = Gk(68),
+       hk = Gk(10416),
+       ck = Gk(6769),
+       xk = Gk(1770),
+       Hk = Gk(5066),
+       Jk = Gk(1291),
+       dk = Gk.n(Jk),
+       Zk = Gk(19),
+       jk = Gk(2113),
+       Mk = Gk(1757),
+       nk = Gk(2300),
+       ek = Gk(10412),
+       Xk = Gk(10438),
+       Uk = Gk(1322);
+ 
+     function gk(kk) {
+ ... (1206 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/197.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/197.js#L2)

```diff
- export const ids = [197];
+ export const ids = [197, 206];
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/197.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/197.js#L4)

```diff
-   10231: (EE, mE, XE) => {
+   10381: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L6-L8` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/197.js#L6-L12) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/197.js#L6-L8)

```diff
-       BloxdDiscordSDK: () => AE,
-       DiscordLoginCancelledError: () => eE,
-       discordPopupTimeoutMs: () => ME
+       SHADER_PACK_PRESETS: () => Jk,
+       isShaderPackPreset: () => dk,
+       loadShaderPackPreset: () => jk,
+       shippedPresetOf: () => Zk,
+       toStoredPreset: () => Mk,
+       turnOffFailedPreset: () => ek,
+       withCurrentPreset: () => nk
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L10-L42` → after: `L14-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L14-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/197.js#L14-L288) · [Before (L10-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/197.js#L10-L42)

```diff
-     var uE = XE(739),
-       OE = XE(449),
-       pE = XE(1448),
-       lE = XE(1473),
-       UE = XE.n(lE),
-       DE = XE(1547),
-       qE = XE(51),
-       CE = XE(756),
-       IE = XE(2543),
-       cE = XE(1850),
-       LE = XE(1549);
-     const ME = 6e5;
-     class eE extends Error {
-       constructor() {
-         super(...arguments), this.name = pE.discordLoginCancelledErrorName
-       }
- ... (17 more removed lines; see GitHub link above)
+     var Qk = Gk(10343),
+       hk = Gk(10383),
+       ck = Gk(10389),
+       xk = Gk(1183),
+       Hk = Gk(5878);
+     const Jk = ["low", "high", "ultra"];
+ 
+     function dk(kk) {
+       return Jk.includes(kk)
+     }
+ 
+     function Zk(kk) {
+       return dk(kk.preset) ? kk.preset : void 0
+     }
+     async function jk(kk) {
+       const {
+ ... (259 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L44-L144` → after: `L290-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L290-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/197.js#L290-L391) · [Before (L44-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/197.js#L44-L144)

```diff
-         const XE = this.popupWindowPromiseReject;
-         null === (mE = this.popupWindow) || void 0 === mE || mE.close(), this.resetPopupState(), null === XE || void 0 === XE || XE(EE)
-       }
-       openDiscordOAuthWindow() {
-         const EE = LE.e.discordClientID;
-         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${EE}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
-       }
-       async showDiscordAuthPrompt() {
-         return new Promise(((EE, mE) => {
-           cE.NotificationProvider.showPromptPopup({
-             title: "Discord Login Required",
-             confirmText: "Continue",
-             confirmTooltip: "Open Discord login window",
-             cancelText: "Cancel",
-             cancelTooltip: "Cancel Discord login"
-           }).getResult().then((XE => {
- ... (85 more removed lines; see GitHub link above)
+         const Gk = null !== (mk = await ck.f.getItem(jk)) && void 0 !== mk ? mk : null;
+         return null !== Gk && await Pk(Gk, kk) ? (await ck.f.removeItem(jk), Gk) : null
+       }))
+     }
+     async function qk() {
+       var kk;
+       return null !== (kk = await ck.f.getItem(jk)) && void 0 !== kk ? kk : null
+     }
+ 
+     function Ck() {
+       return Uk((async () => {
+         await ck.f.removeItem(jk)
+       }))
+     }
+ 
+     function Rk(kk, mk, Gk) {
+ ... (86 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4` → after: `L4-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/198.js#L4-L612) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/198.js#L4)

```diff
-   10243: (EE, mE, XE) => {
+   10349: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       loadPageShaderPackCompiler: () => Xm
+     });
+     var Qk = {};
+     Gk.r(Qk), Gk.d(Qk, {
+       Mkk: () => hk,
+       JN: () => ck,
+       default: () => zk,
+       Vmk: () => xk,
+       zmk: () => Hk,
+       initSync: () => Vk,
+       HQ: () => Jk,
+       lN: () => dk,
+       Amk: () => Zk,
+       ymk: () => jk,
+ ... (593 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L7` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L651-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/198.js#L651-L652) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/198.js#L7)

```diff
-       g: () => UE
+       h: () => Lk,
+       k: () => Pk
```

#### 3. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L9-L180` → after: `L654-L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L654-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/198.js#L654-L766) · [Before (L9-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/198.js#L9-L180)

```diff
-     var uE = XE(129);
-     const OE = "AW-16469618203",
-       pE = !(0, uE.isMobileApp)();
- 
-     function lE() {
-       pE && window.gtag("config", OE)
-     }
- 
-     function UE() {
-       pE && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${OE}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   10235: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
- ... (156 more removed lines; see GitHub link above)
+     var Qk = Gk(5892);
+     const hk = 8,
+       ck = 3,
+       xk = 1,
+       Hk = 2,
+       Jk = 4,
+       dk = 8,
+       Zk = 16,
+       jk = 32,
+       Mk = 64,
+       nk = 128,
+       ek = 256,
+       Xk = 512,
+       Uk = 1024,
+       gk = 2048,
+       lk = 16384,
+ ... (97 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 1. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/199.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/199.js#L2)

```diff
- export const ids = [199];
+ export const ids = [199, 301];
```

#### 2. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/199.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/199.js#L4)

```diff
-   10250: (EE, mE, XE) => {
+   41403: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/199.js#L6-L10) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/199.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => HE
+       CAPPED_COUNTS_VISIT_CAP: () => ck,
+       reportCappedWasmFailure: () => Jk,
+       reportUncappedWasmFailure: () => Hk,
+       reportWasmCrash: () => hk,
+       reportWasmFailure: () => xk
```

#### 4. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L8-L62` → after: `L12-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L12-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/199.js#L12-L125) · [Before (L8-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/199.js#L8-L62)

```diff
-     var uE = XE(10256),
-       OE = XE(449),
-       pE = XE(756),
-       lE = XE(2391),
-       UE = XE(1817),
-       DE = XE(25),
-       qE = XE(1549),
-       CE = XE(148),
-       IE = XE(1530),
-       cE = XE(1580),
-       LE = XE(3089);
-     const ME = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
- ... (39 more removed lines; see GitHub link above)
+     var Qk = Gk(2349);
+ 
+     function hk(kk) {
+       (0, Qk.reportClientError)("wasm_load", kk.message, kk.code)
+     }
+     const ck = Qk.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function xk(kk, mk, Gk, hk) {
+       (0, Qk.reportClientError)(kk, mk, Gk, !1, Qk.MAX_ERRORS_PER_VISIT, {
+         context: hk
+       })
+     }
+ 
+     function Hk(kk, mk, Gk, hk) {
+       (0, Qk.reportClientError)(kk, mk, Gk, !1, 1 / 0, {
+         context: hk
+ ... (98 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L64-L117` → after: `L127-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L127-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/199.js#L127-L139) · [Before (L64-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/199.js#L64-L117)

```diff
-           const XE = "Playing";
-           if ((0, pE.H)(EE)) return {
-             verb: XE,
-             title: "Bloxd"
-           };
-           const uE = (0, CE.s)(EE);
-           var OE;
-           if (null !== uE) return {
-             verb: null !== (OE = eE[EE]) && void 0 !== OE ? OE : ME[uE.type],
-             title: await (0, IE.E)(cE.b.ENGLISH, uE.title)
-           };
-           const lE = await (0, LE.f)(EE);
-           return {
-             verb: null !== (mE = lE && ME[lE.gameCategory]) && void 0 !== mE ? mE : XE,
-             title: (null === lE || void 0 === lE ? void 0 : lE.name) || "a Custom World"
-           }
- ... (38 more removed lines; see GitHub link above)
+           return (0, lk.g)(null !== (mk = Gk.get(kk)) && void 0 !== mk ? mk : kk)
+         })))
+       }))
+     }
+ 
+     function Rk(kk, mk) {
+       const Gk = Uk.n.from(kk, mk ? Uk.l.Optional : Uk.l.Error);
+       return Gk.code !== Uk.l.Fetch && Gk.code !== Uk.l.Error && (0, ek.c)(Gk.message), Gk
+     }
+ 
+     function Pk(kk) {
+       return kk.message ? new Error(`the texture worker failed: ${kk.message}`) : new Uk.n(Uk.l.Load, "the texture worker failed to start")
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L120-L133` → after: `L142-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L142-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/199.js#L142-L333) · [Before (L120-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/199.js#L120-L133)

```diff
-         this.discordSdk = EE
-       }
-       async getSkus() {
-         const {
-           skus: EE
-         } = await (0, JE.h)("getSkus", this.discordSdk.commands.getSkus()), mE = cE.c.get().getCurrentLanguageCode();
-         return EE.map((EE => {
-           let {
-             id: XE,
-             price: OE
-           } = EE;
-           return {
-             id: XE,
-             displayPrice: uE.i.formatPrice(OE, mE)
+         this.worker = kk, this.failure = void 0, this.abandonStep = null, kk.addEventListener("error", (kk => {
+           kk.preventDefault(), this.failure ??= Pk(kk)
+         }))
+       }
+       static async generateRequired(kk, mk, Gk, ck) {
+         let xk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Uk.c,
+           Jk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const dk = function() {
+           if (Xk()) return "this browser has no WebAssembly";
+           const kk = (0, nk.n)();
+           return "compile" === kk || "instantiate" === kk ? `the core wasm didn't load here (${(0,nk.e)()})` : null
+         }();
+         if (null !== dk) throw Rk(new Uk.n(Uk.l.Load, dk), !1);
+         let Zk;
+         const jk = new AbortController;
+         try {
+ ... (176 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L137-L150` → after: `L337-L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L337-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/199.js#L337-L451) · [Before (L137-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/199.js#L137-L150)

```diff
-       async getEntitlements() {
-         return (await (0, JE.h)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
-       }
-       startPurchase(EE) {
-         return (0, JE.h)("startPurchase", this.discordSdk.commands.startPurchase({
-           sku_id: EE
-         }))
-       }
-       async onEntitlementCreated(EE) {
-         const mE = mE => {
-           let {
-             entitlement: XE
-           } = mE;
-           EE(XE)
+     }
+ 
+     function ik(kk, mk) {
+       return mk > 0 ? `${kk}, its module's memory ${Math.round(mk/2**20)} MiB` : kk
+     }
+   },
+   41412: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Qk,
+       f: () => hk,
+       h: () => ck
+     });
+     const Qk = 1024,
+       hk = 1024 * Qk;
+ 
+     function ck(kk) {
+ ... (99 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L152-L236` → after: `L453-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L453-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/199.js#L453-L482) · [Before (L152-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/199.js#L152-L236)

```diff
-         return await (0, JE.h)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", mE)), () => {
-           (0, JE.h)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", mE)).catch((EE => {
-             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", EE)
-           }))
-         }
-       }
-     }
-     var yE = function(EE) {
-         return EE.APPLICATION_COMMANDS = "applications.commands", EE.IDENTIFY = "identify", EE.GUILDS = "guilds", EE.READ_DM_CHANNELS = "dm_channels.read", EE.WRITE_ACTIVITIES = "rpc.activities.write", EE
-       }(yE || {}),
-       bE = function(EE) {
-         return EE[EE.PLAYING = 0] = "PLAYING", EE
-       }(bE || {});
-     class HE {
-       constructor(EE) {
-         this.discordSdk = EE, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new oE((async () => {
- ... (69 more removed lines; see GitHub link above)
+         (0, Qk.s)(kk, Gk, Gk)
+       }))
+     }
+ 
+     function Hk(kk, mk) {
+       return (0, Qk.h)(((Gk, hk) => {
+         const ck = () => {
+           let kk;
+           try {
+             kk = mk()
+           } catch (ck) {
+             return void hk(ck)
+           }(0, Qk.s)(kk, Gk, hk)
+         };
+         (0, Qk.s)(kk, ck, ck)
+       }))
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L238-L389` → after: `L484-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L484-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/199.js#L484-L538) · [Before (L238-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/199.js#L238-L389)

```diff
-             timestamps: {
-               start: this.startTime
-             },
-             party: null === uE ? void 0 : {
-               size: uE
-             }
-           }
-         })).catch((mE => {
-           console.error(`Failed to update Discord activity rich presence with description="${EE}":`, mE)
-         }))
-       }
-       async invite(EE, mE) {
-         try {
-           return await (0, JE.h)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (uE) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", uE)
- ... (136 more removed lines; see GitHub link above)
+             ck = () => {
+               (0, Qk.s)((0, Qk.h)((kk => {
+                 const mk = () => {
+                   const Gk = hk?.core;
+                   if (void 0 === Gk) return void kk();
+                   const ck = () => {
+                     hk?.core === Gk ? kk() : mk()
+                   };
+                   (0, Qk.s)(Gk, ck, ck)
+                 };
+                 mk()
+               })), Gk, Gk)
+             };
+           (0, Qk.s)(mk, ck, ck)
+         })), kk);
+       return hk.optional = xk(Gk), Gk
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 1. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L4)

```diff
-   10256: (EE, mE, XE) => {
+   44075: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L6-L7) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6-L9)

```diff
-       b: () => gp,
-       e: () => tX,
-       i: () => Pl,
-       m: () => ZX
+       d: () => Hk,
+       e: () => Jk
```

#### 3. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L11-L12` → after: `L9-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L9-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L9-L23) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L11-L12)

```diff
-     var uE = {};
-     XE.r(uE), XE.d(uE, {
+     var Qk = Gk(41424),
+       hk = Gk(44082),
+       ck = Gk(5963),
+       xk = Gk(3121);
+ 
+     function Hk() {
+       (0, xk.g)() && (0, Qk.n)()
+     }
+ 
+     function Jk() {
+       (0, ck.j)() && (0, hk.o)()
+     }
+   },
+   44096: (kk, mk, Gk) => {
+     Gk.d(mk, {
```

#### 4. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L14-L15` → after: `L25-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L25-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L25-L54) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L14-L15)

```diff
-       k: () => wu,
-       g: () => Fu,
+       f: () => Zk
+     });
+     var Qk = Gk(44099),
+       hk = Gk(44061),
+       ck = Gk(6829),
+       xk = Gk(980),
+       Hk = Gk(41680),
+       Jk = Gk(44075);
+     async function dk(kk, mk) {
+       return await Promise.all([(0, ck.e)(void 0, !0), (0, xk.l)()]), (0, Jk.d)(), (0, Jk.e)(), (0, Qk.r)(kk, hk.g, {
+         ...mk,
+         memoryMaximumBytes: (0, Hk.l)()
+       })
+     }
+     async function Zk() {
+       return await (0, ck.e)(void 0, !0), (0, Qk.w)((0, Hk.l)())
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L19-L34` → after: `L58-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L58-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L58-L70) · [Before (L19-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L19-L34)

```diff
-       u: () => Ru,
-       t: () => Bu,
-       x: () => LO,
-       y: () => OO,
-       B: () => cO,
-       C: () => Su,
-       F: () => iu,
-       H: () => lO,
-       K: () => qO,
-       L: () => IO,
-       Q: () => su,
-       P: () => gu,
-       U: () => DO,
-       X: () => UO
-     });
-     var OE = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};
+       w: () => qk
+     });
+     var Qk = Gk(3358),
+       hk = Gk(3378),
+       ck = Gk(41424),
+       xk = Gk(10358),
+       Hk = Gk(7574),
+       Jk = Gk(44082);
+     let dk = null,
+       Zk = !1;
+     const jk = new Map,
+       Mk = new Map;
+     let nk = null;
```

#### 6. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L37` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L73-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L73-L75) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L37)

```diff
-       return EE && EE.__esModule && Object.prototype.hasOwnProperty.call(EE, "default") ? EE.default : EE
+       const mk = mk => kk.filter((kk => jk.get(kk)?.state === mk)).length,
+         Gk = mk("compiled");
+       return Gk > 0 && Gk === kk.length ? "compiled" : Gk + mk("compiling") > 0 ? "compiling" : "none"
```

#### 7. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L46-L50` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L78-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L78-L80) · [Before (L46-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L46-L50)

```diff
-         function uE() {}
- 
-         function OE(EE, mE, XE) {
-           this.eI = EE, this.context = mE, this.once = XE || !1
-         }
+     function Xk() {
+       return nk ?? ek([...jk.keys()])
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L52-L57` → after: `L82-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L82-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L82-L88) · [Before (L52-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L52-L57)

```diff
-         function pE(EE, mE, uE, pE, lE) {
-           if ("function" !== typeof uE) throw new TypeError("The listener must be a function");
-           var UE = new OE(uE, pE || EE, lE),
-             DE = XE ? XE + mE : mE;
-           return EE._events[DE] ? EE._events[DE].eI ? EE._events[DE] = [EE._events[DE], UE] : EE._events[DE].push(UE) : (EE._events[DE] = UE, EE._eventsCount++), EE
-         }
+     function Uk(kk, mk, Gk) {
+       if (null === dk) dk = Rk(kk, mk, Gk?.memoryMaximumBytes);
+       else if (function(kk, mk, Gk) {
+           mk !== kk.build ? console.warn(`Bloxd wasm: ${mk.name} was asked for after ${kk.build.name} started loading, which this thread keeps`) : Gk.name !== kk.workers.name && console.warn(`Bloxd wasm: ${Gk.name} was asked for workers after ${kk.workers.name}, which this thread … [truncated]
+         }(dk, kk, mk), dk.recycled && null !== dk.Sj.compiled) return dk = pk(dk.build, dk.workers, dk.Sj.compiled, Gk?.memoryMaximumBytes ?? dk.memoryMaximumBytes), dk.loaded;
+       return Gk?.reloadFailedDownload && !Zk && (0, Qk.X)() && (Zk = !0, dk = Rk(dk.build, dk.workers, dk.memoryMaximumBytes)), dk.loaded
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L59-L61` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L90-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L90-L92) · [Before (L59-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L59-L61)

```diff
-         function lE(EE, mE) {
-           0 === --EE._eventsCount ? EE._events = new uE : delete EE._events[mE]
-         }
+     function gk() {
+       return null !== dk && !dk.recycled && null !== dk.Sj.compiled && "ready" === (0, Qk.t)() && (0, Qk.h)() === dk.build && "function" === typeof dk.build.bindings.Dn
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L63-L174` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L94-L95) · [Before (L63-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L63-L174)

```diff
-         function UE() {
-           this._events = new uE, this._eventsCount = 0
-         }
-         Object.create && (uE.prototype = Object.create(null), (new uE).__proto__ || (XE = !1)), UE.prototype.eventNames = function() {
-           var EE, uE, OE = [];
-           if (0 === this._eventsCount) return OE;
-           for (uE in EE = this._events) mE.call(EE, uE) && OE.push(XE ? uE.slice(1) : uE);
-           return Object.getOwnPropertySymbols ? OE.concat(Object.getOwnPropertySymbols(EE)) : OE
-         }, UE.prototype.listeners = function(EE) {
-           var mE = XE ? XE + EE : EE,
-             uE = this._events[mE];
-           if (!uE) return [];
-           if (uE.eI) return [uE.eI];
-           for (var OE = 0, pE = uE.length, lE = new Array(pE); OE < pE; OE++) lE[OE] = uE[OE].eI;
-           return lE
-         }, UE.prototype.listenerCount = function(EE) {
- ... (96 more removed lines; see GitHub link above)
+     function lk() {
+       return !(null === dk || !gk()) && (dk.build.bindings.Dn(), (0, Qk._)(), Mk.clear(), dk = {
```

#### 11. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L176-L213` → after: `L97-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L97-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L97-L120) · [Before (L176-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L176-L213)

```diff
-         ...mE
-       })
-     }(qE || (qE = {}));
-     const cE = DE.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
-       LE = EE => {
-         switch (typeof EE) {
-           case "undefined":
-             return cE.undefined;
-           case "string":
-             return cE.string;
-           case "number":
-             return isNaN(EE) ? cE.nan : cE.number;
-           case "boolean":
-             return cE.boolean;
-           case "function":
-             return cE.function;
- ... (22 more removed lines; see GitHub link above)
+         loaded: (0, hk.h)((kk => {
+           kk(!1)
+         })),
+         recycled: !0
+       }, !0)
+     }
+ 
+     function pk(kk, mk, Gk, hk) {
+       const ck = (0, Qk.z)((() => ((0, Hk.s)(), Mk.clear(), Mk.set(kk.name, {
+         path: "Sj",
+         ms: 0
+       }), Mk.set(mk.name, {
+         path: "Sj",
+         ms: 0
+       }), Promise.resolve(Gk))), kk, hk);
+       return {
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L215-L216` → after: `L122-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L122-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L122-L134) · [Before (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L215-L216)

```diff
-       get errors() {
-         return this.issues
+     }
+ 
+     function qk(kk) {
+       if (null === dk) return (0, hk.h)((kk => {
+         kk(!1)
+       }));
+       if (!dk.recycled && (0, Qk.V)()) {
+         const {
+           build: mk,
+           workers: Gk,
+           Sj: Qk
+         } = dk, hk = kk ?? dk.memoryMaximumBytes;
+         dk = null === Qk.compiled ? Rk(mk, Gk, hk) : pk(mk, Gk, Qk.compiled, hk)
```

#### 13. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L218-L220` → after: `L136-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L136-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L136-L144) · [Before (L218-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L218-L220)

```diff
-       format(EE) {
-         const mE = EE || function(EE) {
-             return EE.message
+       return dk.loaded
+     }
+ 
+     function Ck(kk, mk, Gk) {
+       if (null !== dk) return (0, hk.g)([]);
+       const Qk = kk.filter((kk => !jk.has(kk.name))).map((kk => {
+         const Qk = new AbortController,
+           Hk = () => {
+             Zk.downloaded = !1, null !== dk && Qk.abort()
```

#### 14. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L223-L240` → after: `L147-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L147-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L147-L156) · [Before (L223-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L223-L240)

```diff
-             _errors: []
-           },
-           uE = EE => {
-             for (const OE of EE.issues)
-               if ("invalid_union" === OE.code) OE.unionErrors.map(uE);
-               else if ("invalid_return_type" === OE.code) uE(OE.returnTypeError);
-             else if ("invalid_arguments" === OE.code) uE(OE.argumentsError);
-             else if (0 === OE.path.length) XE._errors.push(mE(OE));
-             else {
-               let EE = XE,
-                 uE = 0;
-               for (; uE < OE.path.length;) {
-                 const XE = OE.path[uE];
-                 uE === OE.path.length - 1 ? (EE[XE] = EE[XE] || {
-                   _errors: []
-                 }, EE[XE]._errors.push(mE(OE))) : EE[XE] = EE[XE] || {
- ... (2 more removed lines; see GitHub link above)
+             compiled: (0, ck.e)((() => (0, Jk.d)(kk, (0, xk.c)(kk.name, "ahead"), {
+               priority: mk,
+               Nm: Qk.signal,
+               onProgress: Gk,
+               onDownloaded: () => {
+                 Zk.downloaded = !0
+               },
+               onRefetch: Hk,
+               retries: {
+                 onRetry: Hk
```

#### 15. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L242` → after: `L158-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L158-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L158-L161) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L242)

```diff
-             }
+             }))),
+             cancel: Qk,
+             downloaded: !1,
+             state: "compiling"
```

#### 16. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L244-L270` → after: `L163-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L163-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L163-L171) · [Before (L244-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L244-L270)

```diff
-         return uE(this), XE
-       }
-       static assert(EE) {
-         if (!(EE instanceof eE)) throw new Error(`Not a ZodError: ${EE}`)
-       }
-       toString() {
-         return this.message
-       }
-       get message() {
-         return JSON.stringify(this.issues, DE.jsonStringifyReplacer, 2)
-       }
-       get isEmpty() {
-         return 0 === this.issues.length
-       }
-       flatten() {
-         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EE => EE.message;
- ... (11 more removed lines; see GitHub link above)
+         return jk.set(kk.name, Zk), (0, hk.h)((mk => {
+           (0, hk.s)(Zk.compiled, (() => {
+             Zk.downloaded = !0, Zk.state = "compiled", mk()
+           }), (Gk => {
+             Zk.state = "failed", Qk.signal.aborted || console.warn(`Bloxd wasm: ${kk.name}'s compile ahead of the load failed: the load compiles it afresh`, Gk), mk()
+           }))
+         }))
+       }));
+       return (0, hk.g)(Qk)
```

#### 17. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L333-L356` → after: `L174-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L174-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L174-L194) · [Before (L333-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L333-L356)

```diff
-     function oE() {
-       return PE
-     }
-     const JE = EE => {
-       const {
-         data: mE,
-         path: XE,
-         errorMaps: uE,
-         issueData: OE
-       } = EE, pE = [...XE, ...OE.path || []], lE = {
-         ...OE,
-         path: pE
-       };
-       if (void 0 !== OE.message) return {
-         ...OE,
-         path: pE,
- ... (8 more removed lines; see GitHub link above)
+     function Rk(kk, mk, Gk) {
+       nk ??= ek(mk.name === kk.name ? [kk.name] : [kk.name, mk.name]);
+       const ck = {
+           compiled: null
+         },
+         xk = (0, Qk.z)((async () => {
+           (0, Hk.s)(), Mk.clear();
+           const Gk = Lk(kk),
+             Qk = mk.name === kk.name ? Gk : Lk(mk);
+           for (const {
+               cancel: kk
+             }
+             of jk.values()) kk.abort();
+           jk.clear(), await (0, hk.g)([Gk, Qk]);
+           const xk = await Gk,
+             Jk = await Qk;
+ ... (5 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L358-L421` → after: `L196-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L196-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L196-L201) · [Before (L358-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L358-L421)

```diff
-         ...OE,
-         path: pE,
-         message: UE
-       }
-     };
- 
-     function TE(EE, mE) {
-       const XE = oE(),
-         uE = JE({
-           issueData: mE,
-           data: EE.data,
-           path: EE.path,
-           errorMaps: [EE.common.contextualErrorMap, EE.schemaErrorMap, XE, XE === AE ? void 0 : AE].filter((EE => !!EE))
-         });
-       EE.common.issues.push(uE)
-     }
- ... (48 more removed lines; see GitHub link above)
+         build: kk,
+         workers: mk,
+         memoryMaximumBytes: Gk,
+         loaded: xk,
+         Sj: ck,
+         recycled: !1
```

#### 19. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L440-L441` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L205) · [Before (L440-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L440-L441)

```diff
-     function iE(EE, mE, XE, uE) {
-       if ("function" === typeof mE ? EE !== mE || !uE : !mE.has(EE)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+     function Pk(kk) {
```

#### 20. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L445-L447` → after: `L209-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L209-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L209-L235) · [Before (L445-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L445-L447)

```diff
-     function sE(EE, mE, XE, uE, OE) {
-       if ("function" === typeof mE ? EE !== mE || !OE : !mE.has(EE)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return mE.set(EE, XE), XE
+     function Lk(kk) {
+       let mk = performance.now();
+       const Gk = jk.get(kk.name);
+       jk.delete(kk.name);
+       const Qk = !0 === Gk?.downloaded ? Gk : void 0;
+       return void 0 !== Gk && void 0 === Qk && Gk.cancel.abort(), (0, hk.h)(((Gk, xk) => {
+         const Hk = (Qk, hk) => {
+             Mk.set(kk.name, {
+               path: hk,
+               ms: performance.now() - mk
+             }), Gk(Qk)
+           },
+           Jk = () => {
+             (0, hk.s)(Ik(kk, "load", {}, (() => {
+               (0, ck.k)() && (mk = performance.now())
+             })), (kk => {
+ ... (11 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L449-L462` → after: `L237-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L237-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L237-L243) · [Before (L449-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L449-L462)

```diff
-     var RE, BE, fE;
-     "function" === typeof SuppressedError && SuppressedError,
-       function(EE) {
-         EE.errToObj = EE => "string" === typeof EE ? {
-           message: EE
-         } : EE || {}, EE.toString = EE => "string" === typeof EE ? EE : null === EE || void 0 === EE ? void 0 : EE.message
-       }(RE || (RE = {}));
-     class KE {
-       constructor(EE, mE, XE, uE) {
-         this._cachedPath = [], this.parent = EE, this.data = mE, this._path = XE, this._key = uE
-       }
-       get path() {
-         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
-       }
+     async function ik(kk, mk) {
+       const {
+         module: Gk
+       } = await Ik(kk, "optional", {
+         retries: mk
+       });
+       return Gk
```

#### 22. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L464-L476` → after: `L245-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L245-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L245-L260) · [Before (L464-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L464-L476)

```diff
-     const gE = (EE, mE) => {
-       if (QE(mE)) return {
-         success: !0,
-         data: mE.value
-       };
-       if (!EE.common.issues.length) throw new Error("Validation failed but no issues detected.");
-       return {
-         success: !1,
-         get error() {
-           if (this._error) return this._error;
-           const mE = new eE(EE.common.issues);
-           return this._error = mE, this._error
-         }
+     async function Ik(kk, mk) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         Qk = arguments.length > 3 ? arguments[3] : void 0;
+       const hk = () => (Qk?.(), (0, Jk.h)(kk, (0, xk.c)(kk.name, mk), Gk));
+       return await ("optional" === mk ? (0, ck.h)(hk) : (0, ck.e)(hk))
+     }
+   },
+   44061: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => hk,
+       g: () => Qk
+     });
+     const Qk = {
+       name: "bloxd_wasm_workers",
+       url: function() {
+         return new Gk.U(Gk(44065))
```

#### 23. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L479-L509` → after: `L263-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L263-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L263-L266) · [Before (L479-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L479-L509)

```diff
- 
-     function WE(EE) {
-       if (!EE) return {};
-       const {
-         errorMap: mE,
-         invalid_type_error: XE,
-         required_error: uE,
-         description: OE
-       } = EE;
-       if (mE && (XE || uE)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (mE) return {
-         errorMap: mE,
-         description: OE
-       };
-       return {
-         errorMap: (mE, OE) => {
- ... (15 more removed lines; see GitHub link above)
+     const hk = {
+       name: "bloxd_wasm_models",
+       url: function() {
+         return new Gk.U(Gk(44070))
```

#### 24. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L512-L542` → after: `L269-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L269-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L269-L287) · [Before (L512-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L512-L542)

```diff
-     class xE {
-       constructor(EE) {
-         this.spa = this.safeParseAsync, this._def = EE, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
-       }
-       get description() {
-         return this._def.description
-       }
-       _getType(EE) {
-         return LE(EE.data)
-       }
-       _getOrReturnCtx(EE, mE) {
-         return mE || {
-           common: EE.parent.common,
-           data: EE.data,
-           parsedType: LE(EE.data),
-           schemaErrorMap: this._def.errorMap,
- ... (15 more removed lines; see GitHub link above)
+   },
+   41424: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Jk,
+       h: () => dk,
+       k: () => Zk,
+       n: () => ck
+     });
+     var Qk = Gk(3378);
+     let hk = null;
+ 
+     function ck() {
+       if (null === hk) {
+         const kk = (0, Qk.h)((kk => {
+           kk()
+         }));
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L725-L726` → after: `L293-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L293-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L293-L298) · [Before (L725-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L725-L726)

```diff
-       let mE = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
-       return EE.precision ? mE = `${mE}\\.\\d{${EE.precision}}` : null == EE.precision && (mE = `${mE}(\\.\\d+)?`), mE
+       return (0, Qk.h)((mk => {
+         const Gk = () => {
+           mk()
+         };
+         (0, Qk.s)(kk, Gk, Gk)
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L729-L732` → after: `L301-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L301-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L301-L312) · [Before (L729-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L729-L732)

```diff
-     function Em(EE) {
-       let mE = `${dE}T${tE(EE)}`;
-       const XE = [];
-       return XE.push(EE.local ? "Z?" : "Z"), EE.offset && XE.push("([+-]\\d{2}:?\\d{2})"), mE = `${mE}(${XE.join("|")})`, new RegExp(`^${mE}$`)
+     function Hk(kk, mk) {
+       return (0, Qk.h)(((Gk, hk) => {
+         const ck = () => {
+           let kk;
+           try {
+             kk = mk()
+           } catch (ck) {
+             return void hk(ck)
+           }(0, Qk.s)(kk, Gk, hk)
+         };
+         (0, Qk.s)(kk, ck, ck)
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L735-L736` → after: `L315-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L315-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L315-L318) · [Before (L735-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L735-L736)

```diff
-     function mm(EE, mE) {
-       return !("v4" !== mE && mE || !kE.test(EE)) || !("v6" !== mE && mE || !rE.test(EE))
+     function Jk(kk) {
+       if (null === hk) return kk();
+       const mk = Hk(hk.core, kk);
+       return hk.core = xk(mk), mk
```

#### 28. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L738-L1137` → after: `L320-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L320-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L320-L343) · [Before (L738-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L738-L1137)

```diff
-     class Xm extends xE {
-       _parse(EE) {
-         this._def.coerce && (EE.data = String(EE.data));
-         if (this._getType(EE) !== cE.string) {
-           const mE = this._getOrReturnCtx(EE);
-           return TE(mE, {
-             code: ME.invalid_type,
-             expected: cE.string,
-             received: mE.parsedType
-           }), bE
-         }
-         const mE = new yE;
-         let XE;
-         for (const OE of this._def.checks)
-           if ("min" === OE.kind) EE.data.length < OE.value && (XE = this._getOrReturnCtx(EE, XE), TE(XE, {
-             code: ME.too_small,
- ... (384 more removed lines; see GitHub link above)
+ 
+     function dk(kk) {
+       if (null === hk) return kk();
+       const mk = hk.optional,
+         Gk = Hk((0, Qk.h)((kk => {
+           const Gk = () => {
+               kk()
+             },
+             ck = () => {
+               (0, Qk.s)((0, Qk.h)((kk => {
+                 const mk = () => {
+                   const Gk = hk?.core;
+                   if (void 0 === Gk) return void kk();
+                   const ck = () => {
+                     hk?.core === Gk ? kk() : mk()
+                   };
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1140-L1144` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L346-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L346-L347) · [Before (L1140-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L1140-L1144)

```diff
-     function um(EE, mE) {
-       const XE = (EE.toString().split(".")[1] || "").length,
-         uE = (mE.toString().split(".")[1] || "").length,
-         OE = XE > uE ? XE : uE;
-       return parseInt(EE.toFixed(OE).replace(".", "")) % parseInt(mE.toFixed(OE).replace(".", "")) / Math.pow(10, OE)
+     function Zk() {
+       return null !== hk
```

#### 30. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1146-L5253` → after: `L349-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L349-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L349-L352) · [Before (L1146-L5253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L1146-L5253)

```diff
-     Xm.create = EE => {
-       var mE;
-       return new Xm({
-         checks: [],
-         typeName: rm.ZodString,
-         coerce: null !== (mE = null === EE || void 0 === EE ? void 0 : EE.coerce) && void 0 !== mE && mE,
-         ...WE(EE)
-       })
-     };
-     class Om extends xE {
-       constructor() {
-         super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
-       }
-       _parse(EE) {
-         this._def.coerce && (EE.data = Number(EE.data));
-         if (this._getType(EE) !== cE.number) {
- ... (4092 more removed lines; see GitHub link above)
+   },
+   10358: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => xk
```

#### 31. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L5255-L5868` → after: `L354-L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L354-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L354-L369) · [Before (L5255-L5868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L5255-L5868)

```diff
-     const nO = CX({
-         code: dm(),
-         message: Zm().optional()
-       }),
-       VO = CX({
-         evt: Zm().nullable(),
-         nonce: Zm().nullable(),
-         data: lX().nullable(),
-         cmd: Zm()
-       }).passthrough();
- 
-     function YO(EE) {
-       const mE = VO.parse(EE);
-       return null != mE.evt ? mE.evt === MO ? PO.parse(mE) : function(EE) {
-         const mE = EE.evt;
-         if (!(mE in eO)) throw new Error(`Unrecognized event type ${EE.evt}`);
- ... (598 more removed lines; see GitHub link above)
+     var Qk = Gk(3363);
+     const hk = {
+       bloxd_wasm: () => "1588cb9bbdee13f0053759b5a58740c0f1fa26c3a2dd67120be4d43ae1b5bbaf",
+       bloxd_wasm_client: () => "76e233cfbf52a556d608282fc9ff8a1d30d2cbcb09e6f2b0ce78f6d33806433b",
+       bloxd_wasm_workers: () => "acb2639dd31e8995720a2bdd32eef36e4e9961076f9378e998a8ff2ea6af3ddd",
+       bloxd_wasm_models: () => "765a12d1f152b7a90d24cbe5ff2fbb41cc99e52b981225f3486e07cd111ca950",
+       bloxd_wasm_webgpu: () => "87b175f232207d5be32030488dde2c6628903d144fdb599f8ef24db4c87267c3",
+       bloxd_wasm_webgl: () => "22913a9318f812e94a363042831d002136b634cc4d8bcf26b0db7047e1290c58",
+       bloxd_wasm_webgl1: () => "3a50a6d447ccace5c7159178f38c261aee252e6f13008c6700de2622a44947d7",
+       bloxd_wasm_replay: () => "f97cd3f32f2d450e49d6c5b2f9667582524c9288e189b5bb24dd404e6b20d517",
+       bloxd_wasm_recorder: () => "e85551c38d36dd885fc71dc82efcfc8501283652f763a4de1f61f61875385c06",
+       bloxd_wasm_anim: () => "769b662ea827ada901daa79597f57f7037362c3ad13b2378edc432042e28b692",
+       bloxd_wasm_textures: () => "bb7e919be9910aaa703af5eecd0c919a54eb1f94bf38e82f3fc3222b84713507",
+       bloxd_wasm_shader_pack: () => "678d91441cee240b68f01589804c9e0dcaaf9369253c7272497c27b03035a76b"
+     };
+     var ck = Gk(7574);
```

#### 32. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L5871-L5881` → after: `L372-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L372-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L372-L379) · [Before (L5871-L5881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L5871-L5881)

```diff
-       var XE, uE, OE, pE, lE, UE = 0,
-         DE = 0,
-         qE = EE.constructor,
-         CE = qE.precision;
-       if (Xl(EE) > 16) throw Error(Gp + Xl(EE));
-       if (!EE.s) return new qE(Wp);
-       for (null == mE ? (Np = !1, lE = CE) : lE = mE, pE = new qE(.03125); EE.abs().gte(.1);) EE = EE.times(pE), DE += 5;
-       for (lE += Math.log(np(2, DE)) / Math.LN10 * 2 + 5 | 0, XE = uE = OE = new qE(Wp), qE.precision = lE;;) {
-         if (uE = Ul(uE.times(EE), lE), XE = XE.times(++UE), tp((pE = OE.plus(El(uE, XE, lE))).d).slice(0, lE) === tp(OE.d).slice(0, lE)) {
-           for (; DE--;) OE = Ul(OE.times(OE), lE);
-           return qE.precision = CE, null == mE ? (Np = !0, Ul(OE, CE)) : OE
+       const Gk = Object.prototype.hasOwnProperty.call(hk, kk) ? hk[kk]() : void 0;
+       if (void 0 !== Gk) return {
+         sha256: Gk,
+         onMismatch: () => {
+           (0, ck.p)(kk, mk)
+         },
+         onReloaded: () => {
+           (0, ck.p)(kk, "reload")
```

#### 33. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L5883-L5884` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L381-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L381-L382) · [Before (L5883-L5884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L5883-L5884)

```diff
-         OE = pE
-       }
+       };
+       throw new Qk.l(`${kk} has no release digest, so this build refuses it`)
```

#### 34. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L5888-L5894` → after: `L399-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L399-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L399-L403) · [Before (L5888-L5894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L5888-L5894)

```diff
-       for (var mE = 7 * EE.e, XE = EE.d[0]; XE >= 10; XE /= 10) mE++;
-       return mE
-     }
- 
-     function ul(EE, mE, XE) {
-       if (mE > EE.LN10.sd()) throw Np = !0, XE && (EE.precision = XE), Error(Fp + "LN10 precision limit exceeded");
-       return Ul(new EE(EE.LN10), mE)
+       const mk = kk.url();
+       xk.set(mk.href, {
+         url: mk,
+         replace: !0 === xk.get(mk.href)?.replace
+       })
```

#### 35. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L5898-L5899` → after: `L407-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L407-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L407-L411) · [Before (L5898-L5899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L5898-L5899)

```diff
-       for (var mE = ""; EE--;) mE += "0";
-       return mE
+       const mk = kk.url();
+       (0, ck.j)(mk), xk.set(mk.href, {
+         url: mk,
+         replace: !0
+       })
```

#### 36. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L5902-L5915` → after: `L414-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L414-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L414-L423) · [Before (L5902-L5915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L5902-L5915)

```diff
-     function pl(EE, mE) {
-       var XE, uE, OE, pE, lE, UE, DE, qE, CE, IE = 1,
-         cE = EE,
-         LE = cE.d,
-         ME = cE.constructor,
-         eE = ME.precision;
-       if (cE.s < 1) throw Error(Fp + (cE.s ? "NaN" : "-Infinity"));
-       if (cE.eq(Wp)) return new ME(0);
-       if (null == mE ? (Np = !1, qE = eE) : qE = mE, cE.eq(10)) return null == mE && (Np = !0), ul(ME, qE);
-       if (qE += 10, ME.precision = qE, uE = (XE = tp(LE)).charAt(0), pE = Xl(cE), !(Math.abs(pE) < 15e14)) return DE = ul(ME, qE + 2, eE).times(pE + ""), cE = pl(new ME(uE + "." + XE.slice(1)), qE - 10).plus(DE), ME.precision = eE, null == mE ? (Np = !0, Ul(cE, eE)) : cE;
-       for (; uE < 7 && 1 != uE || 1 == uE && XE.charAt(1) > 3;) uE = (XE = tp((cE = cE.times(EE)).d)).charAt(0), IE++;
-       for (pE = Xl(cE), uE > 1 ? (cE = new ME("0." + XE), pE++) : cE = new ME(uE + "." + XE.slice(1)), UE = lE = cE = El(cE.minus(Wp), cE.plus(Wp), qE), CE = Ul(cE.times(cE), qE), OE = 3;;) {
-         if (lE = Ul(lE.times(CE), qE), tp((DE = UE.plus(El(lE, new ME(OE), qE))).d).slice(0, qE) === tp(UE.d).slice(0, qE)) return UE = UE.times(2), 0 !== pE && (UE = UE.plus(ul(ME, qE + 2, eE).times(pE + ""))), UE = El(UE, new ME(IE), qE), ME.precision = eE, null == mE ? (Np = ! … [truncated]
-         UE = DE, OE += 2
+     function Zk() {
+       let kk = 0;
+       for (const {
+           url: mk,
+           replace: Gk
+         }
+         of xk.values())(0, ck.f)(mk, Gk) && kk++;
+       return {
+         due: xk.size - kk,
+         filledBefore: kk
```

#### 37. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L5919-L5931` → after: `L427-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L427-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L427-L479) · [Before (L5919-L5931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L5919-L5931)

```diff
-     function ll(EE, mE) {
-       var XE, uE, OE;
-       for ((XE = mE.indexOf(".")) > -1 && (mE = mE.replace(".", "")), (uE = mE.search(/e/i)) > 0 ? (XE < 0 && (XE = uE), XE += +mE.slice(uE + 1), mE = mE.substring(0, uE)) : XE < 0 && (XE = mE.length), uE = 0; 48 === mE.charCodeAt(uE);) ++uE;
-       for (OE = mE.length; 48 === mE.charCodeAt(OE - 1);) --OE;
-       if (mE = mE.slice(uE, OE)) {
-         if (OE -= uE, XE = XE - uE - 1, EE.e = vp(XE / 7), EE.d = [], uE = (XE + 1) % 7, XE < 0 && (uE += 7), uE < OE) {
-           for (uE && EE.d.push(+mE.slice(0, uE)), OE -= 7; uE < OE;) EE.d.push(+mE.slice(uE, uE += 7));
-           uE = 7 - (mE = mE.slice(uE)).length
-         } else uE -= OE;
-         for (; uE--;) mE += "0";
-         if (EE.d.push(+mE), Np && (EE.e > rp || EE.e < -rp)) throw Error(Gp + XE)
-       } else EE.s = 0, EE.e = 0, EE.d = [0];
-       return EE
+     function jk() {
+       return Hk ??= async function() {
+         const kk = {
+           downloaded: 0,
+           failed: 0
+         };
+         for (const [Gk, {
+             url: Hk,
+             replace: Jk
+           }] of [...xk])
+           if ((0, ck.f)(Hk, Jk)) xk.delete(Gk);
+           else {
+             try {
+               await (0, hk.H)(Hk, {
+                 priority: "low",
+                 cache: Jk ? "reload" : "default",
+ ... (37 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L5935-L5941` → after: `L483-L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L483-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L483-L486) · [Before (L5935-L5941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L5935-L5941)

```diff
-       var uE, OE, pE, lE, UE, DE, qE, CE, IE = EE.d;
-       for (lE = 1, pE = IE[0]; pE >= 10; pE /= 10) lE++;
-       if ((uE = mE - lE) < 0) uE += 7, OE = mE, qE = IE[CE = 0];
-       else {
-         if ((CE = Math.ceil((uE + 1) / 7)) >= (pE = IE.length)) return EE;
-         for (qE = pE = IE[CE], lE = 1; pE >= 10; pE /= 10) lE++;
-         OE = (uE %= 7) - 7 + lE
+       try {
+         localStorage.setItem(kk, JSON.stringify(mk.slice(-ck)))
+       } catch (Qk) {
+         console.warn(`Bloxd wasm: ${Gk}`, Qk)
```

#### 39. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L5959-L5982` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L491) · [Before (L5959-L5982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L5959-L5982)

```diff
-       var XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE = EE.constructor,
-         LE = cE.precision;
-       if (!EE.s || !mE.s) return mE.s ? mE.s = -mE.s : mE = new cE(EE), Np ? Ul(mE, LE) : mE;
-       if (DE = EE.d, IE = mE.d, uE = mE.e, qE = EE.e, DE = DE.slice(), lE = qE - uE) {
-         for ((CE = lE < 0) ? (XE = DE, lE = -lE, UE = IE.length) : (XE = IE, uE = qE, UE = DE.length), lE > (OE = Math.max(Math.ceil(LE / 7), UE) + 2) && (lE = OE, XE.length = 1), XE.reverse(), OE = lE; OE--;) XE.push(0);
-         XE.reverse()
-       } else {
-         for ((CE = (OE = DE.length) < (UE = IE.length)) && (UE = OE), OE = 0; OE < UE; OE++)
-           if (DE[OE] != IE[OE]) {
-             CE = DE[OE] < IE[OE];
-             break
-           } lE = 0
-       }
-       for (CE && (XE = DE, DE = IE, IE = XE, mE.s = -mE.s), UE = DE.length, OE = IE.length - UE; OE > 0; --OE) DE[UE++] = 0;
-       for (OE = IE.length; OE > lE;) {
-         if (DE[--OE] < IE[OE]) {
- ... (8 more removed lines; see GitHub link above)
+       return kk.filter((kk => kk !== mk))
```

#### 40. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L5986-L5989` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L495-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L495-L496) · [Before (L5986-L5989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L5986-L5989)

```diff
-       var uE, OE = Xl(EE),
-         pE = tp(EE.d),
-         lE = pE.length;
-       return mE ? (XE && (uE = XE - lE) > 0 ? pE = pE.charAt(0) + "." + pE.slice(1) + Ol(uE) : lE > 1 && (pE = pE.charAt(0) + "." + pE.slice(1)), pE = pE + (OE < 0 ? "e" : "e+") + OE) : OE < 0 ? (pE = "0." + Ol(-OE - 1) + pE, XE && (uE = XE - lE) > 0 && (pE += Ol(uE))) : OE >= lE … [truncated]
+       const Qk = Hk(kk);
+       null !== Qk && Jk(kk, [...dk(Qk, mk), mk], Gk)
```

#### 41. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L5992-L5993` → after: `L499-L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L499-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L499-L502) · [Before (L5992-L5993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L5992-L5993)

```diff
-     function Cl(EE, mE) {
-       if (EE.length > mE) return EE.length = mE, !0
+     function jk(kk) {
+       return function(kk, mk) {
+         return Hk(kk)?.includes(xk(mk)) ?? !1
+       }(Qk, kk)
```

#### 42. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L5997-L6007` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L506) · [Before (L5997-L6007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L5997-L6007)

```diff
-       if (!EE || "object" !== typeof EE) throw Error(Fp + "Object expected");
-       var mE, XE, uE, OE = ["precision", 1, xp, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-       for (mE = 0; mE < OE.length; mE += 3)
-         if (void 0 !== (uE = EE[XE = OE[mE]])) {
-           if (!(vp(uE) === uE && uE >= OE[mE + 1] && uE <= OE[mE + 2])) throw Error(wp + XE + ": " + uE);
-           this[XE] = uE
-         } if (void 0 !== (uE = EE[XE = "LN10"])) {
-         if (uE != Math.LN10) throw Error(wp + XE + ": " + uE);
-         this[XE] = new this(uE)
-       }
-       return this
+       Zk(Qk, xk(kk), `${xk(kk)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
```

#### 43. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6309-L6321` → after: `L509-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L509-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L509-L513) · [Before (L6309-L6321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6309-L6321)

```diff
-       function GE(EE) {
-         var mE = -1,
-           XE = Array(EE.size);
-         return EE.forEach((function(EE, uE) {
-           XE[++mE] = [uE, EE]
-         })), XE
-       }
- 
-       function vE(EE, mE) {
-         return function(XE) {
-           return EE(mE(XE))
-         }
-       }
+     function nk(kk) {
+       const mk = Hk(Qk),
+         Gk = xk(kk);
+       !0 === mk?.includes(Gk) && Jk(Qk, dk(mk, Gk), `${Gk} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
+     }
```

#### 44. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6323-L6362` → after: `L515-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L515-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L515-L517) · [Before (L6323-L6362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6323-L6362)

```diff
-       function nE(EE) {
-         var mE = -1,
-           XE = Array(EE.size);
-         return EE.forEach((function(EE) {
-           XE[++mE] = EE
-         })), XE
-       }
-       var VE = Array.prototype,
-         YE = Function.prototype,
-         kE = Object.prototype,
-         rE = BE["__core-js_shared__"],
-         ZE = function() {
-           var EE = /[^.]+$/.exec(rE && rE.keys && rE.keys.IE_PROTO || "");
-           return EE ? "Symbol(src)_1." + EE : ""
-         }(),
-         dE = YE.toString,
- ... (24 more removed lines; see GitHub link above)
+     function ek(kk, mk) {
+       return mk ? `${xk(kk)}#replace` : xk(kk)
+     }
```

#### 45. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6364-L6371` → after: `L519-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L519-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L519-L521) · [Before (L6364-L6371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6364-L6371)

```diff
-       function bm(EE) {
-         var mE = -1,
-           XE = EE ? EE.length : 0;
-         for (this.clear(); ++mE < XE;) {
-           var uE = EE[mE];
-           this.set(uE[0], uE[1])
-         }
-       }
+     function Xk(kk, mk) {
+       return Hk(hk)?.includes(ek(kk, mk)) ?? !1
+     }
```

#### 46. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6373-L6378` → after: `L523-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L523-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L523-L551) · [Before (L6373-L6378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6373-L6378)

```diff
-       function Hm(EE) {
-         var mE = -1,
-           XE = EE ? EE.length : 0;
-         for (this.clear(); ++mE < XE;) {
-           var uE = EE[mE];
-           this.set(uE[0], uE[1])
+     function Uk(kk, mk) {
+       Zk(hk, ek(kk, mk), `${xk(kk)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), Mk(kk)
+     }
+   },
+   44082: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       h: () => Ok,
+       d: () => Bk,
+       k: () => Kk,
+       o: () => wk
+     });
+     var Qk = Gk(3371),
+       hk = Gk(3363),
+       ck = Gk(3378),
+       xk = Gk(44088),
+       Hk = Gk(44090),
+ ... (13 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6380` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L553-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L553-L554) · [Before (L6380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6380)

```diff
-       }
+       }();
+     let gk = !1;
```

#### 48. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6382-L6387` → after: `L556-L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L556-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L556-L568) · [Before (L6382-L6387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6382-L6387)

```diff
-       function hm(EE) {
-         var mE = -1,
-           XE = EE ? EE.length : 0;
-         for (this.clear(); ++mE < XE;) {
-           var uE = EE[mE];
-           this.set(uE[0], uE[1])
+     function lk() {
+       return Uk && !gk
+     }
+     class pk {
+       worker = null;
+       failed = !1;
+       constructor() {
+         if (lk()) try {
+           this.worker = Ck(), dk(nk, this.worker, ["error", () => {
+             this.failed = !0
+           }])
+         } catch {
+           this.stop()
```

#### 49. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6390-L6408` → after: `L571-L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L571-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L571-L573) · [Before (L6390-L6408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6390-L6408)

```diff
- 
-       function jm(EE) {
-         var mE = -1,
-           XE = EE ? EE.length : 0;
-         for (this.__data__ = new hm; ++mE < XE;) this.add(EE[mE])
-       }
- 
-       function zm(EE) {
-         this.__data__ = new Hm(EE)
-       }
- 
-       function Qm(EE, mE) {
-         var XE = mX(EE) || EX(EE) ? function(EE, mE) {
-             for (var XE = -1, uE = Array(EE); ++XE < EE;) uE[XE] = mE(XE);
-             return uE
-           }(EE.length, String) : [],
- ... (3 more removed lines; see GitHub link above)
+       take() {
+         const kk = this.worker;
+         if (this.worker = null, null !== kk && this.failed) throw dk(Mk, kk, []), new Error("it did not run");
```

#### 50. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6411-L6415` → after: `L576-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L576-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L576-L578) · [Before (L6411-L6415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6411-L6415)

```diff
- 
-       function Sm(EE, mE) {
-         for (var XE = EE.length; XE--;)
-           if (tm(EE[XE][0], mE)) return XE;
-         return -1
+       stop() {
+         const kk = this.worker;
+         this.worker = null, null !== kk && dk(Mk, kk, [])
```

#### 51. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6417-L6487` → after: `L580-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L580-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L580-L589) · [Before (L6417-L6487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6417-L6487)

```diff
-       bm.prototype.clear = function() {
-         this.__data__ = Lm ? Lm(null) : {}
-       }, bm.prototype.delete = function(EE) {
-         return this.has(EE) && delete this.__data__[EE]
-       }, bm.prototype.get = function(EE) {
-         var mE = this.__data__;
-         if (Lm) {
-           var uE = mE[EE];
-           return uE === XE ? void 0 : uE
-         }
-         return aE.call(mE, EE) ? mE[EE] : void 0
-       }, bm.prototype.has = function(EE) {
-         var mE = this.__data__;
-         return Lm ? void 0 !== mE[EE] : aE.call(mE, EE)
-       }, bm.prototype.set = function(EE, mE) {
-         return this.__data__[EE] = Lm && void 0 === mE ? XE : mE, this
- ... (55 more removed lines; see GitHub link above)
+     }
+     class qk {
+       decoded;
+       worker;
+       reject;
+       constructor(kk, mk, Gk, xk, Hk) {
+         try {
+           this.worker = Hk?.take() ?? Ck()
+         } catch (Zk) {
+           throw gk = !0, new Error(`The zstd decoder's worker did not start: ${(0,Qk.g)(Zk)}`)
```

#### 52. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6489-L6576` → after: `L591-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L591-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L591-L604) · [Before (L6489-L6576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6489-L6576)

```diff
-         return EE
-       };
- 
-       function sm(EE, mE) {
-         return EE && im(EE, mE, CX)
-       }
- 
-       function Rm(EE, mE) {
-         for (var XE = 0, uE = (mE = Vm(mE, EE) ? [mE] : xm(mE)).length; null != EE && XE < uE;) EE = EE[Zm(mE[XE++])];
-         return XE && XE == uE ? EE : void 0
-       }
- 
-       function Bm(EE, mE) {
-         return null != EE && mE in Object(EE)
-       }
- 
- ... (72 more removed lines; see GitHub link above)
+         const Jk = this.worker;
+         this.decoded = (0, ck.h)(((mk, ck) => {
+           this.reject = ck;
+           const Hk = (kk, mk) => {
+             dk(nk, Jk, [kk, mk])
+           };
+           Hk("message", (kk => {
+             xk();
+             try {
+               const ck = dk(ek, kk, []);
+               if (!0 === ck) mk();
+               else {
+                 if ("string" === typeof ck) throw ck.startsWith(Qk.c) && (gk = !0), new Error(ck);
+                 Gk(ck, dk(hk.r, ck, []))
```

#### 53. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6578` → after: `L606-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L606-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L606-L607) · [Before (L6578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6578)

```diff
-               eE || (eE = "constructor" == cE)
+             } catch (Zk) {
+               ck(Zk)
```

#### 54. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6580-L6587` → after: `L609-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L609-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L609-L616) · [Before (L6580-L6587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6580-L6587)

```diff
-             if (ME && !eE) {
-               var JE = EE.constructor,
-                 TE = mE.constructor;
-               JE == TE || !("constructor" in EE) || !("constructor" in mE) || "function" == typeof JE && JE instanceof JE && "function" == typeof TE && TE instanceof TE || (ME = !1)
-             }
-             return pE.delete(EE), pE.delete(mE), ME
-           }(EE, mE, XE, uE, OE, CE))
-         }(EE, mE, fm, XE, uE, OE))
+           })), Hk("error", (() => {
+             gk = !0, ck(new Error("The zstd decoder's worker did not run"))
+           })), Hk("messageerror", (() => {
+             ck(new Error(`${kk}'s decoder sent a piece that could not be read`))
+           }))
+         })), (0, hk.R)(this.decoded), dk(jk, Jk, [
+           [kk, mk]
+         ])
```

#### 55. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6589-L6592` → after: `L618-L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L618-L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L618-L619) · [Before (L6589-L6592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6589-L6592)

```diff
- 
-       function Km(EE) {
-         return !(!pX(EE) || (mE = EE, ZE && ZE in mE)) && (uX(EE) || wE(EE) ? Em : QE).test(dm(EE));
-         var mE
+       push(kk) {
+         dk(jk, this.worker, [kk, [dk(Xk, kk, [])]])
```

#### 56. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6594-L6651` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L621-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L621-L622) · [Before (L6594-L6651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6594-L6651)

```diff
- 
-       function gm(EE) {
-         return "function" == typeof EE ? EE : null == EE ? IX : "object" == typeof EE ? mX(EE) ? (mE = EE[0], XE = EE[1], Vm(mE) && Ym(XE) ? km(Zm(mE), XE) : function(EE) {
-           var uE = function(EE, mE, XE) {
-             var uE = null == EE ? void 0 : Rm(EE, mE);
-             return void 0 === uE ? XE : uE
-           }(EE, mE);
-           return void 0 === uE && uE === XE ? function(EE, mE) {
-             return null != EE && function(EE, mE, XE) {
-               mE = Vm(mE, EE) ? [mE] : xm(mE);
-               for (var uE, OE = -1, pE = mE.length; ++OE < pE;) {
-                 var lE = Zm(mE[OE]);
-                 if (!(uE = null != EE && XE(EE, lE))) break;
-                 EE = EE[lE]
-               }
-               return uE || !!(pE = EE ? EE.length : 0) && OX(pE) && nm(lE, pE) && (mX(EE) || EX(EE))
- ... (42 more removed lines; see GitHub link above)
+       end() {
+         dk(jk, this.worker, [null])
```

#### 57. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6653-L6662` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L624-L625) · [Before (L6653-L6662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6653-L6662)

```diff
- 
-       function Wm(EE) {
-         if (! function(EE) {
-             var mE = EE && EE.constructor,
-               XE = "function" == typeof mE && mE.prototype || kE;
-             return EE === XE
-           }(EE)) return Um(EE);
-         var mE = [];
-         for (var XE in Object(EE)) aE.call(EE, XE) && "constructor" != XE && mE.push(XE);
-         return mE
+       markWorkerFailed() {
+         gk = !0
```

#### 58. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6664-L6666` → after: `L627-L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L627-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L627-L631) · [Before (L6664-L6666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6664-L6666)

```diff
- 
-       function xm(EE) {
-         return mX(EE) ? EE : rm(EE)
+       fail(kk) {
+         this.reject(kk), this.terminate()
+       }
+       terminate() {
+         dk(Mk, this.worker, [])
```

#### 59. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6669-L6693` → after: `L635-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L635-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L635-L699) · [Before (L6669-L6693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6669-L6693)

```diff
-       function Nm(EE, mE, XE, uE, OE, pE) {
-         var lE = 2 & OE,
-           UE = EE.length,
-           DE = mE.length;
-         if (UE != DE && !(lE && DE > UE)) return !1;
-         var qE = pE.get(EE);
-         if (qE && pE.get(mE)) return qE == mE;
-         var CE = -1,
-           IE = !0,
-           cE = 1 & OE ? new jm : void 0;
-         for (pE.set(EE, mE), pE.set(mE, EE); ++CE < UE;) {
-           var LE = EE[CE],
-             ME = mE[CE];
-           if (uE) var eE = lE ? uE(ME, LE, CE, mE, EE, pE) : uE(LE, ME, CE, EE, mE, pE);
-           if (void 0 !== eE) {
-             if (eE) continue;
- ... (9 more removed lines; see GitHub link above)
+     function Ck() {
+       if (globalThis.Worker !== Zk) throw new Error("Worker is not the one the page loaded with");
+       return new Worker(new URL(Gk.p + Gk.u(93), Gk.b), {
+         name: "wasmZstdDecoder",
+         type: "module"
+       })
+     }
+     const Rk = Reflect.apply,
+       Pk = ArrayBuffer,
+       Lk = "undefined" === typeof Response ? void 0 : Response,
+       ik = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
+       Ik = function() {
+         let kk;
+         void 0 !== ik && new ik({
+           __proto__: null,
+           start(mk) {
+ ... (49 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6695-L6697` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L701-L702) · [Before (L6695-L6697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6695-L6697)

```diff
-           } else if (LE !== ME && !XE(LE, ME, uE, OE, pE)) {
-             IE = !1;
-             break
+           } catch (mk) {
+             throw new Error(`${kk} could not be streamed into a compile: ${(0,Qk.g)(mk)}`)
```

#### 61. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6699-L6718` → after: `L704-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L704-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L704-L722) · [Before (L6699-L6718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6699-L6718)

```diff
-         }
-         return pE.delete(EE), pE.delete(mE), IE
-       }
- 
-       function Fm(EE, mE) {
-         var XE = EE.__data__;
-         return function(EE) {
-           var mE = typeof EE;
-           return "string" == mE || "number" == mE || "symbol" == mE || "boolean" == mE ? "__proto__" !== EE : null === EE
-         }(mE) ? XE["string" == typeof mE ? "string" : "hash"] : XE.map
-       }
- 
-       function wm(EE, mE) {
-         var XE = function(EE, mE) {
-           return null == EE ? void 0 : EE[mE]
-         }(EE, mE);
- ... (4 more removed lines; see GitHub link above)
+         }(kk),
+         {
+           enqueue: nk,
+           close: ek,
+           error: Xk
+         } = Ik,
+         Uk = kk => {
+           try {
+             Rk(Xk, jk, [kk])
+           } catch {}
+         };
+       let gk = 0;
+       const lk = (Gk, Qk) => {
+         if (gk + Qk > mk) throw new Error(`${kk} decoded past its module's ${mk} bytes`);
+         Rk(hk.bb, new hk.o(Zk), [new hk.o(Gk), gk]);
+         try {
+ ... (3 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6720-L6732` → after: `L724-L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L724-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L724-L728) · [Before (L6720-L6732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6720-L6732)

```diff
- 
-       function nm(EE, mE) {
-         return !!(mE = null == mE ? uE : mE) && ("number" == typeof EE || SE.test(EE)) && EE > -1 && EE % 1 == 0 && EE < mE
-       }
- 
-       function Vm(EE, mE) {
-         if (mX(EE)) return !1;
-         var XE = typeof EE;
-         return !("number" != XE && "symbol" != XE && "boolean" != XE && null != EE && !UX(EE)) || HE.test(EE) || !bE.test(EE) || null != mE && EE in Object(mE)
-       }
- 
-       function Ym(EE) {
-         return EE === EE && !pX(EE)
+       let pk, Ck;
+       try {
+         pk = new qk(kk, mk, lk, xk, dk)
+       } catch (Dk) {
+         throw Uk(Dk), Dk
```

#### 63. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6734-L6753` → after: `L730-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L730-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L730-L746) · [Before (L6734-L6753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6734-L6753)

```diff
- 
-       function km(EE, mE) {
-         return function(XE) {
-           return null != XE && XE[EE] === mE && (void 0 !== mE || EE in Object(XE))
-         }
-       }(Dm && Gm(new Dm(new ArrayBuffer(1))) != yE || qm && Gm(new qm) != IE || Cm && Gm(Cm.resolve()) != ME || Im && Gm(new Im) != AE || cm && Gm(new cm) != JE) && (Gm = function(EE) {
-         var mE = tE.call(EE),
-           XE = mE == LE ? EE.constructor : void 0,
-           uE = XE ? dm(XE) : void 0;
-         if (uE) switch (uE) {
-           case Mm:
-             return yE;
-           case em:
-             return IE;
-           case Am:
-             return ME;
- ... (4 more removed lines; see GitHub link above)
+       const Tk = kk => {
+         pk.fail(kk), void 0 !== Ck && Sk(Ck)
+       };
+       let vk = !1;
+       Gk.addEventListener("abort", (() => {
+         vk && pk.markWorkerFailed(), Tk(new Error(`${kk} stalled`))
+       }), {
+         once: !0
+       }), (0, ck.s)(Mk, (() => {}), Tk);
+       try {
+         let Jk;
+         try {
+           Jk = await fetch(kk, {
+             signal: Gk
+           })
+         } catch (Dk) {
+ ... (1 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6755-L6778` → after: `L748-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L748-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L748-L752) · [Before (L6755-L6778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6755-L6778)

```diff
-         return mE
-       });
-       var rm = am((function(EE) {
-         var mE;
-         EE = null == (mE = EE) ? "" : function(EE) {
-           if ("string" == typeof EE) return EE;
-           if (UX(EE)) return ym ? ym.call(EE) : "";
-           var mE = EE + "";
-           return "0" == mE && 1 / EE == -1 / 0 ? "-0" : mE
-         }(mE);
-         var XE = [];
-         return hE.test(EE) && XE.push(""), EE.replace(jE, (function(EE, mE, uE, OE) {
-           XE.push(uE ? OE.replace(zE, "$1") : mE || EE)
-         })), XE
-       }));
- 
- ... (8 more removed lines; see GitHub link above)
+         const {
+           ok: dk,
+           status: Zk,
+           body: jk
+         } = function(kk, mk) {
```

#### 65. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6780-L6781` → after: `L754-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L754-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L754-L775) · [Before (L6780-L6781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6780-L6781)

```diff
-             return dE.call(EE)
-           } catch (mE) {}
+             const {
+               ok: kk,
+               status: Gk
+             } = mk;
+             return {
+               ok: kk,
+               status: Gk,
+               body: Rk(hk.Z, mk, [])
+             }
+           } catch {
+             throw new Error(`${kk} came in a response a page script made`)
+           }
+         }(kk, Jk);
+         if (!dk) throw new Error(`Fetching ${kk} failed: HTTP ${Zk}`);
+         xk();
+         const Mk = Rk(hk.L, jk, []);
+ ... (6 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6783-L6784` → after: `L777-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L777-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L777-L782) · [Before (L6783-L6784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6783-L6784)

```diff
-             return EE + ""
-           } catch (mE) {}
+             mk = await Rk(hk.V, Mk, [])
+           } catch (Dk) {
+             throw new Error(`Downloading ${kk} failed: ${(0,Qk.g)(Dk)}`)
+           }
+           if (mk.done) break;
+           xk(), pk.push(mk.value)
```

#### 67. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6786-L6820` → after: `L784-L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L784-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L784-L786) · [Before (L6786-L6820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6786-L6820)

```diff
-         return ""
-       }
- 
-       function am(EE, mE) {
-         if ("function" != typeof EE || mE && "function" != typeof mE) throw new TypeError("Expected a function");
-         var XE = function() {
-           var uE = arguments,
-             OE = mE ? mE.apply(this, uE) : uE[0],
-             pE = XE.cache;
-           if (pE.has(OE)) return pE.get(OE);
-           var lE = EE.apply(this, uE);
-           return XE.cache = pE.set(OE, lE), lE
-         };
-         return XE.cache = new(am.Cache || hm), XE
-       }
- 
- ... (19 more removed lines; see GitHub link above)
+         if (vk = !0, pk.end(), await pk.decoded, Hk(), gk !== mk) throw new Error(`${kk} ended before its module did`)
+       } catch (Dk) {
+         throw Uk(Dk), Tk(Dk), Dk
```

#### 68. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6823-L6825` → after: `L799-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L799-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L799-L806) · [Before (L6823-L6825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6823-L6825)

```diff
-       function OX(EE) {
-         return "number" == typeof EE && EE > -1 && EE % 1 == 0 && EE <= uE
-       }
+     function Sk(kk) {
+       try {
+         (0, hk.R)(kk.cancel())
+       } catch {}
+     }
+     const uk = ".zst.bin",
+       Dk = 1e3;
+     let ak = !1;
```

#### 69. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6827-L6830` → after: `L808-L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L808-L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L808-L811) · [Before (L6827-L6830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6827-L6830)

```diff
-       function pX(EE) {
-         var mE = typeof EE;
-         return !!EE && ("object" == mE || "function" == mE)
-       }
+     function wk() {
+       ak = !0
+     }
+     let Ek = null;
```

#### 70. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6832-L6833` → after: `L813-L881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L813-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L813-L881) · [Before (L6832-L6833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6832-L6833)

```diff
-       function lX(EE) {
-         return !!EE && "object" == typeof EE
+     function Yk(kk) {
+       return Ek ??= function() {
+         const kk = new Map,
+           mk = "bloxd_wasm_webgpu:6311038,bloxd_wasm_webgl:6834225,bloxd_wasm_webgl1:5509950,bloxd_wasm_workers:506714,bloxd_wasm_models:479637,bloxd_wasm_client:4032079";
+         for (const Gk of mk?.split(",") ?? []) {
+           const [mk = "", Qk] = Gk.split(":"), hk = Number(Qk);
+           Number.isInteger(hk) && hk > 0 && kk.set(mk, hk)
+         }
+         return kk
+       }(), Ek.get(kk)
+     }
+     async function Ok(kk, mk) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Jk = Yk(kk.name);
+       if (void 0 === Jk) return tk(await Bk(kk, mk, Gk), "cold-wasm");
+       const dk = Tk && !ak ? new pk : null;
+ ... (53 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6836-L6843` → after: `L894-L896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L894-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L894-L896) · [Before (L6836-L6843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6836-L6843)

```diff
-       function UX(EE) {
-         return "symbol" == typeof EE || lX(EE) && tE.call(EE) == oE
-       }
-       var DX, qX = xE ? (DX = xE, function(EE) {
-         return DX(EE)
-       }) : function(EE) {
-         return lX(EE) && OX(EE.length) && !!iE[tE.call(EE)]
-       };
+     function bk(kk) {
+       return !ak && Tk && lk() ? `${kk.url().href}${uk}` : null
+     }
```

#### 72. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6845-L6846` → after: `L898-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L898-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L898-L902) · [Before (L6845-L6846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6845-L6846)

```diff
-       function CX(EE) {
-         return XX(EE) ? Qm(EE) : Wm(EE)
+     function tk(kk, mk) {
+       return {
+         __proto__: null,
+         module: kk,
+         path: mk
```

#### 73. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6849-L6861` → after: `L906-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L906-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L906-L921) · [Before (L6849-L6861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6849-L6861)

```diff
-       function IX(EE) {
-         return EE
-       }
-       EE.exports = function(EE, mE, XE) {
-         var uE, OE = mX(EE) || qX(EE);
-         if (mE = gm(mE), null == XE)
-           if (OE || pX(EE)) {
-             var pE = EE.constructor;
-             XE = OE ? mX(EE) ? new pE : [] : uX(pE) && pX(uE = um(EE)) ? Om(uE) : {}
-           } else XE = {};
-         return (OE ? NE : sm)(EE, (function(EE, uE, OE) {
-           return mE(XE, EE, uE, OE)
-         })), XE
+     function Bk(kk, mk, Gk) {
+       return void 0 === Yk(kk.name) ? (0, hk.E)(kk.url(), mk, Gk) : (0, hk.E)(kk.url(), mk, {
+         ...Gk,
+         hideThen: !0,
+         onDownloaded: () => {
+           (0, Hk.m)(kk.url()), Gk.onDownloaded?.()
+         }
+       })
+     }
+     async function Nk(kk, mk, Gk, ck) {
+       const xk = bk(kk);
+       if (null === xk) return null;
+       try {
+         return await (0, hk.db)(xk, ((kk, Qk, hk) => vk(xk, mk, kk, Qk, hk, Gk, ck)))
+       } catch (Hk) {
+         return console.warn(`${(0,Qk.g)(Hk)}: loading ${kk.url().href} instead`), null
```

#### 74. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6863-L6867` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/200.js#L923) · [Before (L6863-L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/200.js#L6863-L6867)

```diff
-     }(ol, ol.exports));
-     "function" === typeof SuppressedError && SuppressedError;
-     const {
-       n: Jl
-     } = uE
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 1. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/201.js#L4-L7) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/201.js#L4-L7)

```diff
-   10260: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       BloxdMsnAccountSdk: () => IE,
-       MsnSdkAdaptor: () => eE
+   10371: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => xk,
+       shaderPackTextures: () => Hk
```

#### 2. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L9-L15` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/201.js#L9-L11) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/201.js#L9-L15)

```diff
-     var uE = XE(1810),
-       OE = XE(1502),
-       pE = XE(6513),
-       lE = XE(756),
-       UE = XE(2364);
-     const DE = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let qE = null;
+     var Qk = Gk(8058);
+     let hk = null,
+       ck = null;
```

#### 3. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L18-L190` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L14-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/201.js#L14-L21) · [Before (L18-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/201.js#L18-L190)

```diff
-       return qE ??= async function() {
-         await (0, OE.e)(DE, {}, !1);
-         for (let EE = 0; EE < 50 && !window.$msstart; EE++) await (0, lE.N)(100)
-       }(), qE
-     }
-     class IE {
-       constructor() {}
-       static async setup() {
-         if (null !== (0, UE.d)()) return new IE;
-         try {
-           await Promise.race([CE(), (0, lE.N)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
-         } catch (EE) {
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", EE), null
-         }
- ... (157 more removed lines; see GitHub link above)
+       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: mk,
+           textureNameToIndex: Gk,
+           textureAnimationData: ck
+         } = kk;
+         return hk ??= (0, Qk.i)(Gk, ck, mk), hk
+       })), ck
```

#### 4. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L193-L216` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L24-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/201.js#L24-L26) · [Before (L193-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/201.js#L193-L216)

```diff
-     function AE(EE) {
-       let mE, XE;
-       switch (EE.placement) {
-         case "top":
-           mE = (window.innerWidth - EE.width) / 2, XE = cE;
-           break;
-         case "right":
-           mE = window.innerWidth - EE.width - cE, XE = window.innerHeight / 2 - EE.height / 2 - 10;
-           break;
-         case "left":
-           mE = cE, XE = window.innerHeight / 2 - EE.height / 2 - 10
-       }
-       return {
-         x1: mE,
-         y1: XE,
-         x2: mE + EE.width,
- ... (8 more removed lines; see GitHub link above)
+     function Hk() {
+       if (null === hk) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return hk
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/202.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/202.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9)

#### 1. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/202.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/202.js#L2)

```diff
- export const ids = [202];
+ export const ids = [201, 202, 206];
```

#### 2. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/202.js#L4)

```diff
-   10266: (EE, mE, XE) => {
+   10383: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L6` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L6-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/202.js#L6-L22) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/202.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => pE
+       forgetOwnShaderPack: () => Ck,
+       forgetShaderPackActiveHint: () => wk,
+       isOtherApiVersion: () => Sk,
+       isShaderPackActive: () => Tk,
+       loadOwnShaderPack: () => qk,
+       pageShaderPackValidationVersion: () => uk,
+       reconcileStoredShaderPackHint: () => ak,
+       removeShaderPack: () => ik,
+       removeShaderPackIf: () => Ik,
+       replaceShaderPack: () => Rk,
+       restoreOwnShaderPack: () => pk,
+       saveShaderPack: () => gk,
+       shaderPackNeedsCheck: () => Dk,
+       storedPackOutcome: () => vk,
+       storedShaderPackFiles: () => ek,
+       switchShaderPack: () => lk,
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L8-L12` → after: `L24-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L24-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/202.js#L24-L42) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/202.js#L8-L12)

```diff
-     var uE = XE(1810),
-       OE = XE(1502);
-     class pE extends uE.b {
-       constructor(EE) {
-         super(), this.setOnEndCb = EE, this.name = "gamedistribution"
+     var Qk = Gk(8058),
+       hk = Gk(8050),
+       ck = Gk(39),
+       xk = Gk(5878),
+       Hk = Gk(1062),
+       Jk = Gk(5844),
+       dk = Gk(10389),
+       Zk = Gk(10371);
+     const jk = "shaderPackOwn";
+     let Mk = null;
+ 
+     function nk(kk, mk, Gk) {
+       return {
+         manifest: kk.manifest,
+         files: (0, Qk.x)(kk.files),
+         validation: mk,
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L14-L53` → after: `L44-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L44-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/202.js#L44-L146) · [Before (L14-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/202.js#L14-L53)

```diff
-       static async setup() {
-         let EE;
-         let mE;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: XE => {
-             const uE = () => {
-               mE && (window.adCompleteSoResume(), mE = !1), EE && (EE(), EE = null)
-             };
-             switch (XE.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), mE = !1, EE ? (EE(), EE = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
- ... (24 more removed lines; see GitHub link above)
+     }
+ 
+     function ek(kk) {
+       return Object.keys(kk.files).map((mk => ({
+         path: mk,
+         source: kk.files[mk]
+       })))
+     }
+     let Xk = Promise.resolve();
+ 
+     function Uk(kk) {
+       const mk = Xk.then(kk);
+       return Xk = mk.catch((() => {})), mk
+     }
+ 
+     function gk(kk, mk) {
+ ... (87 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L55-L65` → after: `L148-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L148-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/202.js#L148-L202) · [Before (L55-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/202.js#L55-L65)

```diff
-       playVideoAd(EE, mE) {
-         this.setOnEndCb(EE), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(EE) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(EE.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, EE.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: EE.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((EE => console.info(EE)))) : console.error("window.gdsdk.AdType.Display is undefined")
-       }
+     }
+ 
+     function Sk(kk) {
+       return !(0, hk.i)(kk.manifest.apiVersion)
+     }
+ 
+     function uk(kk) {
+       return Mk ??= kk.bY((0, Zk.shaderPackTextures)()), Mk
+     }
+ 
+     function Dk(kk, mk) {
+       var Gk;
+       return (null === (Gk = kk.validation) || void 0 === Gk ? void 0 : Gk.headerVersion) !== uk(mk)
+     }
+ 
+     function ak(kk) {
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/203.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/203.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd)

#### 1. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/203.js#L4-L12) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/203.js#L4-L6)

```diff
-   10272: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       CoolMathGamesSdkAdaptor: () => pE
+   13099: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => ck,
+       f: () => Jk,
+       h: () => xk,
+       l: () => Zk,
+       p: () => jk,
+       r: () => nk,
+       t: () => Mk
```

#### 2. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L8-L10` → after: `L14-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L14-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/203.js#L14-L201) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/203.js#L8-L10)

```diff
-     var uE = XE(1810),
-       OE = XE(1502);
-     class pE extends uE.b {
+     var Qk = Gk(906),
+       hk = Gk(7066);
+ 
+     function ck(kk) {
+       return xk(kk) === Qk.c.gameOrPluginOnPlayerAuthRejected.code
+     }
+ 
+     function xk(kk) {
+       return "object" === typeof kk && null !== kk ? kk.code : void 0
+     }
+     const Hk = new Set([Qk.c.failedConnectionArgs.code, Qk.c.failedConnectionArgs2.code, Qk.c.failedConnectionArgs4.code, Qk.c.failedConnectionArgs5.code]);
+ 
+     function Jk(kk) {
+       return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && Hk.has(kk.code)
+     }
+     let dk = 0;
+ ... (172 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L12-L32` → after: `L203-L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L203-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/203.js#L203-L843) · [Before (L12-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/203.js#L12-L32)

```diff
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const EE = document.getElementsByClassName("ads-popup");
-         for (const mE of EE) mE instanceof HTMLElement && (mE.style.position = "fixed")
-       }
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
-       }
-       static async setup() {
-         return await (0, OE.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, OE.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new pE
- ... (5 more removed lines; see GitHub link above)
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ 
+     function hk(kk) {
+       return kk instanceof RangeError && /call stack/i.test(kk.message) || kk instanceof Error && "InternalError" === kk.name && /recursion/i.test(kk.message)
+     }
+     const ck = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function xk(kk) {
+       var mk;
+       return kk instanceof WebAssembly.RuntimeError || kk instanceof Qk || hk(kk) && ck.test(null !== (mk = kk.stack) && void 0 !== mk ? mk : "")
+     }
+ 
+     function Hk(kk, mk) {
+       if (xk(kk)) throw kk;
+ ... (625 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L34-L36` → after: `L845-L2297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L845-L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/203.js#L845-L2297) · [Before (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/203.js#L34-L36)

```diff
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), EE()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+         })
+       }
+     }
+ 
+     function QG(kk, mk) {
+       const Gk = {
+           ...kk
+         },
+         Qk = "link_read" === kk.twinsCall ? (0, Uk.T)(mk) : null;
+       return null !== Qk && (Gk.twinsProgram = Qk), hG(Gk)
+     }
+ 
+     function hG(kk) {
+       const mk = (0, Zk.g)();
+       return null !== mk && (kk.gpuFamily = mk), kk
+     }
+ ... (1437 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L38` → after: `L2299-L2494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2299-L2494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/203.js#L2299-L2494) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/203.js#L38)

```diff
-       onGameplayStart() {
+     }
+     class nk extends Error {
+       constructor(kk, mk) {
+         let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(kk), this.code = mk, this.serverText = Gk, this.name = "MatchmakeError"
+       }
+     }
+   },
+   41802: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Uk,
+       h: () => gk,
+       e: () => Xk
+     });
+     var Qk = Gk(4529),
+       hk = Gk(3424),
+ ... (180 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L40` → after: `L2496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/203.js#L2496) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/203.js#L40)

```diff
-           window.parent.cmgGameEvent("start")
+           Qk = await Promise.all(Gk.map((kk => this.wanted(kk))))
```

#### 7. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L42` → after: `L2498-L2581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2498-L2581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/203.js#L2498-L2581) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/203.js#L42)

```diff
-           console.log("Couldn't access cmgGameEvent on parent")
+           return null
+         }
+         if (kk !== this.refreshes) return null;
+         const hk = {
+           resent: 0,
+           refetched: 0,
+           delivered: Gk.filter((kk => this.drawn.has(kk))).length
+         };
+         return Gk.forEach(((kk, mk) => {
+           const {
+             url: Gk,
+             inPlaceOf: ck
+           } = Qk[mk], xk = this.pending.get(kk);
+           if (void 0 !== xk) {
+             if (xk.held || void 0 === xk.url) return void(xk.recheck = !0);
+             if (xk.url === Gk) return;
+ ... (68 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L45-L46` → after: `L2584-L2636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2584-L2636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/203.js#L2584-L2636) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/203.js#L45-L46)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
+       fetchWanted(kk, mk) {
+         const Gk = this.files.url(kk);
+         Gk instanceof Promise ? Gk.then((Gk => {
+           this.fetchFound(kk, mk, Gk)
+         }), (Gk => {
+           this.pending.get(kk) === mk && this.giveUp(kk, mk, "", Gk)
+         })) : this.fetchFound(kk, mk, Gk)
+       }
+       fetchFound(kk, mk, Gk) {
+         null !== Gk && this.refusedPack.get(kk) === Gk ? Promise.resolve(this.files.shippedUrl(kk)).then((Qk => {
+           this.fetch(kk, mk, Qk, Gk)
+         }), (Qk => {
+           this.pending.get(kk) === mk && this.giveUp(kk, mk, Gk, Qk)
+         })) : this.fetch(kk, mk, Gk)
+       }
+       fetch(kk, mk, Gk, Qk) {
+ ... (37 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L48` → after: `L2638-L2662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2638-L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/203.js#L2638-L2662) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/203.js#L48)

```diff
-           window.parent.cmgGameEvent("start")
+           ck = await this.files.shippedUrl(kk)
+         } catch (Hk) {
+           xk = Hk
+         }
+         this.pending.get(kk) === mk && (null !== ck && ck !== Gk ? (null === (hk = this.onPackFileFailed) || void 0 === hk || hk.call(this, kk, Qk), mk.ask || this.drawn.get(kk) !== ck ? (mk.url = ck, mk.inPlaceOf = Gk, this.load(kk, mk, ck)) : this.pending.delete(kk)) : this.giv … [truncated]
+       }
+       ringRefused(kk, mk, Gk, Qk) {
+         let hk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         (0, xk.l)(Gk) ? this.fallBack(kk, mk, Gk, Qk): this.giveUp(kk, mk, Gk, Qk, hk)
+       }
+       giveUp(kk, mk, Gk, hk) {
+         let ck = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         this.onFailure({
+           file: kk,
+           url: Uk(Gk),
+           error: hk,
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L50` → after: `L2664-L2698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2664-L2698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/203.js#L2664-L2698) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/203.js#L50)

```diff
-           console.log("Couldn't access cmgGameEvent on parent")
+           return
+         }(null !== (mk = Gk.url) && void 0 !== mk ? mk : void 0) === this.drawn.get(kk) || this.pending.has(kk) || this.written.has(kk) || this.fetch(kk, this.Vj(kk, !1), Gk.url, Gk.inPlaceOf)
+       }
+       drain(kk) {
+         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         if (null === kk) return;
+         let Gk = 0,
+           Qk = 0;
+         for (; Qk < this.ready.length && Gk < 262144;) {
+           const xk = this.ready[Qk];
+           if (this.written.has(xk.file)) {
+             Qk++;
+             continue
+           }
+           const Jk = this.nextSeq;
+           new DataView(xk.payload.buffer, xk.payload.byteOffset, xk.payload.byteLength).setUint32(Hk.d, Jk, !0);
+ ... (19 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L53` → after: `L2701-L4281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2701-L4281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/203.js#L2701-L4281) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/203.js#L53)

```diff
-       onGameExited() {}
+     }
+ 
+     function Xk(kk) {
+       return new nk(`presentation refused ${Uk(kk)}`)
+     }
+ 
+     function Uk(kk) {
+       return kk.startsWith("data:") ? `${kk.slice(0,Math.min(Math.max(kk.indexOf(","),5),64))},...` : kk
+     }
+   },
+   41851: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => xk,
+       g: () => ck,
+       h: () => Zk,
+       l: () => Hk,
+ ... (1565 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/204.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/204.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1)

#### 1. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/204.js#L4-L245) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/204.js#L4)

```diff
-   10278: (EE, mE, XE) => {
+   10376: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Tk,
+       e: () => vk,
+       h: () => Lk,
+       k: () => Pk
+     });
+     var Qk = Gk(5892);
+     const hk = 8,
+       ck = 3,
+       xk = 1,
+       Hk = 2,
+       Jk = 4,
+       dk = 8,
+       Zk = 16,
+       jk = 32,
+ ... (226 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L6` → after: `L247-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L247-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/204.js#L247-L278) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/204.js#L6)

```diff
-       AdMobSdkAdaptor: () => fE
+       SHADER_PACK_BUILT_IN_PRESETS: () => hk.e,
+       SHADER_PACK_INPUTS_BINDING: () => xk.e,
+       SHADER_PACK_INPUTS_GROUP: () => xk.h,
+       SHADER_PACK_INPUTS_SIZE: () => xk.k,
+       SHADER_PACK_INPUTS_VAR: () => xk.o,
+       SHADER_PACK_MODES: () => xk.q,
+       SHADER_PACK_NOISE_BINDINGS: () => xk.s,
+       SHADER_PACK_NOISE_SIZE: () => xk.w,
+       SHADER_PACK_PROGRAMS: () => Qk.c,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => xk.z,
+       SHADER_PACK_SKY_BINDINGS: () => xk.D,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => xk.E,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => xk.F,
+       SHADER_PACK_TEXTURES_BINDING: () => xk.J,
+       SKY_ACCESSOR: () => Qk.g,
+       SKY_DEFAULT_ACCESSOR: () => Qk.i,
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L8-L387` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/204.js#L280-L283) · [Before (L8-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/204.js#L8-L387)

```diff
-     var uE = XE(1810),
-       OE = XE(25),
-       pE = XE(7222),
-       lE = XE(2322),
-       UE = XE(2356),
-       DE = XE(937),
-       qE = XE(10281),
-       CE = XE(2021),
-       IE = XE(2030),
-       cE = XE(2027);
- 
-     function LE(EE, mE, XE) {
-       try {
-         (0, IE.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: EE,
- ... (364 more removed lines; see GitHub link above)
+     var Qk = Gk(5892),
+       hk = Gk(5890),
+       ck = Gk(10376),
+       xk = Gk(41824)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/205.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/205.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7)

#### 1. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/205.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/205.js#L4)

```diff
-   10288: (EE, mE, XE) => {
+   54529: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/205.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/205.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => pE
+       compilePagePack: () => Zk,
+       prefetchCompiler: () => Jk,
+       reconcileHint: () => dk
```

#### 3. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L8-L12` → after: `L10-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L10-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/205.js#L10-L60) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/205.js#L8-L12)

```diff
-     var uE = XE(1810),
-       OE = XE(1502);
-     class pE extends uE.b {
-       constructor() {
-         super(), this.name = "adsense"
+     var Qk = Gk(10349),
+       hk = Gk(10383),
+       ck = Gk(10371),
+       xk = Gk(10378),
+       Hk = Gk(10381);
+ 
+     function Jk() {
+       (0, Qk.loadPageShaderPackCompiler)()
+     }
+     async function dk() {
+       const kk = await (0, Qk.loadPageShaderPackCompiler)();
+       await (kk ? (0, hk.reconcileStoredShaderPackHint)(kk) : (0, hk.forgetShaderPackActiveHint)())
+     }
+     async function Zk(kk) {
+       var mk;
+       const Gk = await (0, Qk.loadPageShaderPackCompiler)();
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L14-L21` → after: `L62-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L62-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/205.js#L62-L155) · [Before (L14-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/205.js#L14-L21)

```diff
-       static async setup() {
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(EE) {
-           window.adsbygoogle.push(EE)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
+     }
+   },
+   10378: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Zk,
+       g: () => nk,
+       i: () => jk
+     });
+     var Qk = Gk(5878),
+       hk = Gk(10381),
+       ck = Gk(10383),
+       xk = Gk(10371),
+       Hk = Gk(787);
+     const Jk = 100,
+       dk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+ ... (78 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L23-L49` → after: `L157-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L157-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/205.js#L157-L168) · [Before (L23-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/205.js#L23-L49)

```diff
-         }), await (0, OE.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new pE
-       }
-       playVideoAd(EE, mE) {
-         console.log("playPreroll requested");
-         let XE = !1;
-         const uE = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), XE = !0, EE()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === mE ? "start" : "next",
-           name: mE,
-           beforeAd: () => {
- ... (11 more removed lines; see GitHub link above)
+         };
+       return await (0, ck.replaceShaderPack)(kk, jk, mk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jk
+     }
+ 
+     function ek(kk, mk, Gk) {
+       return {
+         headerVersion: (0, ck.pageShaderPackValidationVersion)(kk),
+         ok: 0 === mk.length,
+         errors: mk.slice(0, Jk),
+         moreErrors: Math.max(0, mk.length - Jk),
+         offInStrict: Gk.offInStrict,
+         warnings: Gk.warnings
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 1. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/206.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/206.js#L4)

```diff
-   10291: (EE, mE, XE) => {
+   10383: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L6` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L6-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/206.js#L6-L22) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/206.js#L6)

```diff
-       AditudeSdkAdaptor: () => lE
+       forgetOwnShaderPack: () => Ck,
+       forgetShaderPackActiveHint: () => wk,
+       isOtherApiVersion: () => Sk,
+       isShaderPackActive: () => Tk,
+       loadOwnShaderPack: () => qk,
+       pageShaderPackValidationVersion: () => uk,
+       reconcileStoredShaderPackHint: () => ak,
+       removeShaderPack: () => ik,
+       removeShaderPackIf: () => Ik,
+       replaceShaderPack: () => Rk,
+       restoreOwnShaderPack: () => pk,
+       saveShaderPack: () => gk,
+       shaderPackNeedsCheck: () => Dk,
+       storedPackOutcome: () => vk,
+       storedShaderPackFiles: () => ek,
+       switchShaderPack: () => lk,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L8-L16` → after: `L24-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L24-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/206.js#L24-L42) · [Before (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/206.js#L8-L16)

```diff
-     var uE = XE(1810),
-       OE = XE(1502);
-     const pE = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class lE extends uE.b {
-       constructor() {
-         super(), this.name = "aditude"
+     var Qk = Gk(8058),
+       hk = Gk(8050),
+       ck = Gk(39),
+       xk = Gk(5878),
+       Hk = Gk(1062),
+       Jk = Gk(5844),
+       dk = Gk(10389),
+       Zk = Gk(10371);
+     const jk = "shaderPackOwn";
+     let Mk = null;
+ 
+     function nk(kk, mk, Gk) {
+       return {
+         manifest: kk.manifest,
+         files: (0, Qk.x)(kk.files),
+         validation: mk,
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L18-L21` → after: `L44-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L44-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/206.js#L44-L146) · [Before (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/206.js#L18-L21)

```diff
-       static async setup() {
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, OE.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new lE
+     }
+ 
+     function ek(kk) {
+       return Object.keys(kk.files).map((mk => ({
+         path: mk,
+         source: kk.files[mk]
+       })))
+     }
+     let Xk = Promise.resolve();
+ 
+     function Uk(kk) {
+       const mk = Xk.then(kk);
+       return Xk = mk.catch((() => {})), mk
+     }
+ 
+     function gk(kk, mk) {
+ ... (87 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L23-L79` → after: `L148-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L148-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/206.js#L148-L177) · [Before (L23-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/206.js#L23-L79)

```diff
-       playVideoAd(EE, mE) {
-         this.playVideoOrRewarded("video", EE, EE)
-       }
-       playRewarded(EE, mE) {
-         this.playVideoOrRewarded("rewarded", EE, mE)
-       }
-       renderBanner(EE) {
-         const mE = this.getBaseDivId(EE.adId, EE.width, EE.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: EE.divId,
-             baseDivId: mE
-           }])
-         }))
-       }
-       getBaseDivId(EE, mE, XE) {
- ... (41 more removed lines; see GitHub link above)
+     }
+ 
+     function Sk(kk) {
+       return !(0, hk.i)(kk.manifest.apiVersion)
+     }
+ 
+     function uk(kk) {
+       return Mk ??= kk.bY((0, Zk.shaderPackTextures)()), Mk
+     }
+ 
+     function Dk(kk, mk) {
+       var Gk;
+       return (null === (Gk = kk.validation) || void 0 === Gk ? void 0 : Gk.headerVersion) !== uk(mk)
+     }
+ 
+     function ak(kk) {
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/207.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/207.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376)

#### 1. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L5-L2277` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L4-L6) · [Before (L5-L2277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L5-L2277)

```diff
-   10318: (EE, mE, XE) => {
-     var uE = XE(10325);
-     mE.b = {
-       prefix: uE.prefix,
-       iconName: uE.iconName,
-       icon: [uE.width, uE.height, uE.aliases, uE.unicode, uE.svgPathData]
-     }, mE.d = mE.b, uE.prefix, uE.iconName, uE.width, uE.height, uE.aliases, uE.unicode, uE.svgPathData, uE.aliases
-   },
-   10333: (EE, mE) => {
-     var XE = "alarm-clock",
-       uE = [9200],
-       OE = "f34e",
-       pE = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     mE.d = {
-       prefix: "fas",
-       iconName: XE,
- ... (2257 more removed lines; see GitHub link above)
+   12990: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Hk
```

#### 2. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2279-L2307` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L8-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L8-L38) · [Before (L2279-L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L2279-L2307)

```diff
-     var XE = "shield",
-       uE = [128737, "shield-blank"],
-       OE = "f132",
-       pE = "M256 0c4.6 0 9.2 1 13.4 2.9L457.8 82.8c22 9.3 38.4 31 38.3 57.2-.5 99.2-41.3 280.7-213.6 363.2-16.7 8-36.1 8-52.8 0-172.4-82.5-213.1-264-213.6-363.2-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.9 1 251.4 0 256 0z";
-     mE.definition = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [512, 512, uE, OE, pE]
-     }, mE.faShield = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 512, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
-   },
-   11469: (EE, mE, XE) => {
-     var uE = XE(11476);
-     mE.d = {
-       prefix: uE.prefix,
-       iconName: uE.iconName,
-       icon: [uE.width, uE.height, uE.aliases, uE.unicode, uE.svgPathData]
- ... (13 more removed lines; see GitHub link above)
+     var Qk = Gk(19),
+       hk = Gk(1424),
+       ck = Gk(10414),
+       xk = Gk(1322);
+ 
+     function Hk(kk) {
+       let {
+         note: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, hk.F)(), {
+         clientEscMenuOptions: Hk
+       } = (0, Qk.o)(["clientEscMenuOptions"]);
+       return (0, xk.jsx)(ck.b, {
+         label: Gk("touchSettings:actionButtons"),
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2309-L2433` → after: `L40-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L40-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L40-L374) · [Before (L2309-L2433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L2309-L2433)

```diff
-     var XE = "shield-halved",
-       uE = ["shield-alt"],
-       OE = "f3ed",
-       pE = "M256 0c4.6 0 9.2 1 13.4 2.9L457.8 82.8c22 9.3 38.4 31 38.3 57.2-.5 99.2-41.3 280.7-213.6 363.2-16.7 8-36.1 8-52.8 0-172.4-82.5-213.1-264-213.6-363.2-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.9 1 251.4 0 256 0zm0 66.8l0 378.1c138-66.8 175.1-214.8 176-303.4l-176-74.6 0  … [truncated]
-     mE.definition = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [512, 512, uE, OE, pE]
-     }, mE.faShieldHalved = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 512, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
-   },
-   11489: (EE, mE) => {
-     var XE = "shirt",
-       uE = [128085, "t-shirt", "tshirt"],
-       OE = "f553",
-       pE = "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-41.4 41.4c-12.5 12.5-32.8 12.5-45.3 0L22.9 214.6c-12.5 … [truncated]
-     mE.c = {
- ... (109 more removed lines; see GitHub link above)
+     var Qk = Gk(1424),
+       hk = Gk(68),
+       ck = Gk(2560),
+       xk = Gk(2563),
+       Hk = Gk(1291),
+       Jk = Gk.n(Hk),
+       dk = Gk(1500),
+       Zk = Gk(1913),
+       jk = Gk(19),
+       Mk = Gk(110),
+       nk = Gk(780),
+       ek = Gk(10414),
+       Xk = Gk(4249),
+       Uk = Gk(2568),
+       gk = Gk(2571),
+       lk = Gk(12985),
+ ... (319 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2435-L2608` → after: `L376-L3117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L376-L3117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L376-L3117) · [Before (L2435-L2608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L2435-L2608)

```diff
-     var XE = "square-minus",
-       uE = [61767, "minus-square"],
-       OE = "f146",
-       pE = "M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm72 200l176 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-176 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
-     mE.definition = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [448, 512, uE, OE, pE]
-     }, mE.faSquareMinus = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 448, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
-   },
-   11557: (EE, mE) => {
-     var XE = "star",
-       uE = [11088, 61446],
-       OE = "f005",
-       pE = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
-     mE.c = {
- ... (158 more removed lines; see GitHub link above)
+ 
+     function em(kk) {
+       let {
+         id: mk,
+         slot: Gk,
+         icon: Qk,
+         label: ck,
+         hidden: xk,
+         className: Hk,
+         face: dk
+       } = kk;
+       const Zk = (0, hk.useRef)(null);
+       return (0, hk.useLayoutEffect)((() => {
+         dk && Zk.current && (0, jm.q)(Zk.current, dk)
+       }), [dk]), (0, Ck.jsxs)("div", {
+         className: Jk()("TouchKeyHit", `TouchSlot${Gk}`, Hk, {
+ ... (2726 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2610-L2633` → after: `L3119-L3157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3119-L3157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3119-L3157) · [Before (L2610-L2633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L2610-L2633)

```diff
-     var XE = "trash-can",
-       uE = [61460, "trash-alt"],
-       OE = "f2ed",
-       pE = "M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 … [truncated]
-     mE.definition = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [448, 512, uE, OE, pE]
-     }, mE.faTrashCan = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 448, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
-   },
-   11634: (EE, mE) => {
-     var XE = "tree-christmas",
-       uE = [127876],
-       OE = "f7db",
-       pE = "M403.8 170.2l1.8 2.6c3.7 6.2 4.2 13.9 1 20.6-3.6 7.6-11.3 12.5-19.7 12.5l-27.8 0 91.2 106.6c6.1 7.1 7.5 17.1 3.6 25.6-3.9 8.5-12.5 14-21.8 14l-53 0 103.2 120.4 2.1 2.8c4.3 6.8 5 15.4 1.5 22.8-3.9 8.5-12.5 14-21.8 14L48 512c-9.4 0-17.9-5.5-21.8-14-3.9-8.5-2.5-18.5 3.6- … [truncated]
-     mE.b = {
- ... (8 more removed lines; see GitHub link above)
+     var Qk = Gk(68),
+       hk = Gk(1807),
+       ck = Gk(1322);
+     const xk = (0, Qk.forwardRef)((function(kk, mk) {
+       let {
+         icon: Gk,
+         title: Qk,
+         sub: xk,
+         expanded: Hk,
+         onClick: Jk
+       } = kk;
+       return (0, ck.jsxs)("button", {
+         ref: mk,
+         type: "button",
+         className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
+         "aria-expanded": Hk,
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2635-L2743` → after: `L3159-L3223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3159-L3223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3159-L3223) · [Before (L2635-L2743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L2635-L2743)

```diff
-     var XE = "triangle-exclamation",
-       uE = [9888, "exclamation-triangle", "warning"],
-       OE = "f071",
-       pE = "M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3  … [truncated]
-     mE.definition = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [512, 512, uE, OE, pE]
-     }, mE.faTriangleExclamation = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 512, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
-   },
-   11636: (EE, mE) => {
-     var XE = "trophy",
-       uE = [127942],
-       OE = "f091",
-       pE = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     mE.d = {
- ... (93 more removed lines; see GitHub link above)
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(1322);
+ 
+     function xk(kk) {
+       let {
+         label: mk,
+         value: Gk,
+         swatches: Qk,
+         customLabel: xk,
+         onChange: Hk
+       } = kk;
+       const Jk = !Qk.some((kk => kk.colour === Gk));
+       return (0, ck.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, ck.jsx)("div", {
+ ... (49 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2745-L2757` → after: `L3225-L3551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3225-L3551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3225-L3551) · [Before (L2745-L2757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L2745-L2757)

```diff
-     var XE = "user-group",
-       uE = [128101, "user-friends"],
-       OE = "f500",
-       pE = "M64 128a112 112 0 1 1 224 0 112 112 0 1 1 -224 0zM0 464c0-97.2 78.8-176 176-176s176 78.8 176 176l0 6c0 23.2-18.8 42-42 42L42 512c-23.2 0-42-18.8-42-42l0-6zM432 64a96 96 0 1 1 0 192 96 96 0 1 1 0-192zm0 240c79.5 0 144 64.5 144 144l0 22.4c0 23-18.6 41.6-41.6 41.6l-144.8 … [truncated]
-     mE.definition = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [576, 512, uE, OE, pE]
-     }, mE.faUserGroup = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 576, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
-   },
-   11700: (EE, mE) => {
-     Object.defineProperty(mE, "__esModule", {
-       value: !0
+     var Qk = Gk(68),
+       hk = Gk(10416),
+       ck = Gk(6769),
+       xk = Gk(1770),
+       Hk = Gk(5066),
+       Jk = Gk(1291),
+       dk = Gk.n(Jk),
+       Zk = Gk(19),
+       jk = Gk(2113),
+       Mk = Gk(1757),
+       nk = Gk(2300),
+       ek = Gk(10412),
+       Xk = Gk(10438),
+       Uk = Gk(1322);
+ 
+     function gk(kk) {
+ ... (311 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2759-L2856` → after: `L3553-L3709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3553-L3709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3553-L3709) · [Before (L2759-L2856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L2759-L2856)

```diff
-     var XE = "user-group-crown",
-       uE = ["users-crown"],
-       OE = "f6a5",
-       pE = "M240 128c0 35.3-28.7 64-64 64s-64-28.7-64-64l128 0zM64 25.9L64 128c0 61.9 50.1 112 112 112s112-50.1 112-112l0-102.1c0-11.9-12.5-19.6-23.2-14.3L234.3 26.8c-6.2 3.1-13.6 1.9-18.5-3L187.3-4.7c-6.2-6.2-16.4-6.2-22.6 0L136.2 23.8c-4.9 4.9-12.3 6.1-18.5 3L87.2 11.6C76.5 6.3 … [truncated]
-     mE.definition = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [576, 512, uE, OE, pE]
-     }, mE.faUserGroupCrown = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 576, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
-   },
-   11708: (EE, mE) => {
-     var XE = "user-magnifying-glass",
-       uE = [],
-       OE = "e5c5",
-       pE = "M224 248c20.9 0 40.5-5.3 57.7-14.7 10.7-12.2 23.2-22.9 37.1-31.6 15.8-20.3 25.2-45.9 25.2-73.6 0-66.3-53.7-120-120-120S104 61.7 104 128 157.7 248 224 248zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c.6 0 1.1 0 1.7 0-90.9-2.1-164-76.5-164-168 … [truncated]
-     mE.b = {
- ... (82 more removed lines; see GitHub link above)
+     var Qk = Gk(68),
+       hk = Gk(5009),
+       ck = Gk(4408),
+       xk = Gk(27),
+       Hk = Gk(6603);
+     const Jk = 8,
+       dk = "InGameHeaderContainer",
+       Zk = "TopLeftStack",
+       jk = `.${dk}, .${Zk}`,
+       Mk = "TopRightElements",
+       nk = "--InGameHeaderRowsHeight";
+ 
+     function ek(kk, mk, Gk) {
+       const Qk = new ResizeObserver((() => {
+         const Qk = `${kk.offsetHeight}px`;
+         mk.style.getPropertyValue(Gk) !== Qk && mk.style.setProperty(Gk, Qk)
+ ... (141 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2858-L2874` → after: `L3711-L3782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3711-L3782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3711-L3782) · [Before (L2858-L2874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L2858-L2874)

```diff
-     var XE = "video",
-       uE = ["video-camera"],
-       OE = "f03d",
-       pE = "M96 64c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L96 64zM464 336l73.5 58.8c4.2 3.4 9.4 5.2 14.8 5.2 13.1 0 23.7-10.6 23.7-23.7l0-240.6c0-13.1-10.6-23.7-23.7-23.7-5.4 0-10.6 1.8-14.8 5.2L464 176 464 336z";
-     mE.definition = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [576, 512, uE, OE, pE]
-     }, mE.faVideo = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 576, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
-   },
-   11750: (EE, mE, XE) => {
-     var uE = XE(11747);
-     mE.c = {
-       prefix: uE.prefix,
-       iconName: uE.iconName,
-       icon: [uE.width, uE.height, uE.aliases, uE.unicode, uE.svgPathData]
- ... (1 more removed lines; see GitHub link above)
+     var Qk = Gk(2202),
+       hk = Gk(2308);
+     const ck = kk => kk >= 56320 && kk <= 57343,
+       xk = kk => kk >= 55296 && kk <= 56319,
+       Hk = (kk, mk) => mk >= 2 && ck(kk.charCodeAt(mk - 1)) && xk(kk.charCodeAt(mk - 2)) ? mk - 2 : Math.max(0, mk - 1),
+       Jk = (kk, mk) => {
+         let Gk;
+         var Qk, hk;
+         return Gk = kk.start !== kk.end ? mk < 0 ? kk.start : kk.end : mk < 0 ? Hk(kk.value, kk.start) : (Qk = kk.value, (hk = kk.start) + 1 < Qk.length && xk(Qk.charCodeAt(hk)) && ck(Qk.charCodeAt(hk + 1)) ? hk + 2 : Math.min(Qk.length, hk + 1)), {
+           value: kk.value,
+           start: Gk,
+           end: Gk
+         }
+       },
+       dk = ["text", "search", "url", "email", "tel", "password", "number"],
+       Zk = kk => !(!(0, hk.f)(kk) || kk.isContentEditable || kk.hasAttribute("data-pad-no-osk")) && (kk instanceof HTMLTextAreaElement || kk instanceof HTMLInputElement && dk.includes(kk.type)),
+ ... (56 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2876-L2878` → after: `L3784-L3790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3784-L3790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3784-L3790) · [Before (L2876-L2878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L2876-L2878)

```diff
-   11752: (EE, mE) => {
-     Object.defineProperty(mE, "__esModule", {
-       value: !0
+   12966: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Jk,
+       e: () => ck,
+       i: () => xk,
+       l: () => hk,
+       o: () => Hk
```

#### 11. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2880-L2896` → after: `L3792-L3802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3792-L3802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3792-L3802) · [Before (L2880-L2896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L2880-L2896)

```diff
-     var XE = "volume",
-       uE = [128265, "volume-medium"],
-       OE = "f6a8",
-       pE = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 … [truncated]
-     mE.definition = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [512, 512, uE, OE, pE]
-     }, mE.faVolume = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 512, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
-   },
-   11758: (EE, mE, XE) => {
-     var uE = XE(11762);
-     mE.c = {
-       prefix: uE.prefix,
-       iconName: uE.iconName,
-       icon: [uE.width, uE.height, uE.aliases, uE.unicode, uE.svgPathData]
- ... (1 more removed lines; see GitHub link above)
+     var Qk = Gk(2609);
+     const hk = "controllerPadShopOpen",
+       ck = kk => Qk.q.includes(kk),
+       xk = kk => Object.values(kk).some((kk => !1 !== kk.canBuy && !kk.isRewardedAd)),
+       Hk = (kk, mk, Gk) => {
+         var Qk, hk, xk, Hk;
+         const Jk = kk.filter((kk => !ck(kk))),
+           dk = null !== mk && kk.includes(mk) ? mk : null;
+         return null !== dk && !ck(dk) && Gk(dk) ? dk : null !== (Qk = null !== (hk = null !== (xk = null !== (Hk = Jk.find(Gk)) && void 0 !== Hk ? Hk : Jk[0]) && void 0 !== xk ? xk : dk) && void 0 !== hk ? hk : kk[0]) && void 0 !== Qk ? Qk : null
+       },
+       Jk = kk => kk.userInput || kk.isRewardedAd || "boolean" === typeof kk.isSelected ? null : JSON.stringify([kk.image, kk.cost, kk.currency, kk.amount, kk.customTitle, kk.buyButtonText, kk.description, kk.canBuy])
```

#### 12. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2898-L2900` → after: `L3804-L3807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3804-L3807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3804-L3807) · [Before (L2898-L2900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L2898-L2900)

```diff
-   11762: (EE, mE) => {
-     Object.defineProperty(mE, "__esModule", {
-       value: !0
+   12985: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => dk,
+       c: () => Zk
```

#### 13. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2902-L2941` → after: `L3809-L3851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3809-L3851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3809-L3851) · [Before (L2902-L2941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L2902-L2941)

```diff
-     var XE = "volume-low",
-       uE = [128264, "volume-down"],
-       OE = "f027",
-       pE = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227 … [truncated]
-     mE.definition = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [448, 512, uE, OE, pE]
-     }, mE.faVolumeLow = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 448, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
-   },
-   11770: (EE, mE, XE) => {
-     var uE = XE(11752);
-     mE.b = {
-       prefix: uE.prefix,
-       iconName: uE.iconName,
-       icon: [uE.width, uE.height, uE.aliases, uE.unicode, uE.svgPathData]
- ... (24 more removed lines; see GitHub link above)
+     var Qk = Gk(68),
+       hk = Gk(1905),
+       ck = Gk(2573),
+       xk = Gk(1849),
+       Hk = Gk(1874),
+       Jk = Gk(1322);
+     const dk = () => {
+         const kk = (0, xk.y)();
+         if ((0, Qk.useEffect)((() => {
+             (0, xk.n)()
+           }), []), !kk) return null;
+         const {
+           ControllerCategory: mk
+         } = kk;
+         return (0, Jk.jsx)(Hk.e, {
+           children: (0, Jk.jsx)(mk, {})
+ ... (27 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2943-L3006` → after: `L3853-L3976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3853-L3976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3853-L3976) · [Before (L2943-L3006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L2943-L3006)

```diff
-     var XE = "wifi",
-       uE = ["wifi-3", "wifi-strong"],
-       OE = "f1eb",
-       pE = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
-     mE.definition = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [576, 512, uE, OE, pE]
-     }, mE.faWifi = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 576, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
-   },
-   11794: (EE, mE, XE) => {
-     var uE = XE(11787);
-     mE.b = {
-       prefix: uE.prefix,
-       iconName: uE.iconName,
-       icon: [uE.width, uE.height, uE.aliases, uE.unicode, uE.svgPathData]
- ... (48 more removed lines; see GitHub link above)
+     var Qk = Gk(27),
+       hk = Gk(2202),
+       ck = Gk(12724),
+       xk = Gk(12731),
+       Hk = Gk(3167);
+     const Jk = kk => (0, xk.k)(kk),
+       dk = kk => {
+         const mk = kk.getBoundingClientRect();
+         return {
+           x: mk.left + mk.width / 2,
+           y: mk.top + mk.height / 2
+         }
+       },
+       Zk = (kk, mk, Gk) => ({
+         bubbles: !0,
+         cancelable: !0,
+ ... (108 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L3008` → after: `L3978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3978) · [Before (L3008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L3008)

```diff
-   11824: (EE, mE, XE) => {
+   10412: (kk, mk, Gk) => {
```

#### 16. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L3010-L3011` → after: `L3980-L3981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3980-L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3980-L3981) · [Before (L3010-L3011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L3010-L3011)

```diff
-       e: () => OE,
-       i: () => pE
+       b: () => ck,
+       f: () => xk
```

#### 17. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L3013-L3016` → after: `L3983-L3988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3983-L3988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3983-L3988) · [Before (L3013-L3016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L3013-L3016)

```diff
-     var uE = {
-         prefix: "fas",
-         iconName: "shirt",
-         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+     var Qk = Gk(68);
+     const hk = new WeakMap,
+       ck = kk => {
+         var mk;
+         const Gk = kk.closest("[data-pad-slider]");
+         return Gk && null !== (mk = hk.get(Gk)) && void 0 !== mk ? mk : null
```

#### 18. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L3018-L3019` → after: `L3990-L4007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3990-L4007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/207.js#L3990-L4007) · [Before (L3018-L3019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/207.js#L3018-L3019)

```diff
-       OE = uE,
-       pE = uE
+       xk = (kk, mk) => {
+         const Gk = (0, Qk.useRef)(mk);
+         Gk.current = mk, (0, Qk.useEffect)((() => {
+           if (kk.current) return ((kk, mk) => (hk.set(kk, mk), () => {
+             hk.get(kk) === mk && hk.delete(kk)
+           }))(kk.current, {
+             adjust: kk => {
+               Gk.current.adjust(kk)
+             },
+             setFraction: kk => {
+               Gk.current.setFraction(kk)
+             },
+             endDrag: () => {
+               Gk.current.endDrag()
+             }
+           })
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/208.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/208.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1)

#### 1. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/208.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/208.js#L2)

```diff
- export const ids = [208];
+ export const ids = [208, 293];
```

#### 2. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L4-L281` → after: `L4-L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/208.js#L4-L773) · [Before (L4-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/208.js#L4-L281)

```diff
-   11954: (EE, mE) => {
-     var XE = "youtube",
-       uE = [61802],
-       OE = "f167",
-       pE = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     mE.c = {
-       prefix: "fab",
-       iconName: XE,
-       icon: [576, 512, uE, OE, pE]
-     }, mE.d = mE.c
-   },
-   41179: (EE, mE) => {
-     var XE = "anchor",
-       uE = [9875],
-       OE = "f13d",
-       pE = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (262 more removed lines; see GitHub link above)
+   41903: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Uk,
+       d: () => nk,
+       f: () => Xk
+     });
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(4454),
+       xk = Gk(41925),
+       Hk = Gk(41946),
+       Jk = Gk(1424),
+       dk = Gk(41908),
+       Zk = Gk(41939),
+       jk = Gk(1322);
+ 
+ ... (754 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/209.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/209.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9)

#### 1. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/209.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/209.js#L4)

```diff
-   12639: (EE, mE, XE) => {
+   10441: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/209.js#L6) · [Before (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/209.js#L6-L11)

```diff
-       b: () => PE,
-       d: () => eE,
-       e: () => AE,
-       g: () => ME,
-       i: () => LE,
-       j: () => cE
+       encodeBinaryMessageWithMetricsCookies: () => hk
```

#### 3. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L13-L21` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/209.js#L8) · [Before (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/209.js#L13-L21)

```diff
-     XE(86);
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(787),
-       lE = XE(3291),
-       UE = XE(1530),
-       DE = XE(4976),
-       qE = XE(12642),
-       CE = XE(1412);
+     var Qk = Gk(3433);
```

#### 4. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L24` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/209.js#L11) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/209.js#L24)

```diff
-       return (0, qE.u)(EE, pE.o, qE.d, qE.g, qE.i)
+       return Qk.i.toBuffer(kk)
```

#### 5. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L26-L1366` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/209.js#L13) · [Before (L26-L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/209.js#L26-L1366)

```diff
- 
-     function cE(EE) {
-       const mE = [];
-       for (let uE = 0; uE < pE.o; uE++) {
-         var XE;
-         mE.push(null !== (XE = EE[uE]) && void 0 !== XE ? XE : null)
-       }
-       return mE
-     }
- 
-     function LE(EE) {
-       return EE.findIndex((EE => null !== EE))
-     }
- 
-     function ME(EE) {
-       let {
- ... (1325 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/210.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/210.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2)

#### 1. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L4-L12` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/210.js#L4-L8) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/210.js#L4-L12)

```diff
-   41932: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => AE,
-       g: () => oE,
-       i: () => LE,
-       k: () => TE,
-       m: () => cE,
-       q: () => JE,
-       t: () => PE
+   10477: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       BloxdDiscordSDK: () => Uk,
+       DiscordLoginCancelledError: () => Xk,
+       discordPopupTimeoutMs: () => ek
```

#### 2. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L14-L152` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L10-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/210.js#L10-L24) · [Before (L14-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/210.js#L14-L152)

```diff
-     var uE = XE(38813),
-       OE = XE(4274),
-       pE = XE(4277),
-       lE = XE(12529),
-       UE = XE(1979),
-       DE = XE(6676),
-       qE = XE(86),
-       CE = XE(105),
-       IE = XE(1412);
- 
-     function cE() {
-       var EE;
-       return (0, UE.f)(OE.g, (0, OE.C)()), (0, IE.jsx)(IE.Fragment, {
-         children: null === (EE = (0, OE.C)()) || void 0 === EE ? void 0 : EE.content
-       })
-     }
- ... (123 more removed lines; see GitHub link above)
+     var Qk = Gk(730),
+       hk = Gk(436),
+       ck = Gk(1362),
+       xk = Gk(1374),
+       Hk = Gk.n(xk),
+       Jk = Gk(1439),
+       dk = Gk(39),
+       Zk = Gk(745),
+       jk = Gk(2464),
+       Mk = Gk(1757),
+       nk = Gk(1442);
+     const ek = 6e5;
+     class Xk extends Error {
+       constructor() {
+         super(...arguments), this.name = ck.discordLoginCancelledErrorName
```

#### 3. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L155-L174` → after: `L27-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L27-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/210.js#L27-L79) · [Before (L155-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/210.js#L155-L174)

```diff
-     const eE = "TopRightAlerts";
- 
-     function AE(EE) {
-       const [mE] = (0, OE.b)(), [XE, pE] = (0, uE.useState)(!1);
-       return (0, uE.useLayoutEffect)((() => {
-         if (!EE) return;
-         const mE = document.querySelector(IE),
-           XE = document.querySelector(`.${cE}`),
-           uE = () => {
-             const uE = EE.getBoundingClientRect(),
-               OE = mE ? mE.getBoundingClientRect().right : 0,
-               lE = XE ? XE.getBoundingClientRect().left : window.innerWidth,
-               UE = uE.left < OE + DE,
-               qE = uE.right > lE - DE;
-             pE(UE || qE)
-           };
- ... (4 more removed lines; see GitHub link above)
+     class Uk {
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const kk = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (mk => {
+           var Gk;
+           if (mk.origin !== kk || "oauth_authentication_discord" !== (null === (Gk = mk.data) || void 0 === Gk ? void 0 : Gk.type)) return;
+           if ("string" !== typeof mk.data.code || !mk.data.code) return void this.failPopup(new Xk("Discord authentication was cancelled on Discord"));
+           const Qk = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === Qk || void 0 === Qk || Qk(mk.data.code)
+         }))
+       }
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       }
+       failPopup(kk) {
+ ... (37 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L176-L236` → after: `L81-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L81-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/210.js#L81-L132) · [Before (L176-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/210.js#L176-L236)

```diff
-       }), [EE, mE]), XE
-     }
-     const PE = `.InGameUi .${qE}, .InGameUi .${CE}`,
-       oE = [PE, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       JE = `.InGameUi .${cE}`,
-       TE = `${JE} .${UE.b}`,
-       yE = "cornerPushed",
-       bE = 1e3;
- 
-     function HE(EE, mE, XE) {
-       for (const uE of XE) mE.includes(uE) || EE.observe(uE);
-       for (const uE of mE) XE.includes(uE) || EE.unobserve(uE);
-       return XE
-     }
- 
-     function hE(EE, mE) {
- ... (45 more removed lines; see GitHub link above)
+         if (console.log("Discord OAuth window opened:", mk), !mk) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
+         this.popupWindow = mk;
+         const Gk = window.setInterval((() => {
+           mk.closed && this.popupWindowPromise === kk && (window.clearInterval(Gk), this.popupWindowCheckInterval = null, window.setTimeout((() => {
+             this.popupWindowPromise === kk && this.failPopup(new Xk("Discord authentication was cancelled - popup window was closed"))
+           }), 1e3))
+         }), 200);
+         this.popupWindowCheckInterval = Gk
+       }
+       async exchangeAuthorizationCodeForAccessToken(kk, mk) {
+         const {
+           accessToken: Gk,
+           refreshToken: Qk
+         } = await Hk()((async () => await (0, ck.postJsonWithMetricsCookiesAndJsonResponse)(`${Jk.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+           authorizationCode: kk,
+           bloxdClientEnvironment: nk.b.clientEnvironment,
+ ... (36 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L238-L242` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/210.js#L134-L135) · [Before (L238-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/210.js#L238-L242)

```diff
- 
-         function LE(EE) {
-           var XE, uE;
-           const OE = null !== (XE = null === mE || void 0 === mE || null === (uE = mE.offsetParent) || void 0 === uE ? void 0 : uE.getBoundingClientRect().top) && void 0 !== XE ? XE : 0;
-           return Math.ceil(EE + DE / 2) - Math.round(OE)
+         return {
+           accessToken: Gk
```

#### 6. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L302-L513` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/210.js#L138-L139) · [Before (L302-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/210.js#L302-L513)

```diff
-   },
-   64422: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => DE,
-       d: () => lE,
-       h: () => UE,
-       i: () => qE,
-       l: () => IE,
-       p: () => cE,
-       s: () => CE
-     });
-     const uE = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       OE = [0, 1, 2, 0, 2, 3],
-       pE = [4, 5];
- 
-     function lE(EE, mE, XE, uE, OE) {
- ... (196 more removed lines; see GitHub link above)
+       signOut() {
+         this.failPopup(new Xk("Signed out of Discord during login")), dk.e.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 7. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L518-L738` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/210.js#L144) · [Before (L518-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/210.js#L518-L738)

```diff
-       return "pipe" === EE || "tank" === EE || "maker" === EE
-     }
- 
-     function PE(EE, mE, XE) {
-       return 0 !== (EE.faces & 1 << XE) && 0 !== (mE.faces & 1 << (1 ^ XE)) && (AE(EE.kind) || AE(mE.kind))
-     }
-     const oE = (EE, mE, XE, uE) => ({
-         input: EE,
-         inputAmount: uE,
-         output: mE,
-         outputAmount: XE
-       }),
-       JE = {
-         Condenser: {
-           kind: "Condenser",
-           opMs: 2e3,
- ... (205 more removed lines; see GitHub link above)
+       return kk instanceof Qk.b && 435 === kk.httpCode && !(0, jk.c)(kk)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/211.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/211.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56)

#### 1. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/211.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/211.js#L4)

```diff
-   41932: (EE, mE, XE) => {
+   10487: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6-L12` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/211.js#L6-L7) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/211.js#L6-L12)

```diff
-       e: () => AE,
-       g: () => oE,
-       i: () => LE,
-       k: () => TE,
-       m: () => cE,
-       q: () => JE,
-       t: () => PE
+       b: () => xk,
+       f: () => Hk
```

#### 3. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L14-L22` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/211.js#L9-L11) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/211.js#L14-L22)

```diff
-     var uE = XE(38813),
-       OE = XE(4274),
-       pE = XE(4277),
-       lE = XE(12529),
-       UE = XE(1979),
-       DE = XE(6676),
-       qE = XE(86),
-       CE = XE(105),
-       IE = XE(1412);
+     var Qk = Gk(110);
+     const hk = "AW-16469618203",
+       ck = !(0, Qk.isMobileApp)();
```

#### 4. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L25-L28` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/211.js#L14) · [Before (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/211.js#L25-L28)

```diff
-       var EE;
-       return (0, UE.f)(OE.g, (0, OE.C)()), (0, IE.jsx)(IE.Fragment, {
-         children: null === (EE = (0, OE.C)()) || void 0 === EE ? void 0 : EE.content
-       })
+       ck && window.gtag("config", hk)
```

#### 5. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L83-L92` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/211.js#L18-L20) · [Before (L83-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/211.js#L83-L92)

```diff
-       const EE = (0, DE.d)(JE);
-       return (0, IE.jsx)("div", {
-         className: "ClientGameTopCentre",
-         style: null === EE ? void 0 : {
-           "--top-hud-floor": `${EE}px`
-         },
-         children: (0, IE.jsx)(AE, {
-           placement: "topCentre"
-         })
-       })
+       ck && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${hk}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 6. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L95-L98` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/211.js#L23-L25) · [Before (L95-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/211.js#L95-L98)

```diff
-   12529: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => pE,
-       h: () => OE
+   10484: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       BloxdFirebaseSdk: () => nk
```

#### 7. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L100-L101` → after: `L27-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L27-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/211.js#L27-L82) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/211.js#L100-L101)

```diff
-     let uE = null;
-     const OE = function(EE) {
+     var Qk = Gk(1143),
+       hk = Gk(5800),
+       ck = Gk(10487),
+       xk = Gk(119),
+       Hk = Gk(110),
+       Jk = Gk(2231),
+       dk = Gk(2820);
+     const Zk = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var jk = Gk(2349),
+ ... (40 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L103-L104` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L84-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/211.js#L84-L86) · [Before (L103-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/211.js#L103-L104)

```diff
-           cycle: EE,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+           [Qk.e.GOOGLE]: pk,
+           [Qk.e.APPLE]: qk,
+           [Qk.e.MICROSOFT]: Ck
```

#### 9. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L106-L107` → after: `L88-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L88-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/211.js#L88-L128) · [Before (L106-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/211.js#L106-L107)

```diff
-         return uE = mE, () => {
-           uE === mE && (uE = null)
+         window.gtag("set", {
+           cookie_flags: "SameSite=None;Secure"
+         }), await new Promise((kk => {
+           const mk = ek.onIdTokenChanged(lk, (Gk => {
+             mk(), kk()
+           }))
+         }));
+         const Pk = async kk => {
+           const mk = lk.currentUser;
+           return null !== mk && (await mk.getIdTokenResult(!1)).signInProvider === Qk.n[kk] ? mk : null
+         }, Lk = async kk => {
+           var mk;
+           const Gk = await Pk(kk);
+           if (null === Gk) return null;
+           const hk = Gk.providerData.find((mk => mk.providerId === Qk.n[kk]));
+           return null !== (mk = null === hk || void 0 === hk ? void 0 : hk.email) && void 0 !== mk ? mk : Gk.email
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L109-L168` → after: `L130-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L130-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/211.js#L130-L179) · [Before (L109-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/211.js#L109-L168)

```diff
-       },
-       pE = () => {
-         var EE;
-         return null !== (EE = uE) && void 0 !== EE && EE.canCycle() ? uE.cycle : null
-       }
-   },
-   64882: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => lE
-     });
-     var uE = XE(64889),
-       OE = XE(1412);
-     const pE = 1.5;
- 
-     function lE(EE) {
-       let {
- ... (44 more removed lines; see GitHub link above)
+         async function Ik(kk, mk) {
+           const Gk = await Jk.appBridge.request(`${kk}.${mk}`, {});
+           if (null === Gk) return null;
+           const Qk = "google" === kk ? ek.GoogleAuthProvider.credential(Gk.idToken) : qk.credential({
+             idToken: Gk.idToken
+           });
+           return (await ek.signInWithCredential(lk, Qk)).user
+         }
+         class Tk extends nk {
+           setUserProperties(kk) {
+             mk.setUserProperties(Uk, kk)
+           }
+           onIdTokenChanged(kk) {
+             ek.onIdTokenChanged(lk, kk)
+           }
+           canSignIn(kk) {
+ ... (34 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/212.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/212.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02)

#### 1. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/212.js#L4-L6) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/212.js#L4-L12)

```diff
-   41932: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => AE,
-       g: () => oE,
-       i: () => LE,
-       k: () => TE,
-       m: () => cE,
-       q: () => JE,
-       t: () => PE
+   10495: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       BloxdDiscordActivitySdk: () => Pk
```

#### 2. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L14-L28` → after: `L8-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L8-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/212.js#L8-L90) · [Before (L14-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/212.js#L14-L28)

```diff
-     var uE = XE(38813),
-       OE = XE(4274),
-       pE = XE(4277),
-       lE = XE(12529),
-       UE = XE(1979),
-       DE = XE(6676),
-       qE = XE(86),
-       CE = XE(105),
-       IE = XE(1412);
- 
-     function cE() {
-       var EE;
-       return (0, UE.f)(OE.g, (0, OE.C)()), (0, IE.jsx)(IE.Fragment, {
-         children: null === (EE = (0, OE.C)()) || void 0 === EE ? void 0 : EE.content
-       })
+     var Qk = Gk(10498),
+       hk = Gk(436),
+       ck = Gk(745),
+       xk = Gk(2300),
+       Hk = Gk(1724),
+       Jk = Gk(19),
+       dk = Gk(1442),
+       Zk = Gk(131),
+       jk = Gk(1424),
+       Mk = Gk(1480),
+       nk = Gk(3087);
+     const ek = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (67 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L30-L45` → after: `L92-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L92-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/212.js#L92-L115) · [Before (L30-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/212.js#L30-L45)

```diff
- 
-     function LE(EE) {
-       var mE;
-       let {
-         show: XE
-       } = EE;
-       (0, UE.f)(OE.g, (0, OE.C)());
-       const DE = null === (mE = (0, OE.C)()) || void 0 === mE ? void 0 : mE.menu;
-       return (0, qE.useEffect)((() => {
-         var EE;
-         XE || (null === DE || void 0 === DE || null === (EE = DE.onClose) || void 0 === EE || EE.call(DE), (0, pE.o)())
-       }), [XE, DE]), (0, qE.useEffect)((() => XE ? (0, lE.h)(pE.v, pE.f) : void 0), [XE]), (0, IE.jsx)(uE.c, {
-         showing: XE,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === DE || void 0 === DE ? void 0 : DE.content
-       })
+     var gk = Gk(273);
+     class lk {
+       constructor(kk, mk, Gk) {
+         this.fetchCount = kk, this.subscribeToCount = mk, this.onChange = Gk, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((kk => {
+           this.set(kk)
+         })).catch((kk => {
+           console.error("Failed to follow the Discord Activity's participants:", kk)
+         }));
+         try {
+           const kk = await this.fetchCount();
+           null === this.count && (this.count = kk)
+         } catch (kk) {
+           console.error("Failed to get the Discord Activity's participants:", kk)
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L47-L51` → after: `L117-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L117-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/212.js#L117-L157) · [Before (L47-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/212.js#L47-L51)

```diff
-     const ME = new Map;
- 
-     function eE(EE) {
-       let mE = ME.get(EE);
-       return mE || (mE = new DE.b, ME.set(EE, mE)), mE
+     var pk = Gk(2467);
+     class qk {
+       constructor(kk) {
+         this.discordSdk = kk
+       }
+       async getSkus() {
+         const {
+           skus: kk
+         } = await (0, pk.f)("getSkus", this.discordSdk.commands.getSkus()), mk = Mk.e.get().getCurrentLanguageCode();
+         return kk.map((kk => {
+           let {
+             id: Gk,
+             price: hk
+           } = kk;
+           return {
+             id: Gk,
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L53-L90` → after: `L159-L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L159-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/212.js#L159-L346) · [Before (L53-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/212.js#L53-L90)

```diff
- 
-     function AE(EE) {
-       let {
-         placement: mE = "bottom"
-       } = EE;
-       const XE = (0, qE.useRef)(null);
-       return (0, qE.useLayoutEffect)((() => eE(mE).claim(XE.current)), [mE]), (0, IE.jsx)("div", {
-         ref: XE,
-         id: `clientGameHud-${mE}`,
-         style: {
-           display: "contents"
-         }
-       })
-     }
- 
-     function PE(EE) {
- ... (22 more removed lines; see GitHub link above)
+     var Ck = function(kk) {
+         return kk.APPLICATION_COMMANDS = "applications.commands", kk.IDENTIFY = "identify", kk.GUILDS = "guilds", kk.READ_DM_CHANNELS = "dm_channels.read", kk.WRITE_ACTIVITIES = "rpc.activities.write", kk
+       }(Ck || {}),
+       Rk = function(kk) {
+         return kk[kk.PLAYING = 0] = "PLAYING", kk
+       }(Rk || {});
+     class Pk {
+       constructor(kk) {
+         this.discordSdk = kk, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new lk((async () => {
+           const {
+             participants: kk
+           } = await (0, pk.f)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
+           return kk.length
+         }), (kk => (0, pk.f)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (mk => {
+           let {
+             participants: Gk
+ ... (172 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L92-L251` → after: `L348-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L348-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/212.js#L348-L389) · [Before (L92-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/212.js#L92-L251)

```diff
-       })
-     }
-   },
-   38813: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => pE
-     });
-     var uE = XE(7013),
-       OE = XE(7001);
- 
-     function pE(EE) {
-       let {
-         children: mE,
-         showing: XE,
-         globallyUniqueKey: pE,
-         alwaysMountChildren: lE = !1,
- ... (144 more removed lines; see GitHub link above)
+       }
+       getDiscordContextFromGuildId(kk) {
+         const mk = this.guildNameCache[kk];
+         return (0, ck.F)(mk) ? null : hk.e.from({
+           type: hk.d.GUILD,
+           guildId: kk,
+           guildName: mk
+         })
+       }
+       async getCurrentDiscordContext() {
+         const {
+           channelId: kk,
+           guildId: mk
+         } = this.getCurrentChannelAndGuild();
+         return null !== mk ? this.getDiscordContextFromGuildId(mk) : null !== kk ? this.getDiscordContextFromChannelId(kk) : null
+       }
+ ... (26 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 1. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/213.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/213.js#L4)

```diff
-   41932: (EE, mE, XE) => {
+   10498: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6-L7` → after: `L6-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/213.js#L6-L13) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/213.js#L6-L7)

```diff
-       e: () => AE,
-       g: () => oE,
+       d: () => Ec,
+       h: () => kQ,
+       i: () => gx,
+       k: () => fG
+     });
+     var Qk = {};
+     Gk.r(Qk), Gk.d(Qk, {
+       c: () => KQ,
```

#### 3. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L11-L22` → after: `L19-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L19-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/213.js#L19-L34) · [Before (L11-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/213.js#L11-L22)

```diff
-       q: () => JE,
-       t: () => PE
-     });
-     var uE = XE(38813),
-       OE = XE(4274),
-       pE = XE(4277),
-       lE = XE(12529),
-       UE = XE(1979),
-       DE = XE(6676),
-       qE = XE(86),
-       CE = XE(105),
-       IE = XE(1412);
+       p: () => DQ,
+       n: () => aQ,
+       t: () => eh,
+       v: () => ch,
+       z: () => nh,
+       D: () => vQ,
+       H: () => SQ,
+       L: () => Hh,
+       P: () => Zh,
+       T: () => Mh,
+       Z: () => uQ,
+       V: () => YQ,
+       $: () => dh,
+       bb: () => Jh
+     });
+     var hk = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};
```

#### 4. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L24-L28` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/213.js#L36-L37) · [Before (L24-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/213.js#L24-L28)

```diff
-     function cE() {
-       var EE;
-       return (0, UE.f)(OE.g, (0, OE.C)()), (0, IE.jsx)(IE.Fragment, {
-         children: null === (EE = (0, OE.C)()) || void 0 === EE ? void 0 : EE.content
-       })
+     function ck(kk) {
+       return kk && kk.__esModule && Object.prototype.hasOwnProperty.call(kk, "default") ? kk.default : kk
```

#### 5. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L31-L44` → after: `L46-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L46-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/213.js#L46-L176) · [Before (L31-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/213.js#L31-L44)

```diff
-     function LE(EE) {
-       var mE;
-       let {
-         show: XE
-       } = EE;
-       (0, UE.f)(OE.g, (0, OE.C)());
-       const DE = null === (mE = (0, OE.C)()) || void 0 === mE ? void 0 : mE.menu;
-       return (0, qE.useEffect)((() => {
-         var EE;
-         XE || (null === DE || void 0 === DE || null === (EE = DE.onClose) || void 0 === EE || EE.call(DE), (0, pE.o)())
-       }), [XE, DE]), (0, qE.useEffect)((() => XE ? (0, lE.h)(pE.v, pE.f) : void 0), [XE]), (0, IE.jsx)(uE.c, {
-         showing: XE,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === DE || void 0 === DE ? void 0 : DE.content
+         function Qk() {}
+ 
+         function hk(kk, mk, Gk) {
+           this.wj = kk, this.context = mk, this.once = Gk || !1
+         }
+ 
+         function ck(kk, mk, Qk, ck, xk) {
+           if ("function" !== typeof Qk) throw new TypeError("The listener must be a function");
+           var Hk = new hk(Qk, ck || kk, xk),
+             Jk = Gk ? Gk + mk : mk;
+           return kk._events[Jk] ? kk._events[Jk].wj ? kk._events[Jk] = [kk._events[Jk], Hk] : kk._events[Jk].push(Hk) : (kk._events[Jk] = Hk, kk._eventsCount++), kk
+         }
+ 
+         function xk(kk, mk) {
+           0 === --kk._eventsCount ? kk._events = new Qk : delete kk._events[mk]
+         }
+ ... (115 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L47` → after: `L272-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L272-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/213.js#L272-L331) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/213.js#L47)

```diff
-     const ME = new Map;
+     Xk.create = kk => new Xk(kk);
+     const Uk = (kk, mk) => {
+       let Gk;
+       switch (kk.code) {
+         case ek.invalid_type:
+           Gk = kk.received === Mk.undefined ? "Required" : `Expected ${kk.expected}, received ${kk.received}`;
+           break;
+         case ek.invalid_literal:
+           Gk = `Invalid literal value, expected ${JSON.stringify(kk.expected,Jk.jsonStringifyReplacer)}`;
+           break;
+         case ek.unrecognized_keys:
+           Gk = `Unrecognized key(s) in object: ${Jk.joinValues(kk.keys,", ")}`;
+           break;
+         case ek.invalid_union:
+           Gk = "Invalid input";
+           break;
+ ... (44 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L49-L51` → after: `L333-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L333-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/213.js#L333-L462) · [Before (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/213.js#L49-L51)

```diff
-     function eE(EE) {
-       let mE = ME.get(EE);
-       return mE || (mE = new DE.b, ME.set(EE, mE)), mE
+     function lk() {
+       return gk
+     }
+     const pk = kk => {
+       const {
+         data: mk,
+         path: Gk,
+         errorMaps: Qk,
+         issueData: hk
+       } = kk, ck = [...Gk, ...hk.path || []], xk = {
+         ...hk,
+         path: ck
+       };
+       if (void 0 !== hk.message) return {
+         ...hk,
+         path: ck,
+ ... (114 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L55-L56` → after: `L481-L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L481-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/213.js#L481-L486) · [Before (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/213.js#L55-L56)

```diff
-       let {
-         placement: mE = "bottom"
+       if (!kk) return {};
+       const {
+         errorMap: mk,
+         invalid_type_error: Gk,
+         required_error: Qk,
+         description: hk
```

#### 9. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L58-L63` → after: `L488-L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L488-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/213.js#L488-L529) · [Before (L58-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/213.js#L58-L63)

```diff
-       const XE = (0, qE.useRef)(null);
-       return (0, qE.useLayoutEffect)((() => eE(mE).claim(XE.current)), [mE]), (0, IE.jsx)("div", {
-         ref: XE,
-         id: `clientGameHud-${mE}`,
-         style: {
-           display: "contents"
+       if (mk && (Gk || Qk)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
+       if (mk) return {
+         errorMap: mk,
+         description: hk
+       };
+       return {
+         errorMap: (mk, hk) => {
+           var ck, xk;
+           const {
+             message: Hk
+           } = kk;
+           return "invalid_enum_value" === mk.code ? {
+             message: null !== Hk && void 0 !== Hk ? Hk : hk.defaultError
+           } : "undefined" === typeof hk.data ? {
+             message: null !== (ck = null !== Hk && void 0 !== Hk ? Hk : Qk) && void 0 !== ck ? ck : hk.defaultError
+           } : "invalid_type" !== mk.code ? {
+ ... (26 more added lines; see GitHub link above)
```
