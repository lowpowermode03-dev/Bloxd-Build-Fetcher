# Changed — Bundle Modifications Report (Part 089 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `89 / 210` (**386** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 088](part-088.md) · [Part 090 →](part-090.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1413 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 789. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8284-L8323` → after: `L8457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8457) · [Before (L8284-L8323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8284-L8323)

```diff
-           const sD = function(DD, ED, aD, cD, mD, kD, TD) {
-             const vD = kD + TD;
-             switch (ED) {
-               case jD.Jd.FlyingText: {
-                 const TD = un(DD, kD, vD, 1);
-                 return null !== TD && null !== TD[0] ? {
-                   what: ED,
-                   Ha: aD,
-                   Ka: cD,
-                   angle: mD,
-                   contentJson: TD[0]
-                 } : null
-               }
-               case jD.Jd.PlayerKilled: {
-                 const cD = un(DD, kD, vD, 3);
-                 return cD ? {
- ... (24 more removed lines; see GitHub link above)
+           const hU = Ch(aU, pU, cU, XU, dU, HU, sU);
```

#### 790. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8349` → after: `L8483-L8489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8483-L8489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8483-L8489) · [Before (L8349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8349)

```diff
-       return (DD, ED, kD, TD) => !(DD < jD.lb.ReplayFailed || DD > jD.lb.RecorderEvent) && (aD = ED, cD = !0, (0, eD.fe)(DD, ED, kD, TD, mD) && cD)
+       return (UU, pU, XU, dU) => !(UU < VU.nb.ReplayFailed || UU > VU.nb.RecorderEvent) && (aU = pU, EU = !0, (0, CU.Je)(UU, pU, XU, dU, cU) && EU)
+     }
+ 
+     function Th(UU, pU) {
+       return {
+         onReplayEvent: rh(UU, pU)
+       }
```

#### 791. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8361-L8373` → after: `L8501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8501) · [Before (L8361-L8373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8361-L8373)

```diff
-           ! function(DD, ED) {
-             const aD = DD.slice(),
-               cD = new DataView(aD.buffer);
-             for (let mD = 0; mD < aD.byteLength;) {
-               if (mD + jD.hb > aD.byteLength) throw new Error(`the recorder module's events end mid-head at ${mD}`);
-               const DD = cD.getUint32(mD, !0),
-                 kD = 65535 & DD,
-                 TD = DD >>> 16,
-                 vD = mD + jD.hb;
-               if (vD + TD > aD.byteLength || !ED(kD, cD, vD, TD)) throw new Error(`the recorder module wrote a malformed event ${kD} (${TD} bytes) at ${mD}`);
-               mD = vD + (0, jD._e)(TD)
-             }
-           }(DD, aD)
+           Wh(UU, aU)
```

#### 792. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8389` → after: `L8531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8531) · [Before (L8389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8389)

```diff
-         const aD = null !== (ED = this.parts.get(DD.save)) && void 0 !== ED ? ED : [];
+         const aU = null !== (pU = this.parts.get(UU.save)) && void 0 !== pU ? pU : [];
```

#### 793. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8391-L8404` → after: `L8533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8533) · [Before (L8391-L8404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8391-L8404)

```diff
-         const cD = function(DD, ED, aD) {
-           if (DD.length !== ED) return null;
-           let cD = 0;
-           for (let TD = 0; TD < ED; TD++) {
-             if (void 0 === DD[TD]) return null;
-             cD += DD[TD].byteLength
-           }
-           if (cD !== aD) return null;
-           if (1 === ED) return DD[0];
-           const mD = new Uint8Array(aD);
-           let kD = 0;
-           for (const TD of DD) mD.set(TD, kD), kD += TD.byteLength;
-           return mD
-         }(aD, DD.parts, DD.bytes);
+         const EU = lh(aU, UU.parts, UU.bytes);
```

#### 794. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8413` → after: `L8557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8557) · [Before (L8413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8413)

```diff
-       return aD.e(86).then((() => aD(66163)))
+       return aU.e(86).then((() => aU(66527)))
```

#### 795. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8434` → after: `L8578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8578) · [Before (L8434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8434)

```diff
-           canDownload: null !== (ED = DD.canDownload) && void 0 !== ED ? ED : () => !0,
+           canDownload: null !== (pU = UU.canDownload) && void 0 !== pU ? pU : () => !0,
```

#### 796. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8440` → after: `L8584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8584) · [Before (L8440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8440)

```diff
-             ED === jD.Dd.Edited ? null === (cD = this.viewer) || void 0 === cD || cD.saveDone(aD) : this.recorder.fileReady(ED, aD)
+             pU === VU.Gd.Edited ? null === (EU = this.viewer) || void 0 === EU || EU.saveDone(aU) : this.recorder.fileReady(pU, aU)
```

#### 797. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8443` → after: `L8587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8587) · [Before (L8443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8443)

```diff
-             this.saveFailed(ED)
+             this.saveFailed(pU, !0)
```

#### 798. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8472-L8473` → after: `L8617-L8618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8617-L8618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8617-L8618) · [Before (L8472-L8473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8472-L8473)

```diff
-               case jD.rd.FileDiscarded:
-                 this.parts.onDiscarded(DD.save);
+               case VU.vd.FileDiscarded:
+                 this.parts.onDiscarded(UU.save), EU = !0;
```

#### 799. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8475-L8476` → after: `L8620-L8621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8620-L8621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8620-L8621) · [Before (L8475-L8476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8475-L8476)

```diff
-               case jD.rd.SaveFailed:
-                 this.saveFailed(DD.kind);
+               case VU.vd.SaveFailed:
+                 this.saveFailed(UU.kind, EU), EU = !1;
```

#### 800. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8478` → after: `L8623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8623) · [Before (L8478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8478)

```diff
-               case jD.rd.SaveBusy:
+               case VU.vd.SaveBusy:
```

#### 801. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8490-L8494` → after: `L8635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8635) · [Before (L8490-L8494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8490-L8494)

```diff
-         this.sink = function(DD, ED) {
-           return {
-             onReplayEvent: yn(DD, ED)
-           }
-         }(cD, DD.buffer), this.recorderEvents = Sn(cD)
+         this.sink = Th(cU, UU.buffer), this.recorderEvents = fh(cU)
```

#### 802. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8501` → after: `L8642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8642) · [Before (L8501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8501)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (DD = this.deps.loadViewer) && void 0 !== DD ? DD : Fn)().catch((DD => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (UU = this.deps.loadViewer) && void 0 !== UU ? UU : Rh)().catch((UU => {
```

#### 803. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8519` → after: `L8660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8660) · [Before (L8519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8519)

```diff
-           DD > 0 && this.recorder.My()
+           UU > 0 && this.recorder.rA(UU)
```

#### 804. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8527` → after: `L8668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8668) · [Before (L8527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8527)

```diff
-         null === (DD = this.viewer) || void 0 === DD || DD.end()
+         this.recorder.dispose(), null === (UU = this.viewer) || void 0 === UU || UU.end()
```

#### 805. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8529` → after: `L8670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8670) · [Before (L8529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8529)

```diff
-       saveFailed(DD) {
+       saveFailed(UU, pU) {
```

#### 806. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8531` → after: `L8672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8672) · [Before (L8531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8531)

```diff
-         DD === jD.Dd.Edited ? null === (ED = this.viewer) || void 0 === ED || ED.saveFailed(!1) : this.recorder.failed(DD)
+         UU === VU.Gd.Edited ? null === (aU = this.viewer) || void 0 === aU || aU.saveFailed(!1) : this.recorder.failed(UU, pU)
```

#### 807. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8534-L8537` → after: `L8675-L8678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8675-L8678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8675-L8678) · [Before (L8534-L8537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8534-L8537)

```diff
-     var Vn = aD(44790),
-       en = aD(44804),
-       bn = aD(8582),
-       Wn = aD(45034);
+     var Ph = aU(44945),
+       Ih = aU(44963),
+       Zh = aU(8678),
+       xh = aU(45183);
```

#### 808. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8544` → after: `L8685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8685) · [Before (L8544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8544)

```diff
-         const aD = (0, Ga.o)(0, performance.now()),
+         const aU = (0, Sa.r)(0, performance.now()),
```

#### 809. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8546-L8547` → after: `L8687-L8688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8687-L8688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8687-L8688) · [Before (L8546-L8547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8546-L8547)

```diff
-         (0, Wn.l)((() => {
-           (0, Ga.u)(jD.Lb.MouseDown, 0, 0, 0, aD), (0, Ga.u)(jD.Lb.MouseMove, 0, DD * cD, ED * cD, 0), (0, Ga.u)(jD.Lb.MouseUp, 0, 0, 0, aD)
+         (0, xh.g)((() => {
+           (0, Sa.v)(VU.Mb.MouseDown, 0, 0, 0, aU), (0, Sa.v)(VU.Mb.MouseMove, 0, UU * EU, pU * EU, 0), (0, Sa.v)(VU.Mb.MouseUp, 0, 0, 0, aU)
```

#### 810. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8552` → after: `L8693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8693) · [Before (L8552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8552)

```diff
-         this.analogue[0] = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.x) && void 0 !== ED ? ED : 0, this.analogue[1] = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.y) && void 0 !== aD ? aD : 0, this.send()
+         this.analogue[0] = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.x) && void 0 !== pU ? pU : 0, this.analogue[1] = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.y) && void 0 !== aU ? aU : 0, this.send()
```

#### 811. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8555-L8556` → after: `L8696-L8697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8696-L8697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8696-L8697) · [Before (L8555-L8556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8555-L8556)

```diff
-         const aD = "freeCamUp" === DD ? eD.Ob.Up : eD.Ob.Down;
-         this.keys = ED ? this.keys | aD : this.keys & ~aD, this.send()
+         const aU = "freeCamUp" === UU ? CU.ac.Up : CU.ac.Down;
+         this.keys = pU ? this.keys | aU : this.keys & ~aU, this.send()
```

#### 812. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8563` → after: `L8704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8704) · [Before (L8563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8563)

```diff
-         this.unsent = null !== DD && !(0, eD.Be)(DD, 0, this.analogue, this.keys)
+         this.unsent = null !== UU && !(0, CU.bf)(UU, 0, this.analogue, this.keys)
```

#### 813. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8566-L8572` → after: `L8707-L8713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8707-L8713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8707-L8713) · [Before (L8566-L8572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8566-L8572)

```diff
-     var Mn = aD(7270),
-       An = aD(1162),
-       Pn = aD(104),
-       Nn = aD(13893),
-       Gn = aD(39968),
-       tn = aD(13813),
-       Kn = aD(6563);
+     var Bh = aU(7357),
+       uh = aU(1193),
+       Yh = aU(106),
+       Nh = aU(14060),
+       Lh = aU(40243),
+       Gh = aU(13999),
+       Sh = aU(6684);
```

#### 814. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8575-L8576` → after: `L8716-L8717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8716-L8717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8716-L8717) · [Before (L8575-L8576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8575-L8576)

```diff
-       const DD = lc.d.get("clientEscMenuOptions"),
-         ED = (0, An.t)(DD);
+       const UU = Hc.e.get("clientEscMenuOptions"),
+         pU = (0, uh.u)(UU);
```

#### 815. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8578` → after: `L8719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8719) · [Before (L8578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8578)

```diff
-         mouse: (0, Pn.isMobile)() ? ED : DD.mouseSensitivity,
+         mouse: (0, Yh.isMobile)() ? pU : UU.mouseSensitivity,
```

#### 816. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8580` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8721) · [Before (L8580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8580)

```diff
-         fovPercent: (0, An.l)(DD)
+         fovPercent: (0, uh.o)(UU)
```

#### 817. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8587` → after: `L8728-L8745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8728-L8745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8728-L8745) · [Before (L8587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8587)

```diff
-       return ED > 0 ? DD / ED : 1
+       return pU > 0 ? UU / pU : 1
+     }
+ 
+     function eh() {
+       const UU = Hc.e.get("clientEscMenuOptions");
+       return {
+         nametagsHidden: Hc.e.get("areNametagsHidden"),
+         crouchToggle: UU.crouchIsToggle,
+         bhopDisabled: UU.disableBunnyHopping,
+         disableBobbing: UU.disableBobbing,
+         ezTowering: UU.ezTowering,
+         ezBridging: UU.ezBridging,
+         showChunkBorders: UU.showChunkBorders,
+         touchWalk: !(0, Gh.e)(),
+         edgeGuard: UU.touchEdgeGuard,
+         nametagCutDistance: (0, Lh.h)(),
+ ... (2 more added lines; see GitHub link above)
```

#### 818. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8592` → after: `L8750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8750) · [Before (L8592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8592)

```diff
-         DD.setSoundPrefs(lc.d.get("soundVolume"), lc.d.get("soundOnFromAd"))
+         UU.setSoundPrefs(Hc.e.get("soundVolume"), Hc.e.get("soundOnFromAd"))
```

#### 819. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8601` → after: `L8759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8759) · [Before (L8601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8601)

```diff
-         } = lc.d.get("clientEscMenuOptions"), TD = {
+         } = Hc.e.get("clientEscMenuOptions"), dU = {
```

#### 820. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8608` → after: `L8766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8766) · [Before (L8608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8608)

```diff
-         aD && (0, jD.Je)(aD) === (0, jD.Je)(TD) && aD.fogChunks === mD || (aD = TD, DD.setEnvPrefs(aD))
+         aU && (0, VU.Ne)(aU) === (0, VU.Ne)(dU) && aU.fogChunks === cU || (aU = dU, UU.setEnvPrefs(aU))
```

#### 821. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8612-L8628` → after: `L8770-L8771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8770-L8771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8770-L8771) · [Before (L8612-L8628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8612-L8628)

```diff
-         const ED = function() {
-           const DD = lc.d.get("clientEscMenuOptions");
-           return {
-             nametagsHidden: lc.d.get("areNametagsHidden"),
-             crouchToggle: DD.crouchIsToggle,
-             bhopDisabled: DD.disableBunnyHopping,
-             disableBobbing: DD.disableBobbing,
-             ezTowering: DD.ezTowering,
-             ezBridging: DD.ezBridging,
-             showChunkBorders: DD.showChunkBorders,
-             touchWalk: !(0, tn.i)(),
-             edgeGuard: DD.touchEdgeGuard,
-             nametagCutDistance: (0, Gn.d)(),
-             plainOthers: (0, Kn.m)()
-           }
-         }();
- ... (1 more removed lines; see GitHub link above)
+         const pU = eh();
+         (0, dU.pd)(cU, pU) || (cU = pU, UU.setUiPrefs(pU))
```

#### 822. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8633` → after: `L8776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8776) · [Before (L8633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8633)

```diff
-         (0, TD.cd)(vD, ED) || (vD = ED, DD.setLookPrefs(ED))
+         (0, dU.pd)(HU, pU) || (HU = pU, UU.setLookPrefs(pU))
```

#### 823. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8636` → after: `L8779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8779) · [Before (L8636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8636)

```diff
-       const ID = [(0, nD.m)("appManagerUpdated|soundVolume", ED), (0, nD.m)("appManagerUpdated|soundOnFromAd", ED), (0, nD.m)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const DU = [(0, sU.o)("appManagerUpdated|soundVolume", pU), (0, sU.o)("appManagerUpdated|soundOnFromAd", pU), (0, sU.o)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 824. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8638` → after: `L8781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8781) · [Before (L8638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8638)

```diff
-       })), (0, nD.m)(tn.e, kD), (0, nD.m)("appManagerUpdated|enabledDebugFeatures", cD), (0, nD.m)("appManagerUpdated|areNametagsHidden", kD), (0, nD.m)("appManagerUpdated|showDistantNametags", kD), (0, An.v)(sD)];
+       })), (0, sU.o)(Gh.b, XU), (0, sU.o)("appManagerUpdated|enabledDebugFeatures", EU), (0, sU.o)("appManagerUpdated|areNametagsHidden", XU), (0, sU.o)("appManagerUpdated|showDistantNametags", XU), (0, uh.v)(hU)];
```

#### 825. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8643-L8644` → after: `L8786-L8787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8786-L8787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8786-L8787) · [Before (L8643-L8644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8643-L8644)

```diff
-     var qn = aD(44997),
-       Bn = aD(44999);
+     var th = aU(45147),
+       Jh = aU(45155);
```

#### 826. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8665` → after: `L8808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8808) · [Before (L8665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8665)

```diff
-         return null !== (0, qn.c)(this, Jn)[Jn] || (0, qn.c)(this, Rn)[Rn]
+         return null !== (0, th.b)(this, yh)[yh] || (0, th.b)(this, kh)[kh]
```

#### 827. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8669-L8670` → after: `L8812-L8813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8812-L8813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8812-L8813) · [Before (L8669-L8670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8669-L8670)

```diff
-         const ED = (0, qn.c)(this, Xn)[Xn];
-         (0, qn.c)(this, Rn)[Rn] = !0;
+         const pU = (0, th.b)(this, oh)[oh];
+         (0, th.b)(this, kh)[kh] = !0;
```

#### 828. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8674` → after: `L8817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8817) · [Before (L8674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8674)

```diff
-           (0, qn.c)(this, Rn)[Rn] = !1
+           (0, th.b)(this, kh)[kh] = !1
```

#### 829. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8676` → after: `L8819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8819) · [Before (L8676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8676)

```diff
-         if (ED !== (0, qn.c)(this, Xn)[Xn]) return "refused";
+         if (pU !== (0, th.b)(this, oh)[oh]) return "refused";
```

#### 830. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8685-L8686` → after: `L8828-L8829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8828-L8829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8828-L8829) · [Before (L8685-L8686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8685-L8686)

```diff
-           0 !== vD ? (new Uint8Array(ED.buffer, vD, TD.length).set(TD), DD.vED(aD.headLen, cD, mD) && (kD = "sealing")) : kD = "tooLarge"
-         }), !0), "sealing" !== kD ? (aD.end(), kD) : ((0, qn.c)(this, Jn)[Jn] = aD, "sealing")
+           0 !== HU ? (new Uint8Array(pU.buffer, HU, dU.length).set(dU), UU.zUU(aU.headLen, EU, cU) && (XU = "sealing")) : XU = "tooLarge"
+         }), !0), "sealing" !== XU ? (aU.end(), XU) : ((0, th.b)(this, yh)[yh] = aU, "sealing")
```

#### 831. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8689` → after: `L8832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8832) · [Before (L8689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8689)

```diff
-         const DD = (0, qn.c)(this, Jn)[Jn];
+         const UU = (0, th.b)(this, yh)[yh];
```

#### 832. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8694-L8696` → after: `L8837-L8839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8837-L8839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8837-L8839) · [Before (L8694-L8696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8694-L8696)

```diff
-             ED = DD.nED(), ED > 0 && (aD = DD.sED())
-           }))) return (0, qn.c)(this, Ln)[Ln](DD, "stopped");
-         if (ED < 0) return (0, qn.c)(this, Ln)[Ln](DD, "read");
+             pU = UU.BUU(), pU > 0 && (aU = UU.uUU())
+           }))) return (0, th.b)(this, gh)[gh](UU, "stopped");
+         if (pU < 0) return (0, th.b)(this, gh)[gh](UU, "read");
```

#### 833. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8706` → after: `L8849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8849) · [Before (L8706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8706)

```diff
-           DD.IED()
+           UU.YUU()
```

#### 834. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8708` → after: `L8851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8851) · [Before (L8708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8708)

```diff
-         const TD = (0, qn.c)(this, Ln)[Ln](DD, kD ? "givenUp" : "stopped");
+         const dU = (0, th.b)(this, gh)[gh](UU, XU ? "givenUp" : "stopped");
```

#### 835. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8712-L8713` → after: `L8855-L8856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8855-L8856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8855-L8856) · [Before (L8712-L8713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8712-L8713)

```diff
-         (0, qn.c)(this, Xn)[Xn]++;
-         const DD = (0, qn.c)(this, Jn)[Jn];
+         (0, th.b)(this, oh)[oh]++;
+         const UU = (0, th.b)(this, yh)[yh];
```

#### 836. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8715-L8716` → after: `L8858-L8859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8858-L8859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8858-L8859) · [Before (L8715-L8716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8715-L8716)

```diff
-           DD.IED()
-         })), (0, qn.c)(this, Ln)[Ln](DD, "stopped"))
+           UU.YUU()
+         })), (0, th.b)(this, gh)[gh](UU, "stopped"))
```

#### 837. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8721` → after: `L8864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8864) · [Before (L8721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8721)

```diff
-       return (0, qn.c)(this, Jn)[Jn] = null, DD.end(), ED
+       return (0, th.b)(this, yh)[yh] = null, UU.end(), pU
```

#### 838. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8731-L8733` → after: `L8878-L8880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8878-L8880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8878-L8880) · [Before (L8731-L8733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8731-L8733)

```diff
-       return DD > function(DD) {
-         return 16777216 + 314572.8 * Math.max(0, DD)
-       }(ED) + 33554432
+       const aU = new Uint8Array(8),
+         EU = new DataView(aU.buffer);
+       return EU.setUint32(0, UU, !0), EU.setUint32(4, pU, !0), aU
```

#### 839. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8738-L8754` → after: `L8884-L8916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8884-L8916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8884-L8916) · [Before (L8738-L8754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8738-L8754)

```diff
-       return Yn ??= async function(DD) {
-         const ED = DD.loadInFlight();
-         ED && await ED.catch((() => {}));
-         if (DD.trapped()) return "trapped";
-         if (DD.busy() || !hn(DD.memoryBytes(), DD.clipSeconds())) return "Dy";
-         DD.unload();
-         let aD = !1;
-         try {
-           aD = await DD.load()
-         } catch {
-           aD = !1
-         }
-         if (!aD) return DD.trapped() ? "trapped" : DD.ZC() ? "ZC" : "failed";
-         return "recycled"
-       }(DD).finally((() => {
-         Yn = null
- ... (1 more removed lines; see GitHub link above)
+       const pU = new Uint8Array(4);
+       return new DataView(pU.buffer).setUint32(0, UU, !0), pU
+     }
+ 
+     function ED(UU) {
+       const pU = new TextEncoder,
+         aU = pU.encode(UU.game).subarray(0, 65535),
+         EU = pU.encode(UU.lobby).subarray(0, 65535),
+         cU = new Uint8Array(22 + aU.length + 2 + EU.length),
+         XU = new DataView(cU.buffer);
+       XU.setFloat64(0, UU.unixMs, !0), XU.setBigUint64(8, BigInt.asUintN(64, UU.session), !0), XU.setUint8(16, UU.lobbyType);
+       let dU = 20;
+       for (const HU of [aU, EU]) XU.setUint16(dU, HU.length, !0), cU.set(HU, dU + 2), dU += 2 + HU.length;
+       return cU
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

#### 840. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8758` → after: `L8920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8920) · [Before (L8758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8758)

```diff
-       Zn = new Set([jD.sd.ToggleRecording, jD.sd.SaveClip]);
+       hD = new Set([VU.wd.ToggleRecording, VU.wd.SaveClip]);
```

#### 841. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8763` → after: `L8925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8925) · [Before (L8763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8763)

```diff
-       as = (0, Bn.c)("memory"),
+       MD = (0, Jh.c)("memory"),
```

#### 842. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8766` → after: `L8928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8928) · [Before (L8766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8766)

```diff
-       ks = (0, Bn.c)("ZC"),
+       bD = (0, Jh.c)("gM"),
```

#### 843. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8876` → after: `L9038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9038) · [Before (L8876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8876)

```diff
-         }), Object.defineProperty(this, as, {
+         }), Object.defineProperty(this, MD, {
```

#### 844. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8930-L8931` → after: `L9092-L9093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9092-L9093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9092-L9093) · [Before (L8930-L8931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8930-L8931)

```diff
-         }), (0, qn.c)(this, Ws)[Ws] = new xn({
-           ensureLoaded: () => (0, qn.c)(this, rs)[rs]("edited"),
+         }), (0, th.b)(this, zD)[zD] = new mh({
+           ensureLoaded: () => (0, th.b)(this, QD)[QD]("edited"),
```

#### 845. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8933-L8934` → after: `L9095-L9096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9095-L9096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9095-L9096) · [Before (L8933-L8934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8933-L8934)

```diff
-             ED && (0, qn.c)(this, Ms)[Ms]("an edited save's stage");
-             const aD = (0, qn.c)(this, Zs)[Zs](((ED, aD) => (DD(ED, aD), !0)));
+             pU && (0, th.b)(this, uD)[uD]("an edited save's stage");
+             const aU = (0, th.b)(this, dv)[dv](((pU, aU) => (UU(pU, aU), !0)));
```

#### 846. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8942` → after: `L9104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9104) · [Before (L8942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8942)

```diff
-         return null !== (0, qn.c)(this, Es)[Es]
+         return null !== (0, th.b)(this, nD)[nD]
```

#### 847. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8945` → after: `L9107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9107) · [Before (L8945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8945)

```diff
-         return (0, qn.c)(this, cs)[cs]
+         return (0, th.b)(this, KD)[KD]
```

#### 848. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8948` → after: `L9110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9110) · [Before (L8948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8948)

```diff
-         return (0, qn.c)(this, ms)[ms]
+         return (0, th.b)(this, VD)[VD]
```

#### 849. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8951` → after: `L9113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9113) · [Before (L8951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8951)

```diff
-         return null !== (0, qn.c)(this, vs)[vs]
+         return null !== (0, th.b)(this, rD)[rD]
```

#### 850. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8954` → after: `L9116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9116) · [Before (L8954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8954)

```diff
-         (0, qn.c)(this, ks)[ks] || (0, qn.c)(this, cs)[cs] || (0, qn.c)(this, Es)[Es] || (0, qn.c)(this, vs)[vs] || this.deps.prefetch()
+         (0, th.b)(this, bD)[bD] || (0, th.b)(this, KD)[KD] || (0, th.b)(this, nD)[nD] || (0, th.b)(this, rD)[rD] || this.deps.prefetch()
```

#### 851. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8957` → after: `L9119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9119) · [Before (L8957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8957)

```diff
-         (0, qn.c)(this, ss)[ss] = !0, (0, qn.c)(this, Ns)[Ns]("clip")
+         (0, th.b)(this, fD)[fD] = !0, (0, th.b)(this, LD)[LD]("clip")
```

#### 852. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8960` → after: `L9122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9122) · [Before (L8960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8960)

```diff
-         (0, qn.c)(this, Is)[Is] && (0, qn.c)(this, Ns)[Ns]("gate")
+         (0, th.b)(this, WD)[WD] && (0, th.b)(this, LD)[LD]("gate")
```

#### 853. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8963` → after: `L9125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9125) · [Before (L8963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8963)

```diff
-         (0, qn.c)(this, Hs)[Hs]()
+         (0, th.b)(this, jD)[jD]()
```

#### 854. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8966` → after: `L9128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9128) · [Before (L8966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8966)

```diff
-         (0, qn.c)(this, ys)[ys] = {
+         (0, th.b)(this, lD)[lD] = {
```

#### 855. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8969` → after: `L9131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9131) · [Before (L8969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8969)

```diff
-         }, (0, qn.c)(this, zs)[zs](jD.pd.Prefs, fn(DD, ED)), DD || (0, qn.c)(this, Hs)[Hs](), (0, qn.c)(this, Ns)[Ns]("clip")
+         }, (0, th.b)(this, wD)[wD](VU.sd.Prefs, Oh(UU, pU)), UU || (0, th.b)(this, jD)[jD](), (0, th.b)(this, LD)[LD]("clip")
```

#### 856. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8972-L8974` → after: `L9134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9134) · [Before (L8972-L8974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8972-L8974)

```diff
-         const ED = function(DD) {
-           return new Uint8Array([DD, 0, 0, 0])
-         }(DD);
+         const pU = UD(UU);
```

#### 857. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8976` → after: `L9136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9136) · [Before (L8976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8976)

```diff
-           if (!(0, qn.c)(this, cs)[cs]) return (0, qn.c)(this, Es)[Es] ? void(0, qn.c)(this, zs)[zs](jD.pd.Control, ED) : ((0, qn.c)(this, Cs)[Cs] = ED, void(0, qn.c)(this, Qs)[Qs]("press"));
+           if (!(0, th.b)(this, KD)[KD]) return (0, th.b)(this, nD)[nD] ? void(0, th.b)(this, wD)[wD](VU.sd.Control, pU) : ((0, th.b)(this, FD)[FD] = pU, void(0, th.b)(this, eD)[eD]("press"));
```

#### 858. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8978` → after: `L9138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9138) · [Before (L8978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8978)

```diff
-         } else(0, qn.c)(this, ks)[ks] || this.deps.coreCommand(jD.pd.Control, ED)
+         } else(0, th.b)(this, bD)[bD] || this.deps.coreCommand(VU.sd.Control, pU)
```

#### 859. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8981` → after: `L9141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9141) · [Before (L8981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8981)

```diff
-         (0, qn.c)(this, Ss)[Ss] = DD, (0, qn.c)(this, ws)[ws](DD)
+         (0, th.b)(this, RD)[RD] = UU, (0, th.b)(this, BD)[BD](UU)
```

#### 860. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8984-L8988` → after: `L9144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9144) · [Before (L8984-L8988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8984-L8988)

```diff
-         (0, qn.c)(this, zs)[zs](jD.pd.FilePartDone, function(DD, ED) {
-           const aD = new Uint8Array(8),
-             cD = new DataView(aD.buffer);
-           return cD.setUint32(0, DD, !0), cD.setUint32(4, ED, !0), aD
-         }(DD, ED))
+         (0, th.b)(this, wD)[wD](VU.sd.FilePartDone, pD(UU, pU))
```

#### 861. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8991-L8994` → after: `L9147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9147) · [Before (L8991-L8994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8991-L8994)

```diff
-         return (0, qn.c)(this, zs)[zs](jD.pd.FileDone, function(DD) {
-           const ED = new Uint8Array(4);
-           return new DataView(ED.buffer).setUint32(0, DD, !0), ED
-         }(DD)), (0, qn.c)(this, Bs)[Bs]()
+         return (0, th.b)(this, wD)[wD](VU.sd.FileDone, aD(UU)), (0, th.b)(this, JD)[JD]()
```

#### 862. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8997` → after: `L9150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9150) · [Before (L8997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8997)

```diff
-         return (0, qn.c)(this, Ms)[Ms]("saveEdited"), (0, qn.c)(this, Ws)[Ws].start(DD)
+         return (0, th.b)(this, uD)[uD]("saveEdited"), (0, th.b)(this, zD)[zD].start(UU)
```

#### 863. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9000-L9006` → after: `L9153-L9159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9153-L9159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9153-L9159) · [Before (L9000-L9006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9000-L9006)

```diff
-         if (!(0, qn.c)(this, Es)[Es]) return;
-         "read" === (0, qn.c)(this, Ws)[Ws].beforeRecorderStep() && (0, qn.c)(this, Bs)[Bs]();
-         const DD = (0, qn.c)(this, Ts)[Ts];
-         (0, qn.c)(this, Ts)[Ts] = null;
-         const ED = (0, qn.c)(this, Es)[Es],
-           aD = (0, qn.c)(this, as)[as];
-         if (!ED || !aD) return void(null === DD || void 0 === DD || DD.resolve((0, qn.c)(this, cs)[cs] ? "trapped" : "Dy"));
+         if (!(0, th.b)(this, nD)[nD]) return;
+         "read" === (0, th.b)(this, zD)[zD].beforeRecorderStep() && (0, th.b)(this, JD)[JD]();
+         const UU = (0, th.b)(this, CD)[CD];
+         (0, th.b)(this, CD)[CD] = null;
+         const pU = (0, th.b)(this, nD)[nD],
+           aU = (0, th.b)(this, MD)[MD];
+         if (!pU || !aU) return void(null === UU || void 0 === UU || UU.resolve((0, th.b)(this, KD)[KD] ? "trapped" : "pA"));
```

#### 864. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9009` → after: `L9162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9162) · [Before (L9009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9009)

```diff
-         } = this.deps, mD = cD.N_(2);
+         } = this.deps, cU = EU.w6(2);
```

#### 865. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9014-L9015` → after: `L9167-L9168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9167-L9168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9167-L9168) · [Before (L9014-L9015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9014-L9015)

```diff
-           const DD = (0, qn.c)(this, Us)[Us]();
-           sD = null !== (uD = DD[mD >>> 2]) && void 0 !== uD ? uD : 0, ID = null !== (yD = DD[1 + (mD >>> 2)]) && void 0 !== yD ? yD : 0
+           const UU = (0, th.b)(this, Ev)[Ev]();
+           hU = null !== (vU = UU[cU >>> 2]) && void 0 !== vU ? vU : 0, DU = null !== (AU = UU[1 + (cU >>> 2)]) && void 0 !== AU ? AU : 0
```

#### 866. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9020` → after: `L9173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9173) · [Before (L9020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9020)

```diff
-             0 !== DD && (0, qn.c)(this, ps)[ps](aD).set((0, qn.c)(this, Ys)[Ys]().subarray(sD, sD + ID), DD)
+             0 !== UU && (0, th.b)(this, cv)[cv](aU).set((0, th.b)(this, av)[av]().subarray(hU, hU + DU), UU)
```

#### 867. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9022` → after: `L9175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9175) · [Before (L9022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9022)

```diff
-           kD = ED.step(), TD = ED.CED(), vD = ED.FED(), nD = ED.jED()
+           XU = pU.step(), dU = pU.SUU(), HU = pU.iUU(), sU = pU.jUU()
```

#### 868. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9024` → after: `L9177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9177) · [Before (L9024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9024)

```diff
-           if (!(0, qn.c)(this, ds)[ds](CD)) throw null === DD || void 0 === DD || DD.resolve("Dy"), CD;
+           if (!(0, th.b)(this, sv)[sv](MU)) throw null === UU || void 0 === UU || UU.resolve("pA"), MU;
```

#### 869. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9028-L9029` → after: `L9181-L9182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9181-L9182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9181-L9182) · [Before (L9028-L9029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9028-L9029)

```diff
-           const DD = cD.M_(2, kD);
-           0 !== DD && (0, qn.c)(this, Ys)[Ys]().set((0, qn.c)(this, ps)[ps](aD).subarray(TD, TD + kD), DD)
+           const UU = EU.I6(2, XU);
+           0 !== UU && (0, th.b)(this, av)[av]().set((0, th.b)(this, cv)[cv](aU).subarray(dU, dU + XU), UU)
```

#### 870. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9032` → after: `L9185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9185) · [Before (L9032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9032)

```diff
-           (0, qn.c)(this, Fs)[Fs] = [];
+           (0, th.b)(this, PD)[PD] = [];
```

#### 871. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9036` → after: `L9189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9189) · [Before (L9036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9036)

```diff
-             throw null === DD || void 0 === DD || DD.resolve("Dy"), CD
+             throw null === UU || void 0 === UU || UU.resolve("pA"), MU
```

#### 872. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9038-L9040` → after: `L9191-L9193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9191-L9193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9191-L9193) · [Before (L9038-L9040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9038-L9040)

```diff
-             const DD = (0, qn.c)(this, Fs)[Fs];
-             (0, qn.c)(this, Fs)[Fs] = null;
-             for (const [ED, aD] of DD)(0, qn.c)(this, zs)[zs](ED, aD)
+             const UU = (0, th.b)(this, PD)[PD];
+             (0, th.b)(this, PD)[PD] = null;
+             for (const [pU, aU] of UU)(0, th.b)(this, wD)[wD](pU, aU)
```

#### 873. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9043-L9045` → after: `L9196-L9198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9196-L9198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9196-L9198) · [Before (L9043-L9045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9043-L9045)

```diff
-         const SD = (0, qn.c)(this, Ps)[Ps]();
-         if (!(0, qn.c)(this, As)[As]() && !SD) return (0, qn.c)(this, fs)[fs](), void(null === DD || void 0 === DD || DD.resolve("Dy"));
-         SD !== (0, qn.c)(this, ms)[ms] && null !== (0, qn.c)(this, Es)[Es] && ((0, qn.c)(this, ms)[ms] = SD, this.deps.busyOrModuleChanged()), null === DD || void 0 === DD || DD.resolve((0, qn.c)(this, xs)[xs]())
+         const nU = (0, th.b)(this, ND)[ND]();
+         if (!(0, th.b)(this, YD)[YD]() && !nU) return (0, th.b)(this, OD)[OD](), void(null === UU || void 0 === UU || UU.resolve("pA"));
+         nU !== (0, th.b)(this, VD)[VD] && null !== (0, th.b)(this, nD)[nD] && ((0, th.b)(this, VD)[VD] = nU, this.deps.busyOrModuleChanged()), null === UU || void 0 === UU || UU.resolve((0, th.b)(this, mD)[mD]())
```

#### 874. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9048` → after: `L9201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9201) · [Before (L9048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9048)

```diff
-         (0, qn.c)(this, ks)[ks] = !0, (0, qn.c)(this, fs)[fs]()
+         (0, th.b)(this, bD)[bD] = !0, (0, th.b)(this, OD)[OD]()
```

#### 875. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9053-L9063` → after: `L9206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9206) · [Before (L9053-L9063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9053-L9063)

```diff
-       (0, qn.c)(this, zs)[zs](jD.pd.Session, function(DD) {
-         const ED = new TextEncoder,
-           aD = ED.encode(DD.game).subarray(0, 65535),
-           cD = ED.encode(DD.lobby).subarray(0, 65535),
-           mD = new Uint8Array(22 + aD.length + 2 + cD.length),
-           kD = new DataView(mD.buffer);
-         kD.setFloat64(0, DD.unixMs, !0), kD.setBigUint64(8, BigInt.asUintN(64, DD.session), !0), kD.setUint8(16, DD.lobbyType);
-         let TD = 20;
-         for (const vD of [aD, cD]) kD.setUint16(TD, vD.length, !0), mD.set(vD, TD + 2), TD += 2 + vD.length;
-         return mD
-       }({
+       (0, th.b)(this, wD)[wD](VU.sd.Session, ED({
```

#### 876. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9075` → after: `L9218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9218) · [Before (L9075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9075)

```diff
-       return null !== (DD = null === (ED = (0, qn.c)(this, ys)[ys]) || void 0 === ED ? void 0 : ED.on) && void 0 !== DD && DD
+       return null !== (UU = null === (pU = (0, th.b)(this, lD)[lD]) || void 0 === pU ? void 0 : pU.on) && void 0 !== UU && UU
```

#### 877. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9079` → after: `L9222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9222) · [Before (L9079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9079)

```diff
-       const DD = (0, qn.c)(this, Es)[Es];
+       const UU = (0, th.b)(this, nD)[nD];
```

#### 878. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9084` → after: `L9227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9227) · [Before (L9084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9084)

```diff
-         if (!(0, qn.c)(this, ds)[ds](aD)) throw aD
+         if (!(0, th.b)(this, sv)[sv](aU)) throw aU
```

#### 879. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9086` → after: `L9229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9229) · [Before (L9086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9086)

```diff
-       return ED || (0, qn.c)(this, Ws)[Ws].active
+       return pU || (0, th.b)(this, zD)[zD].active
```

#### 880. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9090` → after: `L9233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9233) · [Before (L9090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9090)

```diff
-       (0, qn.c)(this, As)[As]() && ((0, qn.c)(this, ss)[ss] ? (0, qn.c)(this, Qs)[Qs](DD) : (0, qn.c)(this, Gs)[Gs]())
+       (0, th.b)(this, YD)[YD]() && ((0, th.b)(this, fD)[fD] ? (0, th.b)(this, eD)[eD](UU) : (0, th.b)(this, GD)[GD]())
```

#### 881. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9094-L9096` → after: `L9237-L9239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9237-L9239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9237-L9239) · [Before (L9094-L9096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9094-L9096)

```diff
-       if ((0, qn.c)(this, us)[us] || (0, qn.c)(this, ks)[ks] || (0, qn.c)(this, cs)[cs] || (0, qn.c)(this, Es)[Es] || (0, qn.c)(this, vs)[vs] || !this.deps.loadsAhead()) return;
-       (0, qn.c)(this, us)[us] = !0;
-       const DD = (0, qn.c)(this, ns)[ns],
+       if ((0, th.b)(this, qD)[qD] || (0, th.b)(this, bD)[bD] || (0, th.b)(this, KD)[KD] || (0, th.b)(this, nD)[nD] || (0, th.b)(this, rD)[rD] || !this.deps.loadsAhead()) return;
+       (0, th.b)(this, qD)[qD] = !0;
+       const UU = (0, th.b)(this, TD)[TD],
```

#### 882. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9100` → after: `L9243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9243) · [Before (L9100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9100)

```diff
-         (0, qn.c)(this, ts)[ts](cD, "clip", "loading", aD), DD !== (0, qn.c)(this, ns)[ns] && (0, qn.c)(this, Ks)[Ks](ED)
+         (0, th.b)(this, SD)[SD](EU, "clip", "loading", aU), UU !== (0, th.b)(this, TD)[TD] && (0, th.b)(this, iD)[iD](pU)
```

#### 883. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9108` → after: `L9251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9251) · [Before (L9108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9108)

```diff
-         const mD = DD.uED();
+         const cU = UU.NUU();
```

#### 884. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9121` → after: `L9264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9264) · [Before (L9121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9121)

```diff
-       !(0, qn.c)(this, us)[us] || (0, qn.c)(this, Es)[Es] || (0, qn.c)(this, vs)[vs] || (0, qn.c)(this, fs)[fs]()
+       !(0, th.b)(this, qD)[qD] || (0, th.b)(this, nD)[nD] || (0, th.b)(this, rD)[rD] || (0, th.b)(this, OD)[OD]()
```

#### 885. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9124-L9125` → after: `L9267-L9268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9267-L9268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9267-L9268) · [Before (L9124-L9125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9124-L9125)

```diff
-       if (!(0, qn.c)(this, ks)[ks]) return this.deps.allowed() ? void await (0, qn.c)(this, rs)[rs](DD) : ((0, qn.c)(this, Cs)[Cs] = null, void((0, qn.c)(this, Is)[Is] = !0));
-       (0, qn.c)(this, Cs)[Cs] = null
+       if (!(0, th.b)(this, bD)[bD]) return this.deps.allowed() ? void await (0, th.b)(this, QD)[QD](UU) : ((0, th.b)(this, FD)[FD] = null, void((0, th.b)(this, WD)[WD] = !0));
+       (0, th.b)(this, FD)[FD] = null
```

#### 886. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9129` → after: `L9272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9272) · [Before (L9129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9129)

```diff
-       return (0, qn.c)(this, cs)[cs] || (0, qn.c)(this, ks)[ks] ? Promise.resolve(!1) : (0, qn.c)(this, Es)[Es] ? Promise.resolve(!0) : ((0, qn.c)(this, Is)[Is] = !1, (0, qn.c)(this, vs)[vs] ??= (0, qn.c)(this, qs)[qs](DD), (0, qn.c)(this, vs)[vs])
+       return (0, th.b)(this, KD)[KD] || (0, th.b)(this, bD)[bD] ? Promise.resolve(!1) : (0, th.b)(this, nD)[nD] ? Promise.resolve(!0) : ((0, th.b)(this, WD)[WD] = !1, (0, th.b)(this, rD)[rD] ??= (0, th.b)(this, tD)[tD](UU), (0, th.b)(this, rD)[rD])
```

#### 887. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9134` → after: `L9277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9277) · [Before (L9134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9134)

```diff
-         return ED = await (0, qn.c)(this, Xs)[Xs](DD), ED
+         return pU = await (0, th.b)(this, kD)[kD](UU), pU
```

#### 888. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9136` → after: `L9279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9279) · [Before (L9136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9136)

```diff
-         ED || ((0, qn.c)(this, Cs)[Cs] = null), (0, qn.c)(this, vs)[vs] = null
+         pU || ((0, th.b)(this, FD)[FD] = null), (0, th.b)(this, rD)[rD] = null
```

#### 889. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9141-L9142` → after: `L9284-L9285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9284-L9285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9284-L9285) · [Before (L9141-L9142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9141-L9142)

```diff
-       if (!(0, qn.c)(this, Es)[Es]) return Promise.resolve((0, qn.c)(this, cs)[cs] ? "trapped" : "Dy");
-       if (!(0, qn.c)(this, Ts)[Ts]) {
+       if (!(0, th.b)(this, nD)[nD]) return Promise.resolve((0, th.b)(this, KD)[KD] ? "trapped" : "pA");
+       if (!(0, th.b)(this, CD)[CD]) {
```

#### 890. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9147` → after: `L9290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9290) · [Before (L9147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9147)

```diff
-         (0, qn.c)(this, Ts)[Ts] = {
+         (0, th.b)(this, CD)[CD] = {
```

#### 891. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9152` → after: `L9295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9295) · [Before (L9152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9152)

```diff
-       return (0, qn.c)(this, Ts)[Ts].promise
+       return (0, th.b)(this, CD)[CD].promise
```

#### 892. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9156-L9157` → after: `L9299-L9300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9299-L9300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9299-L9300) · [Before (L9156-L9157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9156-L9157)

```diff
-       const ED = (0, qn.c)(this, Ts)[Ts];
-       (0, qn.c)(this, Ts)[Ts] = null, null === ED || void 0 === ED || ED.resolve(DD)
+       const pU = (0, th.b)(this, CD)[CD];
+       (0, th.b)(this, CD)[CD] = null, null === pU || void 0 === pU || pU.resolve(UU)
```

#### 893. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9160` → after: `L9303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9303) · [Before (L9160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9160)

```diff
-       let ED = (0, qn.c)(this, Ds)[Ds];
+       let pU = (0, th.b)(this, AD)[AD];
```

#### 894. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9162` → after: `L9305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9305) · [Before (L9162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9162)

```diff
-         const aD = (0, qn.c)(this, ns)[ns],
+         const aU = (0, th.b)(this, TD)[TD],
```

#### 895. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9164` → after: `L9307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9307) · [Before (L9164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9164)

```diff
-           kD = (0, qn.c)(this, ss)[ss] ? "in_game" : "loading",
+           XU = (0, th.b)(this, fD)[fD] ? "in_game" : "loading",
```

#### 896. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9169` → after: `L9312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9312) · [Before (L9169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9169)

```diff
-           return aD === (0, qn.c)(this, ns)[ns] && await (0, qn.c)(this, gs)[gs](cD), !1
+           return aU === (0, th.b)(this, TD)[TD] && await (0, th.b)(this, Xv)[Xv](EU), !1
```

#### 897. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9171` → after: `L9314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9314) · [Before (L9171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9171)

```diff
-         if ((0, qn.c)(this, ts)[ts](ED, DD, kD, TD), aD !== (0, qn.c)(this, ns)[ns]) return (0, qn.c)(this, Ks)[Ks](mD), !1;
+         if ((0, th.b)(this, SD)[SD](pU, UU, XU, dU), aU !== (0, th.b)(this, TD)[TD]) return (0, th.b)(this, iD)[iD](cU), !1;
```

#### 898. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9173` → after: `L9316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9316) · [Before (L9173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9173)

```diff
-           nD = (0, qn.c)(this, Os)[Os]((() => vD.o_()));
+           sU = (0, th.b)(this, Hv)[Hv]((() => HU.p_()));
```

#### 899. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9175-L9177` → after: `L9318-L9320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9318-L9320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9318-L9320) · [Before (L9175-L9177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9175-L9177)

```diff
-         const sD = this.deps.core.L_();
-         if (nD !== sD) return await (0, qn.c)(this, gs)[gs](new Error(`recorder port version ${nD}, the core's ${sD}`)), !1;
-         (0, qn.c)(this, Ds)[Ds] = ED
+         const hU = this.deps.core.E_();
+         if (sU !== hU) return await (0, th.b)(this, Xv)[Xv](new Error(`recorder port version ${sU}, the core's ${hU}`)), !1;
+         (0, th.b)(this, AD)[AD] = pU
```

#### 900. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9181-L9184` → after: `L9324-L9327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9324-L9327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9324-L9327) · [Before (L9181-L9184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9181-L9184)

```diff
-         if (!(0, qn.c)(this, Os)[Os]((() => ((0, qn.c)(this, Es)[Es] = new aD.SED, (0, qn.c)(this, as)[as] = aD.uED(), !0)))) return !1;
-         (0, qn.c)(this, Ls)[Ls]();
-         const DD = (0, qn.c)(this, Cs)[Cs];
-         return (0, qn.c)(this, Cs)[Cs] = null, DD && (0, qn.c)(this, zs)[zs](jD.pd.Control, DD), (0, qn.c)(this, os)[os]()
+         if (!(0, th.b)(this, Hv)[Hv]((() => ((0, th.b)(this, nD)[nD] = new aU.GUU, (0, th.b)(this, MD)[MD] = aU.NUU(), !0)))) return !1;
+         (0, th.b)(this, gD)[gD]();
+         const UU = (0, th.b)(this, FD)[FD];
+         return (0, th.b)(this, FD)[FD] = null, UU && (0, th.b)(this, wD)[wD](VU.sd.Control, UU), (0, th.b)(this, oD)[oD]()
```

#### 901. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9186` → after: `L9329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9329) · [Before (L9186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9186)

```diff
-         return (0, qn.c)(this, fs)[fs](), await (0, qn.c)(this, gs)[gs](cD), !1
+         return (0, th.b)(this, OD)[OD](), await (0, th.b)(this, Xv)[Xv](EU), !1
```

#### 902. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9191` → after: `L9334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9334) · [Before (L9191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9191)

```diff
-       return this.deps.core.P_(0), 1 === this.deps.core.P_(1) || ((0, qn.c)(this, fs)[fs](), this.deps.failed(pn), !1)
+       return this.deps.core.u6(0), 1 === this.deps.core.u6(1) || ((0, th.b)(this, OD)[OD](), this.deps.failed(HD), !1)
```

#### 903. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9195` → after: `L9338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9338) · [Before (L9195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9195)

```diff
-       (0, qn.c)(this, ys)[ys] && (0, qn.c)(this, zs)[zs](jD.pd.Prefs, fn((0, qn.c)(this, ys)[ys].on, (0, qn.c)(this, ys)[ys].seconds)), (0, qn.c)(this, Ss)[Ss] && (0, qn.c)(this, ws)[ws]((0, qn.c)(this, Ss)[Ss])
+       (0, th.b)(this, lD)[lD] && (0, th.b)(this, wD)[wD](VU.sd.Prefs, Oh((0, th.b)(this, lD)[lD].on, (0, th.b)(this, lD)[lD].seconds)), (0, th.b)(this, RD)[RD] && (0, th.b)(this, BD)[BD]((0, th.b)(this, RD)[RD])
```

#### 904. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9199` → after: `L9342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9342) · [Before (L9199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9199)

```diff
-       return Un({
+       return UU = {
```

#### 905. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9203` → after: `L9346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9346) · [Before (L9203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9203)

```diff
-           return null !== (DD = null === (ED = (0, qn.c)(this, ys)[ys]) || void 0 === ED ? void 0 : ED.seconds) && void 0 !== DD ? DD : 0
+           return null !== (UU = null === (pU = (0, th.b)(this, lD)[lD]) || void 0 === pU ? void 0 : pU.seconds) && void 0 !== UU ? UU : 0
```

#### 906. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9205-L9208` → after: `L9348-L9351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9348-L9351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9348-L9351) · [Before (L9205-L9208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9205-L9208)

```diff
-         trapped: () => (0, qn.c)(this, cs)[cs],
-         busy: () => (0, qn.c)(this, Ps)[Ps](),
-         loadInFlight: () => (0, qn.c)(this, vs)[vs],
-         ZC: () => (0, qn.c)(this, ks)[ks],
+         trapped: () => (0, th.b)(this, KD)[KD],
+         busy: () => (0, th.b)(this, ND)[ND](),
+         loadInFlight: () => (0, th.b)(this, rD)[rD],
+         gM: () => (0, th.b)(this, bD)[bD],
```

#### 907. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9210` → after: `L9353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9353) · [Before (L9210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9210)

```diff
-           (0, qn.c)(this, fs)[fs]()
+           (0, th.b)(this, OD)[OD]()
```

#### 908. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9212-L9213` → after: `L9355-L9359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9355-L9359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9355-L9359) · [Before (L9212-L9213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9212-L9213)

```diff
-         load: () => (0, qn.c)(this, rs)[rs]("recycle")
-       })
+         load: () => (0, th.b)(this, QD)[QD]("recycle")
+       }, XD ??= dD(UU).finally((() => {
+         XD = null
+       })), XD;
+       var UU
```

#### 909. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9217-L9218` → after: `L9363-L9364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9363-L9364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9363-L9364) · [Before (L9217-L9218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9217-L9218)

```diff
-       (0, qn.c)(this, Fs)[Fs] ? (0, qn.c)(this, Fs)[Fs].push([DD, ED]): (0, qn.c)(this, Zs)[Zs](((aD, cD) => {
-         const mD = aD.yED(ED.length);
+       (0, th.b)(this, PD)[PD] ? (0, th.b)(this, PD)[PD].push([UU, pU]): (0, th.b)(this, dv)[dv](((aU, EU) => {
+         const cU = aU.LUU(pU.length);
```

#### 910. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9224` → after: `L9370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9370) · [Before (L9224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9224)

```diff
-       (0, qn.c)(this, ns)[ns]++, (0, qn.c)(this, us)[us] = !1, (0, qn.c)(this, Rs)[Rs]("Dy"), (0, qn.c)(this, Ws)[Ws].stop(), this.deps.core.P_(0), (0, qn.c)(this, hs)[hs](), (0, qn.c)(this, cs)[cs] || ((0, qn.c)(this, Ds)[Ds] = null, this.deps.unload()), (0, qn.c)(this, ls)[ls]( … [truncated]
+       (0, th.b)(this, TD)[TD]++, (0, th.b)(this, qD)[qD] = !1, (0, th.b)(this, yD)[yD]("pA"), (0, th.b)(this, zD)[zD].stop(), this.deps.core.u6(0), (0, th.b)(this, pv)[pv](), (0, th.b)(this, KD)[KD] || ((0, th.b)(this, AD)[AD] = null, this.deps.unload()), (0, th.b)(this, Uv)[Uv]( … [truncated]
```

#### 911. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9228` → after: `L9374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9374) · [Before (L9228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9228)

```diff
-       (0, qn.c)(this, ms)[ms] = !1, this.deps.busyOrModuleChanged()
+       (0, th.b)(this, VD)[VD] = !1, this.deps.busyOrModuleChanged()
```

#### 912. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9232` → after: `L9378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9378) · [Before (L9232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9232)

```diff
-       (0, qn.c)(this, Zs)[Zs]((DD => {
+       (0, th.b)(this, dv)[dv]((UU => {
```

#### 913. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9234` → after: `L9380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9380) · [Before (L9234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9234)

```diff
-       })), (0, qn.c)(this, Es)[Es] = null, (0, qn.c)(this, as)[as] = null, (0, qn.c)(this, bs)[bs] = null
+       })), (0, th.b)(this, nD)[nD] = null, (0, th.b)(this, MD)[MD] = null, (0, th.b)(this, xD)[xD] = null
```

#### 914. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9240` → after: `L9386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9386) · [Before (L9240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9240)

```diff
-       return (null === (DD = (0, qn.c)(this, Vs)[Vs]) || void 0 === DD ? void 0 : DD.buffer) !== ED && ((0, qn.c)(this, Vs)[Vs] = new Uint8Array(ED)), (0, qn.c)(this, Vs)[Vs]
+       return (null === (UU = (0, th.b)(this, ID)[ID]) || void 0 === UU ? void 0 : UU.buffer) !== pU && ((0, th.b)(this, ID)[ID] = new Uint8Array(pU)), (0, th.b)(this, ID)[ID]
```

#### 915. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9246` → after: `L9392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9392) · [Before (L9246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9246)

```diff
-       return (null === (DD = (0, qn.c)(this, es)[es]) || void 0 === DD ? void 0 : DD.buffer) !== ED && ((0, qn.c)(this, es)[es] = new Uint32Array(ED, 0, ED.byteLength >>> 2)), (0, qn.c)(this, es)[es]
+       return (null === (UU = (0, th.b)(this, ZD)[ZD]) || void 0 === UU ? void 0 : UU.buffer) !== pU && ((0, th.b)(this, ZD)[ZD] = new Uint32Array(pU, 0, pU.byteLength >>> 2)), (0, th.b)(this, ZD)[ZD]
```

#### 916. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9252` → after: `L9398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9398) · [Before (L9252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9252)

```diff
-       return (null === (ED = (0, qn.c)(this, bs)[bs]) || void 0 === ED ? void 0 : ED.buffer) !== aD && ((0, qn.c)(this, bs)[bs] = new Uint8Array(aD)), (0, qn.c)(this, bs)[bs]
+       return (null === (pU = (0, th.b)(this, xD)[xD]) || void 0 === pU ? void 0 : pU.buffer) !== aU && ((0, th.b)(this, xD)[xD] = new Uint8Array(aU)), (0, th.b)(this, xD)[xD]
```

#### 917. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9261-L9263` → after: `L9407-L9409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9407-L9409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9407-L9409) · [Before (L9261-L9263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9261-L9263)

```diff
-       const ED = (0, qn.c)(this, Es)[Es],
-         aD = (0, qn.c)(this, as)[as];
-       if (ED && aD) return (0, qn.c)(this, Os)[Os]((() => DD(ED, aD)))
+       const pU = (0, th.b)(this, nD)[nD],
+         aU = (0, th.b)(this, MD)[MD];
+       if (pU && aU) return (0, th.b)(this, Hv)[Hv]((() => UU(pU, aU)))
```

#### 918. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9267` → after: `L9413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9413) · [Before (L9267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9267)

```diff
-       if (!(0, qn.c)(this, cs)[cs]) try {
+       if (!(0, th.b)(this, KD)[KD]) try {
```

#### 919. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9270` → after: `L9416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9416) · [Before (L9270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9270)

```diff
-         if (!(0, qn.c)(this, ds)[ds](ED)) throw ED;
+         if (!(0, th.b)(this, sv)[sv](pU)) throw pU;
```

#### 920. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9276` → after: `L9422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9422) · [Before (L9276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9276)

```diff
-       return DD instanceof WebAssembly.RuntimeError && ((0, qn.c)(this, cs)[cs] = !0, (0, qn.c)(this, Es)[Es] = null, (0, qn.c)(this, as)[as] = null, (0, qn.c)(this, bs)[bs] = null, (0, qn.c)(this, Ds)[Ds] = null, (0, qn.c)(this, Cs)[Cs] = null, (0, qn.c)(this, ls)[ls](), (0, qn. … [truncated]
+       return UU instanceof WebAssembly.RuntimeError && ((0, th.b)(this, KD)[KD] = !0, (0, th.b)(this, nD)[nD] = null, (0, th.b)(this, MD)[MD] = null, (0, th.b)(this, xD)[xD] = null, (0, th.b)(this, AD)[AD] = null, (0, th.b)(this, FD)[FD] = null, (0, th.b)(this, Uv)[Uv](), (0, th. … [truncated]
```

#### 921. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9278` → after: `L9424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9424) · [Before (L9278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9278)

```diff
-     var QI = aD(55094);
+     var iv = aU(55280);
```

#### 922. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9280` → after: `L9426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9426) · [Before (L9280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9280)

```diff
-       ["skyblock", () => aD.e(70).then((() => aD(66253)))]
+       ["skyblock", () => aU.e(70).then((() => aU(66641)))]
```

#### 923. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9286-L9287` → after: `L9432-L9433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9432-L9433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9432-L9433) · [Before (L9286-L9287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9286-L9287)

```diff
-         const ED = (0, QI.e)(DD);
-         if (!ED) throw new Error(`${DD}'s replay hook module registered no hook`);
+         const pU = (0, iv.d)(UU);
+         if (!pU) throw new Error(`${UU}'s replay hook module registered no hook`);
```

#### 924. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9441` → after: `L9587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9587) · [Before (L9441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9441)

```diff
-         return null !== (0, qn.c)(this, RI)[RI] && null === (0, qn.c)(this, fI)[fI]
+         return null !== (0, th.b)(this, Jv)[Jv] && null === (0, th.b)(this, Ov)[Ov]
```

#### 925. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9445-L9446` → after: `L9591-L9592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9591-L9592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9591-L9592) · [Before (L9445-L9446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9445-L9446)

```diff
-         if ((0, qn.c)(this, oI)[oI]) return jD.Ad.ModuleTrap;
-         let cD = (0, qn.c)(this, JI)[JI];
+         if ((0, th.b)(this, kv)[kv]) return VU.Fd.ModuleTrap;
+         let EU = (0, th.b)(this, tv)[tv];
```

#### 926. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9448-L9449` → after: `L9594-L9595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9594-L9595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9594-L9595) · [Before (L9448-L9449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9448-L9449)

```diff
-           const DD = (0, qn.c)(this, LI)[LI];
-           (0, qn.c)(this, xI)[xI]++;
+           const UU = (0, th.b)(this, ov)[ov];
+           (0, th.b)(this, gv)[gv]++;
```

#### 927. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9453` → after: `L9599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9599) · [Before (L9453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9453)

```diff
-             return (0, qn.c)(this, xI)[xI]--, DD !== (0, qn.c)(this, LI)[LI] ? "stopped" : (0, qn.c)(this, pI)[pI](kD, ED)
+             return (0, th.b)(this, gv)[gv]--, UU !== (0, th.b)(this, ov)[ov] ? "stopped" : (0, th.b)(this, cA)[cA](XU, pU)
```

#### 928. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9455-L9460` → after: `L9601-L9606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9601-L9606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9601-L9606) · [Before (L9455-L9460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9455-L9460)

```diff
-           if ((0, qn.c)(this, xI)[xI]--, DD !== (0, qn.c)(this, LI)[LI]) return (0, qn.c)(this, JI)[JI] || 0 !== (0, qn.c)(this, xI)[xI] || (0, qn.c)(this, oI)[oI] || this.deps.unload(), "stopped";
-           if ((0, qn.c)(this, oI)[oI]) return jD.Ad.ModuleTrap;
-           const aD = cD.o_(),
-             mD = this.deps.core.L_();
-           if (aD !== mD) return (0, qn.c)(this, pI)[pI](new Error(`replay port version ${aD}, the core's ${mD}`), ED);
-           (0, qn.c)(this, JI)[JI] = cD
+           if ((0, th.b)(this, gv)[gv]--, UU !== (0, th.b)(this, ov)[ov]) return (0, th.b)(this, tv)[tv] || 0 !== (0, th.b)(this, gv)[gv] || (0, th.b)(this, kv)[kv] || this.deps.unload(), "stopped";
+           if ((0, th.b)(this, kv)[kv]) return VU.Fd.ModuleTrap;
+           const aU = EU.p_(),
+             cU = this.deps.core.E_();
+           if (aU !== cU) return (0, th.b)(this, cA)[cA](new Error(`replay port version ${aU}, the core's ${cU}`), pU);
+           (0, th.b)(this, tv)[tv] = EU
```

#### 929. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9462` → after: `L9608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9608) · [Before (L9462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9462)

```diff
-         if (!(0, qn.c)(this, RI)[RI]) {
+         if (!(0, th.b)(this, Jv)[Jv]) {
```

#### 930. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9464-L9466` → after: `L9610-L9612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9610-L9612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9610-L9612) · [Before (L9464-L9466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9464-L9466)

```diff
-           if (!(0, qn.c)(this, dI)[dI]((() => {
-               (0, qn.c)(this, RI)[RI] = new DD.VED, (0, qn.c)(this, XI)[XI] = DD.eED()
-             }))) return jD.Ad.ModuleTrap
+           if (!(0, th.b)(this, sA)[sA]((() => {
+               (0, th.b)(this, Jv)[Jv] = new UU.eUU, (0, th.b)(this, yv)[yv] = UU.QUU()
+             }))) return VU.Fd.ModuleTrap
```

#### 931. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9469-L9470` → after: `L9615-L9616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9615-L9616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9615-L9616) · [Before (L9469-L9470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9469-L9470)

```diff
-         return (0, qn.c)(this, OI)[OI](((ED, cD) => {
-           null !== (0, qn.c)(this, fI)[fI] && ED.step(0, 0);
+         return (0, th.b)(this, HA)[HA](((pU, EU) => {
+           null !== (0, th.b)(this, Ov)[Ov] && pU.step(0, 0);
```

#### 932. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9472-L9473` → after: `L9618-L9619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9618-L9619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9618-L9619) · [Before (L9472-L9473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9472-L9473)

```diff
-           0 !== kD && (new Uint8Array(cD.buffer, kD, DD.length).set(DD), ED.open(), null !== aD && ED.bED(aD), (0, qn.c)(this, zI)[zI] = (0, qn.c)(this, iI)[iI], (0, qn.c)(this, fI)[fI] = null, (0, qn.c)(this, lI)[lI]++, mD = !0)
-         })) ? mD ? "opening" : jD.Ad.TooLarge : jD.Ad.ModuleTrap
+           0 !== XU && (new Uint8Array(EU.buffer, XU, UU.length).set(UU), pU.open(), null !== aU && pU.tUU(aU), (0, th.b)(this, wv)[wv] = (0, th.b)(this, mv)[mv], (0, th.b)(this, Ov)[Ov] = null, (0, th.b)(this, UA)[UA]++, cU = !0)
+         })) ? cU ? "opening" : VU.Fd.TooLarge : VU.Fd.ModuleTrap
```

#### 933. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9476-L9478` → after: `L9622-L9624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9622-L9624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9622-L9624) · [Before (L9476-L9478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9476-L9478)

```diff
-         const ED = (0, qn.c)(this, RI)[RI],
-           aD = (0, qn.c)(this, XI)[XI];
-         if (!ED || !aD || null !== (0, qn.c)(this, fI)[fI]) return;
+         const pU = (0, th.b)(this, Jv)[Jv],
+           aU = (0, th.b)(this, yv)[yv];
+         if (!pU || !aU || null !== (0, th.b)(this, Ov)[Ov]) return;
```

#### 934. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9481` → after: `L9627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9627) · [Before (L9481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9481)

```diff
-         } = this.deps, mD = cD.J_(DD);
+         } = this.deps, cU = EU.I3(UU);
```

#### 935. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9486` → after: `L9632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9632) · [Before (L9486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9486)

```diff
-           TD = ED.step(kD, mD - kD), vD = ED.CED()
+           dU = pU.step(XU, cU - XU), HU = pU.SUU()
```

#### 936. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9488` → after: `L9634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9634) · [Before (L9488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9488)

```diff
-           return void(0, qn.c)(this, Du)[Du](sD)
+           return void(0, th.b)(this, hA)[hA](hU)
```

#### 937. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9490` → after: `L9636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9636) · [Before (L9490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9490)

```diff
-         const nD = cD.M_(1, TD);
+         const sU = EU.I6(1, dU);
```

#### 938. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9492` → after: `L9638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9638) · [Before (L9492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9492)

```diff
-           const DD = (0, qn.c)(this, OI)[OI]((DD => {
+           const UU = (0, th.b)(this, HA)[HA]((UU => {
```

#### 939. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9496` → after: `L9642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9642) · [Before (L9496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9496)

```diff
-           return (0, qn.c)(this, gI)[gI] ? (0, qn.c)(this, fI)[fI] = "drop" : (0, qn.c)(this, UI)[UI](), void cD.B_(jD.Ad.Port)
+           return (0, th.b)(this, XA)[XA] ? (0, th.b)(this, Ov)[Ov] = "drop" : (0, th.b)(this, EA)[EA](), void EU.K3(VU.Fd.Port)
```

#### 940. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9501-L9502` → after: `L9647-L9648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9647-L9648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9647-L9648) · [Before (L9501-L9502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9501-L9502)

```diff
-         (0, qn.c)(this, ZI)[ZI]((ED => {
-           ED.bED(DD)
+         (0, th.b)(this, dA)[dA]((pU => {
+           pU.tUU(UU)
```

#### 941. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9506` → after: `L9652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9652) · [Before (L9506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9506)

```diff
-         (0, qn.c)(this, ZI)[ZI]((DD => {
+         (0, th.b)(this, dA)[dA]((UU => {
```

#### 942. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9511` → after: `L9657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9657) · [Before (L9511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9511)

```diff
-         (0, qn.c)(this, ZI)[ZI]((DD => {
+         (0, th.b)(this, dA)[dA]((UU => {
```

#### 943. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9517` → after: `L9663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9663) · [Before (L9517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9517)

```diff
-         (0, qn.c)(this, ZI)[ZI]((aD => {
+         (0, th.b)(this, dA)[dA]((aU => {
```

#### 944. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9522-L9523` → after: `L9668-L9669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9668-L9669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9668-L9669) · [Before (L9522-L9523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9522-L9523)

```diff
-         return (0, qn.c)(this, ZI)[ZI]((aD => {
-           aD.WED(DD, ED)
+         return (0, th.b)(this, dA)[dA]((aU => {
+           aU.JUU(UU, pU)
```

#### 945. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9527-L9528` → after: `L9673-L9674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9673-L9674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9673-L9674) · [Before (L9527-L9528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9527-L9528)

```diff
-         return (0, qn.c)(this, ZI)[ZI]((aD => {
-           aD.wED(DD[0], DD[1], DD[2], ED[0], ED[1], ED[2])
+         return (0, th.b)(this, dA)[dA]((aU => {
+           aU.yUU(UU[0], UU[1], UU[2], pU[0], pU[1], pU[2])
```

#### 946. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9532-L9533` → after: `L9678-L9679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9678-L9679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9678-L9679) · [Before (L9532-L9533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9532-L9533)

```diff
-         return (0, qn.c)(this, ZI)[ZI]((aD => {
-           aD.MED(DD, ED)
+         return (0, th.b)(this, dA)[dA]((aU => {
+           aU.kUU(UU, pU)
```

#### 947. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9537-L9538` → after: `L9683-L9684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9683-L9684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9683-L9684) · [Before (L9537-L9538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9537-L9538)

```diff
-         return (0, qn.c)(this, ZI)[ZI]((aD => {
-           aD.PED(DD, ED)
+         return (0, th.b)(this, dA)[dA]((aU => {
+           aU.oUU(UU, pU)
```

#### 948. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9542-L9543` → after: `L9688-L9689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9688-L9689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9688-L9689) · [Before (L9542-L9543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9542-L9543)

```diff
-         return (0, qn.c)(this, ZI)[ZI]((aD => {
-           aD.NED(DD, ED)
+         return (0, th.b)(this, dA)[dA]((aU => {
+           aU.gUU(UU, pU)
```

#### 949. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9547` → after: `L9693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9693) · [Before (L9547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9547)

```diff
-         return null === (0, qn.c)(this, iI)[iI] && (0, qn.c)(this, ZI)[ZI]((aD => {
+         return null === (0, th.b)(this, mv)[mv] && (0, th.b)(this, dA)[dA]((aU => {
```

#### 950. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9552-L9553` → after: `L9698-L9699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9698-L9699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9698-L9699) · [Before (L9552-L9553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9552-L9553)

```diff
-         const DD = (0, qn.c)(this, hI)[hI];
-         if ((0, qn.c)(this, hI)[hI] = null, null !== DD && DD !== (0, qn.c)(this, lI)[lI]) return null;
+         const UU = (0, th.b)(this, pA)[pA];
+         if ((0, th.b)(this, pA)[pA] = null, null !== UU && UU !== (0, th.b)(this, UA)[UA]) return null;
```

#### 951. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9556-L9557` → after: `L9702-L9703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9702-L9703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9702-L9703) · [Before (L9556-L9557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9556-L9557)

```diff
-         if ((0, qn.c)(this, OI)[OI](((DD, cD) => {
-             ED = DD.save(), 0 !== ED && (aD = new Uint8Array(cD.buffer, DD.GED(), DD.tED()).slice())
+         if ((0, th.b)(this, HA)[HA](((UU, EU) => {
+             pU = UU.save(), 0 !== pU && (aU = new Uint8Array(EU.buffer, UU.mUU(), UU.wUU()).slice())
```

#### 952. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9562` → after: `L9708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9708) · [Before (L9562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9562)

```diff
-           givenUp: () => (0, qn.c)(this, zI)[zI] === cD,
+           givenUp: () => (0, th.b)(this, wv)[wv] === EU,
```

#### 953. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9564` → after: `L9710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9710) · [Before (L9564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9564)

```diff
-             if ((0, qn.c)(this, iI)[iI] !== cD || !(0, qn.c)(this, gI)[gI]) return null;
+             if ((0, th.b)(this, mv)[mv] !== EU || !(0, th.b)(this, XA)[XA]) return null;
```

#### 954. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9566-L9568` → after: `L9712-L9714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9712-L9714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9712-L9714) · [Before (L9566-L9568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9566-L9568)

```diff
-             return (0, qn.c)(this, OI)[OI](((cD, mD) => {
-               const kD = cD.KED();
-               0 !== kD && DD >= 0 && ED >= 0 && DD + ED <= kD && (aD = new Uint8Array(mD.buffer, cD.QED() + DD, ED))
+             return (0, th.b)(this, HA)[HA](((EU, cU) => {
+               const XU = EU.OUU();
+               0 !== XU && UU >= 0 && pU >= 0 && UU + pU <= XU && (aU = new Uint8Array(cU.buffer, EU.UpU() + UU, pU))
```

#### 955. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9572-L9574` → after: `L9718-L9720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9718-L9720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9718-L9720) · [Before (L9572-L9574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9572-L9574)

```diff
-             if ((0, qn.c)(this, iI)[iI] !== cD) return;
-             (0, qn.c)(this, iI)[iI] = null, (0, qn.c)(this, zI)[zI] = null, (0, qn.c)(this, OI)[OI]((DD => {
-               DD.rED()
+             if ((0, th.b)(this, mv)[mv] !== EU) return;
+             (0, th.b)(this, mv)[mv] = null, (0, th.b)(this, wv)[wv] = null, (0, th.b)(this, HA)[HA]((UU => {
+               UU.ppU()
```

#### 956. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9576-L9577` → after: `L9722-L9723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9722-L9723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9722-L9723) · [Before (L9576-L9577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9576-L9577)

```diff
-             const DD = (0, qn.c)(this, fI)[fI];
-             (0, qn.c)(this, fI)[fI] = null, "unload" === DD ? (0, qn.c)(this, YI)[YI]() : "drop" === DD && (0, qn.c)(this, UI)[UI]()
+             const UU = (0, th.b)(this, Ov)[Ov];
+             (0, th.b)(this, Ov)[Ov] = null, "unload" === UU ? (0, th.b)(this, aA)[aA]() : "drop" === UU && (0, th.b)(this, EA)[EA]()
```

#### 957. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9580` → after: `L9726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9726) · [Before (L9580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9580)

```diff
-         return (0, qn.c)(this, iI)[iI] = cD, cD
+         return (0, th.b)(this, mv)[mv] = EU, EU
```

#### 958. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9583` → after: `L9729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9729) · [Before (L9583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9583)

```diff
-         (0, qn.c)(this, hI)[hI] = (0, qn.c)(this, lI)[lI]
+         (0, th.b)(this, pA)[pA] = (0, th.b)(this, UA)[UA]
```

#### 959. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9586-L9587` → after: `L9732-L9733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9732-L9733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9732-L9733) · [Before (L9586-L9587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9586-L9587)

```diff
-         (0, qn.c)(this, ZI)[ZI]((ED => {
-           ED.qED(DD)
+         (0, th.b)(this, dA)[dA]((pU => {
+           pU.apU(UU)
```

#### 960. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9591-L9592` → after: `L9737-L9738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9737-L9738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9737-L9738) · [Before (L9591-L9592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9591-L9592)

```diff
-         (0, qn.c)(this, ZI)[ZI]((ED => {
-           ED.JED(DD)
+         (0, th.b)(this, dA)[dA]((pU => {
+           pU.EpU(UU)
```

#### 961. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9596` → after: `L9742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9742) · [Before (L9596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9596)

```diff
-         (0, qn.c)(this, ZI)[ZI]((DD => {
+         (0, th.b)(this, dA)[dA]((UU => {
```

#### 962. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9601` → after: `L9747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9747) · [Before (L9601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9601)

```diff
-         (0, qn.c)(this, LI)[LI]++, (0, qn.c)(this, gI)[gI] && ((0, qn.c)(this, OI)[OI]((DD => {
+         (0, th.b)(this, ov)[ov]++, (0, th.b)(this, XA)[XA] && ((0, th.b)(this, HA)[HA]((UU => {
```

#### 963. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9603` → after: `L9749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9749) · [Before (L9603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9603)

```diff
-         })), (0, qn.c)(this, RI)[RI]) ? (0, qn.c)(this, fI)[fI] = "unload" : (0, qn.c)(this, YI)[YI]()
+         })), (0, th.b)(this, Jv)[Jv]) ? (0, th.b)(this, Ov)[Ov] = "unload" : (0, th.b)(this, aA)[aA]()
```

#### 964. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9608` → after: `L9754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9754) · [Before (L9608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9608)

```diff
-       (0, qn.c)(this, UI)[UI](), (0, qn.c)(this, oI)[oI] || ((0, qn.c)(this, JI)[JI] = null, this.deps.unload())
+       (0, th.b)(this, EA)[EA](), (0, th.b)(this, kv)[kv] || ((0, th.b)(this, tv)[tv] = null, this.deps.unload())
```

#### 965. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9612` → after: `L9758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9758) · [Before (L9612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9612)

```diff
-       (0, qn.c)(this, OI)[OI]((DD => {
+       (0, th.b)(this, HA)[HA]((UU => {
```

#### 966. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9614` → after: `L9760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9760) · [Before (L9614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9614)

```diff
-       })), (0, qn.c)(this, RI)[RI] = null, (0, qn.c)(this, XI)[XI] = null
+       })), (0, th.b)(this, Jv)[Jv] = null, (0, th.b)(this, yv)[yv] = null
```

#### 967. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9619` → after: `L9765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9765) · [Before (L9619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9619)

```diff
-       }) ? "reloading" : jD.Ad.ModuleLoad
+       }) ? "reloading" : VU.Fd.ModuleLoad
```

#### 968. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9623` → after: `L9769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9769) · [Before (L9623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9623)

```diff
-       return null !== (0, qn.c)(this, iI)[iI] && (0, qn.c)(this, zI)[zI] !== (0, qn.c)(this, iI)[iI]
+       return null !== (0, th.b)(this, mv)[mv] && (0, th.b)(this, wv)[wv] !== (0, th.b)(this, mv)[mv]
```

#### 969. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9627` → after: `L9773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9773) · [Before (L9627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9627)

```diff
-       return null === (0, qn.c)(this, fI)[fI] && (0, qn.c)(this, OI)[OI](DD)
+       return null === (0, th.b)(this, Ov)[Ov] && (0, th.b)(this, HA)[HA](UU)
```

#### 970. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9631-L9633` → after: `L9777-L9779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9777-L9779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9777-L9779) · [Before (L9631-L9633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9631-L9633)

```diff
-       const ED = (0, qn.c)(this, RI)[RI],
-         aD = (0, qn.c)(this, XI)[XI];
-       return !(!ED || !aD) && (0, qn.c)(this, dI)[dI]((() => {
+       const pU = (0, th.b)(this, Jv)[Jv],
+         aU = (0, th.b)(this, yv)[yv];
+       return !(!pU || !aU) && (0, th.b)(this, sA)[sA]((() => {
```

#### 971. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9639` → after: `L9785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9785) · [Before (L9639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9639)

```diff
-       if ((0, qn.c)(this, oI)[oI]) return !1;
+       if ((0, th.b)(this, kv)[kv]) return !1;
```

#### 972. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9643` → after: `L9789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9789) · [Before (L9643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9643)

```diff
-         return (0, qn.c)(this, Du)[Du](ED), !1
+         return (0, th.b)(this, hA)[hA](pU), !1
```

#### 973. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9649` → after: `L9795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9795) · [Before (L9649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9649)

```diff
-       (0, qn.c)(this, oI)[oI] = !0, (0, qn.c)(this, RI)[RI] = null, (0, qn.c)(this, XI)[XI] = null, (0, qn.c)(this, JI)[JI] = null, this.deps.crash(this.deps.markTrapped(DD)), this.deps.core.B_(jD.Ad.ModuleTrap)
+       (0, th.b)(this, kv)[kv] = !0, (0, th.b)(this, Jv)[Jv] = null, (0, th.b)(this, yv)[yv] = null, (0, th.b)(this, tv)[tv] = null, this.deps.crash(this.deps.markTrapped(UU)), this.deps.core.K3(VU.Fd.ModuleTrap)
```

#### 974. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9651-L9652` → after: `L9797-L9798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9797-L9798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9797-L9798) · [Before (L9651-L9652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9651-L9652)

```diff
-     var Iu = aD(10294),
-       uu = aD(45190);
+     var rA = aU(10368),
+       TA = aU(45350);
```

#### 975. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9663` → after: `L9824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9824) · [Before (L9663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9663)

```diff
-         case jD.Jd.FlyingText: {
+         case VU.Ld.FlyingText: {
```

#### 976. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9668` → after: `L9829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9829) · [Before (L9668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9668)

```diff
-             return void console.warn(`${yu} a replay's flying text isn't JSON`, sD)
+             return void console.warn(`${fA} a replay's flying text isn't JSON`, hU)
```

#### 977. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9670` → after: `L9831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9831) · [Before (L9670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9670)

```diff
-           nD.l.Ou("forceFlyingMiddleMessage", {
+           sU.n.Ov("forceFlyingMiddleMessage", {
```

#### 978. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9672` → after: `L9833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9833) · [Before (L9672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9672)

```diff
-             Ka: DD.Ka,
+             Xp: UU.Xp,
```

#### 979. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9674` → after: `L9835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9835) · [Before (L9674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9674)

```diff
-             Ha: DD.Ha
+             dp: UU.dp
```

#### 980. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9678` → after: `L9839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9839) · [Before (L9678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9678)

```diff
-         case jD.Jd.PlayerKilled:
+         case VU.Ld.PlayerKilled:
```

#### 981. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9682` → after: `L9843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9843) · [Before (L9682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9682)

```diff
-               deadEId: null !== (ED = Cu(DD.dead)) && void 0 !== ED ? ED : "",
+               deadEId: null !== (pU = lA(UU.dead)) && void 0 !== pU ? pU : "",
```

#### 982. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9684` → after: `L9845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9845) · [Before (L9684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9684)

```diff
-               withItem: null !== (aD = DD.withItem) && void 0 !== aD ? aD : "",
+               withItem: null !== (aU = UU.withItem) && void 0 !== aU ? aU : "",
```

#### 983. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9689` → after: `L9850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9850) · [Before (L9689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9689)

```diff
-         case jD.Jd.Killfeed:
+         case VU.Ld.Killfeed:
```

#### 984. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9695-L9696` → after: `L9856-L9857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9856-L9857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9856-L9857) · [Before (L9695-L9696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9695-L9696)

```diff
-                 name: null !== (cD = DD.killerName) && void 0 !== cD ? cD : void 0,
-                 colour: null !== (mD = DD.killerColour) && void 0 !== mD ? mD : void 0
+                 name: null !== (EU = UU.killerName) && void 0 !== EU ? EU : void 0,
+                 colour: null !== (cU = UU.killerColour) && void 0 !== cU ? cU : void 0
```

#### 985. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9700-L9701` → after: `L9861-L9862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9861-L9862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9861-L9862) · [Before (L9700-L9701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9700-L9701)

```diff
-                 name: null !== (kD = DD.victimName) && void 0 !== kD ? kD : void 0,
-                 colour: null !== (TD = DD.victimColour) && void 0 !== TD ? TD : void 0
+                 name: null !== (XU = UU.victimName) && void 0 !== XU ? XU : void 0,
+                 colour: null !== (dU = UU.victimColour) && void 0 !== dU ? dU : void 0
```

#### 986. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9703` → after: `L9864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9864) · [Before (L9703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9703)

```diff
-               withItem: null !== (vD = DD.withItem) && void 0 !== vD ? vD : ""
+               withItem: null !== (HU = UU.withItem) && void 0 !== HU ? HU : ""
```

#### 987. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9713` → after: `L9874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9874) · [Before (L9713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9713)

```diff
-       return Number.isInteger(ED) && ED > nn && ED <= 2147483647 ? ED : null
+       return Number.isInteger(pU) && pU > nh && pU <= 2147483647 ? pU : null
```

#### 988. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9725` → after: `L9886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9886) · [Before (L9725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9725)

```diff
-       const ED = (0, en.j)(IT.bd.PlayerKilled, (ED => {
+       const pU = (0, Ih.p)(ed.Tc.PlayerKilled, (pU => {
```

#### 989. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9727-L9728` → after: `L9888-L9889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9888-L9889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9888-L9889) · [Before (L9727-L9728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9727-L9728)

```diff
-           const mD = (0, Vn.j)(ED);
-           if (!(0, Vn.d)(mD)) return;
+           const cU = (0, Ph.h)(pU);
+           if (!(0, Ph.e)(cU)) return;
```

#### 990. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9735` → after: `L9896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9896) · [Before (L9735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9735)

```diff
-           DD.recordPlayerKilled(null !== (aD = Vu(kD)) && void 0 !== aD ? aD : nn, null !== (cD = Vu(TD)) && void 0 !== cD ? cD : nn, "number" === typeof nD ? nD : 0, "string" === typeof vD ? vD : "")
+           UU.recordPlayerKilled(null !== (aU = PA(XU)) && void 0 !== aU ? aU : nh, null !== (EU = PA(dU)) && void 0 !== EU ? EU : nh, "number" === typeof sU ? sU : 0, "string" === typeof HU ? HU : "")
```

#### 991. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9737-L9739` → after: `L9898-L9900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9898-L9900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9898-L9900) · [Before (L9737-L9739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9737-L9739)

```diff
-         aD = (0, en.j)(IT.bd.CustomKillfeed, (ED => {
-           const aD = (0, Vn.j)(ED);
-           if (!(0, Vn.d)(aD) || !(0, Vn.d)(aD.killer) || !(0, Vn.d)(aD.victim)) return;
+         aU = (0, Ih.p)(ed.Tc.CustomKillfeed, (pU => {
+           const aU = (0, Ph.h)(pU);
+           if (!(0, Ph.e)(aU) || !(0, Ph.e)(aU.killer) || !(0, Ph.e)(aU.victim)) return;
```

#### 992. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9745` → after: `L9906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9906) · [Before (L9745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9745)

```diff
-           DD.recordKillfeed(eu(cD), eu(mD), "string" === typeof kD ? kD : null)
+           UU.recordKillfeed(IA(EU), IA(cU), "string" === typeof XU ? XU : null)
```

#### 993. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9757-L9759` → after: `L9934-L9937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9934-L9937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9934-L9937) · [Before (L9757-L9759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9757-L9759)

```diff
-           clipDurationSeconds: cD
-         } = lc.d.get("clientEscMenuOptions"), mD = `${aD}:${cD}`;
-         mD !== ED && (ED = mD, DD.recorder.setPrefs(aD, cD))
+           clipDurationSeconds: cU,
+           includeReplayChat: XU
+         } = Hc.e.get("clientEscMenuOptions"), dU = `${aU}:${EU}:${cU}`;
+         dU !== pU && (pU = dU, UU.recorder.setReplayMode(aU), UU.recorder.setPrefs(EU, cU)), UU.recorder.setIncludeChat(XU)
```

#### 994. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9761` → after: `L9939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9939) · [Before (L9761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9761)

```diff
-       return aD(), (0, nD.m)("appManagerUpdated|clientEscMenuOptions", aD)
+       return aU(), (0, sU.o)("appManagerUpdated|clientEscMenuOptions", aU)
```

#### 995. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9777` → after: `L9959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9959) · [Before (L9777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9777)

```diff
-         return DD.isStopped ? aD : ED(...arguments)
+         return UU.isStopped ? aU : pU(...arguments)
```

#### 996. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9789` → after: `L9971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9971) · [Before (L9789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9789)

```diff
-       return aD.e(92).then((() => aD(66231)))
+       return aU.e(92).then((() => aU(66617)))
```

#### 997. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9793` → after: `L9975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9975) · [Before (L9793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9793)

```diff
-       (0, Zv.i)({
+       (0, ys.g)({
```

#### 998. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9805` → after: `L9987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9987) · [Before (L9805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9805)

```diff
-         } = DD, kD = () => DD.memory().buffer, vD = () => ED.isStopped ? null : ED.rings.cmd, nD = Gu(ED, ((DD, ED) => mD.M_(DD, ED)), 0), sD = () => mD.L_();
+         } = UU, XU = () => UU.memory().buffer, HU = () => pU.isStopped ? null : pU.rings.cmd, sU = SA(pU, ((UU, pU) => cU.I6(UU, pU)), 0), hU = () => cU.E_();
```

#### 999. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9809-L9813` → after: `L9991-L9995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9991-L9995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9991-L9995) · [Before (L9809-L9813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9809-L9813)

```diff
-             J_: Gu(ED, (DD => mD.J_(DD)), -1),
-             M_: nD,
-             L_: sD,
-             B_: Gu(ED, (DD => {
-               mD.B_(DD)
+             I3: SA(pU, (UU => cU.I3(UU)), -1),
+             I6: sU,
+             E_: hU,
+             K3: SA(pU, (UU => {
+               cU.K3(UU)
```

#### 1000. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9817` → after: `L9999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9999) · [Before (L9817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9817)

```diff
-           load: async () => (ID = await aD.e(93).then((() => aD(66245))), ID.loadReplayModule()),
+           load: async () => (DU = await aU.e(93).then((() => aU(66629))), DU.loadReplayModule()),
```

#### 1001. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9831` → after: `L10013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10013) · [Before (L9831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9831)

```diff
-           return null !== (DD = null === (ED = uD) || void 0 === ED ? void 0 : ED.recorderMemoryBytes()) && void 0 !== DD ? DD : 0
+           return null !== (UU = null === (pU = vU) || void 0 === pU ? void 0 : pU.recorderMemoryBytes()) && void 0 !== UU ? UU : 0
```

#### 1002. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9835-L9838` → after: `L10017-L10020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10017-L10020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10017-L10020) · [Before (L9835-L9838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9835-L9838)

```diff
-             P_: Gu(ED, (DD => mD.P_(DD)), 0),
-             N_: Gu(ED, (DD => mD.N_(DD)), 0),
-             M_: nD,
-             L_: sD
+             u6: SA(pU, (UU => cU.u6(UU)), 0),
+             w6: SA(pU, (UU => cU.w6(UU)), 0),
+             I6: sU,
+             E_: hU
```

#### 1003. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9848` → after: `L10030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10030) · [Before (L9848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9848)

```diff
-               console.warn(`${ju} the recorder module didn't prefetch, so a save loads it:`, DD)
+               console.warn(`${FA} the recorder module didn't prefetch, so a save loads it:`, UU)
```

#### 1004. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9862` → after: `L10044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10044) · [Before (L9862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9862)

```diff
-           loadsAhead: () => !Mu(DD.options) && (0, Dn.c)(),
+           loadsAhead: () => !uA(UU.options) && (0, gs.d)(),
```

#### 1005. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9864` → after: `L10046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10046) · [Before (L9864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9864)

```diff
-             (0, Uv.T)({
+             (0, es.U)({
```

#### 1006. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9885-L9887` → after: `L10067-L10069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10067-L10069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10067-L10069) · [Before (L9885-L9887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9885-L9887)

```diff
-             EDD: Gu(ED, (DD => mD.EDD(DD)), 0),
-             r_: Gu(ED, (() => {
-               mD.r_()
+             Y_: SA(pU, (UU => cU.Y_(UU)), 0),
+             I9: SA(pU, (() => {
+               cU.I9()
```

#### 1007. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9889-L9890` → after: `L10071-L10072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10071-L10072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10071-L10072) · [Before (L9889-L9890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9889-L9890)

```diff
-             RC: Gu(ED, (() => mD.RC()), 0),
-             R_: Gu(ED, (() => mD.R_()), 0)
+             zM: SA(pU, (() => cU.zM()), 0),
+             U_: SA(pU, (() => cU.U_()), 0)
```

#### 1008. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9903` → after: `L10085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10085) · [Before (L9903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9903)

```diff
-             console.warn(`${ju} the recorded game's replay hooks:`, DD)
+             console.warn(`${FA} the recorded game's replay hooks:`, UU)
```

#### 1009. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9909-L9911` → after: `L10091-L10093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10091-L10093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10091-L10093) · [Before (L9909-L9911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9909-L9911)

```diff
-             const ED = (0, En.g)(jD.recorder.current, this.recorder.busy, yD()),
-               aD = null !== (DD = null === ED || void 0 === ED ? void 0 : ED.recState) && void 0 !== DD ? DD : null;
-             aD !== CD && (CD = aD, (0, dv.Z)())
+             const pU = (0, ms.c)(VU.recorder.current, this.recorder.busy, AU()),
+               aU = null !== (UU = null === pU || void 0 === pU ? void 0 : pU.recState) && void 0 !== UU ? UU : null;
+             aU !== MU && (MU = aU, (0, os.X)())
```

#### 1010. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9919` → after: `L10101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10101) · [Before (L9919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9919)

```diff
-             notify: Zv.i,
+             notify: ys.g,
```

#### 1011. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9922` → after: `L10104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10104) · [Before (L9922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9922)

```diff
-               null === (DD = (0, En.m)()) || void 0 === DD || DD.recorderChanged(), FD()
+               null === (UU = (0, ms.f)()) || void 0 === UU || UU.recorderChanged(), KU()
```

#### 1012. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9926` → after: `L10108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10108) · [Before (L9926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9926)

```diff
-               null === (DD = (0, En.m)()) || void 0 === DD || DD.viewerChanged()
+               null === (UU = (0, ms.f)()) || void 0 === UU || UU.viewerChanged()
```

#### 1013. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9929-L9942` → after: `L10111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10111) · [Before (L9929-L9942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9929-L9942)

```diff
-               ! function(DD, ED) {
-                 var aD, cD;
-                 const mD = IT.gc[ED.key];
-                 if (void 0 === mD) return;
-                 let kD = null !== (aD = ED.value) && void 0 !== aD ? aD : JSON.parse(JSON.stringify(null !== (cD = Iu.b[mD]) && void 0 !== cD ? cD : null));
-                 if (null !== ED.value && ED.key < IT.Gc.Environment && "string" === typeof kD) try {
-                   kD = JSON.parse(kD)
-                 } catch (TD) {
-                   return void console.warn(`${yu} a replay's ${mD} isn't JSON`, TD)
-                 }
-                 DD.applyNewClientOptions({
-                   [mD]: kD
-                 })
-               }(DD.options, ED)
+               WA(UU.options, pU)
```

#### 1014. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9946` → after: `L10115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10115) · [Before (L9946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9946)

```diff
-               this.entityHooks.opened((0, TD.Gb)(ED)), DD.replayShaderPack(ED)
+               this.entityHooks.opened((0, dU.Mb)(pU)), UU.replayShaderPack(pU)
```

#### 1015. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9950` → after: `L10119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10119) · [Before (L9950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9950)

```diff
-               return null !== (DD = null === (aD = ED.lastHeader) || void 0 === aD ? void 0 : aD.renderPending) && void 0 !== DD ? DD : 0
+               return null !== (UU = null === (aU = pU.lastHeader) || void 0 === aU ? void 0 : aU.renderPending) && void 0 !== UU ? UU : 0
```

#### 1016. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9954` → after: `L10123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10123) · [Before (L9954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9954)

```diff
-               (0, pv.o)(DD)
+               (0, Qs.j)(UU)
```

#### 1017. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9956` → after: `L10125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10125) · [Before (L9956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9956)

```diff
-             canDownload: pv.k
+             canDownload: Qs.h
```

#### 1018. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9958` → after: `L10127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10127) · [Before (L9958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9958)

```diff
-         this.runtime = jD, cD.replay = jD.sink, (0, En.z)(jD, {
+         this.runtime = VU, EU.replay = VU.sink, (0, ms.x)(VU, {
```

#### 1019. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9971-L9984` → after: `L10140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10140) · [Before (L9971-L9984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9971-L9984)

```diff
-         this.freecam = VD, (0, En.y)(VD), this.recordedOptions = function(DD, ED) {
-           const aD = IT.gc,
-             cD = aD.map(((aD, cD) => ED.subscribe(aD, (ED => {
-               DD.setOption(cD, ED)
-             }))));
-           return {
-             sendAll() {
-               DD.setAllOptions(aD.map((DD => ED.get(DD))))
-             },
-             stop() {
-               for (const DD of cD) DD()
-             }
-           }
-         }(jD.recorder, DD.options), this.stops = [(0, wT.n)((DD => {
+         this.freecam = bU, (0, ms.t)(bU), this.recordedOptions = xA(VU.recorder, UU.options), this.stops = [(0, XH.q)((UU => {
```

#### 1020. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9991` → after: `L10147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10147) · [Before (L9991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9991)

```diff
-         })), (0, wT.E)(((DD, ED) => {
+         })), (0, XH.F)(((UU, pU) => {
```

#### 1021. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10010` → after: `L10166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10166) · [Before (L10010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10010)

```diff
-         }, bu(jD.recorder), (0, bn.h)((DD => {
+         }, ZA(VU.recorder), (0, Zh.i)((UU => {
```

#### 1022. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10016` → after: `L10172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10172) · [Before (L10016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10016)

```diff
-           aD && (null === (cD = (0, En.m)()) || void 0 === cD || cD.keyDown(ED))
+           aU && (null === (EU = (0, ms.f)()) || void 0 === EU || EU.keyDown(pU))
```

#### 1023. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10020` → after: `L10176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10176) · [Before (L10020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10020)

```diff
-           return !0 === (null === DD || void 0 === DD ? void 0 : DD.isOpen) ? DD : null
+           return !0 === (null === UU || void 0 === UU ? void 0 : UU.isOpen) ? UU : null
```

#### 1024. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10022` → after: `L10178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10178) · [Before (L10022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10022)

```diff
-         (0, gv.h)({
+         (0, ts.d)({
```

#### 1025. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10026` → after: `L10182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10182) · [Before (L10026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10026)

```diff
-             return null !== (DD = null === (ED = wD()) || void 0 === ED ? void 0 : ED.id) && void 0 !== DD ? DD : null
+             return null !== (UU = null === (pU = fU()) || void 0 === pU ? void 0 : pU.id) && void 0 !== UU ? UU : null
```

#### 1026. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10031` → after: `L10187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10187) · [Before (L10031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10031)

```diff
-             return null !== (DD = null === (ED = wD()) || void 0 === ED ? void 0 : ED.saveRefusal) && void 0 !== DD ? DD : null
+             return null !== (UU = null === (pU = fU()) || void 0 === pU ? void 0 : pU.saveRefusal) && void 0 !== UU ? UU : null
```

#### 1027. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10035` → after: `L10191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10191) · [Before (L10035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10035)

```diff
-             return null !== (DD = null === (ED = wD()) || void 0 === ED ? void 0 : ED.save()) && void 0 !== DD ? DD : Promise.resolve(null)
+             return null !== (UU = null === (pU = fU()) || void 0 === pU ? void 0 : pU.save()) && void 0 !== UU ? UU : Promise.resolve(null)
```

#### 1028. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10039` → after: `L10195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10195) · [Before (L10039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10039)

```diff
-             return null !== (DD = null === (ED = jD.currentViewer) || void 0 === ED ? void 0 : ED.fileHandle) && void 0 !== DD ? DD : null
+             return null !== (UU = null === (pU = VU.currentViewer) || void 0 === pU ? void 0 : pU.fileHandle) && void 0 !== UU ? UU : null
```

#### 1029. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10049` → after: `L10205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10205) · [Before (L10049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10049)

```diff
-           if (DD.phase === jD.S.Activated) {
+           if (UU.phase === VU.X.Activated) {
```

#### 1030. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10053` → after: `L10209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10209) · [Before (L10053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10053)

```diff
-               lobbyType: (0, rD.n)(ED.lobbyName),
+               lobbyType: (0, zU.k)(pU.lobbyName),
```

#### 1031. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10057` → after: `L10213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10213) · [Before (L10057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10057)

```diff
-           } else DD.phase !== jD.S.Left && DD.phase !== jD.S.Closed || DD.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
+           } else UU.phase !== VU.X.Left && UU.phase !== VU.X.Closed || UU.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
```

#### 1032. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10063` → after: `L10219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10219) · [Before (L10063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10063)

```diff
-           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, En.r)() === this.runtime && (0, En.z)(null), (0, En.n)() === this.freecam && (0, En.y)(null), (0, gv.h)(tu), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
+           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, ms.o)() === this.runtime && (0, ms.x)(null), (0, ms.i)() === this.freecam && (0, ms.t)(null), (0, ts.d)(iA), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
```

#### 1033. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10075-L10078` → after: `L10231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10231) · [Before (L10075-L10078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10075-L10078)

```diff
-           mD = await async function(DD) {
-             const ED = await DD.loadViewer();
-             return ED.inPlayback || (0, wT.I)().leaveGame(null), ED
-           }(this.runtime)
+           cU = await GA(this.runtime)
```

#### 1034. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10080` → after: `L10233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10233) · [Before (L10080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10080)

```diff
-           throw console.warn(`${ju} the replay viewer didn't load`, kD), new Error(Zv.b.viewerLoadFailed.text)
+           throw console.warn(`${FA} the replay viewer didn't load`, XU), new Error(ys.b.viewerLoadFailed.text)
```

#### 1035. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10083` → after: `L10236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10236) · [Before (L10083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10083)

```diff
-         await mD.open(DD, ED), (0, Uv.U)(performance.now() - cD)
+         await cU.open(UU, pU), (0, es.Y)(performance.now() - EU)
```

#### 1036. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10086-L10091` → after: `L10239-L10244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10239-L10244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10239-L10244) · [Before (L10086-L10091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10086-L10091)

```diff
-     var ru = aD(42386),
-       qu = aD(42456),
-       Bu = aD(45070),
-       Ju = aD(45155),
-       Ru = aD(4148),
-       Xu = aD(45094);
+     var tA = aU(42588),
+       JA = aU(42668),
+       yA = aU(45206),
+       kA = aU(45311),
+       oA = aU(4233),
+       gA = aU(45241);
```

#### 1037. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10099` → after: `L10252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10252) · [Before (L10099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10099)

```diff
-         super(`sky image decode abandoned, unsettled after ${Bu.c} ms`), this.name = "SkyDecodeAbandoned"
+         super(`sky image decode abandoned, unsettled after ${yA.d} ms`), this.name = "SkyDecodeAbandoned"
```

#### 1038. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10131` → after: `L10284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10284) · [Before (L10131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10131)

```diff
-               mD = null !== (kD = this.running) && void 0 !== kD ? kD : this.started()
+               cU = null !== (XU = this.running) && void 0 !== XU ? XU : this.started()
```

#### 1039. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10161` → after: `L10314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10314) · [Before (L10161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10161)

```diff
-           const ED = null !== DD && void 0 !== DD ? DD : {},
+           const pU = null !== UU && void 0 !== UU ? UU : {},
```

#### 1040. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10181` → after: `L10334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10334) · [Before (L10181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10181)

```diff
-           for (const cD of aD) cD.reject(null !== DD && void 0 !== DD ? DD : new Error("the R8 texels worker stopped"));
+           for (const EU of aU) EU.reject(null !== UU && void 0 !== UU ? UU : new Error("the R8 texels worker stopped"));
```

#### 1041. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10186` → after: `L10339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10339) · [Before (L10186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10186)

```diff
-         takes: Bu.C,
+         takes: yA.H,
```

#### 1042. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10194` → after: `L10347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10347) · [Before (L10194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10194)

```diff
-           return (0, Bu.t)(ED, aD, cD)
+           return (0, yA.A)(pU, aU, EU)
```

#### 1043. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10201` → after: `L10368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10368) · [Before (L10201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10201)

```diff
-       !fu.has(aD) && fu.size < 4 && (fu.add(aD), console.warn(`skyTexels: ${DD} didn't decode to R8 texels; the stars load as bitmaps`, ED))
+       !an.has(aU) && an.size < 4 && (an.add(aU), console.warn(`skyTexels: ${UU} didn't decode to R8 texels; the stars load as bitmaps`, pU))
```

#### 1044. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10206` → after: `L10373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10373) · [Before (L10206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10206)

```diff
-         this.host = DD, this.sets = new Map, this.table = [], this.generation = 0, this.ZC = !1
+         this.host = UU, this.sets = new Map, this.table = [], this.generation = 0, this.gM = !1
```

#### 1045. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10209-L10217` → after: `L10376-L10377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10376-L10377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10376-L10377) · [Before (L10209-L10217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10209-L10217)

```diff
-         const ED = function(DD) {
-           if (DD.byteLength !== jD.Td) return null;
-           const ED = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
-           return {
-             want: ED.getUint16(0, !0),
-             release: ED.getUint16(2, !0)
-           }
-         }(DD);
-         ED && !this.ZC && (ED.release !== jD.Wd && this.release(ED.release), ED.want !== jD.Wd && this.want(ED.want))
+         const pU = sn(UU);
+         pU && !this.gM && (pU.release !== VU.Xd && this.release(pU.release), pU.want !== VU.Xd && this.want(pU.want))
```

#### 1046. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10220` → after: `L10380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10380) · [Before (L10220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10220)

```diff
-         if (!this.ZC) {
+         if (!this.gM) {
```

#### 1047. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10226-L10227` → after: `L10386-L10387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10386-L10387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10386-L10387) · [Before (L10226-L10227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10226-L10227)

```diff
-         if (this.ZC) return;
-         this.ZC = !0, this.generation++, this.table = [];
+         if (this.gM) return;
+         this.gM = !0, this.generation++, this.table = [];
```

#### 1048. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10233` → after: `L10393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10393) · [Before (L10233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10233)

```diff
-             this.host.JY(DD)
+             this.host.mG(UU)
```

#### 1049. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10250` → after: `L10410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10410) · [Before (L10250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10250)

```diff
-         if (!aD || 1 !== aD.urls.length && aD.urls.length !== IT.Wc.CubeFaces) return this.host.sendReady(gu(DD)), void this.host.onLoadFailed(DD, "", new Error(`no image set ${DD}`));
+         if (!aU || 1 !== aU.urls.length && aU.urls.length !== ed.Qc.CubeFaces) return this.host.sendReady(Dn(UU)), void this.host.onLoadFailed(UU, "", new Error(`no image set ${UU}`));
```

#### 1050. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10268` → after: `L10428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10428) · [Before (L10268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10268)

```diff
-           if (!nD || !aD.wanted) return this.ZC ? void this.releaseAfterDispose(vD.map(Uu)) : (this.releaseAll(vD.map(Uu)), void(nD && this.sets.delete(DD)));
+           if (!sU || !aU.wanted) return this.gM ? void this.releaseAfterDispose(HU.map(Hn)) : (this.releaseAll(HU.map(Hn)), void(sU && this.sets.delete(UU)));
```

#### 1051. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10275` → after: `L10435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10435) · [Before (L10275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10275)

```diff
-         const [mD] = cD, kD = [mD.width, mD.height], TD = cD.every((DD => DD.width === kD[0] && DD.height === kD[1])), vD = ED.urls.length === IT.Wc.CubeFaces;
+         const [cU] = EU, XU = [cU.width, cU.height], dU = EU.every((UU => UU.width === XU[0] && UU.height === XU[1])), HU = pU.urls.length === ed.Qc.CubeFaces;
```

#### 1052. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10278-L10279` → after: `L10438-L10439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10438-L10439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10438-L10439) · [Before (L10278-L10279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10278-L10279)

```diff
-           const aD = cD.map((DD => `${DD.width}x${DD.height}`));
-           return void this.host.onLoadFailed(DD, ED.urls[0], new Error(`set ${DD}'s images can't make its texture: ${aD.join(", ")}`))
+           const aU = EU.map((UU => `${UU.width}x${UU.height}`));
+           return void this.host.onLoadFailed(UU, pU.urls[0], new Error(`set ${UU}'s images can't make its texture: ${aU.join(", ")}`))
```

#### 1053. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10295` → after: `L10455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10455) · [Before (L10295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10295)

```diff
-         for (const ED of DD) this.host.JY(ED)
+         for (const pU of UU) this.host.mG(pU)
```

#### 1054. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10299` → after: `L10459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10459) · [Before (L10299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10299)

```diff
-           this.host.JY(ED)
+           this.host.mG(pU)
```

#### 1055. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10309` → after: `L10478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10478) · [Before (L10309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10309)

```diff
-       const cD = new Uint8Array(IT.Wc.SkyImagesReadyBytes),
+       const EU = new Uint8Array(ed.Qc.SkyImagesReadyBytes),
```

#### 1056. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10311` → after: `L10480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10480) · [Before (L10311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10311)

```diff
-       return mD.setUint16(0, DD, !0), mD.setUint16(2, ED.length, !0), mD.setUint16(4, aD[0], !0), mD.setUint16(6, aD[1], !0), ED.slice(0, IT.Wc.CubeFaces).forEach(((DD, ED) => {
+       return cU.setUint16(0, UU, !0), cU.setUint16(2, pU.length, !0), cU.setUint16(4, aU[0], !0), cU.setUint16(6, aU[1], !0), pU.slice(0, ed.Qc.CubeFaces).forEach(((UU, pU) => {
```

#### 1057. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10317` → after: `L10486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10486) · [Before (L10317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10317)

```diff
-       const ED = new Uint8Array(IT.Wc.SkyImagesReadyBytes),
+       const pU = new Uint8Array(ed.Qc.SkyImagesReadyBytes),
```

#### 1058. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10319` → after: `L10488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10488) · [Before (L10319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10319)

```diff
-       return aD.setUint16(0, DD, !0), aD.setUint16(2, IT.Wc.Failed, !0), ED
+       return aU.setUint16(0, UU, !0), aU.setUint16(2, ed.Qc.Failed, !0), pU
```

#### 1059. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10345` → after: `L10514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10514) · [Before (L10345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10345)

```diff
-               cD = aD && (null !== (vD = this.olderByKey.get(DD)) && void 0 !== vD ? vD : 0) >= 1;
+               EU = aU && (null !== (HU = this.olderByKey.get(UU)) && void 0 !== HU ? HU : 0) >= 1;
```

#### 1060. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10368` → after: `L10537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10537) · [Before (L10368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10368)

```diff
-         }), Xu.d), DD.abandonTimer = setTimeout((() => {
+         }), gA.c), UU.abandonTimer = setTimeout((() => {
```

#### 1061. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10372` → after: `L10541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10541) · [Before (L10372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10372)

```diff
-         }), Bu.c);
+         }), yA.d);
```

#### 1062. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10389` → after: `L10558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10558) · [Before (L10389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10389)

```diff
-         const cD = (null !== (aD = this.olderByKey.get(DD)) && void 0 !== aD ? aD : 0) + ED;
+         const EU = (null !== (aU = this.olderByKey.get(UU)) && void 0 !== aU ? aU : 0) + pU;
```

#### 1063. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10421` → after: `L10590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10590) · [Before (L10421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10421)

```diff
-         mD = await (0, Ru.E)(DD)
+         cU = await (0, oA.J)(UU)
```

#### 1064. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10423` → after: `L10592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10592) · [Before (L10423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10423)

```diff
-         throw new Bu.f("fetch", DD, {
+         throw new yA.h("fetch", UU, {
```

#### 1065. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10428-L10441` → after: `L10597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10597) · [Before (L10428-L10441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10428-L10441)

```diff
-         const ED = await async function(DD, ED, aD, cD) {
-           let mD;
-           try {
-             mD = await cD.decode(DD, aD)
-           } catch (TD) {
-             return lu(ED, TD), null
-           }
-           const kD = cD.register(mD);
-           return null === kD ? (lu(ED, new Error("the renderer no longer takes R8 texels")), null) : {
-             id: kD,
-             width: mD.width,
-             height: mD.height
-           }
-         }(mD, DD, 1024, aD);
+         const pU = await En(cU, UU, 1024, aU);
```

#### 1066. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10447` → after: `L10603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10603) · [Before (L10447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10447)

```diff
-         throw new Bu.f("decode", DD, {
+         throw new yA.h("decode", UU, {
```

#### 1067. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10451` → after: `L10607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10607) · [Before (L10451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10451)

```diff
-       const TD = mD.byteLength <= kD.width * kD.height * 4 ? mD : null;
+       const dU = cU.byteLength <= XU.width * XU.height * 4 ? cU : null;
```

#### 1068. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10453` → after: `L10609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10609) · [Before (L10453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10453)

```diff
-         id: (0, Bu.r)(kD, null !== TD && void 0 !== TD ? TD : new Uint8Array(0), du(TD, DD, cD), DD),
+         id: (0, yA.x)(XU, null !== dU && void 0 !== dU ? dU : new Uint8Array(0), nn(dU, UU, EU), UU),
```

#### 1069. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10461` → after: `L10617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10617) · [Before (L10461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10461)

```diff
-       return () => Zu.request(cD, (async () => Dy(null !== DD && void 0 !== DD ? DD : await (0, Ru.E)(ED), aD)), {
+       return () => vn.request(EU, (async () => Mn(null !== UU && void 0 !== UU ? UU : await (0, oA.J)(pU), aU)), {
```

#### 1070. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10489-L10491` → after: `L10645-L10647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10645-L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10645-L10647) · [Before (L10489-L10491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10489-L10491)

```diff
-     var Ey = aD(3196),
-       ay = aD(39681),
-       cy = (aD(944), aD(6678));
+     var Kn = aU(3255),
+       Vn = aU(39933),
+       bn = (aU(1007), aU(6806));
```

#### 1071. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10497-L10498` → after: `L10653-L10654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10653-L10654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10653-L10654) · [Before (L10497-L10498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10497-L10498)

```diff
-     const Ty = Ey.h.length,
-       vy = new Set([...Ey.h, "earth"]);
+     const Tn = Kn.f.length,
+       fn = new Set([...Kn.f, "earth"]);
```

#### 1072. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10507` → after: `L10663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10663) · [Before (L10507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10507)

```diff
-               kind: IT.Wc.KindCustom,
+               kind: ed.Qc.KindCustom,
```

#### 1073. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10518` → after: `L10674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10674) · [Before (L10518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10518)

```diff
-             kind: IT.Wc.KindEarth,
+             kind: ed.Qc.KindEarth,
```

#### 1074. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10523` → after: `L10679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10679) · [Before (L10523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10523)

```diff
-       Ey.h.forEach(((ED, aD) => {
+       Kn.f.forEach(((pU, aU) => {
```

#### 1075. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10525` → after: `L10681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10681) · [Before (L10525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10525)

```diff
-         cD(aD, null !== (mD = sy(DD[ED])) && void 0 !== mD ? mD : ay.r[ED])
+         EU(aU, null !== (cU = qn(UU[pU])) && void 0 !== cU ? cU : Vn.n[pU])
```

#### 1076. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10536` → after: `L10692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10692) · [Before (L10536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10536)

```diff
-         ED.length > 255 ? vD.push(`Ignoring texture pack skybox ${SD}, whose name is over 255 bytes`) : TD.length === IT.Wc.MaxAdded ? vD.push(`Ignoring texture pack skybox ${SD}, past the ${IT.Wc.MaxAdded} skies a pack can add`) : (TD.push(ED), cD(IT.Wc.AddedId, DD))
+         pU.length > 255 ? HU.push(`Ignoring texture pack skybox ${nU}, whose name is over 255 bytes`) : dU.length === ed.Qc.MaxAdded ? HU.push(`Ignoring texture pack skybox ${nU}, past the ${ed.Qc.MaxAdded} skies a pack can add`) : (dU.push(pU), EU(ed.Qc.AddedId, UU))
```

#### 1077. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10540` → after: `L10696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10696) · [Before (L10540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10540)

```diff
-         urls: ay.i.map((DD => ay.m + DD)),
+         urls: Vn.f.map((UU => Vn.i + UU)),
```

#### 1078. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10544` → after: `L10700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10700) · [Before (L10544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10544)

```diff
-         urls: [ay.q],
+         urls: [Vn.k],
```

#### 1079. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10547` → after: `L10703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10703) · [Before (L10547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10547)

```diff
-         urls: [ay.e],
+         urls: [Vn.d],
```

#### 1080. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10550` → after: `L10706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10706) · [Before (L10550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10550)

```diff
-       const sD = IT.Wc.SkyTableHeaderBytes + aD.length * IT.Wc.SkyTableEntryBytes,
+       const hU = ed.Qc.SkyTableHeaderBytes + aU.length * ed.Qc.SkyTableEntryBytes,
```

#### 1081. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10554` → after: `L10710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10710) · [Before (L10554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10554)

```diff
-         const aD = IT.Wc.SkyTableHeaderBytes + ED * IT.Wc.SkyTableEntryBytes;
+         const aU = ed.Qc.SkyTableHeaderBytes + pU * ed.Qc.SkyTableEntryBytes;
```

#### 1082. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10557-L10581` → after: `L10713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10713) · [Before (L10557-L10581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10557-L10581)

```diff
-         DD.earth ? function(DD, ED, aD) {
-           const cD = DD;
-           let mD = 0,
-             kD = 0;
-           for (const [TD, vD] of Iy) {
-             const DD = cD[TD];
-             "number" === typeof DD && Number.isFinite(DD) && (ED.setFloat32(aD + 4 * vD, DD, !0), mD |= 1 << vD)
-           }
-           for (const [TD, vD, nD] of uy) {
-             const DD = cD[TD];
-             Array.isArray(DD) && 3 === DD.length && DD.every((DD => "number" === typeof DD && Number.isFinite(DD))) && (DD.forEach(((DD, cD) => {
-               ED.setFloat32(aD + nD + 4 * cD, DD, !0)
-             })), mD |= vD)
-           }
-           yy.forEach(((DD, kD) => {
-             let [TD, vD] = DD;
- ... (9 more removed lines; see GitHub link above)
+         UU.earth ? Zn(UU.earth, vU, EU) : vU.setUint16(EU, UU.set, !0)
```

#### 1083. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10599` → after: `L10731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10731) · [Before (L10599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10599)

```diff
-       })) ? DD : null
+       })) ? UU : null
```

#### 1084. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10602-L10609` → after: `L10734-L10741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10734-L10741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10734-L10741) · [Before (L10602-L10609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10602-L10609)

```diff
-         ["inclination", IT.N.Inclination],
-         ["turbidity", IT.N.Turbidity],
-         ["luminance", IT.N.Luminance],
-         ["rayleigh", IT.N.Rayleigh],
-         ["mieCoefficient", IT.N.MieCoefficient],
-         ["mieDirectionalG", IT.N.MieDirectionalG],
-         ["distance", IT.N.Distance],
-         ["azimuth", IT.N.Azimuth]
+         ["inclination", ed.W.Inclination],
+         ["turbidity", ed.W.Turbidity],
+         ["luminance", ed.W.Luminance],
+         ["rayleigh", ed.W.Rayleigh],
+         ["mieCoefficient", ed.W.MieCoefficient],
+         ["mieDirectionalG", ed.W.MieDirectionalG],
+         ["distance", ed.W.Distance],
+         ["azimuth", ed.W.Azimuth]
```

#### 1085. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10612-L10614` → after: `L10744-L10746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10744-L10746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10744-L10746) · [Before (L10612-L10614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10612-L10614)

```diff
-         ["sunPosition", IT.N.SunPosition, IT.N.SunPositionAt],
-         ["up", IT.N.Up, IT.N.UpAt],
-         ["vertexTint", IT.N.VertexTint, IT.N.VertexTintAt]
+         ["sunPosition", ed.W.SunPosition, ed.W.SunPositionAt],
+         ["up", ed.W.Up, ed.W.UpAt],
+         ["vertexTint", ed.W.VertexTint, ed.W.VertexTintAt]
```

#### 1086. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10617-L10619` → after: `L10749-L10751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10749-L10751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10749-L10751) · [Before (L10617-L10619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10617-L10619)

```diff
-         ["xCameraOffset", IT.N.CameraOffsetX],
-         ["yCameraOffset", IT.N.CameraOffsetY],
-         ["zCameraOffset", IT.N.CameraOffsetZ]
+         ["xCameraOffset", ed.W.CameraOffsetX],
+         ["yCameraOffset", ed.W.CameraOffsetY],
+         ["zCameraOffset", ed.W.CameraOffsetZ]
```

#### 1087. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10622-L10624` → after: `L10754-L10756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10754-L10756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10754-L10756) · [Before (L10622-L10624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10622-L10624)

```diff
-         ["useSunPosition", IT.N.UseSunPosition],
-         ["dithering", IT.N.Dithering],
-         ["infiniteDistance", IT.N.InfiniteDistance]
+         ["useSunPosition", ed.W.UseSunPosition],
+         ["dithering", ed.W.Dithering],
+         ["infiniteDistance", ed.W.InfiniteDistance]
```

#### 1088. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10641-L10660` → after: `L10799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10799) · [Before (L10641-L10660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10641-L10660)

```diff
-             aD(function(DD, ED, aD) {
-               if ("object" !== typeof DD || null === DD) return null;
-               const cD = DD.skyBoxes;
-               if ("object" !== typeof cD || null === cD) return null;
-               if ("player" === ED) return cD;
-               return Object.fromEntries(Object.entries(cD).filter((DD => {
-                 let [ED, cD] = DD;
-                 return !! function(DD) {
-                   if ("object" !== typeof DD || null === DD) return !1;
-                   return "earth" === DD.type || Object.entries(DD).every((DD => {
-                     let [ED, aD] = DD;
-                     return "type" === ED || ("" === (cD = aD) || null !== function(DD) {
-                       var ED, aD, cD;
-                       return "string" !== typeof DD ? null : null !== (ED = null === (aD = Vy.exec(DD)) || void 0 === aD || null === (cD = aD.groups) || void 0 === cD ? void 0 : cD.base64) && void 0 !== ED ? ED : null
-                     }(cD));
-                     var cD
- ... (4 more removed lines; see GitHub link above)
+             aU(un(UU.pack, null === UU.gameSource ? "player" : "customGame", pU))
```

#### 1089. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10671` → after: `L10810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10810) · [Before (L10671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10671)

```diff
-         this.host = DD, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.ZC = !1, this.wait = null !== (ED = DD.wait) && void 0 !== ED ? ED : (DD, ED) => {
+         this.host = UU, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.gM = !1, this.wait = null !== (pU = UU.wait) && void 0 !== pU ? pU : (UU, pU) => {
```

#### 1090. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10674-L10675` → after: `L10813-L10814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10813-L10814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10813-L10814) · [Before (L10674-L10675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10674-L10675)

```diff
-           loadImage: null !== (aD = DD.loadImage) && void 0 !== aD ? aD : Ou,
-           JY: null !== (cD = DD.JY) && void 0 !== cD ? cD : Bu.A,
+           loadImage: null !== (aU = UU.loadImage) && void 0 !== aU ? aU : An,
+           mG: null !== (EU = UU.mG) && void 0 !== EU ? EU : yA.F,
```

#### 1091. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10678` → after: `L10817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10817) · [Before (L10678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10678)

```diff
-               kind: IT.Wc.SkyImagesReady,
+               kind: ed.Qc.SkyImagesReady,
```

#### 1092. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10683` → after: `L10822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10822) · [Before (L10683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10683)

```diff
-             DD.warn(`sky image set ${ED} (${aD}) didn't load: the last sky stays`, cD)
+             UU.warn(`sky image set ${pU} (${aU}) didn't load: the last sky stays`, EU)
```

#### 1093. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10692` → after: `L10831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10831) · [Before (L10692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10692)

```diff
-           this.write(null !== DD && void 0 !== DD ? DD : {})
+           this.write(null !== UU && void 0 !== UU ? UU : {})
```

#### 1094. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10705` → after: `L10844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10844) · [Before (L10705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10705)

```diff
-         this.ZC = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
+         this.gM = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
```

#### 1095. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10708` → after: `L10847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10847) · [Before (L10708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10708)

```diff
-         if (this.ZC) return;
+         if (this.gM) return;
```

#### 1096. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10716-L10717` → after: `L10855-L10856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10855-L10856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10855-L10856) · [Before (L10716-L10717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10716-L10717)

```diff
-           this.written = ED, this.loader.reset(ED.sets), this.queue = this.queue.filter((DD => DD.kind !== IT.Wc.SkyImagesReady)), this.queue.push({
-             kind: IT.Wc.SkyTable,
+           this.written = pU, this.loader.reset(pU.sets), this.queue = this.queue.filter((UU => UU.kind !== ed.Qc.SkyImagesReady)), this.queue.push({
+             kind: ed.Qc.SkyTable,
```

#### 1097. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10724` → after: `L10872-L10885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10872-L10885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10872-L10885) · [Before (L10724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10724)

```diff
-     var ey = aD(4676);
+ 
+     function Nn(UU) {
+       var pU, aU, EU;
+       return "string" !== typeof UU ? null : null !== (pU = null === (aU = Yn.exec(UU)) || void 0 === aU || null === (EU = aU.groups) || void 0 === EU ? void 0 : EU.base64) && void 0 !== pU ? pU : null
+     }
+ 
+     function Ln(UU) {
+       return "object" === typeof UU && null !== UU && ("earth" === UU.type || Object.entries(UU).every((UU => {
+         let [pU, aU] = UU;
+         return "type" === pU || ("" === (EU = aU) || null !== Nn(EU));
+         var EU
+       })))
+     }
+     var Gn = aU(4784);
```

#### 1098. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10735` → after: `L10896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10896) · [Before (L10735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10735)

```diff
-       return 1e3 / (Wy(DD) ? DD : 60)
+       return 1e3 / (jn(UU) ? UU : 60)
```

#### 1099. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10775` → after: `L10936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10936) · [Before (L10775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10775)

```diff
-       if (kD && aD > 60 && by(ED, 60)) return null === mD ? My.unclear : My[null !== (vD = Ay(mD, TD)) && void 0 !== vD ? vD : Py(mD, TD)];
+       if (XU && aU > 60 && Sn(pU, 60)) return null === cU ? Qn.unclear : Qn[null !== (HU = tn(cU, dU)) && void 0 !== HU ? HU : Jn(cU, dU)];
```

#### 1100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10779` → after: `L10940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10940) · [Before (L10779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10779)

```diff
-       const sD = kD ? null : null !== aD && void 0 !== aD ? aD : cD;
+       const hU = XU ? null : null !== aU && void 0 !== aU ? aU : EU;
```

#### 1101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10782-L10784` → after: `L10943-L10945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10943-L10945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10943-L10945) · [Before (L10782-L10784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10782-L10784)

```diff
-     var Gy = aD(1665),
-       ty = aD(2551),
-       Ky = aD(1723);
+     var kn = aU(1718),
+       gn = aU(2540),
+       mn = aU(1784);
```

#### 1102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10798` → after: `L10973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10973) · [Before (L10798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10798)

```diff
-         }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0, this.spanEndMs = -1, this.sumsFromMs = 1 / 0, this.blockedMs = 0, this.scripts = new ty.h
+         }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0, this.spanEndMs = -1, this.sumsFromMs = 1 / 0, this.blockedMs = 0, this.scripts = new gn.j
```

#### 1103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10801` → after: `L10976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10976) · [Before (L10801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10801)

```diff
-         this.supported && (this.worst = Gy.thisPageLoadSampled ? new Ky.e(DD, (DD => {
+         this.supported && (this.worst = kn.thisPageLoadSampled ? new mn.h(UU, (UU => {
```

#### 1104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10847-L10859` → after: `L11022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11022) · [Before (L10847-L10859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10847-L10859)

```diff
-         const ED = this.supported ? function(DD) {
-           const {
-             count: ED,
-             durationMs: aD,
-             scriptMs: cD,
-             foregroundMs: mD
-           } = DD;
-           return mD < 5e3 ? Hy : {
-             perMin: 6e4 * ED / mD,
-             timeShare: Math.min(1, aD / mD),
-             scriptShare: Math.min(1, cD / mD)
-           }
-         }(this.totals) : Hy;
+         const pU = this.supported ? On(this.totals) : wn;
```

#### 1105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10869` → after: `L11032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11032) · [Before (L10869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10869)

```diff
-         const DD = "inGame" === lc.d.get("gameState");
+         const UU = "inGame" === Hc.e.get("gameState");
```

#### 1106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10876` → after: `L11039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11039) · [Before (L10876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10876)

```diff
-             this.totals.count++, this.totals.durationMs += aD.duration, this.totals.scriptMs += (0, Ky.n)(aD), null === (ED = this.worst) || void 0 === ED || ED.onEntry(aD), aD.startTime + aD.duration > this.blockingFromMs && (this.blockingMs += aD.blockingDuration, this.addToSpa … [truncated]
+             this.totals.count++, this.totals.durationMs += aU.duration, this.totals.scriptMs += (0, mn.s)(aU), null === (pU = this.worst) || void 0 === pU || pU.onEntry(aU), aU.startTime + aU.duration > this.blockingFromMs && (this.blockingMs += aU.blockingDuration, this.addToSpa … [truncated]
```

#### 1107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10883` → after: `L11046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11046) · [Before (L10883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10883)

```diff
-     var ry = aD(2589);
+     var pM = aU(2578);
```

#### 1108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10896-L10898` → after: `L11063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11063) · [Before (L10896-L10898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10896-L10898)

```diff
-         if (this.probedVisit = null !== DD && function(DD) {
-             return ry.c.indexOf(DD[DD.length - 1]) % 4 === 0
-           }(DD) && !(0, Kn.i)(), this.probedVisit && null === this.stopWorker) this.startWorker();
+         if (this.probedVisit = null !== UU && EM(UU) && !(0, Sh.h)(), this.probedVisit && null === this.stopWorker) this.startWorker();
```

#### 1109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10993` → after: `L11158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11158) · [Before (L10993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10993)

```diff
-         cD = aD.length >= 20 ? aD : DD;
+         EU = aU.length >= 20 ? aU : UU;
```

#### 1110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11070` → after: `L11235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11235) · [Before (L11070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11070)

```diff
-     var xy = aD(1254);
+     var DM = aU(1274);
```

#### 1111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11094` → after: `L11269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11269) · [Before (L11094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11094)

```diff
-         this.gpuSource = DD, this.longAnimationFrameTracker.start(ED), this.followVisit((0, xy.v)()), this.stopFollowingVisits = (0, xy.u)((DD => {
+         this.gpuSource = UU, this.longAnimationFrameTracker.start(pU), this.followVisit((0, DM.x)()), this.stopFollowingVisits = (0, DM.t)((UU => {
```

#### 1112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11149-L11150` → after: `L11324-L11325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11324-L11325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11324-L11325) · [Before (L11149-L11150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11149-L11150)

```diff
-             gpuPassMs: null !== (cD = null === ID || void 0 === ID ? void 0 : ID.passMs) && void 0 !== cD ? cD : null,
-             gpuSubmitToDoneMs: null !== (mD = null === ID || void 0 === ID ? void 0 : ID.submitToDoneMs) && void 0 !== mD ? mD : null
+             gpuPassMs: null !== (EU = null === DU || void 0 === DU ? void 0 : DU.passMs) && void 0 !== EU ? EU : null,
+             gpuSubmitToDoneMs: null !== (cU = null === DU || void 0 === DU ? void 0 : DU.submitToDoneMs) && void 0 !== cU ? cU : null
```

#### 1113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11170` → after: `L11345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11345) · [Before (L11170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11170)

```diff
-         } = this, TD = null === aD ? null : aD + .5 * (null !== cD && void 0 !== cD ? cD : 0);
+         } = this, dU = null === aU ? null : aU + .5 * (null !== EU && void 0 !== EU ? EU : 0);
```

#### 1114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11182` → after: `L11357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11357) · [Before (L11182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11182)

```diff
-       nD.l.Ou("refreshRateChange", DD)
+       sU.n.Ov("refreshRateChange", UU)
```

#### 1115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11206` → after: `L11381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11381) · [Before (L11206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11206)

```diff
-         if (this.limiterTelemetry.onFrameStart(DD, -1 !== this.prevRenderTickBeginMs && ED <= 400 ? ED : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
+         if (this.limiterTelemetry.onFrameStart(UU, -1 !== this.prevRenderTickBeginMs && pU <= 400 ? pU : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
```

#### 1116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11222` → after: `L11397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11397) · [Before (L11222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11222)

```diff
-         this.isSampling() && this.limiterTelemetry.wW(DD)
+         this.isSampling() && this.limiterTelemetry.ZC(UU)
```

#### 1117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11232-L11254` → after: `L11407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11407) · [Before (L11232-L11254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11232-L11254)

```diff
-         this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (aD = function(DD) {
-           const ED = Math.max(3, Math.floor(.1 * (DD.length - 1))),
-             aD = Yy(1e3 / DD[ED]),
-             cD = function(DD) {
-               const ED = 3,
-                 aD = 1.1 * DD[ED];
-               let cD = ED + 1;
-               for (; cD < DD.length && DD[cD] <= aD;) cD++;
-               return DD[ED + Math.floor((cD - 1 - ED) / 2)]
-             }(DD),
-             mD = Yy(1e3 / cD);
-           if (mD <= aD) return aD;
-           const kD = DD.every((DD => Number.isInteger(DD)));
-           return function(DD, ED) {
-             const aD = Math.max(.1 * ED, 1);
-             let cD = 0;
- ... (7 more removed lines; see GitHub link above)
+         this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (aU = bM(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
```

#### 1118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11263` → after: `L11416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11416) · [Before (L11263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11263)

```diff
-         null !== aD && this.refreshRateVoteCounts.set(aD, (null !== (kD = this.refreshRateVoteCounts.get(aD)) && void 0 !== kD ? kD : 0) + 1);
+         null !== aU && this.refreshRateVoteCounts.set(aU, (null !== (XU = this.refreshRateVoteCounts.get(aU)) && void 0 !== XU ? XU : 0) + 1);
```

#### 1119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11271` → after: `L11424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11424) · [Before (L11271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11271)

```diff
-         const nD = this.limiterTelemetry.snapshotAndReset(null !== (DD = this.latchedRefreshHz) && void 0 !== DD ? DD : this.provisionalRefreshHz(), aD);
+         const sU = this.limiterTelemetry.snapshotAndReset(null !== (UU = this.latchedRefreshHz) && void 0 !== UU ? UU : this.provisionalRefreshHz(), aU);
```

#### 1120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11311` → after: `L11464-L11490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11464-L11490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11464-L11490) · [Before (L11311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11311)

```diff
-       let ED = ey.e[0],
+       const pU = TM(1e3 / UU[Math.max(3, Math.floor(.1 * (UU.length - 1)))]),
+         aU = CM(UU),
+         EU = TM(1e3 / aU);
+       if (EU <= pU) return pU;
+       const cU = UU.every((UU => Number.isInteger(UU)));
+       return rM(UU, cU ? 1e3 / EU : aU) >= .9 ? EU : pU
+     }
+ 
+     function CM(UU) {
+       const pU = 1.1 * UU[3];
+       let aU = 4;
+       for (; aU < UU.length && UU[aU] <= pU;) aU++;
+       return UU[3 + Math.floor((aU - 1 - 3) / 2)]
+     }
+ 
+     function rM(UU, pU) {
+ ... (11 more added lines; see GitHub link above)
```

#### 1121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11313` → after: `L11492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11492) · [Before (L11313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11313)

```diff
-       for (const cD of ey.e) {
+       for (const EU of Gn.d) {
```

#### 1122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11319-L11320` → after: `L11498-L11499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11498-L11499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11498-L11499) · [Before (L11319-L11320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11319-L11320)

```diff
-     var Uy = aD(6435),
-       py = aD(6455);
+     var fM = aU(6551),
+       WM = aU(6571);
```

#### 1123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11323-L11324` → after: `L11502-L11503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11502-L11503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11502-L11503) · [Before (L11323-L11324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11323-L11324)

```diff
-         this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, en.j)(LT.M, (DD => {
-           this.onReply((0, Vn.f)(LT.M, DD), performance.now())
+         this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, Ih.p)(PH.P, (UU => {
+           this.onReply((0, Ph.f)(PH.P, UU), performance.now())
```

#### 1124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11328` → after: `L11507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11507) · [Before (L11328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11328)

```diff
-         null === this.id ? this.id = DD : DD !== this.id && (this.id = DD, this.sentMs = document.hidden ? null : ED, document.hidden || (this.inFlight.push({
+         null === this.id ? this.id = UU : UU !== this.id && (this.id = UU, this.sentMs = document.hidden ? null : pU, document.hidden || (this.inFlight.push({
```

#### 1125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11338` → after: `L11517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11517) · [Before (L11338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11338)

```diff
-         if ("number" === typeof DD && DD > (null !== (aD = null === (cD = this.answered) || void 0 === cD ? void 0 : cD.id) && void 0 !== aD ? aD : 0)) {
+         if ("number" === typeof UU && UU > (null !== (aU = null === (EU = this.answered) || void 0 === EU ? void 0 : EU.id) && void 0 !== aU ? aU : 0)) {
```

#### 1126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11355` → after: `L11534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11534) · [Before (L11355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11355)

```diff
-         DD === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(ED - this.sentMs), (0, ST.m)(this.roundTripMs, ED), this.sentMs = null)
+         UU === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(pU - this.sentMs), (0, yd.j)(this.roundTripMs, pU), this.sentMs = null)
```

#### 1127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11368` → after: `L11547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11547) · [Before (L11368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11368)

```diff
-     var Zy = aD(39960);
+     var lM = aU(40229);
```

#### 1128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11378` → after: `L11557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11557) · [Before (L11378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11378)

```diff
-         return this.sampled = DD, this.timed = ED, this.frameUs = aD, this.primed = !0, !(!vD || mD > Zy.j || kD > Zy.j) && (cD && TD <= kD * Zy.f && (this.windowTimed += kD, this.windowUs += TD), cD && mD > 0)
+         return this.sampled = UU, this.timed = pU, this.frameUs = aU, this.primed = !0, !(!HU || cU > lM.i || XU > lM.i) && (EU && dU <= XU * lM.e && (this.windowTimed += XU, this.windowUs += dU), EU && cU > 0)
```

#### 1129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11431` → after: `L11610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11610) · [Before (L11431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11431)

```diff
-           ED = DD >= 60 ? this.held / DD : null;
+           pU = UU >= 60 ? this.held / UU : null;
```

#### 1130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11440-L11442` → after: `L11619-L11621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11619-L11621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11619-L11621) · [Before (L11440-L11442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11440-L11442)

```diff
-         const cD = DD.headerWord(IT.lb.Pacing),
-           mD = DD.headerWord(IT.lb.PacingLagUs),
-           kD = (cD >>> IT.Lb.LagsShift) - (this.word >>> IT.Lb.LagsShift) & IT.Lb.CountMask,
+         const EU = UU.headerWord(ed.mb.Pacing),
+           cU = UU.headerWord(ed.mb.PacingLagUs),
+           XU = (EU >>> ed.Qb.LagsShift) - (this.word >>> ed.Qb.LagsShift) & ed.Qb.CountMask,
```

#### 1131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11451` → after: `L11630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11630) · [Before (L11451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11451)

```diff
-         return 0 !== (this.word & IT.Lb.Defaulted)
+         return 0 !== (this.word & ed.Qb.Defaulted)
```

#### 1132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11463` → after: `L11642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11642) · [Before (L11463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11463)

```diff
-     var cS = aD(55097);
+     var xM = aU(55282);
```

#### 1133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11475` → after: `L11654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11654) · [Before (L11475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11475)

```diff
-           Dy: 0,
+           pA: 0,
```

#### 1134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11480` → after: `L11659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11659) · [Before (L11480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11480)

```diff
-           Dy: 0,
+           pA: 0,
```

#### 1135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11492-L11493` → after: `L11671-L11672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11671-L11672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11671-L11672) · [Before (L11492-L11493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11492-L11493)

```diff
-           vD = (0, cS.e)(aD.Dy, cD.Dy),
-           nD = (0, cS.e)(aD.replaced, cD.replaced),
+           HU = (0, xM.b)(aU.pA, EU.pA),
+           sU = (0, xM.b)(aU.replaced, EU.replaced),
```

#### 1136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11496-L11497` → after: `L11675-L11676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11675-L11676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11675-L11676) · [Before (L11496-L11497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11496-L11497)

```diff
-           busyness: Math.min(1, (0, cS.e)(aD.workerMs, cD.workerMs) / mD),
-           tasksPerMin: TD((0, cS.e)(aD.results, cD.results)),
+           busyness: Math.min(1, (0, xM.b)(aU.workerMs, EU.workerMs) / cU),
+           tasksPerMin: dU((0, xM.b)(aU.results, EU.results)),
```

#### 1137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11503` → after: `L11682-L11750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11682-L11750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11682-L11750) · [Before (L11503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11503)

```diff
-     var TS = aD(44994);
+     const uM = Object.freeze({
+       drawsPerFrame: null,
+       drawsMaxFrame: null,
+       glCallsPerFrame: null,
+       bodyItemDrawsPerFrame: null
+     });
+ 
+     function YM(UU, pU) {
+       if (UU.queries.sceneDraws() < CU.me.BYTES) return !1;
+       const aU = UU.memoryData(UU.scratch(), CU.me.BYTES, 4, "the scene draws");
+       return null !== aU && (pU.frames = CU.me.frames(aU, 0), pU.draws = CU.me.draws(aU, 0), pU.drawsMax = CU.me.drawsMax(aU, 0), pU.glCalls = CU.me.glCalls(aU, 0), pU.bodyItemDraws = CU.me.bodyItemDraws(aU, 0), !0)
+     }
+     class NM {
+       constructor(UU, pU) {
+         this.source = UU, this.isOn = pU, this.read = {
+           frames: 0,
+ ... (53 more added lines; see GitHub link above)
```

#### 1138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11508` → after: `L11755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11755) · [Before (L11508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11508)

```diff
-         this.tracker = DD, this.stalled = ED, this.lastBlockingLinkRead = aD, this.firstDrawn = cD, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new TS.d
+         this.tracker = UU, this.stalled = pU, this.lastBlockingLinkRead = aU, this.firstDrawn = EU, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new GM.b
```

#### 1139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11545` → after: `L11792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11792) · [Before (L11545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11545)

```diff
-           kD = this.firstDrawnMs >= 0 && DD - this.firstDrawnMs <= ty.d,
+           XU = this.firstDrawnMs >= 0 && UU - this.firstDrawnMs <= gn.b,
```

#### 1140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11548` → after: `L11795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11795) · [Before (L11548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11548)

```diff
-           nD = mD ? (0, ty.q)(cD, this.gap.heldRun) : "",
+           sU = cU ? (0, gn.A)(EU, this.gap.heldRun) : "",
```

#### 1141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11550` → after: `L11797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11797) · [Before (L11550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11550)

```diff
-           ID = mD ? (0, ty.t)(DD - this.firstDrawnMs) : "",
+           DU = cU ? (0, gn.H)(UU - this.firstDrawnMs) : "",
```

#### 1142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11555-L11557` → after: `L11802-L11804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11802-L11804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11802-L11804) · [Before (L11555-L11557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11555-L11557)

```diff
-             ED = null === DD ? nD : (0, ty.j)(cD, DD, vD),
-             mD = `${(0,ty.r)(cD)} ${ID} ${ED}${null===sD?"":` ${sD}`}`;
-           this.stalled(cD, aD.blockingSinceMark(), `${TD} ${mD}`, uD, DD)
+             pU = null === UU ? sU : (0, gn.s)(EU, UU, HU),
+             cU = `${(0,gn.D)(EU)} ${DU} ${pU}${null===hU?"":` ${hU}`}`;
+           this.stalled(EU, aU.blockingSinceMark(), `${dU} ${cU}`, vU, UU)
```

#### 1143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11564-L11568` → after: `L11811-L11815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11811-L11815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11811-L11815) · [Before (L11564-L11568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11564-L11568)

```diff
-     var nS = aD(55102),
-       sS = aD(875),
-       IS = aD(2048),
-       uS = aD(45180),
-       yS = aD(44946);
+     var iM = aU(55285),
+       jM = aU(945),
+       eM = aU(2042),
+       QM = aU(45330),
+       tM = aU(45091);
```

#### 1144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11575` → after: `L11822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11822) · [Before (L11575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11575)

```diff
-         this.ms += DD, this.frames++, DD > sS.ib && this.long++, DD >= sS.lb && this.stalls++
+         this.ms += UU, this.frames++, UU > jM.db && this.long++, UU >= jM.eb && this.stalls++
```

#### 1145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11581` → after: `L11828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11828) · [Before (L11581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11581)

```diff
-         this.isLongEnough && ED((0, sS.Oc)(DD, {
+         this.isLongEnough && pU((0, jM.Fc)(UU, {
```

#### 1146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11656` → after: `L11903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11903) · [Before (L11656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11656)

```diff
-         ED && this.firstStartMs < 0 && (this.firstStartMs = DD), ED && this.lastStartMs >= 0 && this.count(this.lastStartMs, DD), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = ED ? DD : -1
+         pU && this.firstStartMs < 0 && (this.firstStartMs = UU), pU && this.lastStartMs >= 0 && this.count(this.lastStartMs, UU), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = pU ? UU : -1
```

#### 1147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11700-L11743` → after: `L11947-L11976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11947-L11976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11947-L11976) · [Before (L11700-L11743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11700-L11743)

```diff
-       return eS ? function(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bS;
-         const aD = new VS;
-         let cD = null,
-           mD = null;
-         const kD = ED => {
-             cD ??= (0, IS.c)(), aD[ED](DD.frameNowMs())
-           },
-           TD = (0, XD.k)((() => {
-             kD("hit")
-           })),
-           vD = (0, en.j)(IT.bd.PlayerKilled, (DD => {
-             const ED = (0, Vn.j)(DD);
-             (0, Vn.d)(ED) && (0, uS.e)(ED.killerEId) && kD("killed")
-           })),
-           nD = (0, en.j)(IT.bd.CustomKillfeed, (DD => {
- ... (28 more removed lines; see GitHub link above)
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wM;
+       const aU = new gM;
+       let EU = null,
+         cU = null;
+       const XU = pU => {
+           EU ??= (0, eM.d)(), aU[pU](UU.frameNowMs())
+         },
+         dU = (0, GU.j)((() => {
+           XU("hit")
+         })),
+         HU = (0, Ih.p)(ed.Tc.PlayerKilled, (UU => {
+           const pU = (0, Ph.h)(UU);
+           (0, Ph.e)(pU) && (0, QM.d)(pU.killerEId) && XU("killed")
+         })),
+         sU = (0, Ih.p)(ed.Tc.CustomKillfeed, (UU => {
+           const pU = (0, Ph.h)(UU);
+ ... (14 more added lines; see GitHub link above)
```

#### 1148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11745-L11746` → after: `L11978-L11979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11978-L11979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11978-L11979) · [Before (L11745-L11746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11745-L11746)

```diff
-               ms: 0,
-               value: sS.eb,
+               ms: pU,
+               value: UU,
```

#### 1149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11748-L11760` → after: `L11981-L12005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11981-L12005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11981-L12005) · [Before (L11748-L11760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11748-L11760)

```diff
-             }))
-           },
-           cut: () => {
-             aD.cut()
-           },
-           newGame: () => {
-             aD.newGame()
-           },
-           take: ID,
-           gameLeft: uD,
-           stop: () => {
-             uD(), TD(), vD(), nD(), sD()
-           }
+             })
+           })) && (EU = null, cU = null)
+         },
+         vU = () => {
+           DU(), EU = null
+         };
+       return {
+         drawn: XU => {
+           aU.drawn(XU, UU.inGame() && !(0, GU.b)()), aU.hasFight && null !== EU && null === cU && pU.begun < 8 && (cU = EU, pU.begun++, (0, es._)({
+             milestone: "fight_ms",
+             ms: 0,
+             value: jM.bb,
+             location: EU
+           }))
+         },
+         cut: () => {
+ ... (9 more added lines; see GitHub link above)
```

#### 1150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11762` → after: `L12007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12007) · [Before (L11762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11762)

```diff
-       }(DD) : null
+       }
```

#### 1151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11770` → after: `L12015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12015) · [Before (L11770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11770)

```diff
-           for (; this.steps.length > 0 && (DD.timeRemaining() >= 4 || !aD && ED) && (this.runStep(), aD = !0, (0, mm.b)()););
+           for (; this.steps.length > 0 && (UU.timeRemaining() >= 4 || !aU && pU) && (this.runStep(), aU = !0, (0, Tc.e)()););
```

#### 1152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11800` → after: `L12045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12045) · [Before (L11800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11800)

```diff
-             aD = (0, mm.f)((ED => {
+             aU = (0, Tc.i)((pU => {
```

#### 1153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11813-L11816` → after: `L12058-L12061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12058-L12061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12058-L12061) · [Before (L11813-L11816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11813-L11816)

```diff
-     var MS = aD(61),
-       AS = aD(2345),
-       PS = aD(13739),
-       NS = aD(43089);
+     var pK = aU(65),
+       aK = aU(2351),
+       EK = aU(13921),
+       cK = aU(3971);
```

#### 1154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11821-L11822` → after: `L12066-L12072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12066-L12072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12066-L12072) · [Before (L11821-L11822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11821-L11822)

```diff
-     var tS = aD(1415),
-       KS = aD(44964);
+     var dK = aU(1436),
+       HK = aU(45120);
+ 
+     function sK(UU, pU) {
+       const aU = (0, dK.M)(pU);
+       return null === aU || UU.includes(aU) ? null : "dialog" === aU.kind ? "open_dialog" : "page" === aU.kind && aU.page === ia.t.SHOP ? "open_shop" : "open_menu"
+     }
```

#### 1155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11825` → after: `L12075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12075) · [Before (L11825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11825)

```diff
-       let ED = (0, KS.x)(),
+       let pU = (0, HK.z)(),
```

#### 1156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11828` → after: `L12078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12078) · [Before (L11828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11828)

```diff
-         ED = cD, ED ? DD.opened("open_lock") : ((0, KS.i)() && document.hasFocus() && DD.pressed(mD), null !== aD && (DD.opened(aD), aD = null))
+         pU = EU, pU ? UU.opened("open_lock") : ((0, HK.h)() && document.hasFocus() && UU.pressed(cU), null !== aU && (UU.opened(aU), aU = null))
```

#### 1157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11830-L11836` → after: `L12080-L12083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12080-L12083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12080-L12083) · [Before (L11830-L11836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11830-L11836)

```diff
-       let mD = lc.d.get("menuStack");
-       const kD = nD.l.subscribe("appManagerUpdated|menuStack", (cD => {
-         const kD = function(DD, ED) {
-           const aD = (0, tS.O)(ED);
-           return null === aD || DD.includes(aD) ? null : "dialog" === aD.kind ? "open_dialog" : "page" === aD.kind && aD.page === ta.p.SHOP ? "open_shop" : "open_menu"
-         }(mD, cD);
-         mD = cD, null !== kD && (!ED || (0, KS.x)() ? DD.opened(kD) : aD = kD)
+       let cU = Hc.e.get("menuStack");
+       const XU = sU.n.subscribe("appManagerUpdated|menuStack", (EU => {
+         const XU = sK(cU, EU);
+         cU = EU, null !== XU && (!pU || (0, HK.z)() ? UU.opened(XU) : aU = XU)
```

#### 1158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11839` → after: `L12086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12086) · [Before (L11839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11839)

```diff
-         cD(), nD.l.unsubscribe(kD)
+         EU(), sU.n.unsubscribe(XU)
```

#### 1159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11850-L11852` → after: `L12101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12101) · [Before (L11850-L11852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11850-L11852)

```diff
-         (function(DD) {
-           return sS.ic.includes(DD)
-         })(DD) && this.controls.push(this.picked(`${DD}:${ED}`, aD, 1, cD))
+         DK(UU) && this.controls.push(this.picked(`${UU}:${pU}`, aU, 1, EU))
```

#### 1160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11872` → after: `L12121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12121) · [Before (L11872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11872)

```diff
-           return mD.firstFrameMs < 0 && (mD.firstFrameMs = mD.fromDrawnFrame ? DD - ED : DD), GS(mD, DD, ED, aD) ? (this.deps.report({
+           return cU.firstFrameMs < 0 && (cU.firstFrameMs = cU.fromDrawnFrame ? UU - pU : UU), XK(cU, UU, pU, aU) ? (this.deps.report({
```

#### 1161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11875` → after: `L12124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12124) · [Before (L11875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11875)

```diff
-             value: `${mD.value}:${mD.worstVerdict}`
+             value: `${cU.value}:${cU.worstVerdict}`
```

#### 1162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11894` → after: `L12143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12143) · [Before (L11894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11894)

```diff
-     var rS = aD(1268);
+     var AK = aU(1288);
```

#### 1163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11898` → after: `L12198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12198) · [Before (L11898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11898)

```diff
-       RS = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((DD => MS.j[DD]))),
+       CK = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((UU => pK.m[UU]))),
```

#### 1164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11904` → after: `L12204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12204) · [Before (L11904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11904)

```diff
-           if ((0, AS.o)(DD)) return;
+           if ((0, aK.r)(UU)) return;
```

#### 1165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11961-L11991` → after: `L12261-L12262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12261-L12262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12261-L12262) · [Before (L11961-L11991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11961-L11991)

```diff
-           kD = (0, NS.i)((() => {
-             (0, NS.e)() && this.opened("open_chat", performance.now())
-           }));
-         this.emoteWheelAndZoom = function(DD) {
-           let ED = -1 / 0,
-             aD = -1 / 0,
-             cD = !1,
-             mD = 0;
-           const kD = aD => {
-               (cD || 0 !== (4 & aD.buttons) || aD.altKey) && aD.deltaY > 0 && aD.target instanceof HTMLCanvasElement && aD.timeStamp - ED > DD.maxNotchAgeMs && (ED = aD.timeStamp)
-             },
-             TD = DD => {
-               cD = 0 !== (4 & DD.buttons), "mouseup" !== DD.type && cD && 1 === DD.button && DD.target instanceof HTMLCanvasElement && (aD = DD.timeStamp)
-             },
-             vD = (0, rS.d)("pointermove", (DD => {
-               1 === DD.button && TD(DD)
- ... (15 more removed lines; see GitHub link above)
+           XU = (0, cK.m)((() => {
+             (0, cK.d)() && this.opened("open_chat", performance.now())
```

#### 1166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11993-L12011` → after: `L12264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12264) · [Before (L11993-L12011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11993-L12011)

```diff
-           return (0, PS.J)((ED => {
-             DD.emoteWheelOpened(function(DD) {
-               return null === DD ? "open_emote_wheel_undrawn" : DD < 6e4 ? "open_emote_wheel_recent" : "open_emote_wheel_idle"
-             }(ED), aD)
-           })), {
-             forgetInput: () => {
-               ED = -1 / 0, aD = -1 / 0, cD = !1
-             },
-             stop: () => {
-               vD(), window.removeEventListener("wheel", kD, {
-                 capture: !0
-               }), window.removeEventListener("mousedown", TD, {
-                 capture: !0
-               }), window.removeEventListener("mouseup", TD, {
-                 capture: !0
-               }), nD.l.unsubscribe(sD), (0, PS.J)(null)
- ... (3 more removed lines; see GitHub link above)
+         this.emoteWheelAndZoom = KK({
```

#### 1167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12046` → after: `L12299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12299) · [Before (L12046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12046)

```diff
-           value: `${DD.moment}:${DD.turn}:${DD.worstVerdict}`
+           value: `${UU.moment}:${UU.turn}:${UU.worstVerdict}`
```

#### 1168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12063` → after: `L12316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12316) · [Before (L12063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12063)

```diff
-           value: `${ED.moment}:${ED.turn}`
+           value: `${pU.moment}:${pU.turn}`
```

#### 1169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12083` → after: `L12336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12336) · [Before (L12083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12083)

```diff
-         } = this, TD = Math.max(null !== (cD = null === (mD = this.press) || void 0 === mD ? void 0 : mD.atMs) && void 0 !== cD ? cD : -1 / 0, ED);
+         } = this, dU = Math.max(null !== (EU = null === (cU = this.press) || void 0 === cU ? void 0 : cU.atMs) && void 0 !== EU ? EU : -1 / 0, pU);
```

#### 1170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12099` → after: `L12352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12352) · [Before (L12099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12099)

```diff
-         const aD = null !== (ED = this.page.get(DD)) && void 0 !== ED ? ED : {
+         const aU = null !== (pU = this.page.get(UU)) && void 0 !== pU ? pU : {
```

#### 1171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12128-L12131` → after: `L12381-L12404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12381-L12404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12381-L12404) · [Before (L12128-L12131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12128-L12131)

```diff
-     var LS = aD(2238),
-       xS = aD(979),
-       iS = aD(8568),
-       zS = aD(45186);
+ 
+     function fK(UU, pU) {
+       if (!VK) return null;
+       const aU = new TK({
+         inGame: () => UU.inGame(),
+         inFrame: () => UU.inFrame(),
+         screenUp: () => Hc.e.get("menuStack").length > 0 || (0, cK.d)() || (0, EK.b)(),
+         random: Math.random,
+         taskBegan: () => {
+           pU.missedFrames.onTask(performance.now())
+         },
+         taskEnded: () => {
+           pU.missedFrames.onTaskEnd(performance.now())
+         },
+         report: es._
+       });
+ ... (8 more added lines; see GitHub link above)
```

#### 1172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12183` → after: `L12456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12456) · [Before (L12183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12183)

```diff
-         null !== aD && ("skipped" === ED ? aD.frameSkipped = !0 : (0, iS.c)(ED) && aD.coreRenderUs < 0 && (aD.coreRenderUs = DD.headerWord(IT.lb.RenderUs)))
+         null !== aU && ("skipped" === pU ? aU.frameSkipped = !0 : (0, lK.e)(pU) && aU.coreRenderUs < 0 && (aU.coreRenderUs = UU.headerWord(ed.mb.RenderUs)))
```

#### 1173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12240-L12257` → after: `L12513-L12559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12513-L12559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12513-L12559) · [Before (L12240-L12257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12240-L12257)

```diff
-     var YS = aD(39963),
-       US = aD(44979);
-     var pS = aD(6687),
-       gS = aD(4669),
-       ZS = aD(795),
-       OS = aD(866),
-       dS = aD(918),
-       DC = aD(925),
-       EC = aD(7581),
-       aC = aD(7563),
-       cC = aD(759),
-       mC = aD(6510),
-       kC = aD(7967),
-       TC = aD(42967),
-       vC = aD(6450),
-       nC = aD(42796),
- ... (2 more removed lines; see GitHub link above)
+ 
+     function ZK(UU) {
+       const pU = kn.thisPageLoadSampled;
+       let aU = 0;
+       if (pU && "webgpu" !== UU.backend) {
+         UU.canvas.addEventListener("webglcontextlost", (() => {
+           aU++
+         }))
+       }
+       const EU = new RK.c,
+         cU = new PK({
+           sampled: pU,
+           backend: UU.backend,
+           menuOpen: WK.s,
+           inGame: () => UU.inGame(),
+           renderLosses: () => aU + qK.D.inPage(),
+ ... (31 more added lines; see GitHub link above)
```

#### 1174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12288` → after: `L12590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12590) · [Before (L12288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12288)

```diff
-         this.update = DD, this.data = {}, this.fields = (SC ??= (0, gS.h)(), SC), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, EC.b)({
+         this.update = UU, this.data = {}, this.fields = OK(), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, SK.d)({
```
