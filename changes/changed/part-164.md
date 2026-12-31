# Changed — Bundle Modifications Report (Part 164 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `164 / 210` (**374** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 163](part-163.md) · [Part 165 →](part-165.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (702 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904)

#### 153. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2622` → after: `L2653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2653) · [Before (L2622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2622)

```diff
-         this.LK = mm, this.storage = xm, this.now = Qm, this.view = null, this.token = 0, this.hideTimer = null
+         this.Ov = UU, this.storage = pU, this.now = aU, this.view = null, this.token = 0, this.hideTimer = null
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2644` → after: `L2675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2675) · [Before (L2644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2644)

```diff
-         "arrival" === (null === (xm = this.view) || void 0 === xm ? void 0 : xm.phase) && this.view.token === mm && (this.clearTimer(), this.view = null, this.LK(null))
+         "arrival" === (null === (pU = this.view) || void 0 === pU ? void 0 : pU.phase) && this.view.token === UU && (this.clearTimer(), this.view = null, this.Ov(null))
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2656-L2657` → after: `L2687-L2688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2687-L2688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2687-L2688) · [Before (L2656-L2657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2656-L2657)

```diff
-         }, this.LK(this.view), this.hideTimer = setTimeout((() => {
-           this.hideTimer = null, this.view = null, this.LK(null), null === Om || void 0 === Om || Om()
+         }, this.Ov(this.view), this.hideTimer = setTimeout((() => {
+           this.hideTimer = null, this.view = null, this.Ov(null), null === XU || void 0 === XU || XU()
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2673` → after: `L2704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2704) · [Before (L2673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2673)

```diff
-         this.LK = mm, this.isBusy = xm, this.holdQuestPopups = Qm, this.onHeldCoinsChanged = am, this.onCoinLanded = Xm, this.onStarted = Om, this.onFinished = nm, this.onItemLanded = gm, this.now = Ym, this.held = [], this.queue = [], this.playing = null, this.token = 0
+         this.Ov = UU, this.isBusy = pU, this.holdQuestPopups = aU, this.onHeldCoinsChanged = EU, this.onCoinLanded = cU, this.onStarted = XU, this.onFinished = dU, this.onItemLanded = HU, this.now = sU, this.held = [], this.queue = [], this.playing = null, this.token = 0
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2677` → after: `L2708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2708) · [Before (L2677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2677)

```diff
-         return null !== (mm = null === (xm = this.playing) || void 0 === xm ? void 0 : xm.view) && void 0 !== mm ? mm : null
+         return null !== (UU = null === (pU = this.playing) || void 0 === pU ? void 0 : pU.view) && void 0 !== UU ? UU : null
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2683` → after: `L2714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2714) · [Before (L2683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2683)

```diff
-         return Qm - (null !== (mm = null === (xm = this.playing) || void 0 === xm ? void 0 : xm.released) && void 0 !== mm ? mm : 0)
+         return aU - (null !== (UU = null === (pU = this.playing) || void 0 === pU ? void 0 : pU.released) && void 0 !== UU ? UU : 0)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2686` → after: `L2717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2717) · [Before (L2686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2686)

```diff
-         "dailyRewardClaimed" !== mm.kind ? (this.queue.push(mm), this.Py()) : this.held.push({
+         "dailyRewardClaimed" !== UU.kind ? (this.queue.push(UU), this.rA()) : this.held.push({
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2697-L2701` → after: `L2728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2728) · [Before (L2697-L2701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2697-L2701)

```diff
-           Xm = function(mm, xm) {
-             let Qm = 0;
-             for (; Qm < xm && GQ(Qm, xm) <= mm;) Qm++;
-             return Qm
-           }(Qm, am);
+           cU = ta(aU, EU);
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2710` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2737) · [Before (L2710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2710)

```diff
-         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.LK(null)
+         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Ov(null)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2730` → after: `L2757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2757) · [Before (L2730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2730)

```diff
-         }, this.holdQuestPopups(!0), this.LK(Qm), this.onStarted(Qm)
+         }, this.holdQuestPopups(!0), this.Ov(aU), this.onStarted(aU)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2733` → after: `L2760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2760) · [Before (L2733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2733)

```diff
-         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.LK(null), this.onHeldCoinsChanged(), this.onFinished()
+         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Ov(null), this.onHeldCoinsChanged(), this.onFinished()
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2759` → after: `L2792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2792) · [Before (L2759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2759)

```diff
-         this.LK = mm, this.isBusy = xm, this.onStarted = Qm, this.now = am, this.waiting = [], this.playing = null, this.token = 0, this.itemName = mm => mm
+         this.Ov = UU, this.isBusy = pU, this.onStarted = aU, this.now = EU, this.waiting = [], this.playing = null, this.token = 0, this.itemName = UU => UU
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2763` → after: `L2796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2796) · [Before (L2763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2763)

```diff
-         return null !== (mm = null === (xm = this.playing) || void 0 === xm ? void 0 : xm.view) && void 0 !== mm ? mm : null
+         return null !== (UU = null === (pU = this.playing) || void 0 === pU ? void 0 : pU.view) && void 0 !== UU ? UU : null
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2769` → after: `L2802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2802) · [Before (L2769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2769)

```diff
-         this.waiting.push(...mm.mailLetters), this.Py()
+         this.waiting.push(...UU.mailLetters), this.rA()
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2773` → after: `L2806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2806) · [Before (L2773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2773)

```diff
-         null !== this.playing && mm - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.LK(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(mm)
+         null !== this.playing && UU - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Ov(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(UU)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2776` → after: `L2809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2809) · [Before (L2776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2776)

```diff
-         this.playing = null, this.waiting = [], this.LK(null)
+         this.playing = null, this.waiting = [], this.Ov(null)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2790` → after: `L2823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2823) · [Before (L2790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2790)

```diff
-         }, this.LK(Qm), this.onStarted(Qm)
+         }, this.Ov(aU), this.onStarted(aU)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2800` → after: `L2833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2833) · [Before (L2800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2800)

```diff
-               label: null !== (xm = mm.mailItemLabel) && void 0 !== xm ? xm : this.itemName(mm.mailItemName)
+               label: null !== (pU = UU.mailItemLabel) && void 0 !== pU ? pU : this.itemName(UU.mailItemName)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2813` → after: `L2846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2846) · [Before (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2813)

```diff
-       const xm = [`M ${mm[0].x} ${mm[0].y}`];
+       const pU = [`M ${UU[0].x} ${UU[0].y}`];
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2816` → after: `L2849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2849) · [Before (L2816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2816)

```diff
-         xm.push(`Q ${mm[am].x} ${mm[am].y} ${(mm[am].x+Qm.x)/2} ${(mm[am].y+Qm.y)/2}`)
+         pU.push(`Q ${UU[EU].x} ${UU[EU].y} ${(UU[EU].x+aU.x)/2} ${(UU[EU].y+aU.y)/2}`)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2819` → after: `L2852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2852) · [Before (L2819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2819)

```diff
-       return xm.push(`L ${Qm.x} ${Qm.y}`), xm.join(" ")
+       return pU.push(`L ${aU.x} ${aU.y}`), pU.join(" ")
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2823` → after: `L2856-L2905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2856-L2905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2856-L2905) · [Before (L2823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2823)

```diff
-       return mm < xm ? `${mm}|${xm}` : `${xm}|${mm}`
+       return UU < pU ? `${UU}|${pU}` : `${pU}|${UU}`
+     }
+ 
+     function wa(UU, pU, aU) {
+       var EU, cU;
+       const XU = new UU.graphlib.Graph;
+       XU.setGraph({
+         rankdir: "LR",
+         ranksep: 70,
+         nodesep: 14,
+         marginx: 24,
+         marginy: 24
+       }), XU.setDefaultEdgeLabel((() => ({})));
+       const dU = new Set;
+       for (const DU of pU) dU.add(DU.graphQuestId), XU.setNode(DU.graphQuestId, {
+         width: 190,
+ ... (34 more added lines; see GitHub link above)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2852` → after: `L2934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2934) · [Before (L2852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2852)

```diff
-         if (!this.UF)
+         if (!this.gM)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2865` → after: `L2947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2947) · [Before (L2865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2865)

```diff
-             Qm.e(169).then((() => Qm(10150))).then((Qm => {
+             aU.e(168).then((() => aU(10335))).then((aU => {
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2869-L2916` → after: `L2951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2951) · [Before (L2869-L2916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2869-L2916)

```diff
-               this.UF || xm !== this.graphCount || (this.layout = function(mm, xm, Qm) {
-                 var am, Xm;
-                 const Om = new mm.graphlib.Graph;
-                 Om.setGraph({
-                   rankdir: "LR",
-                   ranksep: 70,
-                   nodesep: 14,
-                   marginx: 24,
-                   marginy: 24
-                 }), Om.setDefaultEdgeLabel((() => ({})));
-                 const nm = new Set;
-                 for (const Km of xm) nm.add(Km.graphQuestId), Om.setNode(Km.graphQuestId, {
-                   width: 190,
-                   height: 52
-                 });
-                 const gm = Qm.filter((mm => nm.has(mm.graphFromId) && nm.has(mm.graphToId) && mm.graphFromId !== mm.graphToId)),
- ... (32 more removed lines; see GitHub link above)
+               this.gM || pU !== this.graphCount || (this.layout = wa(EU, UU.graphNodes, UU.graphEdges), this.show())
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2940` → after: `L2975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R2975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L2975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2975) · [Before (L2940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2940)

```diff
-         return null !== (mm = null === this.hoveredId || null === (xm = this.layout) || void 0 === xm ? void 0 : xm.plans.get(this.hoveredId)) && void 0 !== mm ? mm : new Set
+         return null !== (UU = null === this.hoveredId || null === (pU = this.layout) || void 0 === pU ? void 0 : pU.plans.get(this.hoveredId)) && void 0 !== UU ? UU : new Set
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2968` → after: `L3003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3003) · [Before (L2968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2968)

```diff
-               detail: null === Qm.graphGiverName ? Qm.graphZoneId : `${Qm.graphGiverName} \xb7 ${Qm.graphZoneId}`,
+               detail: null === aU.graphGiverName ? aU.graphZoneId : `${aU.graphGiverName} \xb7 ${aU.graphZoneId}`,
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2993` → after: `L3028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3028) · [Before (L2993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2993)

```diff
-     var pQ = Qm(10591);
+     var UE = aU(10773);
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3022-L3023` → after: `L3057-L3058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3057-L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3057-L3058) · [Before (L3022-L3023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3022-L3023)

```diff
-             "--from-x": `calc(var(--sword-size) * ${(Math.cos(Qm)*am).toFixed(3)})`,
-             "--from-y": `calc(var(--sword-size) * ${(Math.sin(Qm)*am).toFixed(3)})`,
+             "--from-x": `calc(var(--sword-size) * ${(Math.cos(aU)*EU).toFixed(3)})`,
+             "--from-y": `calc(var(--sword-size) * ${(Math.sin(aU)*EU).toFixed(3)})`,
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3026-L3027` → after: `L3061-L3062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3061-L3062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3061-L3062) · [Before (L3026-L3027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3026-L3027)

```diff
-             "--duration": `${(1.8+7*xm%5*.35).toFixed(2)}s`,
-             "--delay": `${(-.83*xm%3).toFixed(2)}s`
+             "--duration": `${(1.8+7*pU%5*.35).toFixed(2)}s`,
+             "--delay": `${(-.83*pU%3).toFixed(2)}s`
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3045-L3048` → after: `L3080-L3083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3080-L3083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3080-L3083) · [Before (L3045-L3048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3045-L3048)

```diff
-           "--distance": `${Xm.toFixed(2)}rem`,
-           "--length": `${Om.toFixed(2)}rem`,
-           "--width": `${nm}rem`,
-           "--duration": `${Math.round(gm)}ms`,
+           "--distance": `${cU.toFixed(2)}rem`,
+           "--length": `${XU.toFixed(2)}rem`,
+           "--width": `${dU}rem`,
+           "--duration": `${Math.round(HU)}ms`,
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3072-L3103` → after: `L3140-L3149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3140-L3149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3140-L3149) · [Before (L3072-L3103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3072-L3103)

```diff
-       mm.textContent = function() {
-         const mm = ma(qQ),
-           xm = ma(zQ),
-           Qm = xm => Math.exp(-mm.decay * xm) * Math.sin(mm.w * xm),
-           am = Qm(Math.atan(mm.w / mm.decay) / mm.w),
-           Xm = .25,
-           Om = 2.15,
-           nm = Math.round(215),
-           gm = [];
-         for (let Ym = 0; Ym <= nm; Ym++) {
-           const mm = Ym / nm * Om;
-           let cm = Math.sin(Math.min(mm, Xm) / Xm * Math.PI / 2) ** 2,
-             Km = 0,
-             ym = 1,
-             em = 1 - .2 * cm,
-             Fm = 1;
- ... (16 more removed lines; see GitHub link above)
+       UU.textContent = nE(), document.head.append(UU)
+     }
+ 
+     function VE(UU) {
+       const pU = null === UU ? "none" : getComputedStyle(UU).transform,
+         aU = new DOMMatrixReadOnly("none" === pU ? void 0 : pU);
+       return {
+         "--settle-y": `${aU.f.toFixed(2)}px`,
+         "--settle-turn": `${(180*Math.atan2(aU.b,aU.a)/Math.PI).toFixed(2)}deg`
+       }
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3119` → after: `L3165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3165) · [Before (L3119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3119)

```diff
-           null !== this.forging || (null !== (Qm = this.owned[(0, pQ.q)(xm, mm)]) && void 0 !== Qm ? Qm : 0) <= 0 || (this.selected[mm] = this.selected[mm] === xm ? null : xm, this.status = null, null === (am = this.onPartSelected) || void 0 === am || am.call(this), this.emit())
+           null !== this.forging || (null !== (aU = this.owned[(0, UE.s)(pU, UU)]) && void 0 !== aU ? aU : 0) <= 0 || (this.selected[UU] = this.selected[UU] === pU ? null : pU, this.status = null, null === (EU = this.onPartSelected) || void 0 === EU || EU.call(this), this.emit())
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3124` → after: `L3170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3170) · [Before (L3124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3124)

```diff
-           const Om = (0, pQ.n)(Xm);
+           const XU = (0, UE.o)(cU);
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3127` → after: `L3173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3173) · [Before (L3127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3127)

```diff
-             gm = null !== (xm = null === (Qm = this.onForgeStarted) || void 0 === Qm ? void 0 : Qm.call(this, nm.tier, nm.named, mm)) && void 0 !== xm ? xm : () => {};
+             HU = null !== (pU = null === (aU = this.onForgeStarted) || void 0 === aU ? void 0 : aU.call(this, dU.tier, dU.named, UU)) && void 0 !== pU ? pU : () => {};
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3145` → after: `L3191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3191) · [Before (L3145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3145)

```diff
-           }), am.e), this.emit(), this.requestForge(Xm)
+           }), EU.c), this.emit(), this.requestForge(cU)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3159` → after: `L3205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3205) · [Before (L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3159)

```diff
-           const Qm = (0, pQ.n)(mm.forgeForgedSwordId);
+           const aU = (0, UE.o)(UU.forgeForgedSwordId);
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3164` → after: `L3210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3210) · [Before (L3164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3164)

```diff
-               sword: null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.displayName) && void 0 !== xm ? xm : ""
+               sword: null !== (pU = null === aU || void 0 === aU ? void 0 : aU.displayName) && void 0 !== pU ? pU : ""
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3191` → after: `L3237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3237) · [Before (L3191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3191)

```diff
-           sameSword: null !== Qm && (null === (xm = (0, pQ.n)(Qm)) || void 0 === xm ? void 0 : xm.displayName) === mm.preview.name,
+           sameSword: null !== aU && (null === (pU = (0, UE.o)(aU)) || void 0 === pU ? void 0 : pU.displayName) === UU.preview.name,
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3212-L3213` → after: `L3258-L3259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3258-L3259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3258-L3259) · [Before (L3212-L3213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3212-L3213)

```diff
-           Xm = null === am ? null : (0, pQ.n)(am),
-           Om = null !== (mm = null === (xm = this.forging) || void 0 === xm ? void 0 : xm.preview) && void 0 !== mm ? mm : null === Xm ? null : this.preview(Xm);
+           cU = null === EU ? null : (0, UE.o)(EU),
+           XU = null !== (UU = null === (pU = this.forging) || void 0 === pU ? void 0 : pU.preview) && void 0 !== UU ? UU : null === cU ? null : this.preview(cU);
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3217` → after: `L3263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3263) · [Before (L3217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3217)

```diff
-           slots: pQ.m.map((mm => ({
+           slots: UE.n.map((UU => ({
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3224` → after: `L3270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3270) · [Before (L3224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3224)

```diff
-           unformedSword: pQ.k[null !== (Qm = this.selected.Blade) && void 0 !== Qm ? Qm : "Iron"].baseSword,
+           unformedSword: UE.k[null !== (aU = this.selected.Blade) && void 0 !== aU ? aU : "Iron"].baseSword,
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3259-L3260` → after: `L3305-L3306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3305-L3306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3305-L3306) · [Before (L3259-L3260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3259-L3260)

```diff
-           const Xm = (0, pQ.q)(am, mm),
-             Om = null !== (Qm = this.owned[Xm]) && void 0 !== Qm ? Qm : 0;
+           const cU = (0, UE.s)(EU, UU),
+             XU = null !== (aU = this.owned[cU]) && void 0 !== aU ? aU : 0;
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3273` → after: `L3319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3319) · [Before (L3273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3273)

```diff
-             itemName: (0, pQ.q)(Qm, mm),
+             itemName: (0, UE.s)(aU, UU),
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3284` → after: `L3330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3330) · [Before (L3284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3284)

```diff
-           value: `\xd7${mm.powerMultiplier.toFixed(2)}`,
+           value: `\xd7${UU.powerMultiplier.toFixed(2)}`,
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3288` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3334) · [Before (L3288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3288)

```diff
-           value: `\xd7${mm.damageMultiplier.toFixed(2)}`,
+           value: `\xd7${UU.damageMultiplier.toFixed(2)}`,
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3292` → after: `L3338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3338) · [Before (L3292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3292)

```diff
-           value: `\xd7${(1/mm.cooldownMultiplier).toFixed(2)}`,
+           value: `\xd7${(1/UU.cooldownMultiplier).toFixed(2)}`,
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3296` → after: `L3342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3342) · [Before (L3296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3296)

```diff
-           value: `\xd7${mm.knockbackMultiplier.toFixed(2)}`,
+           value: `\xd7${UU.knockbackMultiplier.toFixed(2)}`,
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3301` → after: `L3347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3347) · [Before (L3301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3301)

```diff
-           value: `+${mm.reachBonus.toFixed(1)}`,
+           value: `+${UU.reachBonus.toFixed(1)}`,
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3305` → after: `L3351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3351) · [Before (L3305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3305)

```diff
-           value: `${Math.round(100*mm.damageReduction)}%`,
+           value: `${Math.round(100*UU.damageReduction)}%`,
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3322` → after: `L3368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3368) · [Before (L3322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3322)

```diff
-         for (const Qm of pQ.m) {
+         for (const aU of UE.n) {
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3325` → after: `L3371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3371) · [Before (L3325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3325)

```diff
-           if (null !== am && (null !== (xm = this.owned[(0, pQ.q)(am, Qm)]) && void 0 !== xm ? xm : 0) > 0) continue;
+           if (null !== EU && (null !== (pU = this.owned[(0, UE.s)(EU, aU)]) && void 0 !== pU ? pU : 0) > 0) continue;
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3332` → after: `L3378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3378) · [Before (L3332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3332)

```diff
-             return (null !== (xm = this.owned[(0, pQ.q)(mm, Qm)]) && void 0 !== xm ? xm : 0) > 0
+             return (null !== (pU = this.owned[(0, UE.s)(UU, aU)]) && void 0 !== pU ? pU : 0) > 0
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3334` → after: `L3380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3380) · [Before (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3334)

```diff
-           this.selected[Qm] = null !== Xm && void 0 !== Xm ? Xm : null
+           this.selected[aU] = null !== cU && void 0 !== cU ? cU : null
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3352` → after: `L3398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3398) · [Before (L3352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3352)

```diff
-           }), am.e), this.emit(), this.requestBuy(this.day, mm))
+           }), EU.c), this.emit(), this.requestBuy(this.day, UU))
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3365` → after: `L3411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3411) · [Before (L3365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3365)

```diff
-               amount: String(null !== (xm = null === am || void 0 === am ? void 0 : am.smugglerDealAmount) && void 0 !== xm ? xm : 0)
+               amount: String(null !== (pU = null === EU || void 0 === EU ? void 0 : EU.smugglerDealAmount) && void 0 !== pU ? pU : 0)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3505` → after: `L3551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3551) · [Before (L3505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3505)

```diff
-           }), am.e), this.emit(), this.requestAim(mm))
+           }), EU.c), this.emit(), this.requestAim(UU))
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3514` → after: `L3560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3560) · [Before (L3514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3514)

```diff
-         return this.islands = mm.keepersChairIslands, this.favoured = mm.keepersChairFavoured, this.passage = null !== (xm = mm.keepersChairPassage) && void 0 !== xm ? xm : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Qm = mm.keepersChairAtChair) || void  … [truncated]
+         return this.islands = UU.keepersChairIslands, this.favoured = UU.keepersChairFavoured, this.passage = null !== (pU = UU.keepersChairPassage) && void 0 !== pU ? pU : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (aU = UU.keepersChairAtChair) || void  … [truncated]
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3548` → after: `L3594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3594) · [Before (L3548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3548)

```diff
-         return void 0 === xm ? mm : this.translate(xm.keepersChairIslandNameKey)
+         return void 0 === pU ? UU : this.translate(pU.keepersChairIslandNameKey)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3613` → after: `L3659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3659) · [Before (L3613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3613)

```diff
-           }), am.e), this.emit(), this.requestOpen()))
+           }), EU.c), this.emit(), this.requestOpen()))
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3647` → after: `L3693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3693) · [Before (L3647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3647)

```diff
-         return null !== (mm = null !== (xm = null === (Qm = this.pages.filter((mm => mm.reachLogIslandAwake)).at(-1)) || void 0 === Qm ? void 0 : Qm.reachLogIslandId) && void 0 !== xm ? xm : null === (am = this.pages[0]) || void 0 === am ? void 0 : am.reachLogIslandId) && void 0  … [truncated]
+         return null !== (UU = null !== (pU = null === (aU = this.pages.filter((UU => UU.reachLogIslandAwake)).at(-1)) || void 0 === aU ? void 0 : aU.reachLogIslandId) && void 0 !== pU ? pU : null === (EU = this.pages[0]) || void 0 === EU ? void 0 : EU.reachLogIslandId) && void 0  … [truncated]
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3703` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3749) · [Before (L3703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3703)

```diff
-             returner: this.buildReturner(null !== (xm = mm.reachLogPageReturner) && void 0 !== xm ? xm : null)
+             returner: this.buildReturner(null !== (pU = UU.reachLogPageReturner) && void 0 !== pU ? pU : null)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3727` → after: `L3773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3773) · [Before (L3727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3727)

```diff
-         this.LK = mm, this.translate = xm, this.requestCommand = Qm, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGaine … [truncated]
+         this.Ov = UU, this.translate = pU, this.requestCommand = aU, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGaine … [truncated]
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3734` → after: `L3780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3780) · [Before (L3734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3734)

```diff
-           this.send("socket", null !== mm && void 0 !== mm ? mm : Nm)
+           this.send("socket", null !== UU && void 0 !== UU ? UU : GU)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3736` → after: `L3782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3782) · [Before (L3736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3736)

```diff
-           this.send("tint", null !== mm && void 0 !== mm ? mm : Nm)
+           this.send("tint", null !== UU && void 0 !== UU ? UU : GU)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3749` → after: `L3795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3795) · [Before (L3749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3749)

```diff
-             count: (null !== (am = null === (Xm = this.sparkle) || void 0 === Xm ? void 0 : Xm.count) && void 0 !== am ? am : 0) + 1
+             count: (null !== (EU = null === (cU = this.sparkle) || void 0 === cU ? void 0 : cU.count) && void 0 !== EU ? EU : 0) + 1
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3758` → after: `L3804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3804) · [Before (L3758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3758)

```diff
-         this.translate = mm, this.locale = null !== xm && void 0 !== xm ? xm : this.locale, this.emit()
+         this.translate = UU, this.locale = null !== pU && void 0 !== pU ? pU : this.locale, this.emit()
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3764` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3810) · [Before (L3764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3764)

```diff
-         this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.UF = !0
+         this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.gM = !0
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3776` → after: `L3822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3822) · [Before (L3776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3776)

```diff
-           }), am.e);
+           }), EU.c);
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3793` → after: `L3839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3839) · [Before (L3793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3793)

```diff
-         this.UF || (this.snapshot = this.buildSnapshot(), this.LK(this.snapshot))
+         this.gM || (this.snapshot = this.buildSnapshot(), this.Ov(this.snapshot))
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3830` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3876) · [Before (L3830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3830)

```diff
-             } [mm]) && void 0 !== Qm ? Qm : 0
+             } [UU]) && void 0 !== aU ? aU : 0
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3860-L3861` → after: `L3906-L3907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3906-L3907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3906-L3907) · [Before (L3860-L3861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3860-L3861)

```diff
-           name: this.translate(`skyblockGame:lampLightCharm${am}`),
-           effect: this.translate(`skyblockGame:lampLightCharm${am}Effect`),
+           name: this.translate(`skyblockGame:lampLightCharm${EU}`),
+           effect: this.translate(`skyblockGame:lampLightCharm${EU}Effect`),
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3875` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3921) · [Before (L3875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3875)

```diff
-           nm = null !== (mm = null === Xm || void 0 === Xm ? void 0 : Xm.lampLightBalance) && void 0 !== mm ? mm : 0,
+           dU = null !== (UU = null === cU || void 0 === cU ? void 0 : cU.lampLightBalance) && void 0 !== UU ? UU : 0,
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3878` → after: `L3924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3924) · [Before (L3878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3878)

```diff
-           cm = "ready" !== (null === Xm || void 0 === Xm ? void 0 : Xm.lampLightStatus) || gm ? null !== (xm = this.refusalKey) && void 0 !== xm ? xm : Ym : "skyblockGame:lampLightTooFar";
+           hU = "ready" !== (null === cU || void 0 === cU ? void 0 : cU.lampLightStatus) || HU ? null !== (pU = this.refusalKey) && void 0 !== pU ? pU : sU : "skyblockGame:lampLightTooFar";
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3881` → after: `L3927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3927) · [Before (L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3881)

```diff
-           status: null !== (Qm = null === Xm || void 0 === Xm ? void 0 : Xm.lampLightStatus) && void 0 !== Qm ? Qm : "loading",
+           status: null !== (aU = null === cU || void 0 === cU ? void 0 : cU.lampLightStatus) && void 0 !== aU ? aU : "loading",
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3906` → after: `L3952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3952) · [Before (L3906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3906)

```diff
-                 name: this.translate(`skyblockGame:lampLightTint${xm.charAt(0).toUpperCase()}${xm.slice(1)}`),
+                 name: this.translate(`skyblockGame:lampLightTint${pU.charAt(0).toUpperCase()}${pU.slice(1)}`),
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3913` → after: `L3959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3959) · [Before (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3913)

```diff
-                 colour: `rgb(${Qm}, ${am}, ${Xm})`
+                 colour: `rgb(${aU}, ${EU}, ${cU})`
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3927` → after: `L3973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3973) · [Before (L3927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3927)

```diff
-         this.LK = mm, this.now = xm, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Mm.map((() => 0)), this.wornAt = Mm.map((() => -1 / 0))
+         this.Ov = UU, this.now = pU, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = yU.map((() => 0)), this.wornAt = yU.map((() => -1 / 0))
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3935` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3981) · [Before (L3935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3935)

```diff
-         if (!am.includes(!0)) return this.snapshot = null, void this.LK(null);
+         if (!EU.includes(!0)) return this.snapshot = null, void this.Ov(null);
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3941-L3942` → after: `L3987-L3988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R3987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L3987-L3988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3987-L3988) · [Before (L3941-L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3941-L3942)

```diff
-         let Ym = null !== (xm = null === Om || void 0 === Om ? void 0 : Om.pulse) && void 0 !== xm ? xm : null,
-           cm = null !== (Qm = null === Om || void 0 === Om ? void 0 : Om.flare) && void 0 !== Qm ? Qm : null;
+         let sU = null !== (pU = null === XU || void 0 === XU ? void 0 : XU.pulse) && void 0 !== pU ? pU : null,
+           hU = null !== (aU = null === XU || void 0 === XU ? void 0 : XU.flare) && void 0 !== aU ? aU : null;
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3956` → after: `L4002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4002) · [Before (L3956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3956)

```diff
-           pulse: this.isPlaying(this.pulseAt, Xm) ? Ym : null,
+           pulse: this.isPlaying(this.pulseAt, cU) ? sU : null,
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3958` → after: `L4004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4004) · [Before (L3958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3958)

```diff
-           flare: this.isPlaying(this.flareAt, Xm) ? cm : null,
+           flare: this.isPlaying(this.flareAt, cU) ? hU : null,
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3962` → after: `L4008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4008) · [Before (L3962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3962)

```diff
-         }, this.LK(this.snapshot)
+         }, this.Ov(this.snapshot)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3965` → after: `L4011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4011) · [Before (L3965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3965)

```diff
-         this.snapshot = null, this.LK(null)
+         this.snapshot = null, this.Ov(null)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3974` → after: `L4020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4020) · [Before (L3974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3974)

```diff
-         this.LK = mm, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = mm => {
+         this.Ov = UU, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = UU => {
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3982` → after: `L4028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4028) · [Before (L3982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3982)

```diff
-         this.bloom = mm.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.LK(null))
+         this.bloom = UU.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Ov(null))
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4000-L4002` → after: `L4046-L4048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4046-L4048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4046-L4048) · [Before (L4000-L4002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4000-L4002)

```diff
-         (null === nm || cm.colour !== nm.colour || cm.inRange !== nm.inRange || !Ym && cm.distance !== nm.distance) && (this.snapshot = cm, this.LK(cm));
-         const Km = em.c.computeShortestRotation(xm, (0, em.kb)([am, 0, Xm]));
-         null === this.arrow || Math.abs(Km - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Km}rad)`, this.arrowTurn = Km)
+         (null === dU || hU.colour !== dU.colour || hU.inRange !== dU.inRange || !sU && hU.distance !== dU.distance) && (this.snapshot = hU, this.Ov(hU));
+         const DU = AU.e.computeShortestRotation(pU, (0, AU.zb)([EU, 0, cU]));
+         null === this.arrow || Math.abs(DU - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${DU}rad)`, this.arrowTurn = DU)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4005` → after: `L4051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4051) · [Before (L4005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4005)

```diff
-         this.bloom = null, this.arrow = null, this.snapshot = null, this.LK(null)
+         this.bloom = null, this.arrow = null, this.snapshot = null, this.Ov(null)
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4012` → after: `L4058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4058) · [Before (L4012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4012)

```diff
-         this.LK = mm, this.now = xm, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
+         this.Ov = UU, this.now = pU, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4037` → after: `L4083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4083) · [Before (L4037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4037)

```diff
-         }, this.LK(this.snapshot)
+         }, this.Ov(this.snapshot)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4040` → after: `L4086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4086) · [Before (L4040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4040)

```diff
-         this.snapshot = null, this.LK(null)
+         this.snapshot = null, this.Ov(null)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4049` → after: `L4095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4095) · [Before (L4049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4049)

```diff
-         this.LK = mm, this.snapshot = null, this.token = 0, this.timers = []
+         this.Ov = UU, this.snapshot = null, this.token = 0, this.timers = []
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4071` → after: `L4117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4117) · [Before (L4071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4071)

```diff
-         const Xm = Math.max(null !== Qm && void 0 !== Qm ? Qm : xm, xm),
+         const cU = Math.max(null !== aU && void 0 !== aU ? aU : pU, pU),
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4098` → after: `L4144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4144) · [Before (L4098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4098)

```diff
-         this.snapshot = mm, this.LK(mm)
+         this.snapshot = UU, this.Ov(UU)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4119-L4122` → after: `L4165-L4170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4165-L4170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4165-L4170) · [Before (L4119-L4122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4119-L4122)

```diff
-       return function(mm, xm, Qm, am, Xm, Om) {
-         const nm = 4 - im(Math.floor(Xm) - (mm - Qm), Qm);
-         return 5 * im(Math.floor(Om) - (xm - am), am) + nm
-       }(am, Xm, Om, nm, xm, Qm)
+       return oU(EU, cU, XU, dU, pU, aU)
+     }
+ 
+     function OE(UU, pU, aU) {
+       const [EU, cU, XU, dU] = UU.tideChartWater;
+       return gU(EU, cU, XU, dU, pU, aU, 2) ? wE(UU, pU, aU) : -1
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4150` → after: `L4198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4198) · [Before (L4150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4150)

```diff
-         }, this.wF = mm => {
+         }, this.mM = UU => {
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4160` → after: `L4208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4208) · [Before (L4160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4160)

```diff
-               Xm = am.tideChartLit & ~(null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.tideChartLit) && void 0 !== Qm ? Qm : 0);
+               cU = EU.tideChartLit & ~(null !== (aU = null === UU || void 0 === UU ? void 0 : UU.tideChartLit) && void 0 !== aU ? aU : 0);
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4173-L4179` → after: `L4221-L4222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4221-L4222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4221-L4222) · [Before (L4173-L4179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4173-L4179)

```diff
-           Xm = null !== (Qm = null === am || void 0 === am ? void 0 : am.tideChartIsland) && void 0 !== Qm ? Qm : null,
-           Om = null === am ? -1 : function(mm, xm, Qm) {
-             const [am, Xm, Om, nm] = mm.tideChartWater;
-             return function(mm, xm, Qm, am, Xm, Om, nm) {
-               return ((Xm - mm) / (Qm + nm)) ** 2 + ((Om - xm) / (am + nm)) ** 2 <= 1
-             }(am, Xm, Om, nm, xm, Qm, 2) ? wa(mm, xm, Qm) : -1
-           }(am, mm, xm);
+           cU = null !== (aU = null === EU || void 0 === EU ? void 0 : EU.tideChartIsland) && void 0 !== aU ? aU : null,
+           XU = null === EU ? -1 : OE(EU, UU, pU);
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4223` → after: `L4266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4266) · [Before (L4223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4223)

```diff
-         return null !== (Qm = mm.tideCharts.find((mm => mm.tideChartIsland === xm))) && void 0 !== Qm ? Qm : null
+         return null !== (aU = UU.tideCharts.find((UU => UU.tideChartIsland === pU))) && void 0 !== aU ? aU : null
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4233-L4237` → after: `L4276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4276) · [Before (L4233-L4237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4233-L4237)

```diff
-         const nm = function(mm) {
-             let xm = 0;
-             for (let Qm = mm >>> 0; 0 !== Qm; Qm &= Qm - 1) xm++;
-             return xm
-           }(mm.tideChartLit),
+         const dU = mU(UU.tideChartLit),
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4246` → after: `L4285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4285) · [Before (L4246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4246)

```diff
-           em = [`${Ym}: ${cm}.`];
+           AU = [`${sU}: ${hU}.`];
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4270` → after: `L4309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4309) · [Before (L4270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4270)

```diff
-           castToken: null !== (Qm = null === (am = this.cast) || void 0 === am ? void 0 : am.token) && void 0 !== Qm ? Qm : 0
+           castToken: null !== (aU = null === (EU = this.cast) || void 0 === EU ? void 0 : EU.token) && void 0 !== aU ? aU : 0
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4286` → after: `L4325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4325) · [Before (L4286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4286)

```diff
-           Om = null !== (mm = null !== (xm = null !== (Qm = this.findChart(am, this.open ? this.picked : null)) && void 0 !== Qm ? Qm : Xm) && void 0 !== xm ? xm : this.findChart(am, this.lastIsland)) && void 0 !== mm ? mm : am.tideCharts[0],
+           XU = null !== (UU = null !== (pU = null !== (aU = this.findChart(EU, this.open ? this.picked : null)) && void 0 !== aU ? aU : cU) && void 0 !== pU ? pU : this.findChart(EU, this.lastIsland)) && void 0 !== UU ? UU : EU.tideCharts[0],
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4292` → after: `L4331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4331) · [Before (L4292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4292)

```diff
-           card: Om === Xm ? nm : this.describe(Om),
+           card: XU === cU ? dU : this.describe(XU),
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4413` → after: `L4452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4452) · [Before (L4413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4413)

```diff
-           nm = null !== (mm = null !== (xm = null === (Qm = Om.find((mm => mm.id === this.selected))) || void 0 === Qm ? void 0 : Qm.id) && void 0 !== xm ? xm : null === (am = Om[0]) || void 0 === am ? void 0 : am.id) && void 0 !== mm ? mm : "";
+           dU = null !== (UU = null !== (pU = null === (aU = XU.find((UU => UU.id === this.selected))) || void 0 === aU ? void 0 : aU.id) && void 0 !== pU ? pU : null === (EU = XU[0]) || void 0 === EU ? void 0 : EU.id) && void 0 !== UU ? UU : "";
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4428` → after: `L4502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4502) · [Before (L4428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4428)

```diff
-         this.LK = mm, this.snapshot = null
+         this.Ov = UU, this.snapshot = null
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4434-L4467` → after: `L4508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4508) · [Before (L4434-L4467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4434-L4467)

```diff
-         this.snapshot = function(mm) {
-           const [xm, Qm] = mm.hiddenWatersMapSize, am = (mm, am) => ({
-             left: 1 - mm / xm,
-             top: am / Qm
-           }), Xm = new Map;
-           for (const [nm, gm] of mm.hiddenWatersGlimpses) {
-             var Om;
-             const mm = null !== (Om = Xm.get(nm)) && void 0 !== Om ? Om : [];
-             mm.push(gm), Xm.set(nm, mm)
-           }
-           return {
-             found: mm.hiddenWatersFound,
-             total: mm.hiddenWatersTotal,
-             aspect: Qm / xm,
-             pins: mm.hiddenWatersPins.map((mm => {
-               let [xm, Qm] = mm;
- ... (18 more removed lines; see GitHub link above)
+         this.snapshot = hc(UU), this.Ov(this.snapshot)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4531` → after: `L4572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4572) · [Before (L4531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4531)

```diff
-         const Xm = null !== Qm.npcId && am.includes(Qm.npcId) ? Qm.npcId : null !== (mm = am[0]) && void 0 !== mm ? mm : null;
+         const cU = null !== aU.npcId && EU.includes(aU.npcId) ? aU.npcId : null !== (UU = EU[0]) && void 0 !== UU ? UU : null;
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4538` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4579) · [Before (L4538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4538)

```diff
-               styling: null !== (xm = null === (Qm = this.speakers.get(mm)) || void 0 === Qm ? void 0 : Qm.dialogueSpeakerStyling) && void 0 !== xm ? xm : mm,
+               styling: null !== (pU = null === (aU = this.speakers.get(UU)) || void 0 === aU ? void 0 : aU.dialogueSpeakerStyling) && void 0 !== pU ? pU : UU,
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4572` → after: `L4613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4613) · [Before (L4572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4572)

```diff
-           return [xm, "string" === typeof Qm ? Qm : this.translate(Qm.translationKey)]
+           return [pU, "string" === typeof aU ? aU : this.translate(aU.translationKey)]
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4577-L4578` → after: `L4618-L4619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4618-L4619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4618-L4619) · [Before (L4577-L4578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4577-L4578)

```diff
-       Ra = Qm(1518),
-       Ha = Qm(89);
+       Mc = aU(1641),
+       Kc = aU(106);
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4582` → after: `L4623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4623) · [Before (L4582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4582)

```diff
-       const xm = Ca.k[mm];
+       const pU = nc.f[UU];
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4615` → after: `L4656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4656) · [Before (L4615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4615)

```diff
-         const xm = null !== (mm = this.signatures) && void 0 !== mm ? mm : [],
+         const pU = null !== (UU = this.signatures) && void 0 !== UU ? UU : [],
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4620` → after: `L4661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4661) · [Before (L4620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4620)

```diff
-             key: `${mm.autographSignedAtMs}|${mm.autographSignerName}`,
+             key: `${UU.autographSignedAtMs}|${UU.autographSignerName}`,
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4739` → after: `L4780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4780) · [Before (L4739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4739)

```diff
-         }), mx), this.mailbox = new UQ(Vm, (() => Um() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Bm), this.quests.translateWithIcons = null !== Qm && void 0 !== Qm ? Qm : null, this.skills.onLevelUp = mm => {
+         }), OU), this.mailbox = new ya(KU, (() => uU() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), SU), this.quests.translateWithIcons = null !== aU && void 0 !== aU ? aU : null, this.skills.onLevelUp = UU => {
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4746` → after: `L4787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4787) · [Before (L4746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4746)

```diff
-         return null === mm || xm <= 0 || !("hudPurseCoins" in mm) ? mm : {
+         return null === UU || pU <= 0 || !("hudPurseCoins" in UU) ? UU : {
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4763` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4804) · [Before (L4763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4763)

```diff
-         this.quests.translateWithIcons = null !== Qm && void 0 !== Qm ? Qm : null, this.navigation.setTranslator(mm, xm), this.lampLight.setTranslator(mm, xm), this.mailbox.setItemName(am);
+         this.quests.translateWithIcons = null !== aU && void 0 !== aU ? aU : null, this.navigation.setTranslator(UU, pU), this.lampLight.setTranslator(UU, pU), this.mailbox.setItemName(EU);
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4771` → after: `L4812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4812) · [Before (L4771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4771)

```diff
-     var gX = Qm(1349),
+     var qc = aU(1423),
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4773-L4781` → after: `L4814-L4822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4814-L4822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4814-L4822) · [Before (L4773-L4781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4773-L4781)

```diff
-       vX = Qm(16),
-       cX = Qm(42764),
-       KX = Qm(7065),
-       yX = Qm(2873),
-       eX = Qm(2653),
-       FX = Qm(10667),
-       bX = Qm(1469),
-       VX = Qm(1920),
-       DX = Qm(2325);
+       Rc = aU(28),
+       Fc = aU(43370),
+       Pc = aU(7209),
+       Ic = aU(2926),
+       Zc = aU(2716),
+       xc = aU(10837),
+       zc = aU(1609),
+       Bc = aU(2010),
+       uc = aU(2378);
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4791-L4792` → after: `L4832-L4833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4832-L4833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4832-L4833) · [Before (L4791-L4792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4791-L4792)

```diff
-           Xm = [...null !== (xm = null === am || void 0 === am ? void 0 : am.querySelectorAll(".SkyblockQuestStep.active, .SkyblockQuestStep.ready")) && void 0 !== xm ? xm : []],
-           Om = null !== (Qm = null === am || void 0 === am ? void 0 : am.querySelector(".SkyblockQuestStep.ready")) && void 0 !== Qm ? Qm : Xm[0];
+           cU = [...null !== (pU = null === EU || void 0 === EU ? void 0 : EU.querySelectorAll(".SkyblockQuestStep.active, .SkyblockQuestStep.ready")) && void 0 !== pU ? pU : []],
+           XU = null !== (aU = null === EU || void 0 === EU ? void 0 : EU.querySelector(".SkyblockQuestStep.ready")) && void 0 !== aU ? aU : cU[0];
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4801` → after: `L4842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4842) · [Before (L4801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4801)

```diff
-             cm = nm > DX.e ? Math.min(gm(xm), ...Ym) : 0,
+             hU = dU > uc.c ? Math.min(HU(pU), ...sU) : 0,
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4803` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4844) · [Before (L4803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4803)

```diff
-           return cm > 0 && Km > 0 && am.style.setProperty(tX, `${Km}px`), am.scrollTop = cm, Xm
+           return hU > 0 && DU > 0 && EU.style.setProperty(Lc, `${DU}px`), EU.scrollTop = hU, cU
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4826` → after: `L4867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4867) · [Before (L4826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4826)

```diff
-     var ZX = Qm(1375);
+     var ic = aU(1455);
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4840` → after: `L4896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4896) · [Before (L4840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4840)

```diff
-       const Xm = (0, VX.h)(aX, xm.getHudSnapshot()),
+       const cU = (0, Bc.e)(rc, pU.getHudSnapshot()),
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4842` → after: `L4898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4898) · [Before (L4842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4842)

```diff
-       (0, VX.d)(jx, (mm => {
+       (0, Bc.c)(Ea, (UU => {
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4846-L4860` → after: `L4902-L4903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4902-L4903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4902-L4903) · [Before (L4846-L4860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4846-L4860)

```diff
-       (0, VX.d)(rQ, (mm => {
-         ! function(mm, xm) {
-           if (null === mm || "function" !== typeof mm.animate) return;
-           const Qm = xm ? 1.35 : 1.15;
-           mm.animate([{
-             transform: "scale(1)"
-           }, {
-             transform: `scale(${Qm})`
-           }, {
-             transform: "scale(1)"
-           }], {
-             duration: xm ? 320 : 160,
-             easing: "ease-out"
-           }), mm.classList.toggle("Receiving", !xm), xm && (mm.classList.remove("Shine"), mm.offsetWidth, mm.classList.add("Shine"))
-         }(gm.current, mm)
+       (0, Bc.c)(Sa, (UU => {
+         ec(HU.current, UU)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4864` → after: `L4907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4907) · [Before (L4864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4864)

```diff
-       } = (0, bX.A)(), {
+       } = (0, zc.J)(), {
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4866-L4867` → after: `L4909-L4910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4909-L4910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4909-L4910) · [Before (L4866-L4867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4866-L4867)

```diff
-       } = (0, vX.s)(["isTouchScreen"]), [Km, ym] = (0, Sm.useState)(null);
-       return (0, KX.t)(Km, ".SkyblockRightHud", ".SkyblockRightHud", kX), (0, KX.u)(Km, AX), null !== Xm || Qm ? (0, ZX.jsx)(cX.c, {
+       } = (0, Rc.o)(["isTouchScreen"]), [DU, vU] = (0, IU.useState)(null);
+       return (0, Pc.u)(DU, ".SkyblockRightHud", ".SkyblockRightHud", jc), (0, Pc.y)(DU, Sc), null !== cU || aU ? (0, ic.jsx)(Fc.d, {
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4886` → after: `L4929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4929) · [Before (L4886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4886)

```diff
-                       color: em.s.cyanUiText
+                       color: AU.y.cyanUiText
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4891` → after: `L4934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4934) · [Before (L4891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4891)

```diff
-                       color: em.s.goldUiText
+                       color: AU.y.goldUiText
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4894` → after: `L4937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4937) · [Before (L4894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4894)

```diff
-                       level: (0, FX.f)(Om)
+                       level: (0, xc.g)(XU)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4906` → after: `L4949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4949) · [Before (L4906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4906)

```diff
-                   }), (0, FX.f)(Xm.hudPurseCoins)]
+                   }), (0, xc.g)(cU.hudPurseCoins)]
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4910` → after: `L4953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4953) · [Before (L4910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4910)

```diff
-                 children: (0, ZX.jsx)(eX.b, {
+                 children: (0, ic.jsx)(Zc.c, {
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4922` → after: `L4965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4965) · [Before (L4922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4922)

```diff
-     var SX = Qm(66245);
+     var tc = aU(67125);
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4930` → after: `L4973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4973) · [Before (L4930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4930)

```diff
-       } = (0, bX.A)();
+       } = (0, zc.J)();
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4935` → after: `L4978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4978) · [Before (L4935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4935)

```diff
-         children: (0, ZX.jsx)(SX.b, {
+         children: (0, ic.jsx)(tc.c, {
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4940` → after: `L4983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4983) · [Before (L4940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4940)

```diff
-     const rX = Qm(66426),
+     const yc = aU(67324),
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4945` → after: `L4988-L5019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4988-L5019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4988-L5019) · [Before (L4945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4945)

```diff
-       return null !== (Qm = dX[mm]) && void 0 !== Qm ? Qm : dX[xm]
+       return null !== (aU = kc[UU]) && void 0 !== aU ? aU : kc[pU]
+     }
+ 
+     function gc(UU, pU) {
+       return [{
+         id: 0,
+         imageKey: UU,
+         geometryKey: pU,
+         phase: "shown"
+       }]
+     }
+ 
+     function mc(UU, pU, aU) {
+       const EU = UU[UU.length - 1];
+       if (EU.imageKey === pU && EU.geometryKey === aU) return UU;
+       const cU = {
+ ... (16 more added lines; see GitHub link above)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4956-L4976` → after: `L5030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5030) · [Before (L4956-L4976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4956-L4976)

```diff
-       const [nm, gm] = (0, Sm.useState)((() => function(mm, xm) {
-         return [{
-           id: 0,
-           imageKey: mm,
-           geometryKey: xm,
-           phase: "shown"
-         }]
-       }(xm, am))), Ym = function(mm, xm, Qm) {
-         const am = mm[mm.length - 1];
-         if (am.imageKey === xm && am.geometryKey === Qm) return mm;
-         const Xm = {
-           id: am.id + 1,
-           imageKey: xm,
-           geometryKey: Qm,
-           phase: "entering"
-         };
- ... (5 more removed lines; see GitHub link above)
+       const [dU, HU] = (0, IU.useState)((() => gc(pU, EU))), sU = mc(dU, pU, EU);
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4986-L4991` → after: `L5040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5040) · [Before (L4986-L4991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4986-L4991)

```diff
-             gm((xm => function(mm, xm) {
-               return mm.flatMap((mm => mm.id !== xm ? [mm] : "leaving" === mm.phase ? [] : [{
-                 ...mm,
-                 phase: "shown"
-               }]))
-             }(xm, mm.id)))
+             HU((pU => wc(pU, UU.id)))
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4996-L4997` → after: `L5045-L5046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5045-L5046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5045-L5046) · [Before (L4996-L4997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4996-L4997)

```diff
-     var fX = Qm(7663),
-       hX = Qm(1934);
+     var UX = aU(7812),
+       pX = aU(2018);
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5037` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5086) · [Before (L5037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5037)

```diff
-             transform: `scaleX(${xm/100})`
+             transform: `scaleX(${pU/100})`
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5089-L5119` → after: `L5170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5170) · [Before (L5089-L5119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5089-L5119)

```diff
-             for (const xm of function(mm, xm, Qm) {
-                 const am = [],
-                   Xm = [...mm].sort(((mm, xm) => Number(xm.portal) - Number(mm.portal) || mm.id.localeCompare(xm.id)));
-                 for (const Om of Xm) {
-                   const mm = mm => Math.max(Om.width / 2, Math.min(xm - Om.width / 2, mm)),
-                     Xm = mm => Math.max(Om.height / 2, Math.min(Qm - Om.height / 2, mm)),
-                     nm = [mm(Om.x)],
-                     gm = [Xm(Om.y)];
-                   for (const xm of am) nm.push(mm(xm.x - (xm.width + Om.width) / 2 - 4), mm(xm.x + (xm.width + Om.width) / 2 + 4)), gm.push(Xm(xm.y - (xm.height + Om.height) / 2 - 4), Xm(xm.y + (xm.height + Om.height) / 2 + 4));
-                   let Ym = {
-                       ...Om,
-                       x: nm[0],
-                       y: gm[0]
-                     },
-                     cm = 1 / 0,
-                     Km = 1 / 0;
- ... (15 more removed lines; see GitHub link above)
+             for (const pU of dX(HU, UU, aU)) {
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5121` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5172) · [Before (L5121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5121)

```diff
-               mm.style.left = `${xm.x}px`, mm.style.top = `${xm.y}px`
+               UU.style.left = `${pU.x}px`, UU.style.top = `${pU.y}px`
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5133-L5134` → after: `L5184-L5185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5184-L5185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5184-L5185) · [Before (L5133-L5134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5133-L5134)

```diff
-     var BX = Qm(66236),
-       pX = Qm(66224);
+     var sX = aU(67115),
+       hX = aU(67100);
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5142` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5193) · [Before (L5142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5142)

```diff
-       const gm = (0, VX.h)(Km, Om.getSnapshot()),
+       const HU = (0, Bc.e)(DU, XU.getSnapshot()),
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5145` → after: `L5196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5196) · [Before (L5145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5145)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5151` → after: `L5202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5202) · [Before (L5151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5151)

```diff
-         Vm = (0, BX.e)(em, bm, `${gm.open}|${gm.tab}|${null===ym||void 0===ym||null===(xm=ym.background)||void 0===xm?void 0:xm.geometryKey}`, null !== (Qm = null === ym || void 0 === ym || null === (am = ym.background) || void 0 === am ? void 0 : am.ratio) && void 0 !== Qm ? Qm  … [truncated]
+         KU = (0, sX.d)(AU, MU, `${HU.open}|${HU.tab}|${null===vU||void 0===vU||null===(pU=vU.background)||void 0===pU?void 0:pU.geometryKey}`, null !== (aU = null === vU || void 0 === vU || null === (EU = vU.background) || void 0 === EU ? void 0 : EU.ratio) && void 0 !== aU ? aU  … [truncated]
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5155` → after: `L5206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5206) · [Before (L5155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5155)

```diff
-           "--map-ratio": String(null !== (Xm = null === Dm || void 0 === Dm ? void 0 : Dm.ratio) && void 0 !== Xm ? Xm : 2),
+           "--map-ratio": String(null !== (cU = null === VU || void 0 === VU ? void 0 : VU.ratio) && void 0 !== cU ? cU : 2),
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5160` → after: `L5211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5211) · [Before (L5160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5160)

```diff
-           transform: `translate(${100*Vm.view.x}%, ${100*Vm.view.y}%) scale(${Vm.view.zoom})`
+           transform: `translate(${100*KU.view.x}%, ${100*KU.view.y}%) scale(${KU.view.zoom})`
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5201` → after: `L5252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5252) · [Before (L5201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5201)

```diff
-             }), (0, ZX.jsx)(hX.h, {
+             }), (0, ic.jsx)(pX.f, {
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5218` → after: `L5269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5269) · [Before (L5218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5218)

```diff
-                 style: bm ? Pm : void 0,
+                 style: MU ? CU : void 0,
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5251-L5252` → after: `L5302-L5303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5302-L5303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5302-L5303) · [Before (L5251-L5252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5251-L5252)

```diff
-                         left: `${mm.position[0]}%`,
-                         top: `${mm.position[1]}%`
+                         left: `${UU.position[0]}%`,
+                         top: `${UU.position[1]}%`
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5254` → after: `L5305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5305) · [Before (L5254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5254)

```diff
-                       children: [(0, ZX.jsxs)(hX.f, {
+                       children: [(0, ic.jsxs)(pX.c, {
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5270` → after: `L5321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5321) · [Before (L5270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5270)

```diff
-                           children: (0, ZX.jsx)(SX.b, {
+                           children: (0, ic.jsx)(tc.c, {
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5287-L5288` → after: `L5338-L5339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5338-L5339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5338-L5339) · [Before (L5287-L5288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5287-L5288)

```diff
-                       left: `clamp(3rem, ${mm.position[0]}%, calc(100% - 3rem))`,
-                       top: `clamp(2rem, ${mm.position[1]}%, calc(100% - 2rem))`
+                       left: `clamp(3rem, ${UU.position[0]}%, calc(100% - 3rem))`,
+                       top: `clamp(2rem, ${UU.position[1]}%, calc(100% - 2rem))`
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5290` → after: `L5341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5341) · [Before (L5290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5290)

```diff
-                     children: (0, ZX.jsxs)(hX.f, {
+                     children: (0, ic.jsxs)(pX.c, {
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5302` → after: `L5353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5353) · [Before (L5302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5302)

```diff
-                         children: (0, ZX.jsx)(SX.b, {
+                         children: (0, ic.jsx)(tc.c, {
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5314` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5365) · [Before (L5314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5314)

```diff
-               }), bm && (0, ZX.jsx)(pX.c, {
+               }), MU && (0, ic.jsx)(hX.e, {
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5354` → after: `L5405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5405) · [Before (L5354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5354)

```diff
-       } = (0, bX.A)(), {
+       } = (0, zc.J)(), {
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5356` → after: `L5407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5407) · [Before (L5356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5356)

```diff
-       } = (0, vX.s)(["isTouchScreen"]);
+       } = (0, Rc.o)(["isTouchScreen"]);
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5360` → after: `L5411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5411) · [Before (L5360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5360)

```diff
-         children: [Om && (0, ZX.jsx)(hX.f, {
+         children: [XU && (0, ic.jsx)(pX.c, {
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5386-L5387` → after: `L5437-L5438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5437-L5438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5437-L5438) · [Before (L5386-L5387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5386-L5387)

```diff
-                 left: `${mm.position[0]}%`,
-                 top: `${mm.position[1]}%`,
+                 left: `${UU.position[0]}%`,
+                 top: `${UU.position[1]}%`,
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5391` → after: `L5442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5442) · [Before (L5391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5391)

```diff
-               children: (0, ZX.jsx)(SX.b, {
+               children: (0, ic.jsx)(tc.c, {
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5398` → after: `L5449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5449) · [Before (L5398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5398)

```diff
-             children: (0, ZX.jsx)(SX.b, {
+             children: (0, ic.jsx)(tc.c, {
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5436` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5487) · [Before (L5436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5436)

```diff
-       } = (0, bX.A)(), Xm = (0, VX.h)(jx, xm.getSnapshot()), Om = NX();
+       } = (0, zc.J)(), cU = (0, Bc.e)(Ea, pU.getSnapshot()), XU = EX();
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5438` → after: `L5489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5489) · [Before (L5438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5438)

```diff
-         children: ["hud" === Qm && (0, ZX.jsx)(cX.c, {
+         children: ["hud" === aU && (0, ic.jsx)(Fc.d, {
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5459` → after: `L5510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5510) · [Before (L5459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5459)

```diff
-         }), "hud" === Qm && (0, ZX.jsx)(cX.c, {
+         }), "hud" === aU && (0, ic.jsx)(Fc.d, {
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5505` → after: `L5556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5556) · [Before (L5505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5505)

```diff
-               }), (0, ZX.jsx)(hX.h, {
+               }), (0, ic.jsx)(pX.f, {
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5514` → after: `L5565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5565) · [Before (L5514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5514)

```diff
-                 children: Xm.skills.map((mm => (0, ZX.jsxs)(hX.f, {
+                 children: cU.skills.map((UU => (0, ic.jsxs)(pX.c, {
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5539` → after: `L5590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5590) · [Before (L5539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5539)

```diff
-                       label: `${mm.label}: ${mm.xp}`
+                       label: `${UU.label}: ${UU.xp}`
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5586-L5588` → after: `L5637-L5639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5637-L5639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5637-L5639) · [Before (L5586-L5588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5586-L5588)

```diff
-     var jX = Qm(1809),
-       qX = Qm(8578),
-       zX = Qm(454);
+     var MX = aU(1906),
+       KX = aU(8716),
+       VX = aU(467);
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5614` → after: `L5665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5665) · [Before (L5614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5614)

```diff
-           label: `${(0,zX.Qb)(xm)}: ${am}`
+           label: `${(0,VX.Sb)(pU)}: ${EU}`
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5646` → after: `L5697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5697) · [Before (L5646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5646)

```diff
-                   children: (0, ZX.jsx)(qX.b, {
+                   children: (0, ic.jsx)(KX.e, {
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5650` → after: `L5701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5701) · [Before (L5650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5650)

```diff
-                   children: (0, ZX.jsx)(qX.b, {
+                   children: (0, ic.jsx)(KX.e, {
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5668` → after: `L5719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5719) · [Before (L5668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5668)

```diff
-                 children: (0, ZX.jsx)(qX.b, {
+                 children: (0, ic.jsx)(KX.e, {
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5688-L5689` → after: `L5739-L5740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5739-L5740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5739-L5740) · [Before (L5688-L5689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5688-L5689)

```diff
-       } = (0, bX.A)(), Xm = xm.focusStep;
-       return (0, ZX.jsxs)(hX.f, {
+       } = (0, zc.J)(), cU = pU.focusStep;
+       return (0, ic.jsxs)(pX.c, {
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5700` → after: `L5751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5751) · [Before (L5700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5700)

```diff
-             children: (0, ZX.jsx)(qX.b, {
+             children: (0, ic.jsx)(KX.e, {
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5728` → after: `L5779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5779) · [Before (L5728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5728)

```diff
-       const am = (0, VX.h)(Cx, xm.getSnapshot()),
+       const EU = (0, Bc.e)(Ha, pU.getSnapshot()),
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5731` → after: `L5782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5782) · [Before (L5731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5731)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5749` → after: `L5800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5800) · [Before (L5749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5749)

```diff
-                   children: (0, ZX.jsx)(qX.b, {
+                   children: (0, ic.jsx)(KX.e, {
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5781` → after: `L5832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5832) · [Before (L5781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5781)

```diff
-               }), (0, ZX.jsx)(hX.h, {
+               }), (0, ic.jsx)(pX.f, {
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5826` → after: `L5877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5877) · [Before (L5826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5826)

```diff
-                   children: (0, ZX.jsx)(qX.b, {
+                   children: (0, ic.jsx)(KX.e, {
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5831` → after: `L5882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5882) · [Before (L5831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5831)

```diff
-                   children: (0, ZX.jsx)(qX.b, {
+                   children: (0, ic.jsx)(KX.e, {
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5846` → after: `L5897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5897) · [Before (L5846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5846)

```diff
-                 }), !am.detail.completed && !am.detail.tracked && (0, ZX.jsx)(hX.l, {
+                 }), !EU.detail.completed && !EU.detail.tracked && (0, ic.jsx)(pX.j, {
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5850` → after: `L5901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5901) · [Before (L5850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5850)

```diff
-                 }), am.detail.canViewDialogue && (0, ZX.jsx)(hX.f, {
+                 }), EU.detail.canViewDialogue && (0, ic.jsx)(pX.c, {
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5861-L5862` → after: `L5912-L5913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5912-L5913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5912-L5913) · [Before (L5861-L5862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5861-L5862)

```diff
-     var xO = Qm(1835),
-       QO = Qm(1794);
+     var WX = aU(1932),
+       qX = aU(1882);
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5865-L5866` → after: `L5916-L5917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5916-L5917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5916-L5917) · [Before (L5865-L5866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5865-L5866)

```diff
-       const Om = mm => "linear" === Xm ? mm : {
-           Bm: Xm,
+       const XU = UU => "linear" === cU ? UU : {
+           Kc: cU,
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5875` → after: `L5926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5926) · [Before (L5875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5875)

```diff
-         Um: xm,
+         Dc: pU,
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5877` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R5928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L5928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5928) · [Before (L5877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5877)

```diff
-         wm: nm
+         Ac: dU
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6001-L6004` → after: `L6057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6057) · [Before (L6001-L6004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6001-L6004)

```diff
-       } = xm, [em, Fm] = eO(Km), [bm, Vm] = eO(ym), Dm = -Om, um = -nm, [Pm, tm, Jm] = function(mm, xm) {
-         const [Qm, am, Xm] = [-yO[0], yO[1], -yO[2]], Om = Qm * Math.cos(xm) - am * Math.sin(xm), nm = Qm * Math.sin(xm) + am * Math.cos(xm);
-         return [Om - Qm, -(nm * Math.cos(mm) - Xm * Math.sin(mm) - am), nm * Math.sin(mm) + Xm * Math.cos(mm) - Xm]
-       }(Dm, um), Am = Qm([0, -am, Xm]);
+       } = pU, [AU, nU] = YX(DU), [MU, KU] = YX(vU), VU = -XU, bU = -dU, [CU, rU, TU] = NX(VU, bU), fU = aU([0, -EU, cU]);
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6035-L6037` → after: `L6088-L6090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6088-L6090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6088-L6090) · [Before (L6035-L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6035-L6037)

```diff
-     var bO = Qm(42556),
-       VO = Qm(65981),
-       DO = Qm(42552);
+     var GX = aU(43191),
+       SX = aU(66832),
+       iX = aU(43185);
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6045-L6046` → after: `L6098-L6099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6098-L6099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6098-L6099) · [Before (L6045-L6046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6045-L6046)

```diff
-         [nm, gm] = null !== (am = mm.legs) && void 0 !== am ? am : [0, 0],
-         [Ym, cm] = null !== (Xm = xm.legs) && void 0 !== Xm ? Xm : [0, 0];
+         [dU, HU] = null !== (EU = UU.legs) && void 0 !== EU ? EU : [0, 0],
+         [sU, hU] = null !== (cU = pU.legs) && void 0 !== cU ? cU : [0, 0];
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6252` → after: `L6305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6305) · [Before (L6252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6252)

```diff
-         return [xm, (0, DO.e)((0, bO.b)(Qm), xm)]
+         return [pU, (0, iX.e)((0, GX.d)(aU), pU)]
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6256-L6260` → after: `L6309-L6315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6309-L6315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6309-L6315) · [Before (L6256-L6260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6256-L6260)

```diff
-       const xm = function(mm) {
-         var xm;
-         const Qm = (0, VO.d)(mm).poseRig;
-         return null !== (xm = SO[mm]) && void 0 !== xm ? xm : void 0 === Qm ? null : oO[Qm]
-       }(mm);
+       var pU;
+       const aU = (0, SX.d)(UU).poseRig;
+       return null !== (pU = gX[UU]) && void 0 !== pU ? pU : void 0 === aU ? null : oX[aU]
+     }
+ 
+     function OX(UU) {
+       const pU = wX(UU);
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6269` → after: `L6324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6324) · [Before (L6269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6269)

```diff
-     const sO = (0, Sm.lazy)((() => (0, QO.d)(Qm.e(296).then((() => Qm(68536))), (mm => mm.MobPreview))));
+     const pd = (0, IU.lazy)((() => (0, qX.c)(aU.e(297).then((() => aU(69410))), (UU => UU.MobPreview))));
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6279` → after: `L6334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6334) · [Before (L6279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6279)

```diff
-       } = (0, bX.A)(), gm = NX(), {
+       } = (0, zc.J)(), HU = EX(), {
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6298` → after: `L6353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6353) · [Before (L6298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6298)

```diff
-           }), (0, ZX.jsx)(hX.h, {
+           }), (0, ic.jsx)(pX.f, {
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6306` → after: `L6361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6361) · [Before (L6306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6306)

```diff
-             children: [(0, ZX.jsx)(hX.f, {
+             children: [(0, ic.jsx)(pX.c, {
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6328` → after: `L6383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6383) · [Before (L6328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6328)

```diff
-                   animation: null !== (xm = rO(Ym.bossMobType)) && void 0 !== xm ? xm : void 0
+                   animation: null !== (pU = OX(sU.bossMobType)) && void 0 !== pU ? pU : void 0
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6335` → after: `L6390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6390) · [Before (L6335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6335)

```diff
-             }), (0, ZX.jsx)(hX.f, {
+             }), (0, ic.jsx)(pX.c, {
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6356` → after: `L6411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6411) · [Before (L6356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6356)

```diff
-               children: null !== (Qm = Ym.bossName) && void 0 !== Qm ? Qm : "???"
+               children: null !== (aU = sU.bossName) && void 0 !== aU ? aU : "???"
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6374` → after: `L6429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6429) · [Before (L6374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6374)

```diff
-               }), null === Ym.lockedHintHighlight && (null !== (am = Ym.lockedHint) && void 0 !== am ? am : Ym.summary)]
+               }), null === sU.lockedHintHighlight && (null !== (EU = sU.lockedHint) && void 0 !== EU ? EU : sU.summary)]
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6386` → after: `L6441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6441) · [Before (L6386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6386)

```diff
-           }), (0, ZX.jsx)(hX.t, {
+           }), (0, ic.jsx)(pX.m, {
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6401` → after: `L6456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6456) · [Before (L6401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6401)

```diff
-       return (0, ZX.jsxs)(hX.f, {
+       return (0, ic.jsxs)(pX.c, {
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6436` → after: `L6491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6491) · [Before (L6436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6436)

```diff
-       const Qm = (0, VX.h)(xQ, xm.getSnapshot()),
+       const aU = (0, Bc.e)(va, pU.getSnapshot()),
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6439` → after: `L6494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6494) · [Before (L6439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6439)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6466` → after: `L6521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6521) · [Before (L6466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6466)

```diff
-             }), (0, ZX.jsx)(hX.h, {
+             }), (0, ic.jsx)(pX.f, {
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6512` → after: `L6567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6567) · [Before (L6512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6512)

```diff
-       return (0, ZX.jsxs)(hX.f, {
+       return (0, ic.jsxs)(pX.c, {
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6538` → after: `L6593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6593) · [Before (L6538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6538)

```diff
-             label: `${xm.name}: ${xm.progress}`
+             label: `${pU.name}: ${pU.progress}`
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6553` → after: `L6608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6608) · [Before (L6553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6553)

```diff
-       } = (0, bX.A)();
+       } = (0, zc.J)();
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6589` → after: `L6644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6644) · [Before (L6589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6589)

```diff
-       const Qm = (0, VX.h)(AQ, xm.getSnapshot()),
+       const aU = (0, Bc.e)(Ba, pU.getSnapshot()),
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6592` → after: `L6647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6647) · [Before (L6592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6592)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6616` → after: `L6671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6671) · [Before (L6616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6616)

```diff
-             }), (0, ZX.jsx)(hX.h, {
+             }), (0, ic.jsx)(pX.f, {
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6623` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6678) · [Before (L6623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6623)

```diff
-             children: Qm.categories.map((mm => (0, ZX.jsxs)(hX.f, {
+             children: aU.categories.map((UU => (0, ic.jsxs)(pX.c, {
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6671` → after: `L6726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6726) · [Before (L6671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6671)

```diff
-       const Qm = (0, VX.h)(NQ, xm.getSnapshot()),
+       const aU = (0, Bc.e)(ka, pU.getSnapshot()),
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6674` → after: `L6729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6729) · [Before (L6674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6674)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6698` → after: `L6753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6753) · [Before (L6698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6698)

```diff
-             }), (0, ZX.jsx)(hX.h, {
+             }), (0, ic.jsx)(pX.f, {
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6705` → after: `L6760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6760) · [Before (L6705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6705)

```diff
-               children: am(`skyblockDevQuests:state_${mm}`)
+               children: EU(`skyblockDevQuests:state_${UU}`)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6719` → after: `L6774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6774) · [Before (L6719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6719)

```diff
-               }), am(`skyblockDevQuests:edge_${mm}`)]
+               }), EU(`skyblockDevQuests:edge_${UU}`)]
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6800` → after: `L6855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6855) · [Before (L6800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6800)

```diff
-         "--pop-at": `${LQ}ms`,
+         "--pop-at": `${sE}ms`,
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6806` → after: `L6861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6861) · [Before (L6806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6806)

```diff
-         "--ember-left": `${(4+92*(.618034*xm%1)).toFixed(1)}%`,
+         "--ember-left": `${(4+92*(.618034*pU%1)).toFixed(1)}%`,
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6809-L6810` → after: `L6864-L6865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6864-L6865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6864-L6865) · [Before (L6809-L6810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6809-L6810)

```diff
-         "--ember-duration": `${(5.5+7*xm%5*.9).toFixed(1)}s`,
-         "--ember-delay": `${(-1.37*xm%8).toFixed(2)}s`
+         "--ember-duration": `${(5.5+7*pU%5*.9).toFixed(1)}s`,
+         "--ember-delay": `${(-1.37*pU%8).toFixed(2)}s`
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6834` → after: `L6889-L6915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6889-L6915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6889-L6915) · [Before (L6834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6834)

```diff
-       mm.style.setProperty("--part-size", `${Math.floor(Math.max(am,Math.min(...Om)))}px`)
+       UU.style.setProperty("--part-size", `${Math.floor(Math.max(EU,Math.min(...XU)))}px`)
+     }
+ 
+     function Vd() {
+       const UU = (0, IU.useRef)(null),
+         pU = (0, IU.useRef)(null);
+       return (0, IU.useLayoutEffect)((() => {
+         null !== UU.current && Kd(UU.current)
+       })), (0, IU.useCallback)((aU => {
+         var EU;
+         null === (EU = pU.current) || void 0 === EU || EU.disconnect(), pU.current = null, UU.current = aU, null !== aU && (pU.current = new ResizeObserver((() => {
+           Kd(aU)
+         })), pU.current.observe(aU))
+       }), [])
+     }
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6842` → after: `L6923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6923) · [Before (L6842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6842)

```diff
-       const gm = (0, VX.h)(aa, nm.getSnapshot()),
+       const HU = (0, Bc.e)(bE, dU.getSnapshot()),
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6845` → after: `L6926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6926) · [Before (L6845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6845)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6847-L6870` → after: `L6928-L6929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6928-L6929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6928-L6929) · [Before (L6847-L6870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6847-L6870)

```diff
-         Km = function() {
-           const mm = (0, Sm.useRef)(null),
-             xm = (0, Sm.useRef)(null);
-           return (0, Sm.useLayoutEffect)((() => {
-             null !== mm.current && iO(mm.current)
-           })), (0, Sm.useCallback)((Qm => {
-             var am;
-             null === (am = xm.current) || void 0 === am || am.disconnect(), xm.current = null, mm.current = Qm, null !== Qm && (xm.current = new ResizeObserver((() => {
-               iO(Qm)
-             })), xm.current.observe(Qm))
-           }), [])
-         }(),
-         ym = function(mm) {
-           const xm = (0, Sm.useRef)(null);
-           return (0, Sm.useLayoutEffect)((() => {
-             const mm = xm.current;
- ... (8 more removed lines; see GitHub link above)
+         DU = Vd(),
+         vU = bd(null === (pU = HU.preview) || void 0 === pU ? void 0 : pU.name),
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6874` → after: `L6933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6933) · [Before (L6874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6874)

```diff
-         Dm = null !== (Qm = null === Vm || void 0 === Vm ? void 0 : Vm.preview.tier) && void 0 !== Qm ? Qm : 0,
+         VU = null !== (aU = null === KU || void 0 === KU ? void 0 : KU.preview.tier) && void 0 !== aU ? aU : 0,
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6890-L6893` → after: `L6949-L6952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6949-L6952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6949-L6952) · [Before (L6890-L6893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6890-L6893)

```diff
-                 "--x0": `${(.15*Om).toFixed(2)}rem`,
-                 "--y0": `${(.15*nm).toFixed(2)}rem`,
-                 "--x": `${Om.toFixed(2)}rem`,
-                 "--y": `${nm.toFixed(2)}rem`,
+                 "--x0": `${(.15*XU).toFixed(2)}rem`,
+                 "--y0": `${(.15*dU).toFixed(2)}rem`,
+                 "--x": `${XU.toFixed(2)}rem`,
+                 "--y": `${dU.toFixed(2)}rem`,
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6895-L6896` → after: `L6954-L6955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R6954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L6954-L6955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6954-L6955) · [Before (L6895-L6896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6895-L6896)

```diff
-                 "--size": `${cm.toFixed(2)}rem`,
-                 "--duration": `${Math.round(Km)}ms`,
+                 "--size": `${hU.toFixed(2)}rem`,
+                 "--duration": `${Math.round(DU)}ms`,
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6941` → after: `L7000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7000) · [Before (L6941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6941)

```diff
-             }), (0, ZX.jsx)(hX.h, {
+             }), (0, ic.jsx)(pX.f, {
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6981` → after: `L7040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7040) · [Before (L6981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6981)

```diff
-                 "--tier": null === tm ? "transparent" : em.Y[tm.enchantmentTier]
+                 "--tier": null === rU ? "transparent" : AU.gb[rU.enchantmentTier]
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7066` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7125) · [Before (L7066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7066)

```diff
-               }), (0, ZX.jsxs)(hX.t, {
+               }), (0, ic.jsxs)(pX.m, {
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7073-L7080` → after: `L7132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7132) · [Before (L7073-L7080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7073-L7080)

```diff
-                   bm.current = function(mm) {
-                     const xm = null === mm ? "none" : getComputedStyle(mm).transform,
-                       Qm = new DOMMatrixReadOnly("none" === xm ? void 0 : xm);
-                     return {
-                       "--settle-y": `${Qm.f.toFixed(2)}px`,
-                       "--settle-turn": `${(180*Math.atan2(Qm.b,Qm.a)/Math.PI).toFixed(2)}deg`
-                     }
-                   }(Fm.current), Qa(), nm.forge(!(0, Ix.d)())
+                   MU.current = VE(nU.current), KE(), dU.forge(!(0, kp.b)())
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7089` → after: `L7141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7141) · [Before (L7089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7089)

```diff
-                       itemName: pQ.c,
+                       itemName: UE.d,
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7139` → after: `L7191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7191) · [Before (L7139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7139)

```diff
-     var jO = Qm(66282);
+     var rd = aU(67169);
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7158` → after: `L7210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7210) · [Before (L7158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7158)

```diff
-           children: (0, FX.f)(Qm)
+           children: (0, xc.g)(aU)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7177-L7185` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7239) · [Before (L7177-L7185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7177-L7185)

```diff
-       } = (0, bX.A)(), gm = function(mm) {
-         return mm.prices.every((mm => {
-           let {
-             amount: xm,
-             owned: Qm
-           } = mm;
-           return xm <= Qm
-         }))
-       }(Qm);
+       } = (0, zc.J)(), HU = fd(aU);
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7216` → after: `L7270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7270) · [Before (L7216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7216)

```diff
-           }), (0, ZX.jsx)(hX.f, {
+           }), (0, ic.jsx)(pX.c, {
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7225` → after: `L7279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7279) · [Before (L7225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7225)

```diff
-       }, Qm.justBought ? Xm : 0)
+       }, aU.justBought ? cU : 0)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7245` → after: `L7299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7299) · [Before (L7245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7245)

```diff
-       } = (0, bX.A)(), bm = (0, jO.d)(xm, nm, Qm);
+       } = (0, zc.J)(), MU = (0, rd.c)(pU, dU, aU);
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7290` → after: `L7344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7344) · [Before (L7290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7290)

```diff
-               }), (0, ZX.jsx)(hX.h, {
+               }), (0, ic.jsx)(pX.f, {
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7334` → after: `L7388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7388) · [Before (L7334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7334)

```diff
-       const Qm = (0, VX.h)(na, xm.getSnapshot()),
+       const aU = (0, Bc.e)(TE, pU.getSnapshot()),
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7380` → after: `L7434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7434) · [Before (L7380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7380)

```diff
-         className: YX()("SkyblockMoon", `Moon-${xm}`, Qm),
+         className: lc()("SkyblockMoon", `Moon-${pU}`, aU),
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7389` → after: `L7443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7443) · [Before (L7389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7389)

```diff
-       const Qm = (0, VX.h)(va, xm.getSnapshot()),
+       const aU = (0, Bc.e)(qE, pU.getSnapshot()),
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7392-L7393` → after: `L7446-L7447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7446-L7447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7446-L7447) · [Before (L7392-L7393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7392-L7393)

```diff
-         } = (0, bX.A)();
-       return Qm.enabled ? (0, ZX.jsx)(cX.c, {
+         } = (0, zc.J)();
+       return aU.enabled ? (0, ic.jsx)(Fc.d, {
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7445` → after: `L7499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7499) · [Before (L7445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7445)

```diff
-       const Qm = (0, VX.h)(va, xm.getSnapshot()),
+       const aU = (0, Bc.e)(qE, pU.getSnapshot()),
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7448` → after: `L7502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7502) · [Before (L7448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7448)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7476` → after: `L7530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7530) · [Before (L7476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7476)

```diff
-             }), (0, ZX.jsx)(hX.h, {
+             }), (0, ic.jsx)(pX.f, {
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7541` → after: `L7595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7595) · [Before (L7541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7541)

```diff
-       } = (0, bX.A)(), nm = am.shop, gm = (null === (xm = am.sparkle) || void 0 === xm ? void 0 : xm.id) === Qm.id;
+       } = (0, zc.J)(), dU = EU.shop, HU = (null === (pU = EU.sparkle) || void 0 === pU ? void 0 : pU.id) === aU.id;
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7570` → after: `L7624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7624) · [Before (L7570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7570)

```diff
-             }), (0, ZX.jsx)(hX._, {
+             }), (0, ic.jsx)(pX.V, {
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7580` → after: `L7634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7634) · [Before (L7580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7580)

```diff
-           }) : (0, ZX.jsx)(hX.f, {
+           }) : (0, ic.jsx)(pX.c, {
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7589` → after: `L7643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7643) · [Before (L7589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7589)

```diff
-           }) : (0, ZX.jsx)(hX.f, {
+           }) : (0, ic.jsx)(pX.c, {
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7613` → after: `L7667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7667) · [Before (L7613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7613)

```diff
-       } = (0, bX.A)();
+       } = (0, zc.J)();
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7628` → after: `L7682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7682) · [Before (L7628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7628)

```diff
-         }) : (0, ZX.jsx)(hX.f, {
+         }) : (0, ic.jsx)(pX.c, {
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7648` → after: `L7702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7702) · [Before (L7648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7648)

```diff
-       const Qm = (0, VX.h)(Aa, xm.getSnapshot()),
+       const aU = (0, Bc.e)(LE, pU.getSnapshot()),
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7651` → after: `L7705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7705) · [Before (L7651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7651)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7733` → after: `L7787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7787) · [Before (L7733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7733)

```diff
-               }) : (0, ZX.jsx)(hX.f, {
+               }) : (0, ic.jsx)(pX.c, {
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7757` → after: `L7811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7811) · [Before (L7757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7757)

```diff
-       const Qm = (0, VX.h)(Aa, xm.getSnapshot()),
+       const aU = (0, Bc.e)(LE, pU.getSnapshot()),
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7760-L7761` → after: `L7814-L7815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7814-L7815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7814-L7815) · [Before (L7760-L7761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7760-L7761)

```diff
-         } = (0, bX.A)();
-       return Qm.releasing ? (0, ZX.jsx)(cX.c, {
+         } = (0, zc.J)();
+       return aU.releasing ? (0, ic.jsx)(Fc.d, {
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7794` → after: `L7848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7848) · [Before (L7794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7794)

```diff
-       } = (0, bX.A)(), Om = xm.featuredFish;
+       } = (0, zc.J)(), XU = pU.featuredFish;
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7796` → after: `L7850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7850) · [Before (L7796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7796)

```diff
-         className: YX()("SkyblockKeepersChairIsland", `Island-${xm.id}`, xm.favoured && "Aimed", !xm.relit && "Dark"),
+         className: lc()("SkyblockKeepersChairIsland", `Island-${pU.id}`, pU.favoured && "Aimed", !pU.relit && "Dark"),
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7823` → after: `L7877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7877) · [Before (L7823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7823)

```diff
-         }) : (0, ZX.jsx)(hX.f, {
+         }) : (0, ic.jsx)(pX.c, {
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7842-L7843` → after: `L7896-L7897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7896-L7897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7896-L7897) · [Before (L7842-L7843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7842-L7843)

```diff
-       const am = (0, VX.h)(Fa, xm.getSnapshot()),
-         Xm = (0, VX.h)(Aa, Qm.getSnapshot()),
+       const EU = (0, Bc.e)(IE, pU.getSnapshot()),
+         cU = (0, Bc.e)(LE, aU.getSnapshot()),
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7847` → after: `L7901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7901) · [Before (L7847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7847)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7873` → after: `L7927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7927) · [Before (L7873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7873)

```diff
-             }), (0, ZX.jsx)(hX.h, {
+             }), (0, ic.jsx)(pX.f, {
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7918` → after: `L7972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7972) · [Before (L7918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7918)

```diff
-       } = (0, bX.A)();
+       } = (0, zc.J)();
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7948` → after: `L8002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8002) · [Before (L7948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7948)

```diff
-           }), xm.aimed && (0, ZX.jsx)(hX._, {
+           }), pU.aimed && (0, ic.jsx)(pX.V, {
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7970` → after: `L8024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8024) · [Before (L7970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7970)

```diff
-       } = (0, bX.A)(), am = (0, VX.h)(Va, xm.getSnapshot());
+       } = (0, zc.J)(), EU = (0, Bc.e)(xE, pU.getSnapshot());
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7975` → after: `L8029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8029) · [Before (L7975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7975)

```diff
-       return (0, ZX.jsx)(cX.c, {
+       return (0, ic.jsx)(Fc.d, {
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7986` → after: `L8040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8040) · [Before (L7986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7986)

```diff
-           }, `pulse:${am.newsToken}`), (0, ZX.jsx)("span", {
+           }, `pulse:${EU.newsToken}`), (0, ic.jsx)("span", {
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7993` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8047) · [Before (L7993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7993)

```diff
-           }, `icon:${am.newsToken}`), am.freshCount > 0 && (0, ZX.jsx)("span", {
+           }, `icon:${EU.newsToken}`), EU.freshCount > 0 && (0, ic.jsx)("span", {
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8017` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8071) · [Before (L8017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8017)

```diff
-       } = (0, bX.A)();
+       } = (0, zc.J)();
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8074` → after: `L8128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8128) · [Before (L8074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8074)

```diff
-       } = (0, bX.A)(), Xm = (0, VX.h)(pa, xm.getSnapshot()), Om = Xm.islands.find((mm => mm.id === Qm));
+       } = (0, zc.J)(), cU = (0, Bc.e)(Ec, pU.getSnapshot()), XU = cU.islands.find((UU => UU.id === aU));
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8104` → after: `L8158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8158) · [Before (L8104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8104)

```diff
-       const am = (0, VX.h)(pa, Qm.getSnapshot()),
+       const EU = (0, Bc.e)(Ec, aU.getSnapshot()),
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8107` → after: `L8161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8161) · [Before (L8107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8107)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8110` → after: `L8164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8164) · [Before (L8110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8110)

```diff
-       const nm = null !== (xm = am.islands.find((mm => mm.id === am.selected))) && void 0 !== xm ? xm : null;
+       const dU = null !== (pU = EU.islands.find((UU => UU.id === EU.selected))) && void 0 !== pU ? pU : null;
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8133` → after: `L8187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8187) · [Before (L8133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8133)

```diff
-             }), (0, ZX.jsx)(hX.h, {
+             }), (0, ic.jsx)(pX.f, {
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8149` → after: `L8203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8203) · [Before (L8149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8149)

```diff
-                 className: YX()("SkyblockReachLogTab", `Island-${mm.id}`, xm && "Selected", mm.charm.given && "GoldPage"),
+                 className: lc()("SkyblockReachLogTab", `Island-${UU.id}`, pU && "Selected", UU.charm.given && "GoldPage"),
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8160` → after: `L8214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8214) · [Before (L8160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8160)

```diff
-             className: YX()("SkyblockRegularsPage", null !== nm && `Island-${nm.id}`),
+             className: lc()("SkyblockRegularsPage", null !== dU && `Island-${dU.id}`),
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8196-L8197` → after: `L8250-L8251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8250-L8251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8250-L8251) · [Before (L8196-L8197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8196-L8197)

```diff
-         "--x": `${(88*(.618034*xm%1)).toFixed(1)}%`,
-         "--y": `${(10+37*xm%70).toFixed(1)}%`,
+         "--x": `${(88*(.618034*pU%1)).toFixed(1)}%`,
+         "--y": `${(10+37*pU%70).toFixed(1)}%`,
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8207` → after: `L8261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8261) · [Before (L8207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8207)

```diff
-         "--left": `${(3+94*((.618034*xm+.3)%1)).toFixed(1)}%`,
+         "--left": `${(3+94*((.618034*pU+.3)%1)).toFixed(1)}%`,
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8210-L8211` → after: `L8264-L8265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8264-L8265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8264-L8265) · [Before (L8210-L8211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8210-L8211)

```diff
-         "--duration": `${(8+7*xm%6*1.1).toFixed(1)}s`,
-         "--delay": `${(-1.73*xm%12).toFixed(2)}s`
+         "--duration": `${(8+7*pU%6*1.1).toFixed(1)}s`,
+         "--delay": `${(-1.73*pU%12).toFixed(2)}s`
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8218` → after: `L8272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8272) · [Before (L8218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8218)

```diff
-           className: YX()("SkyblockReachLogDepths", null !== xm && `Island-${xm}`),
+           className: lc()("SkyblockReachLogDepths", null !== pU && `Island-${pU}`),
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8223` → after: `L8277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8277) · [Before (L8223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8223)

```diff
-           }, `shaft${xm}`))), tn.map(((mm, xm) => (0, ZX.jsx)("span", {
+           }, `shaft${pU}`))), gd.map(((UU, pU) => (0, ic.jsx)("span", {
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8226` → after: `L8280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8280) · [Before (L8226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8226)

```diff
-           }, `mote${xm}`))), Jn.map(((mm, xm) => (0, ZX.jsx)("span", {
+           }, `mote${pU}`))), md.map(((UU, pU) => (0, ic.jsx)("span", {
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8229` → after: `L8283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8283) · [Before (L8229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8229)

```diff
-           }, `bubble${xm}`)))]
+           }, `bubble${pU}`)))]
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8240` → after: `L8298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8298) · [Before (L8240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8240)

```diff
-       } = (0, bX.A)();
+       } = (0, zc.J)();
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8249` → after: `L8307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8307) · [Before (L8249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8249)

```diff
-         title: `${Qm("skyblockGame:hiddenWatersTitle")}: ${Xm}`,
+         title: `${aU("skyblockGame:hiddenWatersTitle")}: ${cU}`,
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8252` → after: `L8310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8310) · [Before (L8252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8252)

```diff
-           viewBox: `0 0 100 ${am}`,
+           viewBox: `0 0 100 ${EU}`,
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8286` → after: `L8344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8344) · [Before (L8286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8286)

```diff
-       } = (0, bX.A)(), Xm = null === xm || void 0 === xm ? void 0 : xm.glimpses.get(Qm);
+       } = (0, zc.J)(), cU = null === pU || void 0 === pU ? void 0 : pU.glimpses.get(aU);
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8322` → after: `L8380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8380) · [Before (L8322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8322)

```diff
-       return mm ? rn : dn
+       return UU ? cH : XH
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8332` → after: `L8390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8390) · [Before (L8332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8332)

```diff
-       } = (0, bX.A)();
+       } = (0, zc.J)();
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8357` → after: `L8415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8415) · [Before (L8357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8357)

```diff
-       } = (0, bX.A)();
+       } = (0, zc.J)();
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8415` → after: `L8473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8473) · [Before (L8415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8415)

```diff
-       } = (0, bX.A)();
+       } = (0, zc.J)();
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8462` → after: `L8520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8520) · [Before (L8462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8462)

```diff
-       } = (0, bX.A)();
+       } = (0, zc.J)();
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8487-L8491` → after: `L8545-L8547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8545-L8547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8545-L8547) · [Before (L8487-L8491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8487-L8491)

```diff
-       const nm = (0, VX.h)(Va, am.getSnapshot()),
-         gm = function(mm) {
-           return (0, VX.h)(ja, mm.getSnapshot())
-         }(Om),
-         Ym = (0, VX.h)(pa, Xm.getSnapshot()),
+       const dU = (0, Bc.e)(xE, EU.getSnapshot()),
+         HU = UH(XU),
+         sU = (0, Bc.e)(Ec, cU.getSnapshot()),
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8494` → after: `L8550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8550) · [Before (L8494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8494)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8497` → after: `L8553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8553) · [Before (L8497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8497)

```diff
-       const ym = null !== (xm = nm.pages.find((mm => mm.id === nm.selected))) && void 0 !== xm ? xm : null;
+       const vU = null !== (pU = dU.pages.find((UU => UU.id === dU.selected))) && void 0 !== pU ? pU : null;
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8512` → after: `L8568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8568) · [Before (L8512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8512)

```diff
-             island: null !== (Qm = null === ym || void 0 === ym ? void 0 : ym.id) && void 0 !== Qm ? Qm : null
+             island: null !== (aU = null === vU || void 0 === vU ? void 0 : vU.id) && void 0 !== aU ? aU : null
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8524` → after: `L8580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8580) · [Before (L8524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8524)

```diff
-             }), (0, ZX.jsx)(hX.h, {
+             }), (0, ic.jsx)(pX.f, {
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8541` → after: `L8597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8597) · [Before (L8541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8541)

```diff
-                 className: YX()("SkyblockReachLogTab", `Island-${mm.id}`, xm && "Selected", !mm.awake && "Asleep", mm.gold && "GoldPage", Qm && "HasNews"),
+                 className: lc()("SkyblockReachLogTab", `Island-${UU.id}`, pU && "Selected", !UU.awake && "Asleep", UU.gold && "GoldPage", aU && "HasNews"),
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8558` → after: `L8614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8614) · [Before (L8558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8558)

```diff
-             className: YX()("SkyblockReachLogPage", null !== ym && `Island-${ym.id}`),
+             className: lc()("SkyblockReachLogPage", null !== vU && `Island-${vU.id}`),
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8572` → after: `L8628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8628) · [Before (L8572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8572)

```diff
-             className: YX()("SkyblockReachLogFooter", null !== ym && `Island-${ym.id}`, !0 === (null === ym || void 0 === ym ? void 0 : ym.gold) && "GoldPage"),
+             className: lc()("SkyblockReachLogFooter", null !== vU && `Island-${vU.id}`, !0 === (null === vU || void 0 === vU ? void 0 : vU.gold) && "GoldPage"),
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8589` → after: `L8645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8645) · [Before (L8589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8589)

```diff
-     var In = Qm(8570);
+     var nH = aU(8711);
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8605` → after: `L8661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8661) · [Before (L8605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8605)

```diff
-         }), xm.lines.map((mm => (0, ZX.jsx)(In.c, {
+         }), pU.lines.map((UU => (0, ic.jsx)(nH.b, {
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8617` → after: `L8673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8673) · [Before (L8617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8617)

```diff
-       } = (0, bX.A)(), am = (0, VX.h)(za, xm.getSnapshot()), Xm = NX();
+       } = (0, zc.J)(), EU = (0, Bc.e)(vc, pU.getSnapshot()), cU = EX();
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8642` → after: `L8698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8698) · [Before (L8642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8642)

```diff
-             }), (0, ZX.jsx)(hX.h, {
+             }), (0, ic.jsx)(pX.f, {
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8652` → after: `L8708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8708) · [Before (L8652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8652)

```diff
-               children: am.characters.map((mm => (0, ZX.jsx)(hX.f, {
+               children: EU.characters.map((UU => (0, ic.jsx)(pX.c, {
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8659` → after: `L8715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8715) · [Before (L8659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8659)

```diff
-                 children: (0, ZX.jsx)(eX.b, {
+                 children: (0, ic.jsx)(Zc.c, {
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8665` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8721) · [Before (L8665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8665)

```diff
-               children: [null !== am.questFocus && (0, ZX.jsx)(hX.f, {
+               children: [null !== EU.questFocus && (0, ic.jsx)(pX.c, {
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8689` → after: `L8745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8745) · [Before (L8689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8689)

```diff
-       const Qm = (0, VX.h)(mX, xm.getSnapshot()),
+       const aU = (0, Bc.e)(Vc, pU.getSnapshot()),
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8692` → after: `L8748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8748) · [Before (L8692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8692)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8716` → after: `L8772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8772) · [Before (L8716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8716)

```diff
-             }), (0, ZX.jsx)(hX.h, {
+             }), (0, ic.jsx)(pX.f, {
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8819` → after: `L8875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8875) · [Before (L8819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8819)

```diff
-       const am = (0, VX.h)(Rx, xm.getNotificationSnapshot()),
+       const EU = (0, Bc.e)(sa, pU.getNotificationSnapshot()),
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8821` → after: `L8877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8877) · [Before (L8821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8821)

```diff
-       return (0, VX.d)("qteStateUpdated", (mm => {
+       return (0, Bc.c)("qteStateUpdated", (UU => {
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8829` → after: `L8885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8885) · [Before (L8829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8829)

```diff
-           className: `SkyblockQuestNotification ${am.kind} ${am.phase}`,
+           className: `SkyblockQuestNotification ${EU.kind} ${EU.phase}`,
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8831` → after: `L8887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8887) · [Before (L8831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8831)

```diff
-             "--quest-notification-duration": `${am.durationMs}ms`,
+             "--quest-notification-duration": `${EU.durationMs}ms`,
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8856` → after: `L8912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8912) · [Before (L8856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8856)

```diff
-               children: (0, ZX.jsx)(qX.b, {
+               children: (0, ic.jsx)(KX.e, {
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8861` → after: `L8917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8917) · [Before (L8861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8861)

```diff
-               children: (0, ZX.jsx)(qX.b, {
+               children: (0, ic.jsx)(KX.e, {
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8866` → after: `L8922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8922) · [Before (L8866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8866)

```diff
-               children: (0, ZX.jsx)(qX.b, {
+               children: (0, ic.jsx)(KX.e, {
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8877` → after: `L8933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8933) · [Before (L8877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8877)

```diff
-         }, `waypoint-${am.token}`)]
+         }, `waypoint-${EU.token}`)]
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8883` → after: `L8939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8939) · [Before (L8883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8883)

```diff
-       return `${xm>>16&255}, ${xm>>8&255}, ${255&xm}`
+       return `${pU>>16&255}, ${pU>>8&255}, ${255&pU}`
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8891` → after: `L8947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8947) · [Before (L8891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8891)

```diff
-       } = (0, bX.A)(), am = (0, VX.h)(kQ, xm.getSnapshot());
+       } = (0, zc.J)(), EU = (0, Bc.e)(Ya, pU.getSnapshot());
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8901` → after: `L8957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R8957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L8957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8957) · [Before (L8901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8901)

```diff
-           "--portal-duration": `${am.durationMs}ms`
+           "--portal-duration": `${EU.durationMs}ms`
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8971-L8972` → after: `L9043-L9044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9043-L9044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9043-L9044) · [Before (L8971-L8972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8971-L8972)

```diff
-               left: `${Xm.x}px`,
-               top: `${Xm.y}px`,
+               left: `${cU.x}px`,
+               top: `${cU.y}px`,
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9008-L9011` → after: `L9080-L9083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9080-L9083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9080-L9083) · [Before (L9008-L9011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9008-L9011)

```diff
-             left: `${xm.x}px`,
-             top: `${xm.y}px`,
-             "--coin-bx": `${mm.x}px`,
-             "--coin-by": `${mm.y}px`,
+             left: `${pU.x}px`,
+             top: `${pU.y}px`,
+             "--coin-bx": `${UU.x}px`,
+             "--coin-by": `${UU.y}px`,
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9014` → after: `L9086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9086) · [Before (L9014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9014)

```diff
-             "--coin-delay": `${sQ(Om,am)}ms`,
+             "--coin-delay": `${ja(XU,EU)}ms`,
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9042` → after: `L9114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9114) · [Before (L9042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9042)

```diff
-           }), (0, FX.f)(Qm.dailyRewardCoins)]
+           }), (0, xc.g)(aU.dailyRewardCoins)]
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9077` → after: `L9149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9149) · [Before (L9077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9077)

```diff
-               }), (0, FX.f)(mm.dailyRewardCoins)]
+               }), (0, xc.g)(UU.dailyRewardCoins)]
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9096` → after: `L9168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9168) · [Before (L9096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9096)

```diff
-       } = (0, bX.A)(), am = (0, Sm.useRef)(null), Xm = (0, Sm.useRef)(null), [Om, nm] = (0, Sm.useState)(null);
+       } = (0, zc.J)(), EU = (0, IU.useRef)(null), cU = (0, IU.useRef)(null), [XU, dU] = (0, IU.useState)(null);
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9102` → after: `L9174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9174) · [Before (L9102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9102)

```diff
-           const mm = Array.from(null !== (Qm = null === (Om = Xm.current) || void 0 === Om ? void 0 : Om.children) && void 0 !== Qm ? Qm : [], (mm => Rn(mm.getBoundingClientRect())));
+           const UU = Array.from(null !== (aU = null === (XU = cU.current) || void 0 === XU ? void 0 : XU.children) && void 0 !== aU ? aU : [], (UU => RH(UU.getBoundingClientRect())));
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9112-L9126` → after: `L9184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9184) · [Before (L9112-L9126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9112-L9126)

```diff
-         Ym = function(mm, xm) {
-           const [Qm, am] = (0, Sm.useState)((() => (0, Ix.d)() ? mm : 0));
-           return (0, Sm.useEffect)((() => {
-             if ((0, Ix.d)()) return;
-             const Qm = performance.now();
-             let Xm = 0;
-             const Om = nm => {
-               const gm = Math.min(Math.max((nm - Qm) / xm, 0), 1);
-               am(Math.round(mm * (1 - (1 - gm) ** 3))), gm < 1 && (Xm = requestAnimationFrame(Om))
-             };
-             return Xm = requestAnimationFrame(Om), () => {
-               cancelAnimationFrame(Xm)
-             }
-           }), [mm, xm]), Qm
-         }(xm.coins, 450);
+         sU = qH(pU.coins, 450);
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9132` → after: `L9190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9190) · [Before (L9132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9132)

```diff
-           "--daily-duration": `${xm.durationMs}ms`
+           "--daily-duration": `${pU.durationMs}ms`
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9159` → after: `L9217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9217) · [Before (L9159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9159)

```diff
-               children: ["+", (0, FX.f)(Ym)]
+               children: ["+", (0, xc.g)(sU)]
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9194` → after: `L9252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9252) · [Before (L9194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9194)

```diff
-         const Qm = (0, VX.h)(TQ, xm.getSnapshot());
+         const aU = (0, Bc.e)(Ga, pU.getSnapshot());
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9207-L9208` → after: `L9265-L9266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9265-L9266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9265-L9266) · [Before (L9207-L9208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9207-L9208)

```diff
-         "--letter-delay": `${Yg(mm)}ms`,
-         "--letter-land": `${Yg(mm)+300}ms`
+         "--letter-delay": `${NH(UU)}ms`,
+         "--letter-land": `${NH(UU)+300}ms`
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9250` → after: `L9308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9308) · [Before (L9250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9250)

```diff
-       } = (0, bX.A)(), gm = null !== (xm = null === (Qm = Xm.items[0]) || void 0 === Qm ? void 0 : Qm.itemName) && void 0 !== xm ? xm : gg;
+       } = (0, zc.J)(), HU = null !== (pU = null === (aU = cU.items[0]) || void 0 === aU ? void 0 : aU.itemName) && void 0 !== pU ? pU : YH;
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9263` → after: `L9321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9321) · [Before (L9263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9263)

```diff
-           children: nm(Xm.reasonKey, null !== (am = Xm.reasonParams) && void 0 !== am ? am : void 0)
+           children: dU(cU.reasonKey, null !== (EU = cU.reasonParams) && void 0 !== EU ? EU : void 0)
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9271` → after: `L9329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9329) · [Before (L9271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9271)

```diff
-             }), "+", (0, FX.f)(Xm.coins)]
+             }), "+", (0, xc.g)(cU.coins)]
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9289` → after: `L9347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9347) · [Before (L9289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9289)

```diff
-       } = (0, bX.A)();
+       } = (0, zc.J)();
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9293` → after: `L9351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9351) · [Before (L9293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9293)

```diff
-           "--mail-duration": `${xm.durationMs}ms`,
+           "--mail-duration": `${pU.durationMs}ms`,
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9296` → after: `L9354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9354) · [Before (L9296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9296)

```diff
-           "--more-land": `${Yg(xm.letters.length)+300}ms`
+           "--more-land": `${NH(pU.letters.length)+300}ms`
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9329` → after: `L9387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9387) · [Before (L9329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9329)

```diff
-       const Qm = (0, VX.h)(hQ, xm.getSnapshot());
+       const aU = (0, Bc.e)(Ja, pU.getSnapshot());
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9341` → after: `L9399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9399) · [Before (L9341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9341)

```diff
-       } = (0, bX.A)(), am = (0, VX.h)(ka, xm.getSnapshot());
+       } = (0, zc.J)(), EU = (0, Bc.e)(SE, pU.getSnapshot());
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9352` → after: `L9410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9410) · [Before (L9352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9352)

```diff
-       return (0, ZX.jsx)(cX.c, {
+       return (0, ic.jsx)(Fc.d, {
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9355` → after: `L9413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9413) · [Before (L9355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9355)

```diff
-           className: YX()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${am.fuelState}`, {
+           className: lc()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${EU.fuelState}`, {
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9360-L9361` → after: `L9418-L9419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9418-L9419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9418-L9419) · [Before (L9360-L9361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9360-L9361)

```diff
-             className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${am.flare}`
-           }, `flare:${am.flareToken}`), (0, ZX.jsx)("div", {
+             className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${EU.flare}`
+           }, `flare:${EU.flareToken}`), (0, ic.jsx)("div", {
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9374-L9375` → after: `L9432-L9433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9432-L9433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9432-L9433) · [Before (L9374-L9375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9374-L9375)

```diff
-             }, `${xm}:${mm.wornToken}`)))
-           }, `pieces:${am.setLitToken}`), (0, ZX.jsxs)("div", {
+             }, `${pU}:${UU.wornToken}`)))
+           }, `pieces:${EU.setLitToken}`), (0, ic.jsxs)("div", {
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9380` → after: `L9438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9438) · [Before (L9380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9380)

```diff
-               className: YX()("SkyblockMagmawardFuelCounter", am.pulse && `SkyblockMagmawardFuelCounter-${am.pulse}`),
+               className: lc()("SkyblockMagmawardFuelCounter", EU.pulse && `SkyblockMagmawardFuelCounter-${EU.pulse}`),
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9391` → after: `L9449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9449) · [Before (L9391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9391)

```diff
-             }, `counter:${am.pulseToken}`), "burn" === am.pulse && (0, ZX.jsx)("span", {
+             }, `counter:${EU.pulseToken}`), "burn" === EU.pulse && (0, ic.jsx)("span", {
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9394` → after: `L9452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9452) · [Before (L9394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9394)

```diff
-             }, `ember:${am.pulseToken}`)]
+             }, `ember:${EU.pulseToken}`)]
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9396` → after: `L9454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9454) · [Before (L9396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9396)

```diff
-             className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Xm.tone} SmallTextBold`,
+             className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${cU.tone} SmallTextBold`,
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9410-L9411` → after: `L9468-L9469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9468-L9469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9468-L9469) · [Before (L9410-L9411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9410-L9411)

```diff
-       } = (0, bX.A)(), Xm = (0, VX.h)(Sa, xm.getSnapshot());
-       return null === Xm ? null : (0, ZX.jsx)(cX.c, {
+       } = (0, zc.J)(), cU = (0, Bc.e)(jE, pU.getSnapshot());
+       return null === cU ? null : (0, ic.jsx)(Fc.d, {
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9426` → after: `L9484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9484) · [Before (L9426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9426)

```diff
-           }, `call:${Xm.inRangeToken}`) : (0, ZX.jsxs)(ZX.Fragment, {
+           }, `call:${cU.inRangeToken}`) : (0, ic.jsxs)(ic.Fragment, {
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9447-L9448` → after: `L9505-L9506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9505-L9506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9505-L9506) · [Before (L9447-L9448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9447-L9448)

```diff
-       } = (0, bX.A)(), am = (0, VX.h)(ra, xm.getSnapshot());
-       return null === am ? null : (0, ZX.jsx)(cX.c, {
+       } = (0, zc.J)(), EU = (0, Bc.e)(QE, pU.getSnapshot());
+       return null === EU ? null : (0, ic.jsx)(Fc.d, {
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9460` → after: `L9518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9518) · [Before (L9460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9460)

```diff
-           }, `burst:${am.burstToken}`), (0, ZX.jsxs)("div", {
+           }, `burst:${EU.burstToken}`), (0, ic.jsxs)("div", {
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9465` → after: `L9523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9523) · [Before (L9465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9465)

```diff
-                 transform: `scaleX(${am.ratio})`
+                 transform: `scaleX(${EU.ratio})`
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9469` → after: `L9527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9527) · [Before (L9469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9469)

```diff
-             }, `gain:${am.gainToken}`), am.full && Array.from({
+             }, `gain:${EU.gainToken}`), EU.full && Array.from({
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9485` → after: `L9543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9543) · [Before (L9485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9485)

```diff
-           }, `ready:${am.fullToken}`)]
+           }, `ready:${EU.fullToken}`)]
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9496` → after: `L9554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9554) · [Before (L9496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9496)

```diff
-       } = (0, bX.A)(), am = (0, VX.h)(sa, xm.getSnapshot());
+       } = (0, zc.J)(), EU = (0, Bc.e)(JE, pU.getSnapshot());
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9500` → after: `L9558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9558) · [Before (L9500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9500)

```diff
-           animationDuration: `${am.waitMs}ms`,
+           animationDuration: `${EU.waitMs}ms`,
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9504` → after: `L9562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9562) · [Before (L9504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9504)

```diff
-           animationDuration: `${am.waitMs}ms`
+           animationDuration: `${EU.waitMs}ms`
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9557-L9558` → after: `L9615-L9616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9615-L9616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9615-L9616) · [Before (L9557-L9558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9557-L9558)

```diff
-             className: YX()("SkyblockTideChartCell", `Cell-${mm}`, Xm && "Pulse", Om && "Cast", Qm && xm.hereCell === am && "Here")
-           }, `${am}:${Xm?`p${xm.pulseToken}`:""}:${Om?`c${xm.castToken}`:""}`)
+             className: lc()("SkyblockTideChartCell", `Cell-${UU}`, cU && "Pulse", XU && "Cast", aU && pU.hereCell === EU && "Here")
+           }, `${EU}:${cU?`p${pU.pulseToken}`:""}:${XU?`c${pU.castToken}`:""}`)
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9567` → after: `L9625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9625) · [Before (L9567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9567)

```diff
-       const Qm = (0, VX.h)(fa, xm.getSnapshot()),
+       const aU = (0, Bc.e)(kE, pU.getSnapshot()),
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9570` → after: `L9628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9628) · [Before (L9570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9570)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9578` → after: `L9636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9636) · [Before (L9578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9578)

```diff
-       return (0, ZX.jsx)(cX.c, {
+       return (0, ic.jsx)(Fc.d, {
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9606` → after: `L9664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9664) · [Before (L9606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9606)

```diff
-       const Qm = (0, VX.h)(fa, xm.getSnapshot()),
+       const aU = (0, Bc.e)(kE, pU.getSnapshot()),
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9609` → after: `L9667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9667) · [Before (L9609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9609)

```diff
-         } = (0, bX.A)(),
+         } = (0, zc.J)(),
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9635` → after: `L9693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9693) · [Before (L9635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9635)

```diff
-             }), (0, ZX.jsx)(hX.h, {
+             }), (0, ic.jsx)(pX.f, {
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9649` → after: `L9707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9707) · [Before (L9649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9649)

```diff
-                 xm.wF(mm.island)
+                 pU.mM(UU.island)
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9708` → after: `L9766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9766) · [Before (L9708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9708)

```diff
-     var Jg = Qm(1351);
+     var gH = aU(1428);
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9717` → after: `L9775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9775) · [Before (L9717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9717)

```diff
-       } = (0, bX.A)(), Xm = am.code;
+       } = (0, zc.J)(), cU = EU.code;
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9719` → after: `L9777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9777) · [Before (L9719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9719)

```diff
-         Qm.setTranslator(((mm, xm) => (0, bX.u)(Xm, mm, xm)), Xm, ((mm, xm) => (0, bX.s)(Xm, mm, xm)))
+         aU.setTranslator(((UU, pU) => (0, zc.G)(cU, UU, pU)), cU, ((UU, pU) => (0, zc.A)(cU, UU, pU)))
```
