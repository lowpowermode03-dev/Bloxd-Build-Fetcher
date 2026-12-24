# Changed — Bundle Modifications Report (Part 018 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `18 / 87` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 25. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L675-L676` → after: `L355-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L355-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L355-L394) · [Before (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L675-L676)

```diff
-       get sendCount() {
-         return this.sends
+       getPenaltyScore() {
+         let ii = 0;
+         for (let ei = 0; ei < this.size; ei++) {
+           let ui = !1,
+             Ui = 0;
+           const Ri = [0, 0, 0, 0, 0, 0, 0];
+           for (let Wi = 0; Wi < this.size; Wi++) this.modules[ei][Wi] === ui ? (Ui++, 5 === Ui ? ii += 3 : Ui > 5 && ii++) : (this.finderPenaltyAddHistory(Ui, Ri), ui || (ii += 40 * this.finderPenaltyCountPatterns(Ri)), ui = this.modules[ei][Wi], Ui = 1);
+           ii += 40 * this.finderPenaltyTerminateAndCount(ui, Ui, Ri)
+         }
+         for (let ei = 0; ei < this.size; ei++) {
+           let ui = !1,
+             Ui = 0;
+           const Ri = [0, 0, 0, 0, 0, 0, 0];
+           for (let Wi = 0; Wi < this.size; Wi++) this.modules[Wi][ei] === ui ? (Ui++, 5 === Ui ? ii += 3 : Ui > 5 && ii++) : (this.finderPenaltyAddHistory(Ui, Ri), ui || (ii += 40 * this.finderPenaltyCountPatterns(Ri)), ui = this.modules[Wi][ei], Ui = 1);
+           ii += 40 * this.finderPenaltyTerminateAndCount(ui, Ui, Ri)
+         }
+ ... (24 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L678-L679` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L396-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L396-L397) · [Before (L678-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L678-L679)

```diff
-       failedSince(VV) {
-         return [...this.unsaved.values()].some((GV => GV > VV))
+       finderPenaltyTerminateAndCount(ii, ui, Ui) {
+         return ii && (this.finderPenaltyAddHistory(ui, Ui), ui = 0), ui += this.size, this.finderPenaltyAddHistory(ui, Ui), this.finderPenaltyCountPatterns(Ui)
```

#### 27. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L681-L684` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L399-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L399-L400) · [Before (L681-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L681-L684)

```diff
-       whenSaved() {
-         return null === this.timer ? this.inFlight : new Promise((VV => {
-           this.heldWaiters.push(VV)
-         }))
+       finderPenaltyAddHistory(ii, ui) {
+         0 === ui[0] && (ii += this.size), ui.pop(), ui.unshift(ii)
```

#### 28. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L686` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L402) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L686)

```diff
-     };
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L688-L694` → after: `L404-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L404-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L404-L418) · [Before (L688-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L688-L694)

```diff
-     function fV() {
-       const VV = lV.sendCount;
-       return {
-         whenSaved: async () => {
-           const GV = await lV.whenSaved();
-           return lV.failedSince(VV) ? "failed" : GV ? "saved" : "unsaved"
-         }
+     function Qi(ii, ui, Ui) {
+       if (ui < 0 || ui > 31 || ii >>> ui !== 0) throw new RangeError("Value out of range");
+       for (let ei = ui - 1; ei >= 0; ei--) Ui.push(ii >>> ei & 1)
+     }
+ 
+     function zi(ii, ui) {
+       return 0 !== (ii >>> ui & 1)
+     }
+     class Yi {
+       constructor(ii, ui, Ui) {
+         if (this.mode = ii, this.numChars = ui, this.bitData = Ui, ui < 0) throw new RangeError("Invalid argument");
+         this.bitData = Ui.slice()
+       }
+       getData() {
+         return this.bitData.slice()
```

#### 30. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L699-L705` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L426) · [Before (L699-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L699-L705)

```diff
-       for (const [FV, kV] of GV) VV.setPlayerCosmetics(FV, kV);
-       if (null === kV.gameBridge.latest("connectedGame").websocketUrl) lV.save(VV, GV);
-       else
-         for (const [FV, iV] of GV) kV.gameBridge.send("updateMyCosmetic", {
-           Ii: FV,
-           di: iV
-         })
+       return ii[Math.floor((ui + 7) / 17) + 1]
```

#### 31. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L728` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L430-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L430-L432) · [Before (L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L728)

```diff
-       return yV[VV]
+       const ui = [];
+       for (const Ui of ii) Qi(Ui, 8, ui);
+       return new Yi(Oi, ii.length, ui)
```

#### 32. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L732` → after: `L436-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L436-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L436-L442) · [Before (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L732)

```diff
-       return (0, KV.e)(VV) ? "outdated" : VV instanceof kV.e ? 429 === VV.httpCode ? "busy" : "server" : "offline"
+       if (!ri(ii)) throw new RangeError("String contains non-numeric characters");
+       const ui = [];
+       for (let Ui = 0; Ui < ii.length;) {
+         const ei = Math.min(ii.length - Ui, 3);
+         Qi(Number.parseInt(ii.substring(Ui, Ui + ei), 10), 3 * ei + 1, ui), Ui += ei
+       }
+       return new Yi(di, ii.length, ui)
```

#### 33. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L735-L741` → after: `L445-L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L445-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L445-L453) · [Before (L735-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L735-L741)

```diff
-     function XV(VV, GV, FV) {
-       return (0, fV.postJsonWithMetricsCookiesAndJsonResponse)(`${lV.clientSideServerUrls.indexUrl}${GV}`, FV, {
-         retries: 3
-       }, VV.getMetricsCookies()).catch((VV => (console.error("Bad response from the server when trying to change name:", GV, VV), {
-         outcome: "failed",
-         failure: dV(VV)
-       })))
+     function gi(ii) {
+       if (!ki(ii)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
+       const ui = [];
+       let Ui;
+       for (Ui = 0; Ui + 2 <= ii.length; Ui += 2) {
+         let ei = 45 * vi.indexOf(ii.charAt(Ui));
+         ei += vi.indexOf(ii.charAt(Ui + 1)), Qi(ei, 11, ui)
+       }
+       return Ui < ii.length && Qi(vi.indexOf(ii.charAt(Ui)), 6, ui), new Yi(si, ii.length, ui)
```

#### 34. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L745` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L457) · [Before (L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L745)

```diff
-       return "outcome" in VV && "failed" === VV.outcome
+       return Gi.test(ii)
```

#### 35. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L749-L751` → after: `L461-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L461-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L461-L469) · [Before (L749-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L749-L751)

```diff
-       return console.error("Error when trying to get with new name from DB", VV), {
-         outcome: "refused",
-         message: VV
+       return Ii.test(ii)
+     }
+ 
+     function ji(ii, ui) {
+       let Ui = 0;
+       for (const ei of ii) {
+         const ii = ti(ei.mode, ui);
+         if (ei.numChars >= 1 << ii) return Number.POSITIVE_INFINITY;
+         Ui += 4 + ii + ei.bitData.length
```

#### 36. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L754-L759` → after: `L473-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L473-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L473-L478) · [Before (L754-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L754-L759)

```diff
-     async function jV(VV) {
-       const GV = await XV(VV, "/index/name/random", {});
-       return MV(GV) ? GV : "err" in GV ? LV(GV.err) : (VV.setPlayerName(GV.name), {
-         outcome: "changed",
-         name: GV.name
-       })
+ 
+     function ni(ii) {
+       ii = encodeURI(ii);
+       const ui = [];
+       for (let Ui = 0; Ui < ii.length; Ui++) "%" !== ii.charAt(Ui) ? ui.push(ii.charCodeAt(Ui)) : (ui.push(Number.parseInt(ii.substring(Ui + 1, Ui + 3), 16)), Ui += 2);
+       return ui
```

#### 37. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L761-L770` → after: `L480-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L480-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L480-L488) · [Before (L761-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L761-L770)

```diff
-     async function RV(VV, GV) {
-       const FV = await XV(VV, "/index/name/update", {
-         name: GV
-       });
-       return MV(FV) ? FV : "err" in FV ? LV(FV.err) : FV.nameExists ? {
-         outcome: "taken"
-       } : (VV.setPlayerName(GV), {
-         outcome: "changed",
-         name: GV
-       })
+ 
+     function Vi(ii) {
+       if (ii < Si || ii > Pi) throw new RangeError("Version number out of range");
+       let ui = (16 * ii + 128) * ii + 64;
+       if (ii >= 2) {
+         const Ui = Math.floor(ii / 7) + 2;
+         ui -= (25 * Ui - 10) * Ui - 55, ii >= 7 && (ui -= 36)
+       }
+       return ui
```

#### 38. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L774-L777` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L492) · [Before (L774-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L774-L777)

```diff
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const kV = 1 === GV ? 1 : 10 ** (GV - 1),
-         lV = String(kV + Math.floor(FV() * (10 ** GV - kV)));
-       return `${VV.slice(0,iV.k-GV)}${lV}`
+       return Math.floor(Vi(ii) / 8) - Di[ui[0]][ii] * Zi[ui[0]][ii]
```

#### 39. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L779-L782` → after: `L494-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L494-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L494-L496) · [Before (L779-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L779-L782)

```diff
-     const gV = [1, 2, 3, 4];
-     async function YV(VV, GV) {
-       const FV = await RV(VV, GV);
-       if ("taken" !== FV.outcome) return FV;
+ 
+     function Ei(ii, ui) {
+       const Ui = ui.map((ii => 0));
```

#### 40. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L784-L789` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L498-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/273.js#L498-L499) · [Before (L784-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/273.js#L784-L789)

```diff
-         const FV = eV(GV, kV),
-           iV = await RV(VV, FV);
-         if ("taken" !== iV.outcome) return iV
-       }
-       return {
-         outcome: "taken"
+         const ii = ei ^ Ui.shift();
+         Ui.push(0), ui.forEach(((ui, ei) => Ui[ei] ^= fi(ui, ii)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L90` → after: `L4-L5412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L5412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L4-L5412) · [Before (L4-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L4-L90)

```diff
-   54386: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       CharacterCustomisationUI: () => wG
-     });
-     var kV = FV(76),
-       iV = FV(3989),
-       lV = FV(1472),
-       fV = FV(1475),
-       KV = FV(1414),
-       yV = FV.n(KV),
-       IV = FV(799),
-       dV = FV(448),
-       XV = FV(430),
-       MV = FV(481),
-       LV = FV(1565),
-       jV = FV(3315),
- ... (71 more removed lines; see GitHub link above)
+   38953: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(ii, ui, Ui) {
+               ii.exports = Ui(7588)
+             },
+             5036: function(ii, ui, Ui) {
+               Ui(1719), Ui(5677), Ui(6394), Ui(5334), Ui(6969), Ui(2021), Ui(8328), Ui(2129);
+               var ei = Ui(1287);
+               ii.exports = ei.Promise
+             },
+             2582: function(ii, ui, Ui) {
+               Ui(1646), Ui(6394), Ui(2004), Ui(462), Ui(8407), Ui(2429), Ui(1172), Ui(8288), Ui(1274), Ui(8201), Ui(6626), Ui(3211), Ui(9952), Ui(15), Ui(9831), Ui(7521), Ui(2972), Ui(6956), Ui(5222), Ui(2257);
+               var ei = Ui(1287);
+ ... (5393 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L92-L105` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R5414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L5414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L5414) · [Before (L92-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L92-L105)

```diff
-             const VV = await fV.userContextManager.getCurrentUserContext();
-             if (kV = VV.whamm, this.unsaved.moveTo(VV.whamm), 0 === this.unsaved.slots.size) {
-               this.refresh();
-               break
-             }
-             const {
-               accountId: GV,
-               data: iV
-             } = this.getState();
-             let lV = iV;
-             GV === VV.whamm && null !== lV || (lV = this.unsaved.overlay(await UV.e.getSavedOutfits(VV)), this.refresh()), await UV.e.setSavedOutfits(VV, lV), this.unsaved.isFor(VV.whamm) && lV.forEach(((VV, GV) => {
-               const kV = this.unsaved.slots.get(GV);
-               void 0 === kV || kV === FV.get(GV) ? this.unsaved.before.delete(GV) : this.unsaved.before.set(GV, VV)
-             }))
+             return this || new Function("return this")()
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L107-L116` → after: `L5416-L10686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R5416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L5416-L10686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L5416-L10686) · [Before (L107-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L107-L116)

```diff
-             if (console.error("Failed to save outfits", GV), this.getState().accountId === kV && [...this.unsaved.slots].every((VV => {
-                 let [GV, kV] = VV;
-                 return FV.get(GV) === kV
-               }))) {
-               const GV = [...FV.values()].every(gV.m);
-               JV.i.showMessage({
-                 translationKey: GV ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
-               });
-               const kV = new Map(this.unsaved.before);
-               this.unsaved.before.clear(), this.update((VV => VV.map(((VV, GV) => {
+             if ("object" == typeof window) return window
+           }
+         }(), __nested_webpack_require_223763__.o = function(ii, ui) {
+           return Object.prototype.hasOwnProperty.call(ii, ui)
+         };
+         var __nested_webpack_exports__ = {};
+         return function() {
+           __nested_webpack_require_223763__.d(__nested_webpack_exports__, {
+             default: function() {
+               return MW
+             }
+           }), __nested_webpack_require_223763__(5441), __nested_webpack_require_223763__(8765);
+           var ii = __nested_webpack_require_223763__(4296),
+             ui = __nested_webpack_require_223763__(5103),
+             Ui = {
+               one: function(ii, ui) {
+ ... (5255 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L118-L119` → after: `L10688-L10731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R10688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L10688-L10731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L10688-L10731) · [Before (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L118-L119)

```diff
-                 return null !== (FV = kV.get(GV)) && void 0 !== FV ? FV : VV
-               })))), VV = !0
+                 return Ui = ui.call(this) || this, (0, mi.S1n)((0, Ri.Z)(Ui), ii, SW, vW, mi.N8, {
+                   node: 0
+                 }), Ui
+               }
+               return (0, Wi.Z)(Ui, ui), (0, ii.Z)(Ui, [{
+                 key: "node",
+                 get: function() {
+                   return this.$$.ctx[0]
+                 },
+                 set: function(ii) {
+                   this.$$set({
+                     node: ii
+                   }), (0, mi.yl1)()
+                 }
+               }]), Ui
+             }(mi.f_C),
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L122-L218` → after: `L10734-L10791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R10734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L10734-L10791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L10734-L10791) · [Before (L122-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L122-L218)

```diff
-           for (const [VV, GV] of FV) this.unsaved.slots.get(VV) === GV && this.unsaved.slots.delete(VV)
-         }
-         this.sending = !1, VV && this.refresh()
-       }
-     }
-     const rV = new uV;
-     var ZV = FV(1863),
-       WV = FV(1444);
- 
-     function vV(VV) {
-       let {
-         wornOutfit: GV,
-         onApply: FV
-       } = VV;
-       const {
-         t: iV
- ... (81 more removed lines; see GitHub link above)
+ 
+           function XW(ii, ui, Ui) {
+             var ei;
+             return (0, mi.FIv)(ii, oR, (function(ii) {
+               return Ui(0, ei = ii)
+             })), [ei, function(ui) {
+               mi.cKT.call(this, ii, ui)
+             }]
+           }
+           var QW = function(ii) {
+               function ui(ui) {
+                 var Ui;
+                 return Ui = ii.call(this) || this, (0, mi.S1n)((0, Ri.Z)(Ui), ui, XW, ZW, mi.N8, {}), Ui
+               }
+               return (0, Wi.Z)(ui, ii), ui
+             }(mi.f_C),
+ ... (42 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L220-L265` → after: `L10793-L10912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R10793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L10793-L10912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L10793-L10912) · [Before (L220-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L220-L265)

```diff
-               })]
-             }, kV)
-           }))
-         })]
-       })
-     }
-     var SV = FV(169),
-       PV = FV(1870),
-       HV = FV(3249);
- 
-     function nV() {
-       (0, HV.p)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
- ... (30 more removed lines; see GitHub link above)
+               }, Ui._handleMutation = function(ii) {
+                 switch (ii.type) {
+                   case "childList":
+                     ii.removedNodes.length > 0 && this._onChildRemove(ii), ii.addedNodes.length > 0 && this._onChildAdd(ii);
+                     break;
+                   case "attributes":
+                     this._onAttributesChange(ii);
+                     break;
+                   case "characterData":
+                     this._onCharacterDataChange(ii)
+                 }
+               }, Ui._onChildRemove = function(ii) {
+                 var ui = this.nodeMap.get(ii.target);
+                 if (ui) {
+                   for (var Ui = 0; Ui < ii.removedNodes.length; Ui++) {
+                     var ei = this.nodeMap.get(ii.removedNodes[Ui]);
+ ... (104 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L267-L280` → after: `L10914-L10932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R10914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L10914-L10932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L10914-L10932) · [Before (L267-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L267-L280)

```diff
-           },
-           soldRankUnlocks: !1
-         };
-         const lV = {
-           rank: dV.o[iV].chatTag[0].str
-         };
-         return {
-           title: "homePage:creatorCape",
-           subtitle: GV.some(dV.t) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: lV,
-             subtitle: {
-               ...lV,
-               tierRank: kV
+             li.done ? ui(Gi) : Promise.resolve(Gi).then(ei, Ri)
+           }
+ 
+           function sW(ii) {
+             return function() {
+               var ui = this,
+                 Ui = arguments;
+               return new Promise((function(ei, Ri) {
+                 var Wi = ii.apply(ui, Ui);
+ 
+                 function mi(ii) {
+                   dW(Wi, ei, Ri, mi, li, "next", ii)
+                 }
+ 
+                 function li(ii) {
+                   dW(Wi, ei, Ri, mi, li, "throw", ii)
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L282-L456` → after: `L10934-L11071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R10934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L10934-L11071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L10934-L11071) · [Before (L282-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L282-L456)

```diff
-           },
-           soldRankUnlocks: !1
-         }
-       }(kV, iV, yV, MV), YV = lV && gV;
-       return (0, WV.jsx)(PV.k, {
-         className: "RankLockedCosmeticPopup",
-         title: jV,
-         subtitle: RV,
-         textOpts: eV,
-         confirm: YV ? {
-           text: "general:getItNow",
-           onClick: () => {
-             fV(), nV()
-           }
-         } : {
-           text: "general:ok",
- ... (159 more removed lines; see GitHub link above)
+           }
+           var OW = __nested_webpack_require_223763__(8270);
+ 
+           function tW(ii, ui) {
+             var Ui = Object.keys(ii);
+             if (Object.getOwnPropertySymbols) {
+               var ei = Object.getOwnPropertySymbols(ii);
+               ui && (ei = ei.filter((function(ui) {
+                 return Object.getOwnPropertyDescriptor(ii, ui).enumerable
+               }))), Ui.push.apply(Ui, ei)
+             }
+             return Ui
+           }
+ 
+           function TW(ii) {
+             for (var ui = 1; ui < arguments.length; ui++) {
+ ... (122 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L458-L461` → after: `L11073-L11075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R11073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L11073-L11075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L11073-L11075) · [Before (L458-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L458-L461)

```diff
-                     children: (0, WV.jsx)(aV.e, {
-                       name: jV ? "minus" : "plus",
-                       "aria-hidden": !0
-                     })
+                     fail: function(ii) {
+                       ei(ii)
+                     }
```

#### 10. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L463-L511` → after: `L11077-L11306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R11077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L11077-L11306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L11077-L11306) · [Before (L463-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L463-L511)

```diff
-                 })]
-               })]
-             }, MV)
-           }))
-         })]
-       })
-     }
-     var fG = FV(1649);
- 
-     function KG(VV) {
-       var GV;
-       let {
-         Ii: FV,
-         di: kV,
-         colourGroup: iV,
-         onPickColour: lV
- ... (33 more removed lines; see GitHub link above)
+                 }))
+               }, ei.setItem = function(ii, Ui) {
+                 return new Promise((function(ei, Ri) {
+                   (0, ui.qt)("setStorage", {
+                     key: ii,
+                     data: Ui,
+                     success: function(ii) {
+                       ei(ii)
+                     },
+                     fail: function(ii) {
+                       Ri(ii)
+                     }
+                   })
+                 }))
+               }, ei.removeItem = function(ii) {
+                 return new Promise((function(Ui, ei) {
+ ... (214 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L513-L654` → after: `L11308-L11309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R11308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L11308-L11309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L11308-L11309) · [Before (L513-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L513-L654)

```diff
-             }, GV.rbg.join())
-           }))
-         })]
-       })
-     }
-     var yG = FV(45281),
-       IG = FV(6816);
- 
-     function dG(VV) {
-       let {
-         name: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, LV.D)(), {
-         clientEscMenuOptions: kV
- ... (126 more removed lines; see GitHub link above)
+             }
+           }
```

#### 12. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L656-L668` → after: `L11311-L11328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R11311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L11311-L11328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L11311-L11328) · [Before (L656-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L656-L668)

```diff
-         function jV(VV, GV, FV) {
-           let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
-           const KV = lV.current,
-             yV = KV.scrollTop,
-             IV = VV();
-           KV.scrollTop = IV, fV.current = GV ? IV : KV.scrollTop;
-           const XV = KV.scrollTop === yV ? kV + 1 : 0;
-           if (iV <= 1 || XV > 2 && (!GV || Math.abs(KV.scrollTop - IV) < 1)) return dV.current = null, void FV();
-           dV.current = requestAnimationFrame((() => {
-             jV(VV, GV, FV, XV, iV - 1)
-           }))
-         }
+           function EW(ii) {
+             var ui, Ui, ei, Ri, Wi, li = ii[20] + "",
+               Gi = ii[5](ii[21]) + "";
+             return {
+               c: function() {
+                 ui = (0, mi.bGB)("div"), Ui = (0, mi.fLW)(li), ei = (0, mi.DhX)(), Ri = (0, mi.bGB)("div"), Wi = (0, mi.fLW)(Gi), (0, mi.Ljt)(ui, "class", "vc-table-col"), (0, mi.Ljt)(Ri, "class", "vc-table-col vc-table-col-2")
+               },
+               m: function(ii, li) {
+                 (0, mi.$Tr)(ii, ui, li), (0, mi.R3I)(ui, Ui), (0, mi.$Tr)(ii, ei, li), (0, mi.$Tr)(ii, Ri, li), (0, mi.R3I)(Ri, Wi)
+               },
+               p: function(ii, ui) {
+                 1 & ui && li !== (li = ii[20] + "") && (0, mi.rTO)(Ui, li), 1 & ui && Gi !== (Gi = ii[5](ii[21]) + "") && (0, mi.rTO)(Wi, Gi)
+               },
+               d: function(ii) {
+                 ii && (0, mi.ogt)(ui), ii && (0, mi.ogt)(ei), ii && (0, mi.ogt)(Ri)
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L670-L726` → after: `L11330-L11345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R11330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L11330-L11345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L11330-L11345) · [Before (L670-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L670-L726)

```diff
-         function RV() {
-           if (null !== dV.current) return;
-           const GV = lV.current;
-           fV.current = GV.scrollTop;
-           const kV = GV.getBoundingClientRect().top,
-             iV = GV.scrollTop + GV.clientHeight >= GV.scrollHeight - 2;
-           let KV = VV[0];
-           for (const FV of VV) {
-             const VV = yV.current.get(FV);
-             VV && (iV || VV.getBoundingClientRect().top <= kV + 48) && (KV = FV)
-           }
-           KV !== IV.current && (IV.current = KV, FV(KV))
-         }
-         return (0, kV.useEffect)((() => {
-           if (GG) return;
-           const VV = new Map;
- ... (41 more removed lines; see GitHub link above)
+           function fW(ii) {
+             var ui, Ui, ei, Ri, Wi, li, Gi;
+             return {
+               c: function() {
+                 ui = (0, mi.bGB)("div"), Ui = (0, mi.bGB)("textarea"), ei = (0, mi.DhX)(), Ri = (0, mi.bGB)("div"), Wi = (0, mi.bGB)("textarea"), (0, mi.Ljt)(Ui, "class", "vc-table-input"), (0, mi.Ljt)(ui, "class", "vc-table-col"), (0, mi.Ljt)(Wi, "class", "vc-table-input"), (0,  … [truncated]
+               },
+               m: function(Ii, vi) {
+                 (0, mi.$Tr)(Ii, ui, vi), (0, mi.R3I)(ui, Ui), (0, mi.BmG)(Ui, ii[2]), (0, mi.$Tr)(Ii, ei, vi), (0, mi.$Tr)(Ii, Ri, vi), (0, mi.R3I)(Ri, Wi), (0, mi.BmG)(Wi, ii[3]), li || (Gi = [(0, mi.oLt)(Ui, "input", ii[11]), (0, mi.oLt)(Wi, "input", ii[12])], li = !0)
+               },
+               p: function(ii, ui) {
+                 4 & ui && (0, mi.BmG)(Ui, ii[2]), 8 & ui && (0, mi.BmG)(Wi, ii[3])
+               },
+               d: function(ii) {
+                 ii && (0, mi.ogt)(ui), ii && (0, mi.ogt)(ei), ii && (0, mi.ogt)(Ri), li = !1, (0, mi.j7q)(Gi)
+               }
+             }
```

#### 14. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L728-L899` → after: `L11347-L11492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R11347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L11347-L11492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L11347-L11492) · [Before (L728-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L728-L899)

```diff
-         }
-       }(EV, uV, rV, null !== (CV = null === iG || void 0 === iG ? void 0 : iG.scrollTop) && void 0 !== CV ? CV : null);
-       (0, YG.l)(HV, {
-         triedOn: fG,
-         clicked: LG,
-         colourIdx: XG
-       }, aG);
-       const [BG, mG] = (0, kV.useState)(!1), DG = (0, kV.useRef)(null), CG = (0, kV.useRef)(null);
- 
-       function UG() {
-         null !== DG.current && (clearTimeout(DG.current), DG.current = null);
-         const VV = CG.current;
-         null !== VV && (CG.current = null, (0, sV.e)(HV, [
-           ["emote", VV]
-         ]))
-       }
- ... (156 more removed lines; see GitHub link above)
+ 
+           function NW(ii) {
+             var ui, Ui, ei, Ri, Wi, li;
+             return (ui = new Pu.Z({
+               props: {
+                 name: "delete"
+               }
+             })).$on("click", (function() {
+               return ii[14](ii[20])
+             })), ei = new Qu({
+               props: {
+                 content: [ii[20], ii[21]].join("=")
+               }
+             }), (Wi = new Pu.Z({
+               props: {
+                 name: "edit"
+ ... (130 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L901-L903` → after: `L11494-L11498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R11494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L11494-L11498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L11494-L11498) · [Before (L901-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L901-L903)

```diff
-                 return {
-                   ...FV,
-                   [VV]: GV
+               },
+               i: function(ii) {
+                 if (!Ri) {
+                   for (var ui = 0; ui < Wi.length; ui += 1)(0, mi.Ui)(li[ui]);
+                   Ri = !0
```

#### 16. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L905-L946` → after: `L11500-L11537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R11500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L11500-L11537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L11500-L11537) · [Before (L905-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L905-L946)

```diff
-               }));
-               else {
-                 var kV;
-                 if (fG[VV] && EG(VV), GV === OG.current[VV]) return;
-                 (BG || null !== (kV = qG.current) && void 0 !== kV && kV.isReady()) && JG(VV, GV, !0)
-               }
-             },
-             children: ["profileEffect" === VV && (0, WV.jsx)(cV.d, {
-               profileEffect: GV,
-               name: HV.getPlayerName(),
-               cosmetics: HV.getPlayerCosmetics()
-             }), "profileEffect" !== VV && (0, WV.jsx)(mV.e, {
-               Ii: VV,
-               di: GV
-             }), KV && (0, WV.jsx)(aV.e, {
-               name: "lock",
- ... (26 more removed lines; see GitHub link above)
+               },
+               o: function(ii) {
+                 li = li.filter(Boolean);
+                 for (var ui = 0; ui < li.length; ui += 1)(0, mi.etI)(li[ui]);
+                 Ri = !1
+               },
+               d: function(ii) {
+                 ii && (0, mi.ogt)(ui), (0, mi.RMB)(li, ii), vi && vi.d()
+               }
+             }
+           }
+ 
+           function oW(ii, Ui, ei) {
+             var Ri, Wi = this && this.__awaiter || function(ii, ui, Ui, ei) {
+                 return new(Ui || (Ui = Promise))((function(Ri, Wi) {
+                   function mi(ii) {
+ ... (22 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L948-L963` → after: `L11539-L11805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R11539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L11539-L11805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L11539-L11805) · [Before (L948-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L948-L963)

```diff
-               }(ZG, kV), KV = lV || fV, IV = (0, gV.f)(iV, fG), dV = !IV && (0, gV.f)(kV, OG.current);
-               return (0, WV.jsx)(eG, {
-                 locked: fV,
-                 children: (0, WV.jsxs)("div", {
-                   "data-pad-focusable": !0,
-                   className: yV()("CharacterPresetCard", {
-                     CharacterPresetCardActive: dV,
-                     CharacterPresetCardTryingOn: IV
-                   }),
-                   onClick: () => {
-                     gG({
-                       kind: "characters",
-                       setName: GV
-                     }), KV && !(0, NV.E)(kV, rG) ? function(VV) {
-                       (0, gV.f)(VV, fG) ? IG({}): IG({
-                         ...VV
+               },
+               li = nW.getSingleton(nW, "VConsoleStorageModel"),
+               Gi = jW.updateTime;
+             (0, mi.FIv)(ii, Gi, (function(ii) {
+               return ei(10, Ri = ii)
+             }));
+             var Ii = [],
+               vi = -1,
+               Si = "",
+               Pi = "",
+               Di = function() {
+                 ei(1, vi = -1), ei(2, Si = ""), ei(3, Pi = "")
+               },
+               Zi = function(ii) {
+                 return Wi(void 0, void 0, void 0, rU().mark((function ui() {
+                   return rU().wrap((function(ui) {
+ ... (251 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L972-L1057` → after: `L11808-L11848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R11808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L11808-L11848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L11808-L11848) · [Before (L972-L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L972-L1057)

```diff
-                   }), KV && (0, WV.jsx)(aV.e, {
-                     name: "lock",
-                     className: "LockedCosmeticIcon"
-                   })]
-                 })
-               }, GV)
-             }))
-           }), sG.map((VV => {
-             let [GV, {
-               cosmetics: FV
-             }] = VV;
-             return (0, NV.E)(FV, rG) && (0, WV.jsx)("div", {
-               className: "CharCustomisationSectionItems",
-               children: (0, NV.d)(FV).map((VV => {
-                 let [GV, FV] = VV;
-                 return FF(GV, FV)
- ... (70 more removed lines; see GitHub link above)
+                     ui.compInstance.pluginList[ii.id].topbarList = ei, ui.compInstance.pluginList = ui.compInstance.pluginList
+                   }
+                 })), ii.trigger("addTool", (function(Ui) {
+                   if (Ui) {
+                     for (var ei = [], Ri = 0; Ri < Ui.length; Ri++) {
+                       var Wi = Ui[Ri];
+                       ei.push({
+                         name: Wi.name || "Undefined",
+                         global: !!Wi.global,
+                         data: Wi.data,
+                         onClick: Wi.onClick
+                       })
+                     }
+                     ui.compInstance.pluginList[ii.id].toolbarList = ei, ui.compInstance.pluginList = ui.compInstance.pluginList
+                   }
+                 })), ii.isReady = !0, ii.trigger("ready")
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1059-L1351` → after: `L11850-L11892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R11850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L11850-L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/274.js#L11850-L11892) · [Before (L1059-L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/274.js#L1059-L1351)

```diff
-               })
-             }), !BG && (0, WV.jsx)(qV.CharacterPreview, {
-               ref: qG,
-               forcedCosmetics: fG,
-               Qd: wG.id,
-               emotePlaySeq: wG.seq,
-               nametag: xG,
-               OF: !0,
-               loadingOutfit: HV.getPlayerCosmetics(),
-               onReady: () => {
-                 for (const VV of IV.p) JG(VV, OG.current[VV], !1)
-               },
-               onDrawn: () => {},
-               onSetupFailed: () => {
-                 mG(!0)
-               }
- ... (277 more removed lines; see GitHub link above)
+                 return this.compInstance.pluginList = this.compInstance.pluginList, this.compInstance.activedPluginId == ii && (this.compInstance.activedPluginId = "", this._showFirstPluginWhenEmpty()), !0
+               }, Ri.show = function() {
+                 this.isInited && (this.compInstance.show = !0, this._triggerPluginsEvent("showConsole"))
+               }, Ri.hide = function() {
+                 this.isInited && (this.compInstance.show = !1, this._triggerPluginsEvent("hideConsole"))
+               }, Ri.showSwitch = function() {
+                 this.isInited && (this.compInstance.showSwitchButton = !0)
+               }, Ri.hideSwitch = function() {
+                 this.isInited && (this.compInstance.showSwitchButton = !1)
+               }, Ri.showPlugin = function(ii) {
+                 this.isInited && (this.pluginList[ii] || console.debug("[vConsole] Plugin `" + ii + "` does not exist."), this.compInstance.activedPluginId && this._triggerPluginEvent(this.compInstance.activedPluginId, "hide"), this.compInstance.activedPluginId = ii, this._trigge … [truncated]
+               }, Ri.setOption = function(ii, Ui) {
+                 if ("string" == typeof ii) {
+                   for (var ei = ii.split("."), Ri = this.option, Wi = 0; Wi < ei.length; Wi++) {
+                     if ("__proto__" === ei[Wi] || "constructor" === ei[Wi] || "prototype" === ei[Wi]) return void console.debug("[vConsole] Cannot set `" + ei[Wi] + "` in `vConsole.setOption()`.");
+                     void 0 === Ri[ei[Wi]] && (Ri[ei[Wi]] = {}), Wi === ei.length - 1 && (Ri[ei[Wi]] = Ui), Ri = Ri[ei[Wi]]
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L8` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L4-L8) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L4-L8)

```diff
-   39447: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => oV,
-       e: () => OV,
-       i: () => wV
+   42089: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       isMoreOptionsInFooter: () => bi,
+       isOnboardingShort: () => Ji,
+       showOnboardingPopup: () => wi
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L10` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L10-L11) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L10)

```diff
-     var kV = FV(1414),
+     var ei = Ui(80),
+       Ri = Ui(1320),
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L12-L31` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L13-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L13-L32) · [Before (L12-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L12-L31)

```diff
-       lV = FV(2102),
-       fV = FV(430),
-       KV = FV(4198),
-       yV = FV(1565),
-       IV = FV(2727),
-       dV = FV(1979),
-       XV = FV(2841),
-       MV = FV(3249),
-       LV = FV(3329),
-       jV = FV(4748),
-       RV = FV(3993),
-       eV = FV(4955),
-       gV = FV(5356),
-       YV = FV(1444);
- 
-     function wV(VV, GV) {
- ... (4 more removed lines; see GitHub link above)
+       mi = Ui(1470),
+       li = Ui(1578),
+       Gi = Ui(1803),
+       Ii = Ui(2958),
+       vi = Ui(1939),
+       Si = Ui(1590),
+       Pi = Ui(1148),
+       Di = Ui(7020),
+       Zi = Ui(2067),
+       Xi = Ui(171),
+       Qi = Ui(2059),
+       zi = Ui(3307),
+       Yi = Ui(1399),
+       di = Ui(38983),
+       si = Ui(4460),
+       Oi = Ui(3028),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L35-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L36-L37) · [Before (L35-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L35-L37)

```diff
-         waitingCount: GV,
-         hasHyperRank: FV,
-         accruing: kV
+         open: ui,
+         onToggle: Ui
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L41-L48` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L41-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L41-L48) · [Before (L41-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L41-L48)

```diff
-       } = (0, yV.D)(), MV = wV(FV, kV), RV = kV && (0, lV.f)(fV.e.id, Date.now()), eV = (0, gV.g)(MV && RV);
-       if (!MV) return null;
-       const oV = () => {
-           (0, jV.b)({
-             productId: KV.o.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
+       } = (0, mi.H)();
+       return (0, qi.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": ui,
+         "aria-controls": ui ? gi : void 0,
+         onClick: () => {
+           ui || (0, Di.l)("more"), Ui()
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L50-L103` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L50-L51) · [Before (L50-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L50-L103)

```diff
-         tV = iV()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: eV
-         });
-       return FV ? (0, YV.jsxs)("div", {
-         className: tV,
-         children: [(0, YV.jsxs)(dV.m, {
-           className: "SeasonPassHyperUpsellButton",
-           onClick: oV,
-           children: [LV.c, " ", IV("homePage:giftHyperRank")]
-         }), eV && (0, YV.jsx)(gV.e, {
-           className: "SeasonPassHyperUpsellButtonTierGift",
-           source: "seasonPassTierGift"
-         })]
-       }) : (0, YV.jsxs)("div", {
-         className: tV,
-         children: [GV > 0 && (0, YV.jsx)("span", {
- ... (38 more removed lines; see GitHub link above)
+         children: [ei("homePage:onboardingMoreOptions"), (0, qi.jsx)(Ti.e, {
+           name: ui ? "caret-up" : "caret-down"
```

#### 7. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L109-L117` → after: `L61-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L61-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L61-L84) · [Before (L109-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L109-L117)

```diff
-       (0, lV.f)(fV.e.id, Date.now()) ? (0, jV.b)({
-         productId: KV.o.id,
-         start: "me",
-         source: VV
-       }) : (0, MV.p)({
-         mode: "self",
-         source: VV,
-         openItem: "superRank"
-       })
+       return Qi.d.default.colourGroups[ii].colours.map(((ii, ui) => {
+         let {
+           rbg: Ui,
+           order: ei
+         } = ii;
+         return {
+           rbg: Ui,
+           order: ei,
+           index: ui
+         }
+       })).sort(((ii, ui) => ii.order - ui.order))
+     }
+     const ni = ji("eyes"),
+       Vi = ji("skin");
+ 
+     function Hi(ii, ui) {
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L160` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L89-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L89-L92) · [Before (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L160)

```diff
-         reward: GV
+         label: ui,
+         colours: Ui,
+         picked: ei,
+         onPick: Ri
```

#### 9. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L164-L184` → after: `L96-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L96-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L96-L129) · [Before (L164-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L164-L184)

```diff
-       } = (0, IV.D)(), {
-         userContext: kV
-       } = (0, wV.e)(), iV = (0, DV.b)(), lV = kV.getOwnedCosmeticPacks(), fV = (0, XV.u)(GV);
-       if ("cosmetic" !== GV.kind || null === GV.pack || !lV.includes(GV.pack) || null === fV) return null;
-       const KV = function(VV, GV, FV) {
-         if (0 === Object.keys(FV.cosmetics).length) return null === FV.emote ? null : (0, mV.x)(VV).includes(FV.emote) ? [] : [
-           ["emote", (0, mV.k)(VV, FV.emote)]
-         ];
-         return (0, mV.t)(VV, FV.cosmetics, GV)
-       }(kV, lV, fV);
-       if (null === KV) return null;
-       const yV = 0 === KV.length;
-       return (0, CV.jsxs)(cV.d, {
-         className: "SeasonPassRewardPreviewEquip",
-         disabled: yV,
-         onClick: () => {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, mi.H)();
+       return (0, qi.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, qi.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: ui
+         }), (0, qi.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": ui,
+           children: Ui.map(((ii, ui) => {
+             let {
+               rbg: Ui,
+               index: mi
+             } = ii;
+             return (0, qi.jsx)("button", {
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L193-L203` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L135-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L135-L137) · [Before (L193-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L193-L203)

```diff
-         reward: GV,
-         rewardKey: FV,
-         tileState: iV,
-         claiming: lV,
-         hasHyperRank: fV,
-         skipPrice: KV,
-         confirmedSkipPrice: yV,
-         boostChoice: dV,
-         onClaim: XV,
-         closePreview: MV,
-         reopenPreview: LV
+         moreOptions: ui,
+         onToggleMoreOptions: Ui,
+         moreOptionsBelowPresets: Ri
```

#### 11. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L206-L221` → after: `L140-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L140-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L140-L189) · [Before (L206-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L206-L221)

```diff
-         t: jV,
-         selectedLanguage: eV
-       } = (0, IV.D)(), gV = (0, qV.usePurchasesAllowed)(), [YV, wV] = (0, kV.useState)(!1), [oV, tV] = (0, kV.useState)(null), BV = (0, kV.useRef)(!1), mV = (0, kV.useRef)(!0), DV = (0, kV.useRef)(FV);
-       DV.current = FV;
-       const {
-         tier: rV
-       } = FV, ZV = (0, uV.b)(GV);
-       (0, kV.useEffect)((() => (mV.current = !0, () => {
-         mV.current = !1
-       })), []), (0, kV.useEffect)((() => {
-         null === yV || BV.current || (BV.current = !0, wV(!0), (0, JV.d)(rV, yV).then((VV => {
-           mV.current ? (wV(!1), tV(VV)) : null !== VV && AV.i.showMessage({
-             translationKey: VV
-           })
-         })))
-       }), [yV, rV]);
+         t: li
+       } = (0, mi.H)(), {
+         userContext: Gi,
+         isUserContextUpdating: Ii
+       } = (0, ti.d)(), [, vi] = (0, ei.useReducer)((ii => ii + 1), 0), Si = (0, ei.useRef)({}), Pi = (0, ei.useRef)(null), Zi = (0, ei.useRef)({}), Qi = (0, Oi.d)(), zi = {
+         ...Gi.getPlayerCosmetics(),
+         ...Pi.current
+       }, Ti = (0, ei.useRef)(null);
+       (0, ei.useEffect)((() => {
+         var ii;
+         ui && (null === (ii = Ti.current) || void 0 === ii || ii.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [ui]);
+       const ji = (ii, ui) => {
+           (0, di.e)(ii, Object.entries(ui)), Qi.current ? vi() : ii.publishUpdateIfCurrent()
+ ... (34 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L223-L257` → after: `L191-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L191-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L191-L247) · [Before (L223-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L223-L257)

```diff
-         children: [(0, CV.jsxs)("div", {
-           className: "SeasonPassRewardPreviewActions",
-           children: ["claimed" === iV && (0, CV.jsx)(UV, {
-             reward: GV
-           }), "claimable" === iV && (0, CV.jsx)(cV.h, {
-             loading: lV,
-             padDefaultFocus: !0,
-             onClick: () => {
-               XV(dV ? "use" : void 0)
-             },
-             children: jV(dV ? "seasonPass:useNow" : "seasonPass:claimShort")
-           }), (null !== KV || YV) && (0, CV.jsx)(cV.h, {
-             className: "SeasonPassRewardPreviewSkip",
-             loading: YV,
-             padDefaultFocus: !0,
-             onClick: () => {
- ... (19 more removed lines; see GitHub link above)
+         children: [(0, qi.jsx)("div", {
+           className: "OnboardingPresets",
+           children: ki.map(((ii, ui) => {
+             let [Ui, {
+               cosmetics: ei
+             }] = ii;
+             const Ri = function(ii, ui) {
+               return Object.entries(ui).every((ui => {
+                 let [Ui, ei] = ui;
+                 return "skin" === Ui || ("eyes" === Ui ? (null === (Ri = Hi("eyes", ii.eyes)) || void 0 === Ri ? void 0 : Ri[0]) === (null === (Wi = Hi("eyes", ei)) || void 0 === Wi ? void 0 : Wi[0]) : ii[Ui] === ei);
+                 var Ri, Wi
+               }))
+             }(zi, ei);
+             return (0, qi.jsx)("button", {
+               type: "button",
+               className: Wi()("OnboardingPreset", {
+ ... (41 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L259-L268` → after: `L249-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L249-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L249-L270) · [Before (L259-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L259-L268)

```diff
-           }), !fV && gV && (0, CV.jsxs)(cV.m, {
-             className: "SeasonPassRewardPreviewHyper",
-             onClick: () => {
-               MV(), (0, EV.e)(`seasonPassLocked:${ZV}`)
-             },
-             analyticsClick: {
-               id: "season_pass.get_hyper",
-               value: ZV
-             },
-             children: [(0, CV.jsx)(OV.c, {}), " ", jV("homePage:getHyperRank")]
+           }), (0, qi.jsxs)("div", {
+             className: "OnboardingMoreColours",
+             children: [(0, qi.jsx)(fi, {
+               label: li("homePage:onboardingEyeColour"),
+               colours: ni,
+               picked: null === Ki || void 0 === Ki ? void 0 : Ki[1],
+               onPick: ii => {
+                 var ui;
+                 (0, Di.l)("eyes"), Si.current.eyes = ii, Ni({
+                   eyes: Ei("eyes", null !== (ui = null === Ki || void 0 === Ki ? void 0 : Ki[0]) && void 0 !== ui ? ui : "0", ii)
+                 })
+               }
+             }), (0, qi.jsx)(fi, {
+               label: li("homePage:onboardingSkinColour"),
+               colours: Vi,
+               picked: null === ci || void 0 === ci ? void 0 : ci[1],
+ ... (6 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L289-L300` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L275-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L275-L276) · [Before (L289-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L289-L300)

```diff
-     var ZV = FV(5385),
-       WV = FV(4925);
-     let vV = null;
- 
-     function SV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       PV((0, CV.jsx)(xV, {
-         reward: VV,
-         rewardKey: GV,
-         confirmedSkipPrice: FV
-       }))
-     }
+     var yi = Ui(812),
+       Ki = Ui(2931);
```

#### 15. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L326-L328` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L280-L283) · [Before (L326-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L326-L328)

```diff
-         reward: FV,
-         rewardKey: iV,
-         confirmedSkipPrice: KV
+         disabled: ui,
+         loading: Ui,
+         onPress: ei,
+         held: Ri
```

#### 16. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L331-L341` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L286-L287) · [Before (L331-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L331-L341)

```diff
-         t: yV,
-         selectedLanguage: dV
-       } = (0, IV.D)(), {
-         userContext: gV
-       } = (0, wV.e)(), oV = (0, LV.d)("listen"), qV = "loaded" === oV.status ? oV.view : null, AV = (0, XV.C)(FV), TV = (0, kV.useMemo)((() => null === AV ? (0, XV.u)(FV) : null), [FV, AV]), {
-         tier: cV,
-         track: pV
-       } = iV, aV = null !== qV && cV === qV.config.tierCount, BV = null !== (GV = null === qV || void 0 === qV ? void 0 : qV.tileState(iV)) && void 0 !== GV ? GV : null, mV = (0, jV.g)((0, XV.r)(FV)), DV = (0, ZV.A)(), UV = "superGemBonus" === FV.kind && "claimed" === BV ? FV.bun … [truncated]
-         bonuses: JV,
-         loading: EV
-       } = (0, WV.d)(null !== UV), uV = null === UV ? void 0 : JV.get(UV), vV = (null === uV || void 0 === uV ? void 0 : uV.track) === pV ? "held" : BV;
+         t: li
+       } = (0, mi.H)();
```

#### 17. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L343-L344` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L289-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L289-L290) · [Before (L343-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L343-L344)

```diff
-         className: lV()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${pV}`, {
-           SeasonPassRewardPreviewFinal: aV
+         className: Wi()("OnboardingSignIn", {
+           OnboardingSignInHeld: Ri
```

#### 18. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L346-L376` → after: `L292-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L292-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L292-L374) · [Before (L346-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L346-L376)

```diff
-         children: [(0, CV.jsx)(eV.d, {
-           children: (0, XV.n)(FV, yV, dV.code)
-         }), (0, CV.jsxs)("div", {
-           className: "SeasonPassRewardPreviewHeader",
-           children: [(0, CV.jsx)("span", {
-             className: "SeasonPassRewardPreviewTier SmallTextBold",
-             children: yV("seasonPass:previewTier", {
-               tier: cV
-             })
-           }), (0, CV.jsxs)("span", {
-             className: "SeasonPassRewardPreviewTrack SmallTextBold",
-             children: ["hyper" === pV ? (0, CV.jsx)(OV.c, {}) : (0, CV.jsx)(RV.e, {
-               name: "star"
-             }), yV("hyper" === pV ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
-           }), aV && (0, CV.jsx)("span", {
-             className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
- ... (15 more removed lines; see GitHub link above)
+         "aria-hidden": Ri || void 0,
+         children: [(0, qi.jsx)(Ti.e, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, qi.jsx)("div", {
+           className: "OnboardingSignInText",
+           children: li("appPrompts:signInTitleOptional")
+         }), (0, qi.jsx)(vi.e, {
+           className: "OnboardingSignInButton",
+           disabled: ui || Ri,
+           loading: Ui,
+           onClick: ei,
+           children: li("appPrompts:signInAction")
+         })]
+       })
+     }
+ ... (67 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L378-L383` → after: `L376-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L376-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L376-L452) · [Before (L378-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L378-L383)

```diff
-           }), null !== TV && (0, CV.jsx)(zV, {
-             outfit: TV
-           }), null === AV && null === TV && (0, CV.jsx)("div", {
-             className: "SeasonPassRewardPreviewIcon",
-             children: (0, CV.jsx)(tV.e, {
-               reward: FV
+           })) : fi()
+         };
+       (0, ei.useEffect)((() => {
+         if (!Qi || null !== Wi || !gi.current) return;
+         const ii = setTimeout((() => {
+           gi.current = !1, zi(!1), Ni(ki, {
+             kind: "noAccount"
+           })
+         }), 2e4);
+         return () => {
+           clearTimeout(ii)
+         }
+       }), [Qi, Wi]), (0, ei.useEffect)((() => {
+         if (null === Wi) return;
+         const ii = si.current && "OS" === Yi.current && Ui.isLoggedIn();
+         si.current = !1, ri.current = null, "noAccount" === (null === Si || void 0 === Si ? void 0 : Si.kind) && Pi(null), ii && ni(Wi), gi.current && (gi.current = !1, zi(!1), ci(ii ? Wi : ki))
+ ... (61 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L386-L404` → after: `L458-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L458-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L458-L463) · [Before (L386-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L386-L404)

```diff
-         }), null !== qV && null !== BV && "empty" !== BV && (0, CV.jsxs)(CV.Fragment, {
-           children: [!EV && null !== vV && "empty" !== vV && (0, CV.jsxs)("div", {
-             className: lV()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${vV}`),
-             children: [(0, CV.jsx)(RV.e, {
-               name: nV[vV]
-             }), sV(yV, qV, iV, vV, FV)]
-           }), (0, CV.jsx)(rV, {
-             reward: FV,
-             rewardKey: iV,
-             tileState: BV,
-             claiming: "loaded" === oV.status && oV.claimingKeys.has((0, MV.w)(iV)),
-             hasHyperRank: qV.state.hasHyperRank,
-             skipPrice: (0, MV.s)(qV) && ("free" === pV || qV.state.hasHyperRank) ? (0, fV.h)(qV.config, qV.state.xp, cV) : null,
-             confirmedSkipPrice: KV,
-             boostChoice: (0, MV.v)(FV, qV, DV),
-             onClaim: VV => LV.b.claim(iV, VV),
- ... (3 more removed lines; see GitHub link above)
+         }),
+         submit: () => {
+           if (!Qi && null !== ki) {
+             if (null === Wi) {
+               if (Ki(ki)) return;
+               return Vi.current = document.activeElement === li.current, gi.current = !0, zi(!0), void Pi(null)
```

#### 21. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L406-L408` → after: `L465-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L465-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L465-L471) · [Before (L406-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L406-L408)

```diff
-           })]
-         })]
-       })
+             ci(ki)
+           }
+         },
+         busy: Qi,
+         ready: null !== ki,
+         hadFocus: Zi
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L411-L432` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L474-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L474-L475) · [Before (L411-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L411-L432)

```diff
-     function sV(VV, GV, FV, kV, iV) {
-       let {
-         tier: lV,
-         track: fV
-       } = FV;
-       const KV = "hyper" === fV && !GV.state.hasHyperRank;
-       switch (kV) {
-         case "held":
-           return "superGemBonus" === iV.kind ? VV("superGemBonuses:previewHeld", {
-             bonus: iV.bonusGems.toLocaleString()
-           }) : VV("seasonPass:claimed");
-         case "claimed":
-           return VV("seasonPass:claimed");
-         case "claimable":
-           return "superGemBonus" === iV.kind ? VV("superGemBonuses:previewClaimable") : VV("seasonPass:previewClaimable");
-         case "needsHyper":
- ... (6 more removed lines; see GitHub link above)
+     function bi(ii) {
+       return ii < 500
```

#### 23. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L436-L437` → after: `L479-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L479-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L479-L508) · [Before (L436-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L436-L437)

```diff
-       return void 0 !== VV && !((GV = VV).endsWith("_none") || GV === yV.i);
-       var GV
+       return ii < 320
+     }
+ 
+     function wi() {
+       const ii = {
+           finished: !1,
+           signIn: !1
+         },
+         ui = {
+           press: null
+         };
+       return Gi.NotificationProvider.showCustomPopup({
+         body: Ui => (0, qi.jsx)(Bi, {
+           onFinish: ui => {
+             ii.finished || ((0, Di.h)(), ui && (0, Di.t)(), ii.finished = !0, ii.signIn = ui, Ui())
+           },
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L442-L443` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L513-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L513-L514) · [Before (L442-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L442-L443)

```diff
-         outfit: GV,
-         fallback: FV
+         onFinish: ui,
+         doneRef: Ui
```

#### 25. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L446-L453` → after: `L517-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L517-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L517-L588) · [Before (L446-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L446-L453)

```diff
-         userContext: iV
-       } = (0, wV.e)(), lV = (0, kV.useRef)(null), {
-         previewEmote: fV,
-         playEmote: yV
-       } = (0, oV.f)(), [IV, dV] = (0, kV.useState)(!1), XV = GV.emote, MV = NV(GV.cosmetics.cape) || NV(GV.cosmetics.back) ? KV.e.showcase.yaw : null;
-       return IV && void 0 !== FV ? FV : (0, CV.jsx)("div", {
-         className: "SeasonPassRewardPreviewCharacter",
-         children: (0, CV.jsx)(gV.b, {
+         t: Ri
+       } = (0, mi.H)(), [Gi, Ii] = (0, ei.useState)(!1), Zi = (0, ei.useRef)(!1), Xi = Mi((() => {
+         ui(Zi.current)
+       })), Qi = ii => {
+         Zi.current = ii, Ii(ii), Xi.submit()
+       };
+       (0, ei.useEffect)((() => {
+         !Xi.busy && Gi && Ii(!1)
+       }), [Xi.busy, Gi]);
+       const zi = Xi.busy ? Gi ? "signIn" : "done" : null,
+         Yi = ii => ({
+           loading: zi === ii,
+           disabled: !Xi.ready || null !== zi && zi !== ii
+         }),
+         di = Xi.ready && !Xi.busy ? () => {
+           Qi(!1)
+ ... (56 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L455-L494` → after: `L590-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L590-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L590-L600) · [Before (L455-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L455-L494)

```diff
-           framing: "showcase",
-           forcedCosmetics: GV.cosmetics,
-           turntableFromYaw: MV,
-           Qd: fV.id,
-           emotePlaySeq: fV.seq,
-           onReady: () => {
-             var VV, GV;
-             null === (VV = lV.current) || void 0 === VV || VV.resetCamera(), null === (GV = lV.current) || void 0 === GV || GV.setAllCosmetics(iV.getPlayerCosmetics())
-           },
-           onDrawn: () => {
-             null !== XV && yV(XV)
-           },
-           onSetupFailed: () => {
-             dV(!0)
-           }
-         })
- ... (24 more removed lines; see GitHub link above)
+           children: [Xi.field, null !== si && (0, qi.jsx)(ci, {
+             ...Yi("signIn"),
+             onPress: () => {
+               Qi(!0)
+             },
+             held: "held" === si
+           }), (0, qi.jsx)(Ni, {
+             moreOptions: Ti,
+             onToggleMoreOptions: Vi,
+             moreOptionsBelowPresets: !ni
+           })]
```

#### 27. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L496-L504` → after: `L602-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L602-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L602-L613) · [Before (L496-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L496-L504)

```diff
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, IV.jsx)("b", {
-             children: VV("seasonPass:skipCardTitle", {
-               tier: kV
-             })
-           }), (0, IV.jsx)("span", {
-             children: VV("seasonPass:skipCardDetail", {
-               reward: (0, lV.n)(FV, VV, GV)
-             })
+           className: "OnboardingFooter",
+           children: [ni && (0, qi.jsx)(ri, {
+             open: Ti,
+             onToggle: Vi
+           }), (0, qi.jsx)(vi.j, {
+             className: "OnboardingPrimaryButton",
+             padDefaultFocus: !0,
+             ...Yi("done"),
+             onClick: () => {
+               Qi(!1)
+             },
+             children: Ri("homePage:onboardingDone")
```

#### 28. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L507-L515` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L616) · [Before (L507-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L507-L515)

```diff
-       });
-       return (0, KV.h)(VV("seasonPass:skipTitle"), fV, iV, "seasonPassSkip")
-     }
-     async function XV(VV, GV) {
-       const FV = await fV.b.skipToTier(VV, GV);
-       return iV.premiumCurrencyWalletStore.refresh(), null === FV && (0, kV.reportAnalyticsClick)({
-         id: "season_pass.skip_done",
-         value: `${VV}:${GV}`
-       }), FV
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L518` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L619) · [Before (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L518)

```diff
-   38945: (VV, GV, FV) => {
+   38983: (ii, ui, Ui) => {
```

#### 30. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L521` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L622) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L521)

```diff
-       i: () => fV
+       h: () => mi
```

#### 31. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L523-L524` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L624-L625) · [Before (L523-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L523-L524)

```diff
-     var kV = FV(2645),
-       iV = FV(2019);
+     var ei = Ui(2616),
+       Ri = Ui(1996);
```

#### 32. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L547-L548` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L648-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L648-L649) · [Before (L547-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L547-L548)

```diff
-             Ii: GV,
-             di: FV
+             lU: ui,
+             GU: Ui
```

#### 33. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L554` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L655) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L554)

```diff
-             Ii: iV
+             lU: Ri
```

#### 34. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L559` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L660) · [Before (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L559)

```diff
-                 Ii: kV
+                 lU: ei
```

#### 35. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L565` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L666) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L565)

```diff
-         const fV = iV.e.updateCosmetics(VV, GV).then((() => (kV(!0), !0)), (VV => (console.error("Failed to update cosmetics", VV), kV(!1), !1))),
+         const mi = Ri.d.updateCosmetics(ii, ui).then((() => (ei(!0), !0)), (ii => (console.error("Failed to update cosmetics", ii), ei(!1), !1))),
```

#### 36. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L602-L603` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L703-L704) · [Before (L602-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L602-L603)

```diff
-           Ii: FV,
-           di: iV
+           lU: Ui,
+           GU: Ri
```

#### 37. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L607-L608` → after: `L708-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L708-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/275.js#L708-L792) · [Before (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/275.js#L607-L608)

```diff
-   39460: () => {},
-   39469: () => {}
+   38974: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Yi,
+       i: () => Ii,
+       l: () => Xi,
+       n: () => Zi
+     });
+     var ei = Ui(433),
+       Ri = Ui(1545),
+       Wi = Ui(1478),
+       mi = Ui(1399),
+       li = Ui(2363);
+     const Gi = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+ ... (69 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [276, 277];
+ export const ids = [276];
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   38956: (VV, GV, FV) => {
+   54659: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L6)

```diff
-       GemsBought: () => HV
+       CharacterCustomisationUI: () => Ou
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L9` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L8-L12) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L8-L9)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
+     var ei = Ui(80),
+       Ri = Ui(4006),
+       Wi = Ui(1397),
+       mi = Ui(1399),
+       li = Ui(1320),
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L11-L24` → after: `L14-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L14-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L14-L77) · [Before (L11-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L11-L24)

```diff
-       fV = FV(1565),
-       KV = FV(4576),
-       yV = FV(38965),
-       IV = FV(7017),
-       dV = FV(4260),
-       XV = FV(5064),
-       MV = FV(3258),
-       LV = FV(6095),
-       jV = FV(4847),
-       RV = FV(4722),
-       eV = FV(4713),
-       gV = FV(4725),
-       YV = FV(1444);
-     const wV = (0, kV.forwardRef)((function(VV, GV) {
+       Ii = Ui(780),
+       vi = Ui(424),
+       Si = Ui(413),
+       Pi = Ui(476),
+       Di = Ui(1470),
+       Zi = Ui(3307),
+       Xi = Ui(2067),
+       Qi = Ui(4893),
+       zi = Ui(7465),
+       Yi = Ui(5226),
+       di = Ui(2659),
+       si = Ui(1939),
+       Oi = Ui(4394),
+       ti = Ui(22),
+       Ti = Ui(54666),
+       qi = Ui(2059),
+ ... (48 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L26-L36` → after: `L79-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L79-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L79-L308) · [Before (L26-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L26-L36)

```diff
-         let {
-           counting: iV
-         } = VV;
-         const lV = null !== (FV = null === (kV = (0, RV.i)(eV.premiumCurrencyWalletStore, !1).data) || void 0 === kV ? void 0 : kV.balance) && void 0 !== FV ? FV : null,
-           fV = (0, gV.h)(gV.d, null !== lV && void 0 !== lV ? lV : 0, iV);
-         return (0, YV.jsx)("div", {
-           ref: GV,
-           className: "GemsBoughtWallet",
-           children: (0, YV.jsx)(dV.j, {
-             className: "PremiumCurrencyAmountBalance",
-             amount: null === lV ? null : fV
+         (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ii)) || this.unsaved.before.set(ii, null !== (Ui = null === (ei = this.getState().data) || void 0 === ei ? void 0 : ei[ii]) && void 0 !== Ui ? Ui : {});
+         this.unsaved.slots.set(ii, ui), this.update((Ui => Ui.map(((Ui, ei) => ei === ii ? ui : Ui)))), this.sending || this.sendUnsaved()
+       }
+       clear(ii) {
+         this.save(ii, {})
+       }
+       async sendUnsaved() {
+         this.sending = !0;
+         let ii = !1;
+         for (; this.unsaved.slots.size > 0;) {
+           const Ui = new Map(this.unsaved.slots);
+           let ei = this.getState().accountId;
+           try {
+             const ii = await mi.userContextManager.getCurrentUserContext();
+             if (ei = ii.whamm, this.unsaved.moveTo(ii.whamm), 0 === this.unsaved.slots.size) {
+               this.refresh();
+ ... (214 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L39-L42` → after: `L311-L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L311-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L311-L319) · [Before (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L39-L42)

```diff
-       })),
-       oV = 520,
-       OV = 220,
-       tV = 100;
+       })
+     }
+     var wi = Ui(38983),
+       Bi = Ui(4864);
+ 
+     function Li(ii, ui) {
+       const Ui = (0, Zi.i)(ii, ui);
+       return void 0 === (null === Ui || void 0 === Ui ? void 0 : Ui.colourGroup) ? null : `${Ui.cosmeticPack}_${ii}_${Ui.colourGroup}`
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L45-L50` → after: `L322-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L322-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L322-L327) · [Before (L45-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L45-L50)

```diff
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       try {
-         const kV = yV.soundManager.play(VV, GV);
-         1 !== FV && kV.rate(FV)
-       } catch (kV) {
-         console.warn("[gems-bought] a sound failed to play", kV)
+       const Ui = new Set,
+         ei = new Set,
+         Ri = new Set;
+       for (const Wi of Object.keys(Zi.d[ii])) {
+         const mi = Li(ii, Wi);
+         null !== mi && ((0, Bi.z)(ii, Wi, ui) ? (ei.add(mi), (0, Bi.E)((0, Zi.i)(ii, Wi).cosmeticPack, ui) || Ri.add(mi)) : Ui.add(mi))
```

#### 9. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L55-L61` → after: `L379-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L379-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L379-L468) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L55-L61)

```diff
-       const GV = VV.getBoundingClientRect();
-       if (0 === GV.width || 0 === GV.height) return !1;
-       for (const FV of document.elementsFromPoint(GV.left + GV.width / 2, GV.top + GV.height / 2))
-         if (null === FV.closest(".GemsBoughtScreen")) {
-           if (VV.contains(FV)) return !0;
-           if (!cV(FV)) return !1
-         } return !1
+       let {
+         emotes: ui,
+         equippedEmoteIds: Ui,
+         ownedPacks: ei,
+         onUpdateLoadout: Ri,
+         onEmoteSelected: Wi,
+         onEquipPreviewSkin: mi
+       } = ii;
+       const {
+         t: li
+       } = (0, Di.H)(), vi = new Set(Ui), Si = Ui.length >= Ii.m;
+       return (0, Fi.jsxs)(Fi.Fragment, {
+         children: [!1, (0, Fi.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, Fi.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+ ... (74 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L63` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L470) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L63)

```diff
-     const TV = .9;
+     var Gu = Ui(1557);
```

#### 11. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L66-L71` → after: `L473-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L473-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L473-L516) · [Before (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L66-L71)

```diff
-       return !(VV instanceof HTMLImageElement || VV instanceof HTMLCanvasElement || VV instanceof HTMLVideoElement || VV instanceof HTMLIFrameElement || VV instanceof SVGElement) && [null, "::before", "::after"].every((GV => function(VV) {
-         var GV;
-         if ("none" !== VV.backgroundImage) return !1;
-         const FV = null === (GV = /rgba?\(([^)]*)\)/.exec(VV.backgroundColor)) || void 0 === GV ? void 0 : GV[1].split(/[\s,/]+/).filter(Boolean)[3];
-         return "transparent" === VV.backgroundColor || void 0 !== FV && Number(FV) < TV
-       }(getComputedStyle(VV, GV))))
+       var ui;
+       let {
+         lU: Ui,
+         GU: ei,
+         colourGroup: Ri,
+         onPickColour: Wi
+       } = ii;
+       const mi = null === (ui = (0, Zi.g)(ei)) || void 0 === ui ? void 0 : ui[1].toString(),
+         li = Ri.colours.map(((ii, ui) => ({
+           colour: ii,
+           index: ui
+         }))).sort(((ii, ui) => ii.colour.order - ui.colour.order));
+       return (0, Fi.jsxs)(Gu.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L76-L81` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L523) · [Before (L76-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L76-L81)

```diff
-         flight: GV,
-         count: FV,
-         total: iV,
-         endAfterMs: lV = tV,
-         takeHeld: fV,
-         onDone: KV
+         name: ui
```

#### 13. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L83-L147` → after: `L525-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L525-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L525-L571) · [Before (L83-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L83-L147)

```diff
-       const yV = (0, kV.useRef)([]),
-         IV = (0, kV.useRef)(KV);
-       IV.current = KV;
-       const XV = (0, kV.useRef)(fV);
-       XV.current = fV;
-       const MV = (0, kV.useRef)(null);
-       return (0, kV.useEffect)((() => {
-         if (null === GV) return;
-         const {
-           landing: VV,
-           fromX: kV,
-           fromY: fV
-         } = GV, KV = VV.getBoundingClientRect(), dV = KV.left + KV.width / 2, LV = KV.top + KV.height / 2, jV = null === MV.current;
-         MV.current ??= XV.current();
-         const RV = MV.current > 0 ? MV.current : iV,
-           eV = Math.floor(RV / FV);
- ... (49 more removed lines; see GitHub link above)
+       const {
+         t: Ui
+       } = (0, Di.H)(), {
+         clientEscMenuOptions: ei
+       } = (0, ti.j)(["clientEscMenuOptions"]), Ri = ei.ownCosmeticsInFirstPerson;
+       return (0, Fi.jsxs)("label", {
+         className: "CharCustomisationFirstPersonToggle",
+         children: [Ui("general:showInFirstPerson"), (0, Fi.jsx)(Su.d, {
+           checked: (0, vu.g)(Ri, ui),
+           onChange: ii => {
+             ti.c.setClientEscMenuOptions({
+               ownCosmeticsInFirstPerson: {
+                 ...Ri,
+                 [ui]: ii.target.checked
+               }
+             })
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L149-L158` → after: `L573-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L573-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L573-L586) · [Before (L149-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L149-L158)

```diff
-       }), [GV, FV, iV, lV]), (0, YV.jsx)(YV.Fragment, {
-         children: Array.from({
-           length: FV
-         }, ((VV, GV) => (0, YV.jsx)("div", {
-           ref: VV => {
-             yV.current[GV] = VV
-           },
-           className: "GemsBoughtFlyingGem",
-           children: (0, YV.jsx)(dV.l, {})
-         }, GV)))
+       } = ii;
+       const {
+         t: ei
+       } = (0, Di.H)();
+       return (0, Fi.jsxs)(si.K, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, Du.h)(Ui, "triedOnGet")
+         },
+         children: [(0, Fi.jsx)(ji.e, {
+           name: "store"
+         }), "characters" === ui ? ei("homePage:getPack", {
+           name: (0, Zu.k)(Ui)
+         }) : ei(Xu[ui])]
```

#### 15. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L161-L234` → after: `L589-L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L589-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L589-L599) · [Before (L161-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L161-L234)

```diff
-     var aV = FV(4845);
-     const BV = 2600,
-       mV = 1900,
-       DV = 260,
-       CV = 600,
-       UV = 600,
-       JV = 600,
-       EV = new Set(["Escape", "Enter", " "]),
-       uV = 240,
-       rV = 250,
-       ZV = 580,
-       WV = 920,
-       vV = 1200,
-       SV = [
-         [-90, 1],
-         [-150, .9],
- ... (58 more removed lines; see GitHub link above)
+     var zu = Ui(4867);
+ 
+     function Yu(ii) {
+       let {
+         locked: ui,
+         children: Ui
+       } = ii;
+       return ui ? (0, Fi.jsx)(du, {
+         children: Ui
+       }) : Ui
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L239` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L604) · [Before (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L239)

```diff
-         bought: FV
+         children: Ui
```

#### 17. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L243-L254` → after: `L608-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L608-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L608-L667) · [Before (L243-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L243-L254)

```diff
-       } = (0, fV.D)(), [RV, eV] = (0, kV.useState)("load"), [oV, OV] = (0, kV.useState)(null), [tV, TV] = (0, kV.useState)(!1), [cV] = (0, kV.useState)(KV.e), HV = (0, kV.useRef)(null), nV = (0, kV.useRef)(null), xV = (0, kV.useRef)(RV);
-       xV.current = RV;
-       const sV = null !== (GV = PV[FV.tier]) && void 0 !== GV ? GV : PV[0],
-         NV = MV.c[FV.tier],
-         zV = FV.bonus > 0 && null !== FV.bonusTrack,
-         [bV, hV] = (0, kV.useState)(cV);
-       (0, LV.e)(bV ? "unseen" : null), (0, kV.useEffect)((() => {
-         const VV = setTimeout((() => {
-           hV(!0)
-         }), rV + 100);
-         return () => {
-           clearTimeout(VV)
+       } = (0, Di.H)(), {
+         userContext: Ri
+       } = (0, Wi.d)(), mi = null !== (ui = Ri.dailyDrop) && void 0 !== ui && ui.hidden ? ei("dailyDrop:lockedFromHidden") : ei("dailyDrop:lockedFrom");
+       return (0, Fi.jsx)(mu.i, {
+         tooltipInner: (0, Fi.jsx)(Fi.Fragment, {
+           children: mi
+         }),
+         children: Ui
+       })
+     }
+     var su = Ui(39283);
+     const Ou = (0, ei.memo)((function(ii) {
+       var ui, Ui, li, Ei, fi, Ni;
+       let {
+         sections: yi,
+         jump: Ki,
+ ... (44 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L256-L259` → after: `L669-L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L669-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L669-L735) · [Before (L256-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L256-L259)

```diff
-       }), []);
-       const QV = !cV && void 0 !== FV.heldInWallet,
-         VG = (0, kV.useRef)(null),
-         [GG, FG] = (0, kV.useState)(!1);
+ 
+         function Xi() {
+           if (null !== vi.current) return;
+           const ui = Wi.current;
+           mi.current = ui.scrollTop;
+           const ei = ui.getBoundingClientRect().top,
+             Ri = ui.scrollTop + ui.clientHeight >= ui.scrollHeight - 2;
+           let li = ii[0];
+           for (const Ui of ii) {
+             const ii = Gi.current.get(Ui);
+             ii && (Ri || ii.getBoundingClientRect().top <= ei + 48) && (li = Ui)
+           }
+           li !== Ii.current && (Ii.current = li, Ui(li))
+         }
+         return (0, ei.useEffect)((() => {
+           if (eu) return;
+ ... (51 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L263-L279` → after: `L747-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L747-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L747-L758) · [Before (L263-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L263-L279)

```diff
-         let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if ("show" !== xV.current) return;
-         const FV = QV ? function() {
-           for (const VV of gV.f.getLandings(gV.d))
-             if (AV(VV)) return VV;
-           return null
-         }() : null;
-         if (QV && null === FV && null === VG.current && !GV) return TV(!0), void setTimeout((() => {
-           fG.current(!0)
-         }));
-         const kV = null !== FV && void 0 !== FV ? FV : QV ? VG.current : null,
-           iV = null === (VV = HV.current) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
-         null !== kV && void 0 !== iV ? (FG(null === FV), OV({
-           landing: kV,
-           fromX: iV.left + iV.width / 2,
-           fromY: iV.top + iV.height / 2
- ... (1 more removed lines; see GitHub link above)
+         Tu.current = {
+           ...Tu.current,
+           [ii]: ui
+         }, Ru(), Ui && (0, wi.e)(Mi, [
+           [ii, ui]
+         ]);
+         const Ri = (0, Zi.g)(ui),
+           Wi = Li(ii, ui);
+         Ri && null !== Wi && Zu((ii => ({
+           ...ii,
+           [Wi]: parseInt(Ri[1])
+         }))), null !== (ei = hu.current) && void 0 !== ei && ei.isReady() && hu.current.updateCosmetic(ii, ui)
```

#### 20. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L282-L284` → after: `L761-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L761-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L761-L767) · [Before (L282-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L282-L284)

```diff
-       function iG() {
-         const VV = nV.current;
-         "fly" === xV.current ? (0, jV.f)(FV) : "show" === xV.current && null !== VV && performance.now() - VV >= JV && kG()
+       function Ku(ii) {
+         Su((ui => {
+           const Ui = {
+             ...ui
+           };
+           return delete Ui[ii], Ui
+         }))
```

#### 21. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L286-L335` → after: `L769-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L769-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L769-L780) · [Before (L286-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L286-L335)

```diff
-       const lG = (0, kV.useRef)(iG);
-       lG.current = iG;
-       const fG = (0, kV.useRef)(kG);
-       fG.current = kG, (0, kV.useEffect)((() => {
-         const VV = document.activeElement;
-         VV instanceof HTMLElement && !VV.matches("input, textarea, [contenteditable]") && VV.blur();
-         const GV = VV => {
-           (EV.has(VV.key) || "Tab" === VV.key) && (VV.preventDefault(), VV.stopImmediatePropagation(), EV.has(VV.key) && !VV.repeat && lG.current())
-         };
-         return window.addEventListener("keydown", GV, {
-           capture: !0
-         }), () => {
-           window.removeEventListener("keydown", GV, {
-             capture: !0
-           })
-         }
- ... (34 more removed lines; see GitHub link above)
+ 
+       function cu(ii) {
+         Object.keys(Gu).length > 0 && Su({});
+         const ui = (0, Bi.m)(ii, Tu.current, ou, xu);
+         for (const [Ui, ei] of ui) yu(Ui, ei, !1);
+         ui.length > 0 && (0, wi.e)(Mi, ui)
+       }(0, di.c)("cosmeticsUpdated", (ii => {
+         let ui = !1;
+         for (const {
+             local: Ui,
+             lU: ei,
+             GU: Ri
```

#### 22. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L338-L344` → after: `L786-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L786-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L786-L790) · [Before (L338-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L338-L344)

```diff
-         if ("exit" === RV) {
-           const VV = setTimeout((() => {
-             (0, jV.f)(FV)
-           }), cV ? 0 : DV);
-           return () => {
-             clearTimeout(VV)
-           }
+         ui && (qu.current = !0)
+       })), (0, ei.useEffect)((() => {
+         if (!uu) {
+           for (const [ii, ui] of Object.entries(Mi.getPlayerCosmetics())) yu(ii, ui, !1);
+           Ru()
```

#### 23. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L346-L373` → after: `L792-L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L792-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L792-L860) · [Before (L346-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L346-L373)

```diff
-       }), [RV, sV, zV, FV, cV, QV]);
-       const IG = FV.amount + FV.bonus;
-       return (0, YV.jsx)(IV.d, {
-         className: "GemsBoughtScreen",
-         close: iG,
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "gemsBought",
-         closeOnPressBackground: !1,
-         escDoesExit: !1,
-         children: (0, YV.jsxs)("div", {
-           className: lV()("GemsBought", `GemsBought_${RV}`, `GemsBought_tier${FV.tier}`, {
-             GemsBoughtBig: sV.big,
-             GemsBoughtOwnWallet: GG
-           }),
-           style: {
- ... (12 more removed lines; see GitHub link above)
+       }), [uu]), (0, ei.useEffect)((() => () => {
+         Nu()
+       }), []);
+       const ou = Mi.getOwnedCosmeticPacks(),
+         Fu = (0, zu.c)(Mi.dailyDrop, ou),
+         xu = (ii, ui) => (0, zu.g)(Fu, ii, ui),
+         au = (0, ni.usePurchasesAllowed)(),
+         Au = (0, ei.useMemo)((() => {
+           const ii = new Map;
+           for (const ui of yi) "characters" !== ui && ii.set(ui, Uu(ui, ou, au, Du));
+           return ii
+         }), [yi, ou, au, Du]),
+         Mu = Mi.getPlayerRanks(),
+         bu = Mi === mi.NULL_USER_CONTEXT ? "" : Mi.getPlayerName(),
+         Ju = null !== (fi = null !== (Ni = Gu.nameColour) && void 0 !== Ni ? Ni : Mi.getPlayerCosmetics().nameColour) && void 0 !== fi ? fi : vi.d,
+         wu = (0, ei.useMemo)((() => ({
+ ... (53 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L375-L394` → after: `L862-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L862-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L862-L965) · [Before (L375-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L375-L394)

```diff
-           }), (0, YV.jsxs)("div", {
-             className: "GemsBoughtStage",
-             children: [(0, YV.jsx)("div", {
-               className: "GemsBoughtRays"
-             }), (0, YV.jsx)("div", {
-               className: "GemsBoughtGlow"
-             }), (0, YV.jsx)("div", {
-               className: "GemsBoughtRing"
-             }), sV.big && (0, YV.jsx)("div", {
-               className: "GemsBoughtRing GemsBoughtRingSecond"
-             }), (0, YV.jsx)("div", {
-               className: "GemsBoughtShards",
-               children: SV.slice(0, sV.shards).map(((VV, GV) => {
-                 let [FV, kV] = VV;
-                 return (0, YV.jsx)("div", {
-                   className: "GemsBoughtShard",
- ... (4 more removed lines; see GitHub link above)
+             return "nameColour" !== ii || (0, ai.id)(Ui, ui) ? [] : [Si.p.rank]
+           }(ii, ui, Mu),
+           Pi = 0 === Ii.length;
+         return (0, Fi.jsx)(Yu, {
+           locked: mi,
+           children: (0, Fi.jsxs)("div", {
+             "data-pad-focusable": !0,
+             className: Gi()("CharCustomPartWrapper", {
+               SelectedCharCustomPartWrapper: ei && !Ri,
+               TryingOnCharCustomPartWrapper: Ri,
+               DisabledCharCustomPartWrapper: !Pi,
+               CharCustomPartWrapperProfileEffect: "profileEffect" === ii
+             }),
+             onClick: () => {
+               if (!Pi) return Ui = {
+                 lU: ii,
+ ... (88 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L396-L397` → after: `L967-L987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L967-L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L967-L987) · [Before (L396-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L396-L397)

```diff
-                   children: (0, YV.jsx)(dV.l, {})
-                 }, GV)
+                   children: [(0, Fi.jsx)("div", {
+                     className: "CharacterPresetCardPreview",
+                     style: {
+                       backgroundImage: `url(${(0,ki.f)(ui)})`
+                     }
+                   }), li && (0, Fi.jsx)(ji.e, {
+                     name: "lock",
+                     className: "LockedCosmeticIcon"
+                   })]
+                 })
+               }, ui)
+             }))
+           }), Bu.map((ii => {
+             let [ui, {
+               cosmetics: Ui
+             }] = ii;
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L399-L407` → after: `L989-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L989-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L989-L1002) · [Before (L399-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L399-L407)

```diff
-             }), (0, YV.jsx)("div", {
-               className: "GemsBoughtPileDrop",
-               children: (0, YV.jsx)("img", {
-                 ref: HV,
-                 className: "GemsBoughtPile",
-                 src: NV,
-                 alt: "",
-                 draggable: !1
-               })
+             }, ui)
+           }))]
+         })
+       }
+ 
+       function mU(ii) {
+         return (0, Fi.jsxs)(Fi.Fragment, {
+           children: [("cape" === ii || "nameColour" === ii) && !(0, Si.d)(Mu) && (0, Fi.jsxs)("div", {
+             className: "CharCustomisationBodyHeader",
+             children: [(0, Fi.jsx)(Oi.d, {}), Ai((0, Oi.m)(Date.now()).unlockWithKey), au && (0, Fi.jsx)(si.j, {
+               onClick: () => {
+                 bi()
+               },
+               children: Ai("general:getItNow")
```

#### 27. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L409-L432` → after: `L1004-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1004-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1004-L1020) · [Before (L409-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L409-L432)

```diff
-           }), (0, YV.jsxs)("div", {
-             className: "GemsBoughtText",
-             children: [(0, YV.jsx)("div", {
-               className: "GemsBoughtTitle SmallTextBold",
-               children: iV("gemsBought:title")
-             }), (0, YV.jsxs)("div", {
-               className: "GemsBoughtAmount",
-               children: [(0, YV.jsx)("div", {
-                 className: "GemsBoughtAmountFlash"
-               }), (0, YV.jsx)(dV.l, {}), (0, YV.jsx)("span", {
-                 children: FV.amount.toLocaleString()
-               })]
-             }), (0, YV.jsx)("div", {
-               className: "GemsBoughtName SmallTextBold",
-               children: iV("gemsBought:superGems")
-             }), zV && (0, YV.jsx)("div", {
- ... (8 more removed lines; see GitHub link above)
+           }), "characters" === ii && WU(), "emote" === ii && (0, Fi.jsx)(lu, {
+             emotes: Au.get("emote"),
+             equippedEmoteIds: (0, Bi.t)(Tu.current.emote, ou, xu),
+             ownedPacks: ou,
+             onUpdateLoadout: ii => {
+               const ui = (0, Qi.n)(ii);
+               var Ui;
+               Tu.current = {
+                 ...Tu.current,
+                 emote: ui
+               }, Mi.setPlayerCosmetics("emote", ui), Ru(), Ui = ui, fu.current = Ui, null !== Eu.current && clearTimeout(Eu.current), Eu.current = setTimeout(Nu, 350)
+             },
+             onEmoteSelected: ii => {
+               tu(ii), du({
+                 kind: "piece",
+                 lU: "emote",
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L435-L436` → after: `L1042-L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1042-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1042-L1060) · [Before (L435-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L435-L436)

```diff
-           }), QV && (tV || null !== oV) && (0, YV.jsxs)(YV.Fragment, {
-             children: [(0, YV.jsx)(wV, {
+           }))]
+         });
+         var ui
+       }
+       return (0, Fi.jsx)("div", {
+         className: "CharCustomisationBody",
+         children: (0, Fi.jsxs)("div", {
+           className: "CharCustomisationBodyInner",
+           children: [(0, Fi.jsxs)("div", {
+             className: "CharCustomisationPreviewColumn",
+             children: [Vu && (0, Fi.jsx)("div", {
+               className: "CharCustomisationPreview CharCustomisationPreviewFallback",
+               children: (0, Fi.jsx)(Hi.b, {
+                 cosmetics: {
+                   ...Tu.current,
+                   ...Gu
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L438-L446` → after: `L1062-L1080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1062-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1062-L1080) · [Before (L438-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L438-L446)

```diff
-               counting: GG
-             }), (0, YV.jsx)(pV, {
-               flight: oV,
-               count: sV.walletGems,
-               total: IG,
-               endAfterMs: GG ? CV : void 0,
-               takeHeld: () => (0, jV.G)(FV),
-               onDone: () => {
-                 GG ? eV("exit") : (0, jV.f)(FV)
+               forcedCosmetics: Gu,
+               Fv: Ou.id,
+               emotePlaySeq: Ou.seq,
+               nametag: wu,
+               OR: !0,
+               loadingOutfit: Mi.getPlayerCosmetics(),
+               onReady: () => {
+                 for (const ii of Ii.x) yu(ii, Tu.current[ii], !1)
+               },
+               onDrawn: () => {},
+               onSetupFailed: () => {
+                 Hu(!0)
+               }
+             }), null !== uU && (0, Fi.jsx)(Iu, {
+               lU: uU.lU,
+               GU: uU.GU,
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L449-L454` → after: `L1088-L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1088-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1088-L1110) · [Before (L449-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L449-L454)

```diff
-           }), (0, YV.jsx)("button", {
-             type: "button",
-             className: "GemsBoughtTap",
-             "data-pad-default-focus": !0,
-             "aria-label": iV("gemsBought:tapToContinue"),
-             onClick: iG
+           }), (0, Fi.jsx)("div", {
+             ref: gu,
+             className: "CharCustomisPartSelectorWrapper",
+             ...ru,
+             children: yi.map((ii => {
+               const ui = (0, vu.d)(ii, Tu.current);
+               return (0, Fi.jsxs)("section", {
+                 ref: ju(ii),
+                 className: Gi()("CharCustomisationSection", {
+                   CharCustomisationSectionPending: !ku(ii)
+                 }),
+                 children: [(0, Fi.jsxs)("h3", {
+                   className: Gi()("CharCustomisationSectionHeading SmallTextBold", {
+                     CharCustomisationSectionHeadingSwitch: null !== ui
+                   }),
+                   children: [(0, Fi.jsx)(ji.e, {
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L458` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1114) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L458)

```diff
-     }
+     }))
```

#### 32. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L460-L463` → after: `L1116-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1116-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1116-L1119) · [Before (L460-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L460-L463)

```diff
-   38965: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       soundManager: () => gV,
-       soundVolumes: () => RV
+   38983: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => li,
+       h: () => mi
```

#### 33. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L465-L514` → after: `L1121-L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1121-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1121-L1125) · [Before (L465-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L465-L514)

```diff
-     var kV = FV(13507),
-       iV = FV(7941),
-       lV = FV(13505),
-       fV = FV(38968),
-       KV = FV(39006),
-       yV = FV(27),
-       IV = FV(21),
-       dV = FV(38974),
-       XV = FV(38976),
-       MV = FV(38978),
-       LV = FV(38986),
-       jV = FV(39001);
-     const RV = {
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
- ... (34 more removed lines; see GitHub link above)
+     var ei = Ui(2616),
+       Ri = Ui(1996);
+     const Wi = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L516-L517` → after: `L1127-L1136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1127-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1127-L1136) · [Before (L516-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L516-L517)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       save(ii, ui) {
+         ii !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ii;
+         for (const [ei, Ri] of ui) this.pending.set(ei, Ri);
+         if (null !== this.timer) return;
+         const Ui = this.lastSentAt + 1100 - Date.now();
+         Ui <= 0 ? this.send(ii) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), Ui), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 35. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L519-L520` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1138-L1139) · [Before (L519-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L519-L520)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 36. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L522-L524` → after: `L1141-L1169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1141-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1141-L1169) · [Before (L522-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L522-L524)

```diff
-       unloadOnceIdle() {
-         (0, lV.g)(this._howl, (() => {
-           this._unloaded = !0
+       send(ii) {
+         const ui = Array.from(this.pending, (ii => {
+           let [ui, Ui] = ii;
+           return {
+             lU: ui,
+             GU: Ui
+           }
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const Ui = ++this.sends;
+         for (const {
+             lU: Ri
+           }
+           of ui) this.latestSend.set(Ri, Ui);
+         const ei = ii => {
+             for (const {
+ ... (13 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L527-L528` → after: `L1172-L1173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1172-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1172-L1173) · [Before (L527-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L527-L528)

```diff
-       setGlobalVolume(VV) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
+       get sendCount() {
+         return this.sends
```

#### 38. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L530-L535` → after: `L1175-L1176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1175-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1175-L1176) · [Before (L530-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L530-L535)

```diff
-     }
-     const gV = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yV.i.subscribe("appManagerUpdated|soundVolume", (VV => {
-           for (const GV of Object.values(this.stereoSounds)) GV.setGlobalVolume(VV)
-         }))
+       failedSince(ii) {
+         return [...this.unsaved.values()].some((ui => ui > ii))
```

#### 39. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L537-L539` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1178-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1178-L1181) · [Before (L537-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L537-L539)

```diff
-       play(VV, GV) {
-         const FV = this.loadSound(this.stereoSounds, VV).play();
-         return FV.setRelativeVolume(GV), FV
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((ii => {
+           this.heldWaiters.push(ii)
+         }))
```

#### 40. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L541-L544` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1183-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1183-L1191) · [Before (L541-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L541-L544)

```diff
-       preload(VV) {
-         const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
-         if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
-         for (const FV of GV) this.loadSound(this.stereoSounds, FV)
+     };
+ 
+     function mi() {
+       const ii = Wi.sendCount;
+       return {
+         whenSaved: async () => {
+           const ui = await Wi.whenSaved();
+           return Wi.failedSince(ii) ? "failed" : ui ? "saved" : "unsaved"
+         }
```

#### 41. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L546-L561` → after: `L1193-L1201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1193-L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1193-L1201) · [Before (L546-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L546-L561)

```diff
-       preloadAtIdle(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
-         const FV = VV.filter((VV => !this.idlePreloads.has(VV)));
-         for (const iV of FV) this.idlePreloads.add(iV);
-         const kV = this.idlePreloadGeneration;
-         (0, XV.b)(FV, {
-           ...GV,
-           uG: () => kV !== this.idlePreloadGeneration,
-           fetchFile: VV => {
-             this.idlePreloads.delete(VV);
-             try {
-               return this.preload(VV), Promise.resolve()
-             } catch (GV) {
-               return Promise.reject(GV)
-             }
-           }
+     }
+ 
+     function li(ii, ui) {
+       for (const [Ui, ei] of ui) ii.setPlayerCosmetics(Ui, ei);
+       if (null === ei.gameBridge.latest("connectedGame").websocketUrl) Wi.save(ii, ui);
+       else
+         for (const [Ui, Ri] of ui) ei.gameBridge.send("updateMyCosmetic", {
+           lU: Ui,
+           GU: Ri
```

#### 42. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L563-L564` → after: `L1203-L1232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1203-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1203-L1232) · [Before (L563-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L563-L564)

```diff
-       }
-       loadSound(VV, GV) {
+     }
+   },
+   39283: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Si,
+       e: () => Xi,
+       g: () => Qi
+     });
+     var ei = Ui(80),
+       Ri = Ui(476),
+       Wi = Ui(22),
+       mi = Ui(1347),
+       li = Ui(4864),
+       Gi = Ui(4867),
+       Ii = Ui(31);
+     let vi = null;
+ ... (14 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L566-L583` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/276.js#L1234) · [Before (L566-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/276.js#L566-L583)

```diff
-         if (FV) return FV;
-         const iV = this.makeSound(VV, GV);
-         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
-           var lV;
-           VV[fV] || this.makeSound(VV, fV)
-         }
-         return iV
-       }
-       makeSound(VV, GV) {
-         (0, LV.e)(GV);
-         const FV = new eV(GV, IV.e.get("soundVolume"));
-         return VV[GV] = FV, FV
-       }
-       freeSoundsAfterGame() {
-         (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
- ... (2 more removed lines; see GitHub link above)
+         void 0 !== Ri && ui(ei, Ri) && (Ui[ei] = Ri)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/277.js#L4-L8) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/277.js#L4-L7)

```diff
-   38965: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       soundManager: () => gV,
-       soundVolumes: () => RV
+   39479: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => si,
+       f: () => Oi,
+       j: () => di
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L9-L20` → after: `L10-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L10-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/277.js#L10-L314) · [Before (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/277.js#L9-L20)

```diff
-     var kV = FV(13507),
-       iV = FV(7941),
-       lV = FV(13505),
-       fV = FV(38968),
-       KV = FV(39006),
-       yV = FV(27),
-       IV = FV(21),
-       dV = FV(38974),
-       XV = FV(38976),
-       MV = FV(38978),
-       LV = FV(38986),
-       jV = FV(39001);
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(2076),
+       mi = Ui(413),
+       li = Ui(4397),
+       Gi = Ui(1470),
+       Ii = Ui(2696),
+       vi = Ui(1939),
+       Si = Ui(2801),
+       Pi = Ui(3235),
+       Di = Ui(3324),
+       Zi = Ui(4966),
+       Xi = Ui(4013),
+       Qi = Ui(5168),
+       zi = Ui(5654),
+       Yi = Ui(1366);
+ ... (289 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L22-L26` → after: `L316-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L316-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/277.js#L316-L320) · [Before (L22-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/277.js#L22-L26)

```diff
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
-       thirdPersonReload: .08,
-       gunShot: .4
+       held: "gift",
+       claimed: "check",
+       claimable: "gift",
+       needsHyper: "lock",
+       locked: "lock"
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L28-L41` → after: `L322-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L322-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/277.js#L322-L462) · [Before (L28-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/277.js#L28-L41)

```diff
-     class eV {
-       constructor(VV, GV) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
-           src: [...(0, kV.v)(VV).src],
-           pool: 15
-         }), "sound")
-       }
-       play() {
-         const VV = this._howl.play(lV.d);
-         (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
-         const GV = {
-           stop: () => {
-             var FV;
-             return null === (FV = this.liveHowl()) || void 0 === FV || FV.stop(VV), GV
+ 
+     function Ji(ii) {
+       var ui;
+       let {
+         reward: Ui,
+         rewardKey: Ri,
+         confirmedSkipPrice: li
+       } = ii;
+       const {
+         t: Gi,
+         selectedLanguage: vi
+       } = (0, Ii.H)(), {
+         userContext: zi
+       } = (0, di.d)(), si = (0, Di.k)("listen"), Ti = "loaded" === si.status ? si.view : null, qi = (0, Si.C)(Ui), gi = (0, ei.useMemo)((() => null === qi ? (0, Si.x)(Ui) : null), [Ui, qi]), {
+         tier: ri,
+         track: ki
+ ... (125 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L43-L45` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/277.js#L464-L465) · [Before (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/277.js#L43-L45)

```diff
-           fade: (FV, kV, iV) => {
-             var lV;
-             return null === (lV = this.liveHowl()) || void 0 === lV || lV.fade(FV, kV, iV, VV), GV
+           onDrawn: () => {
+             null !== Si && Gi(Si)
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L47-L55` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L467-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/277.js#L467-L468) · [Before (L47-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/277.js#L47-L55)

```diff
-           rate: FV => {
-             var kV;
-             return null === (kV = this.liveHowl()) || void 0 === kV || kV.rate(FV, VV), GV
-           },
-           setRelativeVolume: FV => {
-             if (FV > 1) throw new Error("Volume should be <= 1");
-             const kV = IV.e.get("soundOnFromAd") ? FV : 0,
-               iV = this.liveHowl();
-             return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
+           onSetupFailed: () => {
+             vi(!0)
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L57-L74` → after: `L470-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L470-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/277.js#L470-L536) · [Before (L57-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/277.js#L57-L74)

```diff
-         };
-         return GV
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
-         (0, lV.g)(this._howl, (() => {
-           this._unloaded = !0
-         }))
-       }
-       setGlobalVolume(VV) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
- ... (2 more removed lines; see GitHub link above)
+         })
+       })
+     }
+   },
+   39472: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Pi,
+       f: () => Di
+     });
+     Ui(5662);
+     var ei = Ui(80),
+       Ri = Ui(1970),
+       Wi = Ui(4941),
+       mi = Ui(5434),
+       li = Ui(5476),
+       Gi = Ui(4993),
+ ... (51 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L77-L78` → after: `L539-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L539-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/277.js#L539-L583) · [Before (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/277.js#L77-L78)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yV.i.subscribe("appManagerUpdated|soundVolume", (VV => {
-           for (const GV of Object.values(this.stereoSounds)) GV.setGlobalVolume(VV)
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
+       }
+       save(ii, ui) {
+         ii !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ii;
+         for (const [ei, Ri] of ui) this.pending.set(ei, Ri);
+         if (null !== this.timer) return;
+         const Ui = this.lastSentAt + 1100 - Date.now();
+         Ui <= 0 ? this.send(ii) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), Ui), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L81-L105` → after: `L586-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L586-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/277.js#L586-L615) · [Before (L81-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/277.js#L81-L105)

```diff
-       play(VV, GV) {
-         const FV = this.loadSound(this.stereoSounds, VV).play();
-         return FV.setRelativeVolume(GV), FV
-       }
-       preload(VV) {
-         const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
-         if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
-         for (const FV of GV) this.loadSound(this.stereoSounds, FV)
-       }
-       preloadAtIdle(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
-         const FV = VV.filter((VV => !this.idlePreloads.has(VV)));
-         for (const iV of FV) this.idlePreloads.add(iV);
-         const kV = this.idlePreloadGeneration;
-         (0, XV.b)(FV, {
-           ...GV,
- ... (9 more removed lines; see GitHub link above)
+       get sendCount() {
+         return this.sends
+       }
+       failedSince(ii) {
+         return [...this.unsaved.values()].some((ui => ui > ii))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((ii => {
+           this.heldWaiters.push(ii)
+         }))
+       }
+     };
+ 
+     function mi() {
+       const ii = Wi.sendCount;
+       return {
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L107-L130` → after: `L617-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L617-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/277.js#L617-L620) · [Before (L107-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/277.js#L107-L130)

```diff
-       }
-       loadSound(VV, GV) {
-         const FV = VV[GV];
-         if (FV) return FV;
-         const iV = this.makeSound(VV, GV);
-         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
-           var lV;
-           VV[fV] || this.makeSound(VV, fV)
-         }
-         return iV
-       }
-       makeSound(VV, GV) {
-         (0, LV.e)(GV);
-         const FV = new eV(GV, IV.e.get("soundVolume"));
-         return VV[GV] = FV, FV
-       }
- ... (8 more removed lines; see GitHub link above)
+     }
+   },
+   39497: () => {},
+   39499: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [277, 278];
+ export const ids = [278, 279];
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L4)

```diff
-   42021: (VV, GV, FV) => {
+   38999: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L6)

```diff
-       GiftOpening: () => fG
+       GemsBought: () => Mi
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L8-L9)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
+     var ei = Ui(80),
+       Ri = Ui(1320),
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L11-L45` → after: `L11-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L11-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L11-L31) · [Before (L11-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L11-L45)

```diff
-       fV = FV(1565),
-       KV = FV(21),
-       yV = FV(1996),
-       IV = FV(4554),
-       dV = FV(7017),
-       XV = FV(1979),
-       MV = FV(1897),
-       LV = FV(4260),
-       jV = FV(4544),
-       RV = FV(4254),
-       eV = FV(1472),
-       gV = FV(6095),
-       YV = FV(1444);
-     const wV = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (19 more removed lines; see GitHub link above)
+       mi = Ui(1470),
+       li = Ui(4800),
+       Gi = Ui(39004),
+       Ii = Ui(7291),
+       vi = Ui(4469),
+       Si = Ui(5303),
+       Pi = Ui(3240),
+       Di = Ui(6420),
+       Zi = Ui(5059),
+       Xi = Ui(4943),
+       Qi = Ui(4941),
+       zi = Ui(4945),
+       Yi = Ui(1366);
+     const di = (0, ei.forwardRef)((function(ii, ui) {
+         var Ui, ei;
+         let {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L47-L97` → after: `L33-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L33-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L33-L42) · [Before (L47-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L47-L97)

```diff
-           children: [(0, YV.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, YV.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [yV && (0, YV.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: yV
-               }), "blocks" === GV && (0, YV.jsxs)("svg", {
-                 className: "GiftBoxCracks",
-                 viewBox: "0 0 100 80",
-                 "aria-hidden": !0,
-                 children: [(0, YV.jsx)("polyline", {
-                   points: "50,0 44,18 56,30 47,48 58,62 52,80"
-                 }), (0, YV.jsx)("polyline", {
-                   points: "44,18 24,26 14,44"
-                 }), (0, YV.jsx)("polyline", {
- ... (35 more removed lines; see GitHub link above)
+           className: "GemsBoughtWallet",
+           children: (0, Yi.jsx)(vi.h, {
+             className: "PremiumCurrencyAmountBalance",
+             amount: null === Wi ? null : mi
+           })
+         })
+       })),
+       si = 520,
+       Oi = 220,
+       ti = 100;
```

#### 7. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L100-L109` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L45-L51) · [Before (L100-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L100-L109)

```diff
-       const [FV] = GV.cosmeticPacks;
-       return void 0 !== FV ? (0, qV.d)(FV) : GV.superDays > 0 ? VV("paymentHistory:superRankDays", {
-         count: GV.superDays
-       }) : GV.hyperDays > 0 ? VV("paymentHistory:hyperRankDays", {
-         count: GV.hyperDays
-       }) : void 0 !== GV.seasonPassLevel ? VV("paymentHistory:seasonPassLevel", {
-         level: GV.seasonPassLevel
-       }) : VV("paymentHistory:premiumCurrency", {
-         count: GV.premiumCurrency
-       })
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       try {
+         const ei = Gi.soundManager.play(ii, ui);
+         1 !== Ui && ei.rate(Ui)
+       } catch (ei) {
+         console.warn("[gems-bought] a sound failed to play", ei)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L113-L120` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L55-L61) · [Before (L113-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L113-L120)

```diff
-       var GV, FV;
-       const {
-         t: kV
-       } = (0, fV.D)(), iV = (0, tV.h)(null !== (GV = VV.message) && void 0 !== GV ? GV : "");
-       return null === iV ? null : kV(iV.key, {
-         name: VV.recipientName,
-         tier: null !== (FV = VV.tierLabel) && void 0 !== FV ? FV : ""
-       })
+       const ui = ii.getBoundingClientRect();
+       if (0 === ui.width || 0 === ui.height) return !1;
+       for (const Ui of document.elementsFromPoint(ui.left + ui.width / 2, ui.top + ui.height / 2))
+         if (null === Ui.closest(".GemsBoughtScreen")) {
+           if (ii.contains(Ui)) return !0;
+           if (!ri(Ui)) return !1
+         } return !1
```

#### 9. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L124-L145` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L66-L71) · [Before (L124-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L124-L145)

```diff
-       let {
-         gift: GV,
-         shown: FV
-       } = VV;
-       const {
-         t: kV
-       } = (0, fV.D)(), iV = TV(GV);
-       return (0, YV.jsxs)("div", {
-         className: lV()("GiftOpeningCard", {
-           GiftOpeningCardShown: FV
-         }),
-         children: [(0, YV.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: AV(kV, GV.items)
-         }), null !== iV && (0, YV.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
- ... (6 more removed lines; see GitHub link above)
+       return !(ii instanceof HTMLImageElement || ii instanceof HTMLCanvasElement || ii instanceof HTMLVideoElement || ii instanceof HTMLIFrameElement || ii instanceof SVGElement) && [null, "::before", "::after"].every((ui => function(ii) {
+         var ui;
+         if ("none" !== ii.backgroundImage) return !1;
+         const Ui = null === (ui = /rgba?\(([^)]*)\)/.exec(ii.backgroundColor)) || void 0 === ui ? void 0 : ui[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === ii.backgroundColor || void 0 !== Ui && Number(Ui) < gi
+       }(getComputedStyle(ii, ui))))
```

#### 10. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L150` → after: `L76-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L76-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L76-L81) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L150)

```diff
-         gift: GV
+         flight: ui,
+         count: Ui,
+         total: Ri,
+         endAfterMs: Wi = ti,
+         takeHeld: mi,
+         onDone: li
```

#### 11. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L152-L155` → after: `L83-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L83-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L83-L158) · [Before (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L152-L155)

```diff
-       const FV = TV(GV);
-       return null === FV ? null : (0, YV.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${FV}"`
+       const Gi = (0, ei.useRef)([]),
+         Ii = (0, ei.useRef)(li);
+       Ii.current = li;
+       const Si = (0, ei.useRef)(mi);
+       Si.current = mi;
+       const Pi = (0, ei.useRef)(null);
+       return (0, ei.useEffect)((() => {
+         if (null === ui) return;
+         const {
+           landing: ii,
+           fromX: ei,
+           fromY: mi
+         } = ui, li = ii.getBoundingClientRect(), vi = li.left + li.width / 2, Di = li.top + li.height / 2, Zi = null === Pi.current;
+         Pi.current ??= Si.current();
+         const Xi = Pi.current > 0 ? Pi.current : Ri,
+           Qi = Math.floor(Xi / Ui);
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L161-L165` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L239) · [Before (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L161-L165)

```diff
-         gift: GV,
-         preview: FV,
-         analyticsValue: kV,
-         onReplay: iV,
-         onClose: lV
+         bought: Ui
```

#### 13. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L169-L642` → after: `L243-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L243-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L243-L254) · [Before (L169-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L169-L642)

```diff
-       } = (0, fV.D)(), {
-         gameState: dV
-       } = (0, KV.l)(["gameState"]), LV = !FV && GV.items.cosmeticPacks.length > 0 && !(0, KV.f)(dV);
-       return (0, YV.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [FV && (0, YV.jsxs)(XV.d, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: iV,
-           children: [(0, YV.jsx)(MV.e, {
-             name: "rotate-right"
-           }), " ", IV("giftOpening:replay")]
-         }), LV && (0, YV.jsx)(XV.d, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !0,
-           touchPressOn: "pointerup",
- ... (458 more removed lines; see GitHub link above)
+       } = (0, mi.H)(), [Xi, Qi] = (0, ei.useState)("load"), [si, Oi] = (0, ei.useState)(null), [ti, gi] = (0, ei.useState)(!1), [ri] = (0, ei.useState)(li.e), Mi = (0, ei.useRef)(null), bi = (0, ei.useRef)(null), Ji = (0, ei.useRef)(Xi);
+       Ji.current = Xi;
+       const wi = null !== (ui = Ai[Ui.tier]) && void 0 !== ui ? ui : Ai[0],
+         Bi = Pi.d[Ui.tier],
+         Li = Ui.bonus > 0 && null !== Ui.bonusTrack,
+         [Ci, iu] = (0, ei.useState)(ri);
+       (0, Di.g)(Ci ? "unseen" : null), (0, ei.useEffect)((() => {
+         const ii = setTimeout((() => {
+           iu(!0)
+         }), ci + 100);
+         return () => {
+           clearTimeout(ii)
```

#### 14. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L644-L702` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L256-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L256-L259) · [Before (L644-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L644-L702)

```diff
-         GV.closePath(), GV.fill()
-       }))
-     }
- 
-     function sV(VV, GV) {
-       return PV(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, GV, ((GV, FV) => {
-         const kV = GV.createRadialGradient(FV / 2, FV / 2, 0, FV / 2, FV / 2, FV / 2);
-         kV.addColorStop(0, "rgba(255,255,255,1)"), kV.addColorStop(.25, VV), kV.addColorStop(1, "rgba(0,0,0,0)"), GV.fillStyle = kV, GV.fillRect(0, 0, FV, FV)
-       }))
-     }
-     const NV = {
-       classic: VV => [HV("#e63946", VV), HV("#ffffff", VV), HV("#ffd166", VV), HV("#2a9d8f", VV), xV("#ffd166", VV, 14)],
-       blocks: VV => [nV("#6abe30", "#8a5a33", VV), nV("#8a5a33", "#6d4426", VV), nV("#9da3a6", "#7b8083", VV), nV("#7ff3f0", "#3fb7c0", VV)],
-       sweater: VV => [sV("#ffffff", VV, 18), sV("#dff3ff", VV, 12), xV("#ffffff", VV, 12)],
-       festive: VV => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((GV => function(VV, GV) {
-         return PV(26, GV, ((GV, FV) => {
- ... (43 more removed lines; see GitHub link above)
+       }), []);
+       const uu = !ri && void 0 !== Ui.heldInWallet,
+         Uu = (0, ei.useRef)(null),
+         [eu, Ru] = (0, ei.useState)(!1);
```

#### 15. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L704-L840` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L261) · [Before (L704-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L704-L840)

```diff
-     function hV(VV) {
-       return VV[Math.floor(Math.random() * VV.length)]
-     }
-     class QV {
-       constructor(VV, GV) {
-         var FV, kV, iV;
-         this.canvas = VV, this.options = GV, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const GV = Math.min(VV - this.lastAt, 50);
-           this.lastAt = VV, this.spawnLingering(GV), this.step(GV), this.draw();
-           const FV = VV < this.embersUntil || VV < this.rainUntil;
-           this.frame = this.particles.length > 0 || FV ? requestAnimationFrame(this.PX) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = VV.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, GV.phone ? 1.5 : 2), this.sprites = (FV = GV.wrap, kV = SV[GV.tier], iV = this.scale, {
-           burst: NV[FV](iV),
-           spark: sV(kV, iV),
-           rain: [xV("#ffc83d", iV, 16), HV("#ffc83d", iV), HV("#fff1b8", iV)]
-         }), this.resize()
- ... (121 more removed lines; see GitHub link above)
+       function Wu() {
```

#### 16. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L842-L864` → after: `L263-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L263-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L263-L279) · [Before (L842-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L842-L864)

```diff
-         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (VV = this.context) || void 0 === VV || VV.clearRect(0, 0, this.canvas.width, this.canvas.height)
-       }
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
-       }
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.PX), this.canvas.style.visibility = "visible")
-       }
-       step(VV) {
-         const GV = VV / 1e3;
-         let FV = 0;
-         for (const kV of this.particles)
-           if (kV.ageMs += VV, !(kV.ageMs >= kV.lifeMs)) {
-             if ("converge" === kV.motion) {
-               const VV = kV.ageMs / kV.lifeMs,
-                 GV = VV * VV * VV;
- ... (7 more removed lines; see GitHub link above)
+         let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if ("show" !== Ji.current) return;
+         const Ui = uu ? function() {
+           for (const ii of zi.f.getLandings(zi.c))
+             if (qi(ii)) return ii;
+           return null
+         }() : null;
+         if (uu && null === Ui && null === Uu.current && !ui) return gi(!0), void setTimeout((() => {
+           Gu.current(!0)
+         }));
+         const ei = null !== Ui && void 0 !== Ui ? Ui : uu ? Uu.current : null,
+           Ri = null === (ii = Mi.current) || void 0 === ii ? void 0 : ii.getBoundingClientRect();
+         null !== ei && void 0 !== Ri ? (Ru(null === Ui), Oi({
+           landing: ei,
+           fromX: Ri.left + Ri.width / 2,
+           fromY: Ri.top + Ri.height / 2
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L894-L959` → after: `L282-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L282-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L282-L293) · [Before (L894-L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L894-L959)

```diff
-     function fG(VV) {
-       let {
-         request: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, fV.D)(), {
-         userContext: iV
-       } = (0, eV.e)(), {
-         gift: wV,
-         preview: tV
-       } = GV, {
-         isTouchScreen: qV
-       } = (0, KV.l)(["isTouchScreen"]), AV = function(VV) {
-         var GV;
-         const FV = rV.i.find((GV => GV.id === VV));
- ... (50 more removed lines; see GitHub link above)
+       function mu() {
+         const ii = bi.current;
+         "fly" === Ji.current ? (0, Zi.h)(Ui) : "show" === Ji.current && null !== ii && performance.now() - ii >= Ni && Wu()
+       }
+       const lu = (0, ei.useRef)(mu);
+       lu.current = mu;
+       const Gu = (0, ei.useRef)(Wu);
+       Gu.current = Wu, (0, ei.useEffect)((() => {
+         const ii = document.activeElement;
+         ii instanceof HTMLElement && !ii.matches("input, textarea, [contenteditable]") && ii.blur();
+         const ui = ii => {
+           (yi.has(ii.key) || "Tab" === ii.key) && (ii.preventDefault(), ii.stopImmediatePropagation(), yi.has(ii.key) && !ii.repeat && lu.current())
```

#### 18. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L961-L964` → after: `L295-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L295-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L295-L312) · [Before (L961-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L961-L964)

```diff
-       (0, gV.e)("paused"), (0, kV.useEffect)((() => {
-         const VV = setTimeout((() => {
-           zV(!0)
-         }), lG);
+         return window.addEventListener("keydown", ui, {
+           capture: !0
+         }), () => {
+           window.removeEventListener("keydown", ui, {
+             capture: !0
+           })
+         }
+       }), []);
+       const [Iu, vu] = (0, ei.useState)(!1);
+       (0, ei.useEffect)((() => {
+         let ii = !0;
+         const ui = () => {
+             ii && vu(!0)
+           },
+           Ui = setTimeout(ui, fi),
+           ei = Mi.current;
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L966` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L314) · [Before (L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L966)

```diff
-           clearTimeout(VV)
+           ii = !1, clearTimeout(Ui)
```

#### 20. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L969-L1004` → after: `L317-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L317-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L317-L335) · [Before (L969-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L969-L1004)

```diff
-         const VV = (0, iG.e)(),
-           FV = fG.canvas.current,
-           kV = FV && !VV ? new QV(FV, {
-             wrap: AV,
-             tier: TV,
-             phone: qV
-           }) : null,
-           iV = () => {
-             null === kV || void 0 === kV || kV.resize()
-           };
-         window.addEventListener("resize", iV),
-           function(VV) {
-             for (const GV of ["wobble", "pop", "sparkle", "sting"]) BV.soundManager.preload(UV(GV, VV))
-           }(TV), EV("arrive");
-         const lV = new uV({
-           box: fG.box.current,
- ... (20 more removed lines; see GitHub link above)
+         Iu && Ci && Qi((ii => "load" === ii ? "show" : ii))
+       }), [Iu, Ci]), (0, ei.useEffect)((() => {
+         if ("show" === Xi) {
+           bi.current = performance.now();
+           const ii = [setTimeout((() => {
+             Ti(wi.sting, .7)
+           }), Ki), setTimeout((() => {
+             Ti("exp_collect", .4)
+           }), oi), setTimeout((() => {
+             gi(!0)
+           }), xi), setTimeout((() => {
+             Li && Ti("harp_pling", .35)
+           }), Fi), setTimeout((() => {
+             uu && Gu.current()
+           }), Vi), setTimeout((() => {
+             Qi("exit")
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1019-L1035` → after: `L338-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L338-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L338-L347) · [Before (L1019-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1019-L1035)

```diff
-       }), [WV]);
-       const KG = () => {
-           (0, OV.e)(GV)
-         },
-         yG = () => {
-           var VV;
-           tV || (0, yV.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${DV}:${JV}`
-           }), null === (VV = hV.current) || void 0 === VV || VV.skip()
-         },
-         IG = HV || NV,
-         dG = "arrive" === JV || "wait" === JV || "charge" === JV,
-         XG = "charge" === JV || "reveal" === JV || "card" === JV || "wait" === JV && IG,
-         MG = {
-           "--gift-tier": SV[TV]
- ... (1 more removed lines; see GitHub link above)
+         if ("exit" === Xi) {
+           const ii = setTimeout((() => {
+             (0, Zi.h)(Ui)
+           }), ri ? 0 : Hi);
+           return () => {
+             clearTimeout(ii)
+           }
+         }
+       }), [Xi, wi, Li, Ui, ri, uu]);
+       const Su = Ui.amount + Ui.bonus;
```

#### 22. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1037-L1038` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L349-L350) · [Before (L1037-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1037-L1038)

```diff
-         className: "GiftOpeningScreen",
-         close: "done" === JV ? KG : XG ? yG : () => {},
+         className: "GemsBoughtScreen",
+         close: mu,
```

#### 23. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1041` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L353) · [Before (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1041)

```diff
-         globallyUniqueKey: "giftOpening",
+         globallyUniqueKey: "gemsBought",
```

#### 24. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1044-L1046` → after: `L357-L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L357-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L357-L369) · [Before (L1044-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1044-L1046)

```diff
-           className: lV()("GiftOpening", `GiftOpeningTier${TV}`, `GiftOpeningPhase_${JV}`),
-           style: MG,
-           ref: fG.shake,
+           className: Wi()("GemsBought", `GemsBought_${Xi}`, `GemsBought_tier${Ui.tier}`, {
+             GemsBoughtBig: wi.big,
+             GemsBoughtOwnWallet: eu
+           }),
+           style: {
+             "--reachScale": wi.reach,
+             "--stampFrom": wi.stampFrom
+           },
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-label": Ri("gemsBought:label", {
+             amount: Su.toLocaleString()
+           }),
```

#### 25. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1048-L1050` → after: `L371-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L371-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L371-L374) · [Before (L1048-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1048-L1050)

```diff
-             className: "GiftOpeningBackdrop"
-           }), (0, YV.jsx)("div", {
-             className: "GiftOpeningRays"
+             className: "GemsBoughtBackdrop",
+             onAnimationEnd: ii => {
+               ii.target === ii.currentTarget && iu(!0)
+             }
```

#### 26. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1052` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L376) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1052)

```diff
-             className: "GiftOpeningStage",
+             className: "GemsBoughtStage",
```

#### 27. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1054-L1093` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L378-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L378-L398) · [Before (L1054-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1054-L1093)

```diff
-               className: "GiftOpeningBeam",
-               ref: fG.beam
-             }), (0, YV.jsxs)("div", {
-               className: "GiftOpeningCharacter",
-               ref: fG.character,
-               children: [(0, YV.jsx)(jV.b, {
-                 ref: bV,
-                 framing: "store",
-                 owner: "other",
-                 turntableFromYaw: dG ? null : IV.e.store.yaw,
-                 onReady: () => {
-                   var VV, GV;
-                   null === (VV = bV.current) || void 0 === VV || VV.resetCamera(), null === (GV = bV.current) || void 0 === GV || GV.setAllCosmetics(CV.cosmetics)
-                 },
-                 onDrawn: () => {
-                   nV(!0)
- ... (24 more removed lines; see GitHub link above)
+               className: "GemsBoughtRays"
+             }), (0, Yi.jsx)("div", {
+               className: "GemsBoughtGlow"
+             }), (0, Yi.jsx)("div", {
+               className: "GemsBoughtRing"
+             }), wi.big && (0, Yi.jsx)("div", {
+               className: "GemsBoughtRing GemsBoughtRingSecond"
+             }), (0, Yi.jsx)("div", {
+               className: "GemsBoughtShards",
+               children: ai.slice(0, wi.shards).map(((ii, ui) => {
+                 let [Ui, ei] = ii;
+                 return (0, Yi.jsx)("div", {
+                   className: "GemsBoughtShard",
+                   style: {
+                     "--angle": `${Ui}deg`,
+                     "--reach": ei,
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1095-L1096` → after: `L400-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L400-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L400-L407) · [Before (L1095-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1095-L1096)

```diff
-               className: "GiftOpeningRing",
-               ref: fG.ring
+               className: "GemsBoughtPileDrop",
+               children: (0, Yi.jsx)("img", {
+                 ref: Mi,
+                 className: "GemsBoughtPile",
+                 src: Bi,
+                 alt: "",
+                 draggable: !1
+               })
```

#### 29. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1098-L1105` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L409-L410) · [Before (L1098-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1098-L1105)

```diff
-           }), (0, YV.jsx)("canvas", {
-             className: "GiftOpeningFx",
-             ref: fG.canvas
-           }), (0, YV.jsx)("div", {
-             className: "GiftOpeningFlash",
-             ref: fG.flash
-           }), dG && (0, YV.jsxs)("div", {
-             className: "GiftOpeningTitle",
+           }), (0, Yi.jsxs)("div", {
+             className: "GemsBoughtText",
```

#### 30. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1107-L1109` → after: `L412-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L412-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L412-L432) · [Before (L1107-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1107-L1109)

```diff
-               className: "SmallTextBold",
-               children: FV("giftOpening:sentYou", {
-                 name: wV.senderName
+               className: "GemsBoughtTitle SmallTextBold",
+               children: Ri("gemsBought:title")
+             }), (0, Yi.jsxs)("div", {
+               className: "GemsBoughtAmount",
+               children: [(0, Yi.jsx)("div", {
+                 className: "GemsBoughtAmountFlash"
+               }), (0, Yi.jsx)(vi.k, {}), (0, Yi.jsx)("span", {
+                 children: Ui.amount.toLocaleString()
+               })]
+             }), (0, Yi.jsx)("div", {
+               className: "GemsBoughtName SmallTextBold",
+               children: Ri("gemsBought:superGems")
+             }), Li && (0, Yi.jsx)("div", {
+               className: "GemsBoughtBonus",
+               children: (0, Yi.jsx)(Si.c, {
+                 track: Ui.bonusTrack,
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1112` → after: `L440-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L440-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L440-L447) · [Before (L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1112)

```diff
-               gift: wV
+               flight: si,
+               count: wi.walletGems,
+               total: Su,
+               endAfterMs: eu ? Ei : void 0,
+               takeHeld: () => (0, Zi.I)(Ui),
+               onDone: () => {
+                 eu ? Qi("exit") : (0, Zi.h)(Ui)
+               }
```

#### 32. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1114-L1120` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L449) · [Before (L1114-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1114-L1120)

```diff
-           }), "wait" === JV && IG && (0, YV.jsx)("div", {
-             className: "GiftOpeningHint SmallTextBold",
-             children: FV("giftOpening:tapToOpen")
-           }), (0, YV.jsx)(cV, {
-             gift: wV,
-             shown: "card" === JV || "done" === JV
-           }), "done" !== JV && (0, YV.jsx)("button", {
+           }), (0, Yi.jsx)("button", {
```

#### 33. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1122` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L451) · [Before (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1122)

```diff
-             className: "GiftOpeningTap",
+             className: "GemsBoughtTap",
```

#### 34. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1124-L1142` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L453-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L453-L454) · [Before (L1124-L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1124-L1142)

```diff
-             "aria-label": FV("giftOpening:tapToOpen"),
-             onClick: () => {
-               var VV;
-               ("wait" !== JV || IG) && (null === (VV = hV.current) || void 0 === VV || VV.tap())
-             }
-           }), XG && (0, YV.jsxs)(XV.e, {
-             className: "GiftOpeningSkip",
-             onClick: yG,
-             children: [FV("giftOpening:skip"), " ", (0, YV.jsx)(MV.e, {
-               name: "arrow-right"
-             })]
-           }), "done" === JV && (0, YV.jsx)(aV, {
-             gift: wV,
-             preview: tV,
-             analyticsValue: DV,
-             onReplay: () => {
- ... (3 more removed lines; see GitHub link above)
+             "aria-label": Ri("gemsBought:tapToContinue"),
+             onClick: mu
```

#### 35. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1148` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L460) · [Before (L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1148)

```diff
-   38965: (VV, GV, FV) => {
+   39004: (ii, ui, Ui) => {
```

#### 36. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1153-L1164` → after: `L465-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L465-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L465-L476) · [Before (L1153-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1153-L1164)

```diff
-     var kV = FV(13507),
-       iV = FV(7941),
-       lV = FV(13505),
-       fV = FV(38968),
-       KV = FV(39006),
-       yV = FV(27),
-       IV = FV(21),
-       dV = FV(38974),
-       XV = FV(38976),
-       MV = FV(38978),
-       LV = FV(38986),
-       jV = FV(39001);
+     var ei = Ui(13801),
+       Ri = Ui(8195),
+       Wi = Ui(13794),
+       mi = Ui(39007),
+       li = Ui(39046),
+       Gi = Ui(31),
+       Ii = Ui(22),
+       vi = Ui(39015),
+       Si = Ui(39018),
+       Pi = Ui(39022),
+       Di = Ui(39034),
+       Zi = Ui(39041);
```

#### 37. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1174-L1175` → after: `L486-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L486-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L486-L487) · [Before (L1174-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1174-L1175)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
-           src: [...(0, kV.v)(VV).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new li.d, this._volumeMultiplier.setMultiplierType("globalVolume", ui), this._howl = (0, mi.countDecodesAs)(new Ri.Howl({
+           src: [...(0, ei.n)(ii).src],
```

#### 38. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1180-L1181` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L492-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L492-L493) · [Before (L1180-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1180-L1181)

```diff
-         const VV = this._howl.play(lV.d);
-         (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
+         const ii = this._howl.play(Wi.b);
+         (0, Wi.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ii);
```

#### 39. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1197` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L509) · [Before (L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1197)

```diff
-             const kV = IV.e.get("soundOnFromAd") ? FV : 0,
+             const ei = Ii.c.get("soundOnFromAd") ? Ui : 0,
```

#### 40. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1199` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L511) · [Before (L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1199)

```diff
-             return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
+             return Ri && (0, Wi.c)(Ri, Math.min(1, ei * this._volumeMultiplier.getTotalMultipliedVal()), ii), ui
```

#### 41. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1211` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L523) · [Before (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1211)

```diff
-         (0, lV.g)(this._howl, (() => {
+         (0, Wi.f)(this._howl, (() => {
```

#### 42. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1221` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L533) · [Before (L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1221)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yV.i.subscribe("appManagerUpdated|soundVolume", (VV => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gi.h.subscribe("appManagerUpdated|soundVolume", (ii => {
```

#### 43. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1230-L1231` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L542-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L542-L543) · [Before (L1230-L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1230-L1231)

```diff
-         const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
-         if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
+         const ui = (0, ei.i)(ii) ? [ii] : (0, ei.r)(ii);
+         if (0 === ui.length) throw new Error(`Invalid sound name ${ii} (no sound has it or starts with it)`);
```

#### 44. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1235` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L547) · [Before (L1235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1235)

```diff
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pi.f;
```

#### 45. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1241` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L553) · [Before (L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1241)

```diff
-           uG: () => kV !== this.idlePreloadGeneration,
+           YU: () => ei !== this.idlePreloadGeneration,
```

#### 46. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1256` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L568) · [Before (L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1256)

```diff
-         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
+         for (const mi of null !== (Wi = (0, ei.j)(ui)) && void 0 !== Wi ? Wi : []) {
```

#### 47. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1263-L1264` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L575-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L575-L576) · [Before (L1263-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1263-L1264)

```diff
-         (0, LV.e)(GV);
-         const FV = new eV(GV, IV.e.get("soundVolume"));
+         (0, Di.b)(ui);
+         const Ui = new Qi(ui, Ii.c.get("soundVolume"));
```

#### 48. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1268` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L580) · [Before (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1268)

```diff
-         (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, Zi.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 49. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L1271` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/278.js#L583) · [Before (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/278.js#L1271)

```diff
-         for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
+         for (const [ii, ui] of Object.entries(this.stereoSounds)) !vi.d.has((0, ei.e)(ii)) && ui.loaded() && (ui.unloadOnceIdle(), delete this.stereoSounds[ii])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [277, 279];
+ export const ids = [279];
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L1336` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L4) · [Before (L4-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L4-L1336)

```diff
-   42040: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       openTeamRace: () => qG,
-       showTeamRaceResult: () => AG
-     });
-     FV(4759), FV(39460), FV(39469);
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(76),
-       fV = FV(1565),
-       KV = FV(1863),
-       yV = FV(5167),
-       IV = FV(38965),
-       dV = FV(38945),
-       XV = FV(4634),
-       MV = FV(4170),
- ... (1317 more removed lines; see GitHub link above)
+   39004: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1341-L1352` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L9-L20) · [Before (L1341-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1341-L1352)

```diff
-     var kV = FV(13507),
-       iV = FV(7941),
-       lV = FV(13505),
-       fV = FV(38968),
-       KV = FV(39006),
-       yV = FV(27),
-       IV = FV(21),
-       dV = FV(38974),
-       XV = FV(38976),
-       MV = FV(38978),
-       LV = FV(38986),
-       jV = FV(39001);
+     var ei = Ui(13801),
+       Ri = Ui(8195),
+       Wi = Ui(13794),
+       mi = Ui(39007),
+       li = Ui(39046),
+       Gi = Ui(31),
+       Ii = Ui(22),
+       vi = Ui(39015),
+       Si = Ui(39018),
+       Pi = Ui(39022),
+       Di = Ui(39034),
+       Zi = Ui(39041);
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1362-L1363` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L30-L31) · [Before (L1362-L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1362-L1363)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
-           src: [...(0, kV.v)(VV).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new li.d, this._volumeMultiplier.setMultiplierType("globalVolume", ui), this._howl = (0, mi.countDecodesAs)(new Ri.Howl({
+           src: [...(0, ei.n)(ii).src],
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1368-L1369` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L36-L37) · [Before (L1368-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1368-L1369)

```diff
-         const VV = this._howl.play(lV.d);
-         (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
+         const ii = this._howl.play(Wi.b);
+         (0, Wi.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ii);
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1385` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L53) · [Before (L1385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1385)

```diff
-             const kV = IV.e.get("soundOnFromAd") ? FV : 0,
+             const ei = Ii.c.get("soundOnFromAd") ? Ui : 0,
```

#### 7. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1387` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L55) · [Before (L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1387)

```diff
-             return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
+             return Ri && (0, Wi.c)(Ri, Math.min(1, ei * this._volumeMultiplier.getTotalMultipliedVal()), ii), ui
```

#### 8. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1399` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L67) · [Before (L1399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1399)

```diff
-         (0, lV.g)(this._howl, (() => {
+         (0, Wi.f)(this._howl, (() => {
```

#### 9. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1409` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L77) · [Before (L1409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1409)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yV.i.subscribe("appManagerUpdated|soundVolume", (VV => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gi.h.subscribe("appManagerUpdated|soundVolume", (ii => {
```

#### 10. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1418-L1419` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L86-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L86-L87) · [Before (L1418-L1419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1418-L1419)

```diff
-         const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
-         if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
+         const ui = (0, ei.i)(ii) ? [ii] : (0, ei.r)(ii);
+         if (0 === ui.length) throw new Error(`Invalid sound name ${ii} (no sound has it or starts with it)`);
```

#### 11. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1423` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L91) · [Before (L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1423)

```diff
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pi.f;
```

#### 12. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1429` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L97) · [Before (L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1429)

```diff
-           uG: () => kV !== this.idlePreloadGeneration,
+           YU: () => ei !== this.idlePreloadGeneration,
```

#### 13. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1444` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L112) · [Before (L1444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1444)

```diff
-         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
+         for (const mi of null !== (Wi = (0, ei.j)(ui)) && void 0 !== Wi ? Wi : []) {
```

#### 14. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1451-L1452` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L119-L120) · [Before (L1451-L1452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1451-L1452)

```diff
-         (0, LV.e)(GV);
-         const FV = new eV(GV, IV.e.get("soundVolume"));
+         (0, Di.b)(ui);
+         const Ui = new Qi(ui, Ii.c.get("soundVolume"));
```

#### 15. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1456` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L124) · [Before (L1456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1456)

```diff
-         (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, Zi.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 16. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1459` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/279.js#L127) · [Before (L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/279.js#L1459)

```diff
-         for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
+         for (const [ii, ui] of Object.entries(this.stereoSounds)) !vi.d.has((0, ei.e)(ii)) && ui.loaded() && (ui.unloadOnceIdle(), delete this.stereoSounds[ii])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [280];
+ export const ids = [279, 280];
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L8` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L4-L27) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L4-L8)

```diff
-   39009: function(VV) {
-     var GV;
-     "undefined" !== typeof self && self, GV = function() {
-       return function(VV) {
-         var GV = {};
+   42105: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       GiftOpening: () => Gu
+     });
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(1470),
+       li = Ui(22),
+       Gi = Ui(1970),
+       Ii = Ui(4785),
+       vi = Ui(7291),
+       Si = Ui(1939),
+       Pi = Ui(1845),
+       Di = Ui(4469),
+       Zi = Ui(4776),
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L10-L158` → after: `L29-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L29-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L29-L97) · [Before (L10-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L10-L158)

```diff
-         function FV(kV) {
-           if (GV[kV]) return GV[kV].exports;
-           var iV = GV[kV] = {
-             i: kV,
-             l: !1,
-             exports: {}
-           };
-           return VV[kV].call(iV.exports, iV, iV.exports, FV), iV.l = !0, iV.exports
-         }
-         return FV.m = VV, FV.c = GV, FV.d = function(VV, GV, kV) {
-           FV.o(VV, GV) || Object.defineProperty(VV, GV, {
-             configurable: !1,
-             enumerable: !0,
-             get: kV
-           })
-         }, FV.n = function(VV) {
- ... (133 more removed lines; see GitHub link above)
+     function si(ii) {
+       let {
+         wrap: ui,
+         className: Ui,
+         rootRef: ei,
+         bodyRef: Ri,
+         lidRef: mi,
+         seamRef: li
+       } = ii;
+       const Gi = di[ui];
+       return (0, Yi.jsxs)("div", {
+         className: Wi()("GiftBox", `GiftBoxWrap_${ui}`, Ui),
+         ref: ei,
+         children: [(0, Yi.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, Yi.jsxs)("div", {
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L160-L188` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L99-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L99-L110) · [Before (L160-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L160-L188)

```diff
-         function KV(VV) {
-           var GV = fV.locate(VV);
-           if (!GV) return null;
-           for (var FV = 0, kV = GV; FV < kV.length; FV++) {
-             var KV = kV[FV],
-               yV = lV.extract(VV, KV),
-               IV = iV.decode(yV.matrix);
-             if (IV) return {
-               binaryData: IV.bytes,
-               data: IV.text,
-               chunks: IV.chunks,
-               version: IV.version,
-               location: {
-                 topRightCorner: yV.mappingFunction(KV.dimension, 0),
-                 topLeftCorner: yV.mappingFunction(0, 0),
-                 bottomRightCorner: yV.mappingFunction(KV.dimension, KV.dimension),
- ... (13 more removed lines; see GitHub link above)
+     function qi(ii, ui) {
+       const [Ui] = ui.cosmeticPacks;
+       return void 0 !== Ui ? (0, Ti.k)(Ui) : ui.superDays > 0 ? ii("paymentHistory:superRankDays", {
+         count: ui.superDays
+       }) : ui.hyperDays > 0 ? ii("paymentHistory:hyperRankDays", {
+         count: ui.hyperDays
+       }) : void 0 !== ui.seasonPassLevel ? ii("paymentHistory:seasonPassLevel", {
+         level: ui.seasonPassLevel
+       }) : ii("paymentHistory:premiumCurrency", {
+         count: ui.premiumCurrency
+       })
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L190-L209` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L112-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L112-L121) · [Before (L190-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L190-L209)

```diff
-         function IV(VV, GV, FV, iV) {
-           void 0 === iV && (iV = {});
-           var lV = yV;
-           Object.keys(lV || {}).forEach((function(VV) {
-             lV[VV] = iV[VV] || lV[VV]
-           }));
-           var fV = "attemptBoth" === lV.inversionAttempts || "invertFirst" === lV.inversionAttempts,
-             IV = "onlyInvert" === lV.inversionAttempts || "invertFirst" === lV.inversionAttempts,
-             dV = kV.binarize(VV, GV, FV, fV),
-             XV = dV.binarized,
-             MV = dV.inverted,
-             LV = KV(IV ? MV : XV);
-           return LV || "attemptBoth" !== lV.inversionAttempts && "invertFirst" !== lV.inversionAttempts || (LV = KV(IV ? XV : MV)), LV
-         }
-         IV.default = IV, GV.default = IV
-       }, function(VV, GV, FV) {
- ... (4 more removed lines; see GitHub link above)
+     function gi(ii) {
+       var ui, Ui;
+       const {
+         t: ei
+       } = (0, mi.H)(), Ri = (0, ti.g)(null !== (ui = ii.message) && void 0 !== ui ? ui : "");
+       return null === Ri ? null : ei(Ri.key, {
+         name: ii.recipientName,
+         tier: null !== (Ui = ii.tierLabel) && void 0 !== Ui ? Ui : ""
+       })
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L211-L278` → after: `L123-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L123-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L123-L146) · [Before (L211-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L211-L278)

```diff
-         function iV(VV, GV, FV) {
-           return VV < GV ? GV : VV > FV ? FV : VV
-         }
-         var lV = function() {
-           function VV(VV, GV) {
-             this.width = VV, this.data = new Uint8ClampedArray(VV * GV)
-           }
-           return VV.prototype.get = function(VV, GV) {
-             return this.data[GV * this.width + VV]
-           }, VV.prototype.set = function(VV, GV, FV) {
-             this.data[GV * this.width + VV] = FV
-           }, VV
-         }();
-         GV.binarize = function(VV, GV, FV, fV) {
-           if (VV.length !== GV * FV * 4) throw new Error("Malformed data passed to binarizer.");
-           for (var KV = new lV(GV, FV), yV = 0; yV < GV; yV++)
- ... (52 more removed lines; see GitHub link above)
+     function ri(ii) {
+       let {
+         gift: ui,
+         shown: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, mi.H)(), Ri = gi(ui);
+       return (0, Yi.jsxs)("div", {
+         className: Wi()("GiftOpeningCard", {
+           GiftOpeningCardShown: Ui
+         }),
+         children: [(0, Yi.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: qi(ei, ui.items)
+         }), null !== Ri && (0, Yi.jsx)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L280-L283` → after: `L148-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L148-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L148-L157) · [Before (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L280-L283)

```diff
-         function KV(VV, GV) {
-           for (var FV = VV ^ GV, kV = 0; FV;) kV++, FV &= FV - 1;
-           return kV
-         }
+     function ki(ii) {
+       let {
+         gift: ui
+       } = ii;
+       const Ui = gi(ui);
+       return null === Ui ? null : (0, Yi.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${Ui}"`
+       })
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L285-L497` → after: `L159-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L159-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L159-L217) · [Before (L285-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L285-L497)

```diff
-         function yV(VV, GV) {
-           return GV << 1 | VV
-         }
-         var IV = [{
-             bits: 21522,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 0
-             }
-           }, {
-             bits: 20773,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 1
-             }
-           }, {
- ... (197 more removed lines; see GitHub link above)
+     function ji(ii) {
+       let {
+         gift: ui,
+         preview: Ui,
+         analyticsValue: ei,
+         onReplay: Ri,
+         onClose: Wi
+       } = ii;
+       const {
+         t: Ii
+       } = (0, mi.H)(), {
+         gameState: vi
+       } = (0, li.j)(["gameState"]), Di = !Ui && ui.items.cosmeticPacks.length > 0 && !(0, li.e)(vi);
+       return (0, Yi.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [Ui && (0, Yi.jsxs)(Si.e, {
+ ... (43 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L499-L527` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L219-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L219-L221) · [Before (L499-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L499-L527)

```diff
-         function XV(VV, GV, FV) {
-           for (var iV = dV[FV.dataMask], lV = VV.height, fV = function(VV) {
-               var GV = 17 + 4 * VV.versionNumber,
-                 FV = kV.BitMatrix.createEmpty(GV, GV);
-               FV.setRegion(0, 0, 9, 9, !0), FV.setRegion(GV - 8, 0, 8, 9, !0), FV.setRegion(0, GV - 8, 9, 8, !0);
-               for (var iV = 0, lV = VV.alignmentPatternCenters; iV < lV.length; iV++)
-                 for (var fV = lV[iV], KV = 0, yV = VV.alignmentPatternCenters; KV < yV.length; KV++) {
-                   var IV = yV[KV];
-                   6 === fV && 6 === IV || 6 === fV && IV === GV - 7 || fV === GV - 7 && 6 === IV || FV.setRegion(fV - 2, IV - 2, 5, 5, !0)
-                 }
-               return FV.setRegion(6, 9, 1, GV - 17, !0), FV.setRegion(9, 6, GV - 17, 1, !0), VV.versionNumber > 6 && (FV.setRegion(GV - 11, 0, 3, 6, !0), FV.setRegion(0, GV - 11, 6, 3, !0)), FV
-             }(GV), KV = [], IV = 0, XV = 0, MV = !0, LV = lV - 1; LV > 0; LV -= 2) {
-             6 === LV && LV--;
-             for (var jV = 0; jV < lV; jV++)
-               for (var RV = MV ? lV - 1 - jV : jV, eV = 0; eV < 2; eV++) {
-                 var gV = LV - eV;
- ... (13 more removed lines; see GitHub link above)
+     function fi(ii, ui) {
+       return "sting" === ii ? Vi[ui] : Hi[ii]
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L529-L8438` → after: `L223-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L223-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L223-L256) · [Before (L529-L8438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L529-L8438)

```diff
-         function MV(VV) {
-           var GV = function(VV) {
-             var GV = VV.height,
-               FV = Math.floor((GV - 17) / 4);
-             if (FV <= 6) return fV.VERSIONS[FV - 1];
-             for (var kV = 0, iV = 5; iV >= 0; iV--)
-               for (var lV = GV - 9; lV >= GV - 11; lV--) kV = yV(VV.get(lV, iV), kV);
-             var IV = 0;
-             for (lV = 5; lV >= 0; lV--)
-               for (iV = GV - 9; iV >= GV - 11; iV--) IV = yV(VV.get(lV, iV), IV);
-             for (var dV, XV = 1 / 0, MV = 0, LV = fV.VERSIONS; MV < LV.length; MV++) {
-               var jV = LV[MV];
-               if (jV.infoBits === kV || jV.infoBits === IV) return jV;
-               var RV = KV(kV, jV.infoBits);
-               RV < XV && (dV = jV, XV = RV), (RV = KV(IV, jV.infoBits)) < XV && (dV = jV, XV = RV)
-             }
- ... (7894 more removed lines; see GitHub link above)
+     function Ni(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         ni.soundManager.play(fi(ii, ui), Ei[ii]).rate(Math.pow(2, 2 * Ui / 12))
+       } catch (ei) {
+         console.warn("[gift-opening] a sound failed to play", ei)
+       }
+     }
+     const yi = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class Ki {
+       constructor(ii, ui) {
+         this.parts = ii, this.options = ui, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(ii) {
+         this.phase = ii, this.options.onPhase(ii)
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L8440-L8479` → after: `L258-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L258-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L258-L262) · [Before (L8440-L8479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L8440-L8479)

```diff
-           infoBits: 70749,
-           versionNumber: 17,
-           alignmentPatternCenters: [6, 30, 54, 78],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 1,
-               dataCodewordsPerBlock: 107
-             }, {
-               numBlocks: 5,
-               dataCodewordsPerBlock: 108
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 10,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1
+         }] : [{
+           transform: "translateY(-140%) scale(0.9)",
+           opacity: 0,
+           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
```

#### 12. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L8481-L8520` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L264-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L264-L266) · [Before (L8481-L8520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L8481-L8520)

```diff
-           infoBits: 76311,
-           versionNumber: 18,
-           alignmentPatternCenters: [6, 30, 56, 82],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 5,
-               dataCodewordsPerBlock: 120
-             }, {
-               numBlocks: 1,
-               dataCodewordsPerBlock: 121
-             }]
-           }, {
-             ecCodewordsPerBlock: 26,
-             ecBlocks: [{
-               numBlocks: 9,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translateY(0) scale(1.14, 0.86)",
+           opacity: 1,
+           offset: .68
```

#### 13. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L8522-L8640` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L268-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L268-L269) · [Before (L8522-L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L8522-L8640)

```diff
-           infoBits: 79154,
-           versionNumber: 19,
-           alignmentPatternCenters: [6, 30, 58, 86],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 3,
-               dataCodewordsPerBlock: 113
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 114
-             }]
-           }, {
-             ecCodewordsPerBlock: 26,
-             ecBlocks: [{
-               numBlocks: 3,
- ... (103 more removed lines; see GitHub link above)
+           transform: "scale(0.95, 1.07)",
+           offset: .84
```

#### 14. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L8642-L9003` → after: `L271-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L271-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L271-L293) · [Before (L8642-L9003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L8642-L9003)

```diff
-           infoBits: 92361,
-           versionNumber: 22,
-           alignmentPatternCenters: [6, 26, 50, 74, 98],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
-               dataCodewordsPerBlock: 111
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 112
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 17,
- ... (346 more removed lines; see GitHub link above)
+           transform: "none"
+         }];
+         this.animate(this.parts.body, Ui, {
+           duration: ui ? 200 : ii.arriveMs,
+           fill: "none"
+         }), this.at(ui ? 200 : ii.arriveMs, (() => {
+           this.setPhase("wait")
+         }))
+       }
+       tap() {
+         switch (this.phase) {
+           case "wait":
+             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
+           case "charge":
+             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
+           case "reveal":
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9005-L9044` → after: `L295-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L295-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L295-L300) · [Before (L9005-L9044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9005-L9044)

```diff
-           infoBits: 127568,
-           versionNumber: 31,
-           alignmentPatternCenters: [6, 30, 56, 82, 108, 134],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 3,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], {
+           duration: 300
+         }), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "scale(0.95)"
```

#### 16. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9046-L9082` → after: `L302-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L302-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L302-L370) · [Before (L9046-L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9046-L9082)

```diff
-           infoBits: 133589,
-           versionNumber: 32,
-           alignmentPatternCenters: [6, 34, 60, 86, 112, 138],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 10,
-               dataCodewordsPerBlock: 46
-             }, {
-               numBlocks: 23,
- ... (21 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 300
+         }), Ni("sting", this.options.tier), this.at(300, (() => {
+           this.setPhase("done")
+         }))
+       }
+       charge() {
+         const {
+           timeline: ii,
+           tier: ui,
+           fx: Ui
+         } = this.options;
+         this.setPhase("charge");
+         const ei = ii.wobbles,
+ ... (53 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9084-L9123` → after: `L372-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L372-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L372-L407) · [Before (L9084-L9123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9084-L9123)

```diff
-           infoBits: 136944,
-           versionNumber: 33,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 1,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1
+         }], {
+           duration: Ri,
+           easing: "steps(3, end)"
+         });
+         const {
+           x: Ii,
+           y: vi
+         } = this.boxCentre();
+         null === Ui || void 0 === Ui || Ui.charge(Ii, vi, ii.chargeMs), this.at(Ri, (() => {
+           this.burst(Ri)
+         }))
+       }
+       boxCentre() {
+         const ii = this.parts.box.getBoundingClientRect();
+         return {
+ ... (20 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9125-L9164` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L409-L410) · [Before (L9125-L9164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9125-L9164)

```diff
-           infoBits: 141498,
-           versionNumber: 34,
-           alignmentPatternCenters: [6, 34, 62, 90, 118, 146],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
+           offset: .55
```

#### 19. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9166-L9205` → after: `L412-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L412-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L412-L415) · [Before (L9166-L9205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9166-L9205)

```diff
-           infoBits: 145311,
-           versionNumber: 35,
-           alignmentPatternCenters: [6, 30, 54, 78, 102, 126, 150],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 12,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 12,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
+         }], Wi);
+         for (const Ii of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Ii, [{
+           opacity: 1
```

#### 20. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9207-L9246` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L417-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L417-L418) · [Before (L9207-L9246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9207-L9246)

```diff
-           infoBits: 150283,
-           versionNumber: 36,
-           alignmentPatternCenters: [6, 24, 50, 76, 102, 128, 154],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 6,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 14,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 6,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           offset: .55
```

#### 21. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9248-L9287` → after: `L420-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L420-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L420-L513) · [Before (L9248-L9287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9248-L9287)

```diff
-           infoBits: 152622,
-           versionNumber: 37,
-           alignmentPatternCenters: [6, 28, 54, 80, 106, 132, 158],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 29,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], Wi);
+         if (this.animate(this.parts.body, [{
+             transform: "scale(1.12, 0.84)"
+           }, {
+             transform: "scale(0.94, 1.1)",
+             offset: .35
+           }, {
+             transform: "none"
+           }], {
+             duration: 260,
+             easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
+           }), this.animate(this.parts.seam, [{
+             opacity: 1,
+             transform: "translate(-50%, -50%) scale(1.3)"
+           }, {
+ ... (78 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9289-L9328` → after: `L515-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L515-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L515-L517) · [Before (L9289-L9328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9289-L9328)

```diff
-           infoBits: 158308,
-           versionNumber: 38,
-           alignmentPatternCenters: [6, 32, 58, 84, 110, 136, 162],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 4,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 18,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 13,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "translateY(-4%) scale(1.08)",
+           offset: .6
```

#### 23. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9330-L9369` → after: `L519-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L519-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L519-L526) · [Before (L9330-L9369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9330-L9369)

```diff
-           infoBits: 161089,
-           versionNumber: 39,
-           alignmentPatternCenters: [6, 26, 54, 82, 110, 138, 166],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 20,
-               dataCodewordsPerBlock: 117
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 118
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 40,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 520,
+           easing: yi
+         }), this.animate(this.parts.body, [{
+           opacity: 1,
+           transform: "none"
```

#### 24. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9371-L9416` → after: `L528-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L528-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L528-L598) · [Before (L9371-L9416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9371-L9416)

```diff
-           infoBits: 167017,
-           versionNumber: 40,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142, 170],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 19,
-               dataCodewordsPerBlock: 118
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 119
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 18,
- ... (30 more removed lines; see GitHub link above)
+           opacity: 0,
+           transform: "translateY(25%) scale(0.85)"
+         }], {
+           duration: 420,
+           delay: 120,
+           easing: "ease-in"
+         }), Ni("sting", ui), null === Ui || void 0 === Ui || Ui.linger(this.boxCentre().x, ii.buttonsAt - ii.revealAt + 1500, ii.rain)
+       }
+       skip() {
+         var ii;
+         (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (ii = this.options.fx) || void 0 === ii || ii.clear());
+         this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
+       }
+       cancelAnimations() {
+         for (const ii of this.animations) ii.cancel();
+         this.animations = []
+ ... (55 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9418-L9509` → after: `L600-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L600-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L600-L611) · [Before (L9418-L9509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9418-L9509)

```diff
-         function iV(VV, GV, FV, kV) {
-           var iV = VV.x - GV.x + FV.x - kV.x,
-             lV = VV.y - GV.y + FV.y - kV.y;
-           if (0 === iV && 0 === lV) return {
-             a11: GV.x - VV.x,
-             a12: GV.y - VV.y,
-             a13: 0,
-             a21: FV.x - GV.x,
-             a22: FV.y - GV.y,
-             a23: 0,
-             a31: VV.x,
-             a32: VV.y,
-             a33: 1
-           };
-           var fV = GV.x - FV.x,
-             KV = kV.x - FV.x,
- ... (76 more removed lines; see GitHub link above)
+     function xi(ii) {
+       const ui = Fi[ii];
+       return {
+         ...ui,
+         burstAt: ui.chargeMs + ui.hitStopMs
+       }
+     }
+     const ai = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
```

#### 26. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9511-L9515` → after: `L613-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L613-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L613-L621) · [Before (L9511-L9515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9511-L9515)

```diff
-         function iV(VV) {
-           return VV.reduce((function(VV, GV) {
-             return VV + GV
-           }))
-         }
+     function Ai(ii, ui, Ui) {
+       const ei = document.createElement("canvas"),
+         Ri = Math.ceil(ii * ui);
+       ei.width = Ri, ei.height = Ri;
+       const Wi = ei.getContext("2d");
+       return Wi && Ui(Wi, Ri), {
+         image: ei
+       }
+     }
```

#### 27. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9517-L9538` → after: `L623-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L623-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L623-L627) · [Before (L9517-L9538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9517-L9538)

```diff
-         function lV(VV, GV, FV, iV) {
-           var lV, fV, KV, yV, IV = [{
-               x: Math.floor(VV.x),
-               y: Math.floor(VV.y)
-             }],
-             dV = Math.abs(GV.y - VV.y) > Math.abs(GV.x - VV.x);
-           dV ? (lV = Math.floor(VV.y), fV = Math.floor(VV.x), KV = Math.floor(GV.y), yV = Math.floor(GV.x)) : (lV = Math.floor(VV.x), fV = Math.floor(VV.y), KV = Math.floor(GV.x), yV = Math.floor(GV.y));
-           for (var XV = Math.abs(KV - lV), MV = Math.abs(yV - fV), LV = Math.floor(-XV / 2), jV = lV < KV ? 1 : -1, RV = fV < yV ? 1 : -1, eV = !0, gV = lV, YV = fV; gV !== KV + jV; gV += jV) {
-             var wV = dV ? YV : gV,
-               oV = dV ? gV : YV;
-             if (FV.get(wV, oV) !== eV && (eV = !eV, IV.push({
-                 x: wV,
-                 y: oV
-               }), IV.length === iV + 1)) break;
-             if ((LV += MV) > 0) {
-               if (YV === yV) break;
- ... (6 more removed lines; see GitHub link above)
+     function Mi(ii, ui) {
+       return Ai(16, ui, ((ui, Ui) => {
+         ui.fillStyle = ii, ui.fillRect(.3 * Ui, 0, .4 * Ui, Ui)
+       }))
+     }
```

#### 28. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9540-L9550` → after: `L629-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L629-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L629-L633) · [Before (L9540-L9550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9540-L9550)

```diff
-         function fV(VV, GV, FV, kV) {
-           var iV, fV = GV.y - VV.y,
-             KV = GV.x - VV.x,
-             yV = lV(VV, GV, FV, Math.ceil(kV / 2)),
-             IV = lV(VV, {
-               x: VV.x - KV,
-               y: VV.y - fV
-             }, FV, Math.ceil(kV / 2)),
-             dV = yV.shift() + IV.shift() - 1;
-           return (iV = IV.concat(dV)).concat.apply(iV, yV)
-         }
+     function bi(ii, ui, Ui) {
+       return Ai(14, Ui, ((Ui, ei) => {
+         Ui.fillStyle = ui, Ui.fillRect(0, 0, ei, ei), Ui.fillStyle = ii, Ui.fillRect(0, 0, ei, .35 * ei)
+       }))
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9552-L9560` → after: `L635-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L635-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L635-L642) · [Before (L9552-L9560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9552-L9560)

```diff
-         function KV(VV, GV) {
-           var FV = iV(VV) / iV(GV),
-             kV = 0;
-           return GV.forEach((function(GV, iV) {
-             kV += Math.pow(VV[iV] - GV * FV, 2)
-           })), {
-             averageSize: FV,
-             error: kV
-           }
+     function Ji(ii, ui) {
+       return Ai(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, ui, ((ui, Ui) => {
+         const ei = Ui / 2;
+         ui.fillStyle = ii, ui.beginPath();
+         for (let ii = 0; ii < 10; ii++) {
+           const Ui = ii % 2 === 0 ? ei : .45 * ei,
+             Ri = -Math.PI / 2 + ii * Math.PI / 5;
+           ui.lineTo(ei + Math.cos(Ri) * Ui, ei + Math.sin(Ri) * Ui)
```

#### 30. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9563-L9591` → after: `L648-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L648-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L648-L697) · [Before (L9563-L9591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9563-L9591)

```diff
-         function yV(VV, GV, FV) {
-           try {
-             var kV = fV(VV, {
-                 x: -1,
-                 y: VV.y
-               }, FV, GV.length),
-               iV = fV(VV, {
-                 x: VV.x,
-                 y: -1
-               }, FV, GV.length),
-               lV = fV(VV, {
-                 x: Math.max(0, VV.x - VV.y) - 1,
-                 y: Math.max(0, VV.y - VV.x) - 1
-               }, FV, GV.length),
-               yV = fV(VV, {
-                 x: Math.min(FV.width, VV.x + VV.y) + 1,
- ... (13 more removed lines; see GitHub link above)
+     function wi(ii, ui) {
+       return Ai(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, ui, ((ui, Ui) => {
+         const ei = ui.createRadialGradient(Ui / 2, Ui / 2, 0, Ui / 2, Ui / 2, Ui / 2);
+         ei.addColorStop(0, "rgba(255,255,255,1)"), ei.addColorStop(.25, ii), ei.addColorStop(1, "rgba(0,0,0,0)"), ui.fillStyle = ei, ui.fillRect(0, 0, Ui, Ui)
+       }))
+     }
+     const Bi = {
+       classic: ii => [Mi("#e63946", ii), Mi("#ffffff", ii), Mi("#ffd166", ii), Mi("#2a9d8f", ii), Ji("#ffd166", ii, 14)],
+       blocks: ii => [bi("#6abe30", "#8a5a33", ii), bi("#8a5a33", "#6d4426", ii), bi("#9da3a6", "#7b8083", ii), bi("#7ff3f0", "#3fb7c0", ii)],
+       sweater: ii => [wi("#ffffff", ii, 18), wi("#dff3ff", ii, 12), Ji("#ffffff", ii, 12)],
+       festive: ii => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((ui => function(ii, ui) {
+         return Ai(26, ui, ((ui, Ui) => {
+           ui.font = `${Math.round(.8*Ui)}px sans-serif`, ui.textAlign = "center", ui.textBaseline = "middle", ui.fillText(ii, Ui / 2, Ui / 2 + .05 * Ui)
+         }))
+       }(ui, ii)))
+     };
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9593-L9598` → after: `L699-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L699-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L699-L758) · [Before (L9593-L9598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9593-L9598)

```diff
-         function IV(VV, GV) {
-           for (var FV = Math.round(GV.x); VV.get(FV, Math.round(GV.y));) FV--;
-           for (var kV = Math.round(GV.x); VV.get(kV, Math.round(GV.y));) kV++;
-           for (var iV = (FV + kV) / 2, lV = Math.round(GV.y); VV.get(Math.round(iV), lV);) lV--;
-           for (var fV = Math.round(GV.y); VV.get(Math.round(iV), fV);) fV++;
-           return {
+     function Ci(ii) {
+       let [ui, Ui] = ii;
+       return ui + Math.random() * (Ui - ui)
+     }
+ 
+     function iu(ii) {
+       return ii[Math.floor(Math.random() * ii.length)]
+     }
+     class uu {
+       constructor(ii, ui) {
+         var Ui, ei, Ri;
+         this.canvas = ii, this.options = ui, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const ui = Math.min(ii - this.lastAt, 50);
+           this.lastAt = ii, this.spawnLingering(ui), this.step(ui), this.draw();
+           const Ui = ii < this.embersUntil || ii < this.rainUntil;
+           this.frame = this.particles.length > 0 || Ui ? requestAnimationFrame(this.xS) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+ ... (44 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9600` → after: `L760-L881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L760-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L760-L881) · [Before (L9600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9600)

```diff
-             y: (lV + fV) / 2
+             y: ui,
+             fromX: ii + Math.cos(ei) * Ri,
+             fromY: ui + Math.sin(ei) * Ri,
+             size: Ci([.5, 1]),
+             lifeMs: Ui * Ci([.55, 1]),
+             additive: !0
+           })
+         }
+       }
+       burst(ii, ui, Ui, ei) {
+         const Ri = Li[this.options.wrap];
+         for (let Wi = 0; Wi < this.count(Ui); Wi++) {
+           const Ui = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             Wi = Ci(Ri.speed);
+           this.add({
+             sprite: iu(this.sprites.burst),
+ ... (106 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9604-L9634` → after: `L894-L928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L894-L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L894-L928) · [Before (L9604-L9634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9604-L9634)

```diff
-         function dV(VV, GV, FV, lV, KV) {
-           var IV, dV, XV;
-           try {
-             IV = function(VV, GV, FV, lV) {
-               var KV = (iV(fV(VV, FV, lV, 5)) / 7 + iV(fV(VV, GV, lV, 5)) / 7 + iV(fV(FV, VV, lV, 5)) / 7 + iV(fV(GV, VV, lV, 5)) / 7) / 4;
-               if (KV < 1) throw new Error("Invalid module size");
-               var yV = Math.round(kV(VV, GV) / KV),
-                 IV = Math.round(kV(VV, FV) / KV),
-                 dV = Math.floor((yV + IV) / 2) + 7;
-               switch (dV % 4) {
-                 case 0:
-                   dV++;
-                   break;
-                 case 2:
-                   dV--
-               }
- ... (15 more removed lines; see GitHub link above)
+     function Gu(ii) {
+       let {
+         request: ui
+       } = ii;
+       const {
+         t: Ui
+       } = (0, mi.H)(), {
+         userContext: Ri
+       } = (0, Qi.d)(), {
+         gift: di,
+         preview: ti
+       } = ui, {
+         isTouchScreen: Ti
+       } = (0, li.j)(["isTouchScreen"]), qi = function(ii) {
+         var ui;
+         const Ui = ci.f.find((ui => ui.id === ii));
+ ... (19 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9636-L9657` → after: `L930-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L930-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L930-L934) · [Before (L9636-L9657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9636-L9657)

```diff
-             gV = GV.map((function(GV) {
-               var FV = (GV.top.startX + GV.top.endX + GV.bottom.startX + GV.bottom.endX) / 4,
-                 lV = (GV.top.y + GV.bottom.y + 1) / 2;
-               if (VV.get(Math.floor(FV), Math.floor(lV))) {
-                 var fV = [GV.top.endX - GV.top.startX, GV.bottom.endX - GV.bottom.startX, GV.bottom.y - GV.top.y + 1];
-                 return iV(fV), {
-                   x: FV,
-                   y: lV,
-                   score: yV({
-                     x: Math.floor(FV),
-                     y: Math.floor(lV)
-                   }, [1, 1, 1], VV) + kV({
-                     x: FV,
-                     y: lV
-                   }, eV)
-                 }
- ... (6 more removed lines; see GitHub link above)
+             li = new Set;
+           for (const Gi of (0, Wu.d)(Ui)) {
+             const [ii, ui] = Gi.split("|");
+             li.has(ii) || (li.add(ii), mi[ii] = ui)
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9659-L9660` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L936-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L936-L937) · [Before (L9659-L9660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9659-L9660)

```diff
-             alignmentPattern: jV >= 15 && gV.length ? gV[0] : eV,
-             dimension: dV
+             cosmetics: mi,
+             badge: ei
```

#### 36. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9663-L9758` → after: `L968-L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L968-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L968-L1127) · [Before (L9663-L9758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9663-L9758)

```diff
-         GV.locate = function(VV) {
-           for (var GV = [], FV = [], lV = [], fV = [], KV = function(kV) {
-               for (var KV = 0, yV = !1, IV = [0, 0, 0, 0, 0], dV = function(GV) {
-                   var lV = VV.get(GV, kV);
-                   if (lV === yV) KV++;
-                   else {
-                     IV = [IV[1], IV[2], IV[3], IV[4], KV], KV = 1, yV = lV;
-                     var dV = iV(IV) / 7,
-                       XV = Math.abs(IV[0] - dV) < dV && Math.abs(IV[1] - dV) < dV && Math.abs(IV[2] - 3 * dV) < 3 * dV && Math.abs(IV[3] - dV) < dV && Math.abs(IV[4] - dV) < dV && !lV,
-                       MV = iV(IV.slice(-3)) / 3,
-                       LV = Math.abs(IV[2] - MV) < MV && Math.abs(IV[3] - MV) < MV && Math.abs(IV[4] - MV) < MV && lV;
-                     if (XV) {
-                       var jV = GV - IV[3] - IV[4],
-                         RV = jV - IV[2],
-                         eV = {
-                           startX: RV,
- ... (80 more removed lines; see GitHub link above)
+       }), []), (0, ei.useEffect)((() => {
+         const ii = (0, mu.e)(),
+           Ui = Gu.canvas.current,
+           ei = Ui && !ii ? new uu(Ui, {
+             wrap: qi,
+             tier: gi,
+             phone: Ti
+           }) : null,
+           Ri = () => {
+             null === ei || void 0 === ei || ei.resize()
+           };
+         window.addEventListener("resize", Ri),
+           function(ii) {
+             for (const ui of ["wobble", "pop", "sparkle", "sting"]) ni.soundManager.preload(fi(ui, ii))
+           }(gi), yi("arrive");
+         const Wi = new Ki({
+ ... (144 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9760-L9788` → after: `L1129-L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1129-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L1129-L1140) · [Before (L9760-L9788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9760-L9788)

```diff
-           })).filter((function(VV) {
-             return !!VV
-           })).sort((function(VV, GV) {
-             return VV.score - GV.score
-           }));
-           if (0 === MV.length) return null;
-           var LV = function(VV, GV, FV) {
-               var iV, lV, fV, KV, yV, IV, dV, XV = kV(VV, GV),
-                 MV = kV(GV, FV),
-                 LV = kV(VV, FV);
-               return MV >= XV && MV >= LV ? (yV = (iV = [GV, VV, FV])[0], IV = iV[1], dV = iV[2]) : LV >= MV && LV >= XV ? (yV = (lV = [VV, GV, FV])[0], IV = lV[1], dV = lV[2]) : (yV = (fV = [VV, FV, GV])[0], IV = fV[1], dV = fV[2]), (dV.x - IV.x) * (yV.y - IV.y) - (dV.y - IV.y)  … [truncated]
-                 bottomLeft: yV,
-                 topLeft: IV,
-                 topRight: dV
-               }
-             }(MV[0].points[0], MV[0].points[1], MV[0].points[2]),
- ... (13 more removed lines; see GitHub link above)
+           }), Du && (0, Yi.jsxs)(Si.f, {
+             className: "GiftOpeningSkip",
+             onClick: vu,
+             children: [Ui("giftOpening:skip"), " ", (0, Yi.jsx)(Pi.e, {
+               name: "arrow-right"
+             })]
+           }), "done" === Ni && (0, Yi.jsx)(ji, {
+             gift: di,
+             preview: ti,
+             analyticsValue: Hi,
+             onReplay: () => {
+               Ai(Fi + 1)
```

#### 38. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9790-L9797` → after: `L1142-L1247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1142-L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L1142-L1247) · [Before (L9790-L9797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9790-L9797)

```diff
-             dimension: gV.dimension,
-             topLeft: {
-               x: RV.x,
-               y: RV.y
-             },
-             topRight: {
-               x: jV.x,
-               y: jV.y
+             onClose: Iu
+           })]
+         })
+       })
+     }
+   },
+   39004: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       soundManager: () => zi,
+       soundVolumes: () => Xi
+     });
+     var ei = Ui(13801),
+       Ri = Ui(8195),
+       Wi = Ui(13794),
+       mi = Ui(39007),
+       li = Ui(39046),
+ ... (90 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9799-L9822` → after: `L1249-L1258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1249-L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L1249-L1258) · [Before (L9799-L9822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9799-L9822)

```diff
-           });
-           var wV = IV(VV, jV),
-             oV = IV(VV, RV),
-             OV = IV(VV, eV),
-             tV = dV(VV, lV, wV, oV, OV);
-           return tV && YV.push({
-             alignmentPattern: {
-               x: tV.alignmentPattern.x,
-               y: tV.alignmentPattern.y
-             },
-             bottomLeft: {
-               x: OV.x,
-               y: OV.y
-             },
-             topLeft: {
-               x: oV.x,
- ... (8 more removed lines; see GitHub link above)
+           }
+         })
+       }
+       loadSound(ii, ui) {
+         const Ui = ii[ui];
+         if (Ui) return Ui;
+         const Ri = this.makeSound(ii, ui);
+         for (const mi of null !== (Wi = (0, ei.j)(ui)) && void 0 !== Wi ? Wi : []) {
+           var Wi;
+           ii[mi] || this.makeSound(ii, mi)
```

#### 40. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9824-L9825` → after: `L1260-L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1260-L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/280.js#L1260-L1273) · [Before (L9824-L9825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/280.js#L9824-L9825)

```diff
-       }]).default
-     }, VV.exports = GV()
+         return Ri
+       }
+       makeSound(ii, ui) {
+         (0, Di.b)(ui);
+         const Ui = new Qi(ui, Ii.c.get("soundVolume"));
+         return ii[ui] = Ui, Ui
+       }
+       freeSoundsAfterGame() {
+         (0, Zi.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const [ii, ui] of Object.entries(this.stereoSounds)) !vi.d.has((0, ei.e)(ii)) && ui.loaded() && (ui.unloadOnceIdle(), delete this.stereoSounds[ii])
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/281.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/281.js#L2)

```diff
- export const ids = [281];
+ export const ids = [279, 281];
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   39091: (VV, GV, FV) => {
+   42136: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/281.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/281.js#L6-L7)

```diff
-       coreDevTools: () => iV,
-       devTools: () => lV
+       openTeamRace: () => hu,
+       showTeamRaceResult: () => gu
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L9` → after: `L9-L1352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L9-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/281.js#L9-L1352) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/281.js#L9)

```diff
-     var kV = FV(1695);
+     Ui(4977), Ui(39497), Ui(39499);
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(80),
+       mi = Ui(1470),
+       li = Ui(1803),
+       Gi = Ui(5434),
+       Ii = Ui(39004),
+       vi = Ui(38983),
+       Si = Ui(4864),
+       Pi = Ui(4359),
+       Di = Ui(1845),
+       Zi = Ui(3235),
+       Xi = Ui(1939),
+       Qi = Ui(1397),
+       zi = (Ui(5557), Ui(2696)),
+ ... (1328 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L11-L23` → after: `L1354-L1358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1354-L1358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/281.js#L1354-L1358) · [Before (L11-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/281.js#L11-L23)

```diff
-       tools: FV(39098).e,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
```

#### 6. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L27-L50` → after: `L1409-L1461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1409-L1461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/281.js#L1409-L1461) · [Before (L27-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/281.js#L27-L50)

```diff
-         this.host = iV
-       }
-       setHost(VV) {
-         this.host = null !== VV && void 0 !== VV ? VV : iV
-       }
-       supports(VV) {
-         return this.host.tools.has(VV)
-       }
-       downloadScene(VV, GV) {
-         return this.host.downloadScene(VV, GV)
-       }
-       setAmbientLightIntensity(VV) {
-         return this.host.setAmbientLightIntensity(VV)
-       }
-       capturePhoto(VV, GV, FV) {
-         return this.host.capturePhoto(VV, GV, FV)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gi.h.subscribe("appManagerUpdated|soundVolume", (ii => {
+           for (const ui of Object.values(this.stereoSounds)) ui.setGlobalVolume(ii)
+         }))
+       }
+       play(ii, ui) {
+         const Ui = this.loadSound(this.stereoSounds, ii).play();
+         return Ui.setRelativeVolume(ui), Ui
+       }
+       preload(ii) {
+         const ui = (0, ei.i)(ii) ? [ii] : (0, ei.r)(ii);
+         if (0 === ui.length) throw new Error(`Invalid sound name ${ii} (no sound has it or starts with it)`);
+         for (const Ui of ui) this.loadSound(this.stereoSounds, Ui)
+       }
+       preloadAtIdle(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pi.f;
+         const Ui = ii.filter((ii => !this.idlePreloads.has(ii)));
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/282.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/282.js#L2)

```diff
- export const ids = [281, 282];
+ export const ids = [282];
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L56` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4-L9825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/282.js#L4-L9825) · [Before (L4-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/282.js#L4-L56)

```diff
-   39098: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV
-     });
-     const kV = new Set(["chunkBorders"])
-   },
-   39091: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       coreDevTools: () => iV,
-       devTools: () => lV
-     });
-     var kV = FV(1695);
-     const iV = {
-       tools: FV(39098).e,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
- ... (37 more removed lines; see GitHub link above)
+   39050: function(ii) {
+     var ui;
+     "undefined" !== typeof self && self, ui = function() {
+       return function(ii) {
+         var ui = {};
+ 
+         function Ui(ei) {
+           if (ui[ei]) return ui[ei].exports;
+           var Ri = ui[ei] = {
+             i: ei,
+             l: !1,
+             exports: {}
+           };
+           return ii[ei].call(Ri.exports, Ri, Ri.exports, Ui), Ri.l = !0, Ri.exports
+         }
+         return Ui.m = ii, Ui.c = ui, Ui.d = function(ii, ui, ei) {
+ ... (9806 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/283.js#L4-L6)

```diff
-   39106: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => CV
+   39134: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       coreDevTools: () => Ri,
+       devTools: () => Wi
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L51` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L9-L22) · [Before (L8-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/283.js#L8-L51)

```diff
-     var kV = FV(76),
-       iV = FV(39127),
-       lV = FV(21),
-       fV = FV(1565),
-       KV = FV(4713),
-       yV = FV(7270),
-       IV = FV(1981),
-       dV = FV(2984),
-       XV = FV(1988),
-       MV = FV(4260),
-       LV = FV(1979),
-       jV = FV(1683),
-       RV = FV(2351),
-       eV = FV(2991),
-       gV = FV(3024),
-       YV = FV(1472),
- ... (28 more removed lines; see GitHub link above)
+     var ei = Ui(1609);
+     const Ri = {
+       tools: Ui(39140).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L53-L65` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L24-L27) · [Before (L53-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/283.js#L53-L65)

```diff
-       try {
-         iV = await VV(tV.c, {
-           code: FV,
-           trafficCode: kV
-         })
-       } catch (fV) {
-         return fV instanceof wV.e && 435 === fV.httpCode && fV.errorMessageForUser === tV.f ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", fV), {
-           ok: !1,
-           reason: "failed"
-         })
+     };
+     const Wi = new class {
+       constructor() {
+         this.host = Ri
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L67-L198` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L29-L30) · [Before (L67-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/283.js#L67-L198)

```diff
-       const lV = function(VV) {
-         if ("object" !== typeof VV || null === VV) return null;
-         const GV = VV;
-         if (!0 === GV.ok) {
-           if ("number" !== typeof GV.gems || "number" !== typeof GV.balance) return null;
-           const VV = {
-             ok: !0,
-             gems: GV.gems,
-             balance: GV.balance
-           };
-           return !0 === GV.alreadyRedeemed ? {
-             ...VV,
-             alreadyRedeemed: !0
-           } : VV
-         }
-         if (!1 !== GV.ok || "string" !== typeof GV.reason) return null;
- ... (116 more removed lines; see GitHub link above)
+       setHost(ii) {
+         this.host = null !== ii && void 0 !== ii ? ii : Ri
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L200-L298` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L32-L33) · [Before (L200-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/283.js#L200-L298)

```diff
-       const GG = SV && (0, aV.jsx)("div", {
-           className: ("notYetRedeemable" === SV.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
-           children: (0, pV.b)(tV, SV)
-         }),
-         FG = (0, aV.jsx)(eV.c, {
-           disabled: WV,
-           onClick: () => {
-             PV(null), ZV({
-               kind: "enter"
-             })
-           },
-           children: tV("giftCardRedeem:changeCode")
-         });
-       if ("done" === rV.kind) return (0, aV.jsxs)("div", {
-         className: "GiftCardRedeemStep GiftCardRedeemDone",
-         children: [(0, aV.jsx)(IV.c, {
- ... (83 more removed lines; see GitHub link above)
+       supports(ii) {
+         return this.host.tools.has(ii)
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L300-L397` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L35-L36) · [Before (L300-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/283.js#L300-L397)

```diff
-       const kG = null !== bV && bV !== HV,
-         iG = () => {
-           kG && (PV(null), ZV({
-             kind: "confirm"
-           }))
-         };
-       return (0, aV.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         "data-replay-mask-input": !0,
-         children: [(0, aV.jsx)(jV.d, {
-           children: tV("giftCardRedeem:title")
-         }), (0, aV.jsx)(RV.c, {
-           className: "GiftCardRedeemInput",
-           domRef: NV,
-           defaultValue: EV,
-           placeholderText: tV("giftCardRedeem:codePlaceholder"),
- ... (82 more removed lines; see GitHub link above)
+       downloadScene(ii, ui) {
+         return this.host.downloadScene(ii, ui)
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L399-L446` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L38-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/283.js#L38-L50) · [Before (L399-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/283.js#L399-L446)

```diff
-     }
- 
-     function KV(VV) {
-       return "invalid" === VV.reason || "notYetRedeemable" === VV.reason
-     }
-   },
-   39111: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => iV,
-       c: () => kV,
-       f: () => lV,
-       i: () => KV,
-       l: () => fV
-     });
-     const kV = "/index/gift-cards/redeem",
-       iV = "/index/gift-cards/purchased",
- ... (32 more removed lines; see GitHub link above)
+       setAmbientLightIntensity(ii) {
+         return this.host.setAmbientLightIntensity(ii)
+       }
+       capturePhoto(ii, ui, Ui) {
+         return this.host.capturePhoto(ii, ui, Ui)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
+       }
+     };
+     (0, ei.eb)((() => {
+       Wi.setHost(Ri)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [284];
+ export const ids = [283, 284];
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L807` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/284.js#L4-L807)

```diff
-   42711: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => tG
-     });
-     FV(42713);
-     var kV = FV(2152),
-       iV = FV(1565),
-       lV = FV(7336),
-       fV = FV(6141),
-       KV = FV(2043),
-       yV = FV(39359),
-       IV = FV(1649),
-       dV = (FV(5045), FV(76)),
-       XV = FV(1414),
-       MV = FV.n(XV),
-       LV = FV(5056),
- ... (788 more removed lines; see GitHub link above)
+   39140: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L811-L824` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/284.js#L8) · [Before (L811-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/284.js#L811-L824)

```diff
-     var kV = FV(1444);
- 
-     function iV(VV) {
-       let {
-         title: GV
-       } = VV;
-       return (0, kV.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, kV.jsx)("span", {
-           className: "StoreSectionDividerTitle",
-           children: GV
-         })
-       })
-     }
+     const ei = new Set(["chunkBorders"])
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L826-L828` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/284.js#L10-L13) · [Before (L826-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/284.js#L826-L828)

```diff
-   39138: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => yV
+   39134: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       coreDevTools: () => Ri,
+       devTools: () => Wi
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L830-L897` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/284.js#L15) · [Before (L830-L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/284.js#L830-L897)

```diff
-     var kV = FV(5448),
-       iV = FV(1565),
-       lV = FV(5488),
-       fV = FV(1979),
-       KV = FV(1444);
- 
-     function yV(VV) {
-       let {
-         text: GV,
-         shareLabel: FV
-       } = VV;
-       const {
-         t: yV
-       } = (0, iV.D)(), [IV, dV] = (0, lV.j)(), XV = void 0 !== FV && (0, lV.f)();
-       return (0, KV.jsxs)("div", {
-         className: "CopyTextRow",
- ... (52 more removed lines; see GitHub link above)
+     var ei = Ui(1609);
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L899-L926` → after: `L17-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L17-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/284.js#L17-L57) · [Before (L899-L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/284.js#L899-L926)

```diff
-       cancellationWaiver: "1"
-     }
-   },
-   39127: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => iV,
-       f: () => KV,
-       h: () => fV
-     });
-     const kV = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
-       iV = 16,
-       lV = 4;
- 
-     function fV(VV) {
-       const GV = VV.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
-       if (GV.length !== iV) return null;
- ... (12 more removed lines; see GitHub link above)
+       tools: Ui(39140).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
+       }
+     };
+     const Wi = new class {
+       constructor() {
+ ... (25 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   39176: (VV, GV, FV) => {
+   39153: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L6-L8)

```diff
-       d: () => lV,
-       f: () => iV,
-       g: () => kV
+       b: () => Ei
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L10-L79` → after: `L8-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L8-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L8-L50) · [Before (L10-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L10-L79)

```diff
-     const kV = 64,
-       iV = 1e6;
-     class lV {
-       constructor() {
-         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
-       }
-       read(VV, GV) {
-         const FV = VV - this.timedTotal >>> 0,
-           lV = GV - this.usTotal >>> 0,
-           fV = this.primed;
-         return this.timedTotal = VV, this.usTotal = GV, this.primed = !0, !(!fV || FV > kV || lV > FV * iV) && (this.timed = FV, this.us = lV, !0)
-       }
-       reset() {
-         this.primed = !1
-       }
-     }
- ... (54 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(39166),
+       Wi = Ui(22),
+       mi = Ui(1470),
+       li = Ui(4941),
+       Gi = Ui(7500),
+       Ii = Ui(1948),
+       vi = Ui(2975),
+       Si = Ui(1956),
+       Pi = Ui(4469),
+       Di = Ui(1939),
+       Zi = Ui(1590),
+       Xi = Ui(2304),
+       Qi = Ui(2990),
+       zi = Ui(3028),
+       Yi = Ui(1397),
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L82-L259` → after: `L53-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L53-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L53-L64) · [Before (L82-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L82-L259)

```diff
-       reset() {
-         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
-       }
-     }
-     const {
-       windows: gV,
-       target: YV,
-       stepDown: wV,
-       stepUp: oV,
-       noGain: OV,
-       probe: tV,
-       gpuBoundStep: qV
-     } = IV.c, AV = 1e3 / 60 * 1.08, TV = 1e3 / 55, cV = 1e3 / 45, pV = 1e3 / 30 * .92, aV = 1e3 / 30 * 1.08;
-     class BV {
-       constructor() {
-         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
- ... (162 more removed lines; see GitHub link above)
+       try {
+         Ri = await ii(ti.h, {
+           code: Ui,
+           trafficCode: ei
+         })
+       } catch (mi) {
+         return mi instanceof di.d && 435 === mi.httpCode && mi.errorMessageForUser === ti.i ? {
+           ok: !1,
+           reason: "tooFast"
+         } : (console.error("Redeeming a gift card failed:", mi), {
+           ok: !1,
+           reason: "failed"
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L262-L333` → after: `L67-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L67-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L67-L80) · [Before (L262-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L262-L333)

```diff
-       decide(VV, GV, FV, kV) {
-         const {
-           dropping: iV,
-           masked: lV
-         } = FV;
-         128 === this.windows.length && this.windows.shift(), this.windows.push({
-           atMs: kV,
-           step: this.step,
-           fps: Math.round(10 * VV) / 10,
-           windows: GV,
-           masked: lV,
-           dropping: iV
-         });
-         const fV = this.phase;
-         switch (fV.kind) {
-           case "watch": {
- ... (56 more removed lines; see GitHub link above)
+       const Wi = function(ii) {
+         if ("object" !== typeof ii || null === ii) return null;
+         const ui = ii;
+         if (!0 === ui.ok) {
+           if ("number" !== typeof ui.gems || "number" !== typeof ui.balance) return null;
+           const ii = {
+             ok: !0,
+             gems: ui.gems,
+             balance: ui.balance
+           };
+           return !0 === ui.alreadyRedeemed ? {
+             ...ii,
+             alreadyRedeemed: !0
+           } : ii
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L335-L370` → after: `L82-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L82-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L82-L96) · [Before (L335-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L335-L370)

```diff
-       }
-       watch(VV, GV, FV, kV, iV) {
-         const {
-           dropping: lV,
-           masked: fV
-         } = kV, KV = this.climbed;
-         if (null !== KV && !lV && !fV && ++KV.heldWindows >= oV.heldWindows && (this.climbed = null, this.record(iV, VV, "held"), this.hooks.held(this.step)), lV ? this.dropRun.add(VV, GV, kV) : this.dropRun.reset(), "hold" !== FV && (this.cleanRun = "rise" === FV ? this.cleanRun … [truncated]
-         const yV = null !== this.climbed ? oV : wV,
-           IV = this.dropRun;
-         if (IV.windows >= (IV.masked ? yV.maskedWindows : yV.dropWindows)) {
-           const GV = IV.fps(),
-             FV = IV.clean >= wV.dropWindows && GV < this.noGainFps[this.step] * OV.heavierShare,
-             kV = IV.cause(GV);
-           this.dropRun.reset();
-           const lV = this.climbed;
-           if (this.step !== this.causeStep || null !== lV || this.slowReported || (this.slowReported = !0, this.hooks.slow(kV)), null !== lV) this.failUp(this.step, lV.from, VV, iV), this.climbed = lV.below;
- ... (20 more removed lines; see GitHub link above)
+         if (!1 !== ui.ok || "string" !== typeof ui.reason) return null;
+         switch (ui.reason) {
+           case "notYetRedeemable":
+             return "number" === typeof ui.redeemableAt ? {
+               ok: !1,
+               reason: "notYetRedeemable",
+               redeemableAt: ui.redeemableAt
+             } : null;
+           case "rateLimited":
+           case "dailyLimit":
+             return "number" === typeof ui.retryAt ? {
+               ok: !1,
+               reason: ui.reason,
+               retryAt: ui.retryAt
+             } : null
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L372-L531` → after: `L98-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L98-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L98-L112) · [Before (L372-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L372-L531)

```diff
-         const XV = this.step - 1;
-         XV < 0 || iV < this.upUntilMs[XV] || (this.cleanRun >= (this.climbing ? oV.climbWindows : oV.cleanWindows) ? this.tryUp(VV, iV, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= tV.windows && this.baseCount > 0 && iV >= this.probeUntilMs[XV … [truncated]
-       }
-       rungBlock(VV) {
-         let {
-           mainShare: GV,
-           gpuBusy: FV
-         } = VV;
-         return null !== GV && GV >= qV.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === FV ? "gpu_unread" : FV < qV.gpuBusyShare ? "gpu_light" : null : null
-       }
-       tryUp(VV, GV, FV) {
-         const kV = this.probeShare > 0 ? this.baseMedian() : 0;
-         this.phase = {
-           kind: "up",
-           from: this.step,
-           judged: 0,
- ... (144 more removed lines; see GitHub link above)
+         return {
+           ok: !1,
+           reason: qi.has(ui.reason) ? ui.reason : "unavailable"
+         }
+       }(Ri);
+       return null === Wi ? (console.error("Redeeming a gift card got an answer it can't read:", Ri), {
+         ok: !1,
+         reason: "failed"
+       }) : Wi
+     }
+     var ri = Ui(39145),
+       ki = Ui(39163),
+       ji = Ui(1366);
+     const ni = 6e4,
+       Vi = 5e3;
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L534-L537` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L115) · [Before (L534-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L534-L537)

```diff
-       var GV;
-       const FV = Math.floor(VV + 1e-6),
-         kV = null !== (GV = sV[FV]) && void 0 !== GV ? GV : "many";
-       return VV - FV < .001 ? kV : `${kV} plus`
+       return null === (0, Ri.i)(ii) && ii.replace(/[\s-]/g, "").length >= Ri.c
```

#### 9. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L542-L543` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L120-L121) · [Before (L542-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L542-L543)

```diff
-         fps: GV,
-         targetFps: FV
+         initialCode: ui,
+         onSpend: Ui
```

#### 10. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L547-L655` → after: `L124-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L124-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L124-L134) · [Before (L547-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L547-L655)

```diff
-         cleanShare: kV,
-         dropShare: iV
-       } = IV.c.target;
-       return GV >= FV * kV ? "fps at target" : GV < FV * iV ? "fps dropping" : "fps near target"
-     }
- 
-     function bV(VV) {
-       let {
-         dpr: GV,
-         displayScale: FV
-       } = VV;
-       return null === FV ? "display scale none" : Math.abs(GV - FV) < .001 ? "display scale same" : "display scale zoomed"
-     }
- 
-     function hV() {
-       var VV, GV;
- ... (93 more removed lines; see GitHub link above)
+         t: ti
+       } = (0, mi.H)(), Ti = function() {
+         const ii = (0, ri.e)(),
+           [ui, Ui] = (0, ei.useState)(!1);
+         return (0, ei.useEffect)((() => {
+           if (null !== ii) return;
+           const ui = setTimeout((() => {
+             Ui(!0)
+           }), Vi);
+           return () => {
+             clearTimeout(ui)
```

#### 11. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L658-L812` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L159-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L159-L161) · [Before (L658-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L658-L812)

```diff
-       }
-       return qG
-     }
- 
-     function TG() {
-       return AG().share
-     }
- 
-     function cG() {
-       return AG().byUrl ? XG : dG
-     }
- 
-     function pG() {
-       const VV = RV.j.getItem(cG());
-       return "object" !== typeof VV || null === VV || "string" !== typeof VV.gpu ? null : VV
-     }
- ... (139 more removed lines; see GitHub link above)
+       }), [Mi]);
+       const uu = null === ai || void 0 === ai ? void 0 : ai.reason;
+       if ((0, ei.useEffect)((() => {
```

#### 12. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L814-L866` → after: `L163-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L163-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L163-L193) · [Before (L814-L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L814-L866)

```diff
-           null === (VV = wG) || void 0 === VV || VV.stop(), null === (GV = PG) || void 0 === GV || GV.hidden()
-         } catch (FV) {
-           TF(), console.error("The quality steps stopped", FV)
-         }
-       }))
-     }
-     let lF = 0,
-       fF = !0,
-       KF = !0;
- 
-     function yF(VV) {
-       KF && RF(VV)
-     }
- 
-     function IF() {
-       var VV;
- ... (37 more removed lines; see GitHub link above)
+           "enter" === ci.kind && "invalid" === uu && (null === (ii = Bi.current) || void 0 === ii || ii.focus(), null === (ui = Bi.current) || void 0 === ui || ui.select())
+         }), [ci.kind, uu]), "on" !== Ti) return (0, ji.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, ji.jsx)(Zi.c, {
+           children: ti("giftCardRedeem:title")
+         }), null === Ti ? (0, ji.jsx)(Si.e, {}) : (0, ji.jsx)("div", {
+           className: "GiftCardRedeemText",
+           children: ti("offSite" === Ti ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
+         })]
+       });
+       async function Uu() {
+         if (null === Ci || Fi) return;
+         xi(!0), Ai(null);
+         const ii = await
+         function(ii) {
+           return gi(((ii, ui) => (0, Oi.postJsonWithMetricsCookiesAndJsonResponse)(`${si.clientSideServerUrls.indexUrl}${ii}`, ui, {
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L868-L896` → after: `L195-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L195-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L195-L208) · [Before (L868-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L868-L896)

```diff
-         }(VV, iV);
-         null !== GV && tG(GV, {
-           milestone: "desktop_floor_step",
-           value: GV,
-           atMs: performance.now()
-         })
-       };
-       PG = new vV({
-           changed: (VV, GV) => {
-             NG(), jF(GV.why, LF(GV)), lV(GV)
-           },
-           judged: VV => {
-             jF(VV.why, LF(VV), !0), lV(VV)
-           },
-           slow: VV => {
-             let {
- ... (13 more removed lines; see GitHub link above)
+           Ai(ui), (0, ki.f)(ui) && (bi(Ci), oi({
+             kind: "enter"
+           }))
+         }
+       }
+       const eu = ai && (0, ji.jsx)("div", {
+           className: ("notYetRedeemable" === ai.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
+           children: (0, ki.d)(ti, ai)
+         }),
+         Ru = (0, ji.jsx)(Qi.d, {
+           disabled: Fi,
+           onClick: () => {
+             Ai(null), oi({
+               kind: "enter"
```

#### 14. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L899-L912` → after: `L211-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L211-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L211-L245) · [Before (L899-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L899-L912)

```diff
-           held: VV => {
-             var GV;
-             const FV = eG()[VV],
-               kV = {
-                 heldN: FV,
-                 heldAt: Date.now(),
-                 heldTarget: jG()
-               };
-             (null === (GV = pG()) || void 0 === GV ? void 0 : GV.failedUpN) === FV && (kV.failedUpN = void 0), yF(kV)
-           },
-           upFailed: VV => {
-             yF({
-               failedUpN: eG()[VV],
-               failedUpAt: Date.now()
+           children: ti("giftCardRedeem:changeCode")
+         });
+       if ("done" === ci.kind) return (0, ji.jsxs)("div", {
+         className: "GiftCardRedeemStep GiftCardRedeemDone",
+         children: [(0, ji.jsx)(Ii.c, {
+           showSignal: Ji
+         }), ci.alreadyRedeemed ? (0, ji.jsxs)(ji.Fragment, {
+           children: [(0, ji.jsx)(Zi.c, {
+             children: ti("giftCardRedeem:title")
+           }), (0, ji.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: ti("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, ji.jsxs)(ji.Fragment, {
+           children: [(0, ji.jsx)(Zi.c, {
+             children: ti("giftCardRedeem:doneTitle")
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L915-L917` → after: `L248-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L248-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L248-L273) · [Before (L915-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L915-L917)

```diff
-           noGain: VV => {
-             RF({
-               noGain: null === VV ? void 0 : aG(VV)
+           children: ti("giftCardRedeem:another")
+         })]
+       });
+       if ("confirm" === ci.kind && (Ei || !iu)) return (0, ji.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, ji.jsx)(Zi.c, {
+           children: ti("giftCardRedeem:loginTitle")
+         }), Ei ? (0, ji.jsx)(Si.e, {}) : (0, ji.jsxs)(ji.Fragment, {
+           children: [(0, ji.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: ti("giftCardRedeem:loginText")
+           }), (0, ji.jsx)(vi.e, {
+             showProgressUpdateMessage: !1
+           })]
+         }), Ru]
+       });
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L919-L949` → after: `L275-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L275-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L275-L283) · [Before (L919-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L919-L949)

```diff
-           }
-         }, {
-           lowest: vG(FV, lF, kV),
-           startStep: kV,
-           noGain: fF ? BG(GV.noGain) : null,
-           storesNoGain: fF,
-           upWait: SG(GV, FV),
-           probeShare: TG(),
-           fpsCap: (0, XV.h)(),
-           gpuBoundRung: iV,
-           gpuBoundOnly: "floor075_gpu" === (0, MV.j)(),
-           causeStep: YG(lF)
-         }), HG.reset(),
-         function(VV) {
-           const GV = {
-             get step() {
- ... (15 more removed lines; see GitHub link above)
+           }), (0, ji.jsx)("div", {
+             className: "GiftCardRedeemCode",
+             children: (0, Ri.f)(Ci)
+           }), eu, (0, ji.jsx)(Di.j, {
+             className: "GiftCardRedeemPrimary",
+             loading: Fi,
+             padDefaultFocus: !0,
+             onClick: () => {
+               Uu()
```

#### 17. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L951-L964` → after: `L285-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L285-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L285-L298) · [Before (L951-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L951-L964)

```diff
-             log: VV.log,
-             windows: VV.windows
-           };
-           Object.defineProperty(window, "__qualitySteps", {
-             value: GV,
-             configurable: !0
-           })
-         }(PG), NG()
-     }
- 
-     function dF() {
-       if (null !== PG && jG() !== lF) {
-         const VV = MF();
-         uG = null, IF(), jF("target", VV)
+             children: ti("giftCardRedeem:redeem")
+           }), (0, ji.jsxs)("div", {
+             className: "GiftCardRedeemLinks",
+             children: [Ru, !(0, Wi.e)(fi) && (0, ji.jsx)(Qi.d, {
+               disabled: Fi,
+               onClick: () => {
+                 (0, Gi.f)(qi.whamm)
+               },
+               children: ti("giftCardRedeem:switchAccount", {
+                 name: ii
+               })
+             })]
+           })]
+         })
```

#### 18. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L967-L1073` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L336-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L336-L343) · [Before (L967-L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L967-L1073)

```diff
-     const XF = new class {
-       constructor(VV, GV) {
-         this.send = VV, this.read = GV, this.last = null
-       }
-       start() {
-         this.guarded((() => {
-           this.last = this.read()
-         }))
-       }
-       lastAuto() {
-         return null === this.last ? null : this.last.auto
-       }
-       note(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const kV = this.last;
-         null !== kV && this.guarded((() => {
- ... (91 more removed lines; see GitHub link above)
+   },
+   39145: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Wi,
+       g: () => mi
+     });
+     var ei = Ui(121),
+       Ri = Ui(4439);
```

#### 19. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1076-L1080` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L346-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L346-L348) · [Before (L1076-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L1076-L1080)

```diff
-       var VV, GV, FV, kV, iV;
-       return {
-         fps: null !== (VV = null === (GV = PG) || void 0 === GV || null === (FV = GV.windows.at(-1)) || void 0 === FV ? void 0 : FV.fps) && void 0 !== VV ? VV : null,
-         targetFps: null !== (kV = null === (iV = PG) || void 0 === iV ? void 0 : iV.lastTarget()) && void 0 !== kV ? kV : null
-       }
+       const ii = ei.featureFlags.isOwnTopLevelSite,
+         ui = Ri.c.useAnswer(ii);
+       return ii ? null === ui ? null : ui ? "on" : "off" : "offSite"
```

#### 20. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1083-L1093` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L351-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L351-L352) · [Before (L1083-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L1083-L1093)

```diff
-     function LF(VV) {
-       const GV = {
-         fps: "left" === VV.why ? null : VV.fps,
-         targetFps: VV.targetFps
-       };
-       return void 0 !== VV.evidence && (GV.evidence = VV.evidence), GV
-     }
- 
-     function jF(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       null !== PG && jG() !== lF || XF.note(VV, GV, FV)
+     function mi() {
+       return "on" === Wi()
```

#### 21. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1097-L1100` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L364-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L364-L366) · [Before (L1097-L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L1097-L1100)

```diff
-       RV.j.setItem(cG(), {
-         ...pG(),
-         ...VV,
-         gpu: xG
+       return new Date(ii).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
```

#### 22. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1108-L1126` → after: `L370-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L370-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L370-L374) · [Before (L1108-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L1108-L1126)

```diff
-     function oF() {
-       eF++
-     }
- 
-     function OF(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (dF(), null === PG) return;
-       VV - YF >= 1e3 && (wF = eF - gF > IV.c.sceneChange.meshesPerSecond, gF = eF, YF = VV);
-       const iV = JG(),
-         lV = XF.lastAuto();
-       var KV;
-       if (null !== lV && iV !== lV && jF("chosen", MF()), kG.b.isHeld() || FG.e.isHeld()) return null === (KV = wG) || void 0 === KV || KV.stop(), void PG.paused(VV);
-       const yV = FV && !document.hidden;
-       null !== wG && (yV ? wG.frame(VV, GV, iV && PG.currentStep() === oG) : wG.stop()), PG.frame(VV, GV, yV && iV, wF || kV > 0 || (0, fV.n)())
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     function Wi(ii) {
+       const ui = new Date(ii);
+       return ui.toDateString() === (new Date).toDateString() ? ui.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Ri(ii)
```

#### 23. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1130-L1131` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L378-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L378-L398) · [Before (L1130-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L1130-L1131)

```diff
-       var FV;
-       VV >= 0 && (null === (FV = PG) || void 0 === FV || FV.mainWork(VV, GV))
+       switch (ui.reason) {
+         case "notYetRedeemable":
+           return ii("giftCardRedeem:notYetRedeemable", {
+             time: Ri(ui.redeemableAt)
+           });
+         case "verifyHuman":
+           return ii("accountRecovery:verifyHuman");
+         case "tooFast":
+           return ii(ei.i);
+         case "rateLimited":
+         case "dailyLimit":
+           return ii(`giftCardRedeem:${ui.reason}`, {
+             time: Wi(ui.retryAt)
+           });
+         case "invalid":
+         case "loginRequired":
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1134-L1135` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L401-L402) · [Before (L1134-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L1134-L1135)

```diff
-     function AF(VV, GV) {
-       HG.read(VV, GV) && null !== PG && PG.gpuFrames(HG.timed, HG.us)
+     function li(ii) {
+       return "invalid" === ii.reason || "notYetRedeemable" === ii.reason
```

#### 25. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1138-L1150` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L417-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L417-L418) · [Before (L1138-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L1138-L1150)

```diff
-     function TF() {
-       if (nG) return;
-       nG = !0;
-       const VV = MF();
-       null !== PG && (PG = null, fF && RF({
-         noGain: void 0
-       }));
-       try {
-         NG()
-       } catch (GV) {
-         console.error("The quality steps' resize to the player's n failed", GV)
-       }
-       jF("stopped", VV)
+     function mi(ii) {
+       return "notRequired" !== (null === ii || void 0 === ii ? void 0 : ii.cancellationWaiver)
```

#### 26. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1152-L1155` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L420-L421) · [Before (L1152-L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L1152-L1155)

```diff
- 
-     function cF() {
-       var VV;
-       null === (VV = PG) || void 0 === VV || VV.resized(performance.now())
+     const li = {
+       cancellationWaiver: "1"
```

#### 27. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1158` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L424) · [Before (L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L1158)

```diff
-   39179: (VV, GV, FV) => {
+   39166: (ii, ui, Ui) => {
```

#### 28. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1160` → after: `L426-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L426-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L426-L428) · [Before (L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L1160)

```diff
-       e: () => lV
+       c: () => Ri,
+       f: () => li,
+       i: () => mi
```

#### 29. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1162-L1163` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L430-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L430-L432) · [Before (L1162-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L1162-L1163)

```diff
-     var kV = FV(116),
-       iV = FV(829);
+     const ei = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       Ri = 16,
+       Wi = 4;
```

#### 30. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1165-L1187` → after: `L434-L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L434-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/285.js#L434-L445) · [Before (L1165-L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/285.js#L1165-L1187)

```diff
-     function lV(VV, GV, FV) {
-       if ("webgpu" === VV) return FV ? ((0, kV.seedGpuVendor)(FV), {
-         vendor: FV,
-         renderer: ""
-       }) : null;
-       try {
-         const FV = function(VV, GV) {
-           if ("transferControlToOffscreen" in GV) return "webgl" === VV ? GV.getContext("webgl2") : GV.getContext("webgl");
-           return GV.getContext("webgl2")
-         }(VV, GV);
-         "webgl" === VV && FV && (0, iV.F)(FV);
-         const lV = null === FV || void 0 === FV ? void 0 : FV.getExtension("WEBGL_debug_renderer_info");
-         if (FV && lV) {
-           const VV = String(FV.getParameter(lV.UNMASKED_VENDOR_WEBGL)),
-             GV = String(FV.getParameter(lV.UNMASKED_RENDERER_WEBGL));
-           return (0, kV.seedGpuVendor)(VV), (0, iV.L)(VV, GV), {
- ... (7 more removed lines; see GitHub link above)
+     function mi(ii) {
+       const ui = ii.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (ui.length !== Ri) return null;
+       for (const Ui of ui)
+         if (!ei.includes(Ui)) return null;
+       return ui
+     }
+ 
+     function li(ii) {
+       const ui = [];
+       for (let Ui = 0; Ui < ii.length; Ui += Wi) ui.push(ii.slice(Ui, Ui + Wi));
+       return ui.join("-")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L54` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L4-L6) · [Before (L4-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/286.js#L4-L54)

```diff
-   41656: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV,
-       i: () => iV
-     });
-     const kV = "renderer",
-       iV = "bloxdRenderer"
-   },
-   41648: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => jF,
-       d: () => eG,
-       e: () => KG,
-       f: () => YF,
-       h: () => AG,
-       k: () => EG,
- ... (35 more removed lines; see GitHub link above)
+   42706: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => hu
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L56-L337` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L8-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L8-L27) · [Before (L56-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/286.js#L56-L337)

```diff
-     var kV = FV(846),
-       iV = FV(481),
-       lV = FV(983),
-       fV = FV(989),
-       KV = FV(21),
-       yV = FV(1754),
-       IV = FV(1708),
-       dV = FV(6986),
-       XV = FV(41656),
-       MV = FV(5834),
-       LV = FV(116),
-       jV = FV(838),
-       RV = FV(862),
-       eV = FV(1042),
-       gV = FV(36),
-       YV = FV(1035),
- ... (266 more removed lines; see GitHub link above)
+     Ui(42712);
+     var ei = Ui(2128),
+       Ri = Ui(1470),
+       Wi = Ui(5476),
+       mi = Ui(6462),
+       li = Ui(7566),
+       Gi = Ui(2013),
+       Ii = Ui(39401),
+       vi = Ui(1557),
+       Si = (Ui(5283), Ui(80)),
+       Pi = Ui(1320),
+       Di = Ui.n(Pi),
+       Zi = Ui(5294),
+       Xi = Ui(5312),
+       Qi = Ui(1939),
+       zi = Ui(7103),
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L340-L355` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L30-L37) · [Before (L340-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/286.js#L340-L355)

```diff
-       return VV.includes("Web page caused context loss and was blocked")
-     }
- 
-     function lG() {
-       const VV = document.createElement("canvas");
-       let GV = "";
-       VV.addEventListener("webglcontextcreationerror", (VV => {
-         GV = VV.statusMessage
-       }));
-       try {
-         var FV, kV;
-         null === (FV = VV.getContext("webgl")) || void 0 === FV || null === (kV = FV.getExtension("WEBGL_lose_context")) || void 0 === kV || kV.loseContext()
-       } catch (iV) {
-         return String(iV)
-       }
-       return GV
+       let {
+         close: ui,
+         children: Ui
+       } = ii;
+       return (0, di.createPortal)((0, Oi.jsx)(si.c, {
+         close: ui,
+         body: Ui
+       }), document.body)
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L359-L362` → after: `L41-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L41-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L41-L68) · [Before (L359-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/286.js#L359-L362)

```diff
-       let GV;
-       try {
-         GV = VV.getContext("webgl", {
-           powerPreference: cV.d
+       let {
+         title: ui,
+         close: Ui,
+         onContinue: ei
+       } = ii;
+       const {
+         t: Wi
+       } = (0, Ri.H)(), [mi, li] = (0, Si.useState)(!1);
+       return (0, Oi.jsx)(ti, {
+         close: Ui,
+         children: (0, Oi.jsxs)("div", {
+           className: "GiftCardCheckoutStep",
+           children: [(0, Oi.jsx)(Yi.c, {
+             children: ui
+           }), (0, Oi.jsxs)("label", {
+             className: "GiftCardConsent",
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L364-L421` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L70) · [Before (L364-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/286.js#L364-L421)

```diff
-       } catch {
-         GV = null
-       }
-       if (null === GV) return null;
-       let FV = null;
-       try {
-         const VV = GV.getParameter(GV.MAX_TEXTURE_SIZE);
-         FV = "number" === typeof VV && VV > 0 ? VV : null
-       } catch {
-         FV = null
-       }
-       try {
-         var kV;
-         null === (kV = GV.getExtension("WEBGL_lose_context")) || void 0 === kV || kV.loseContext()
-       } catch {}
-       return FV
- ... (42 more removed lines; see GitHub link above)
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L425-L433` → after: `L82-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L82-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L82-L119) · [Before (L425-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/286.js#L425-L433)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       return BG((() => {
-         var FV, kV, iV, KV;
-         const yV = null !== (FV = null === (kV = VV.info) || void 0 === kV ? void 0 : kV.vendor) && void 0 !== FV ? FV : "";
-         return "windows" === (0, LV.getOperatingSystem)() && "" !== yV && "intel" !== (0, LV.normaliseGpuVendor)(yV) ? null : ((0, LV.seedGpuVendor)(yV), (0, tV.g)() ? "webgl_default" : OG((0, lV.g)(), function(VV, GV, FV) {
-           let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-           return FV !== IG || "" !== VV && !(0, fV.r)(VV, IG) ? kV && null !== FV && (0, fV.r)(VV, FV) ? FV : (0, fV.k)(VV, GV) : IG
-         }(yV, null !== (iV = null === (KV = VV.info) || void 0 === KV ? void 0 : KV.architecture) && void 0 !== iV ? iV : "", (0, fV.s)(), GV), RV.siteUsed))
-       }))
+       let {
+         card: ui,
+         to: Ui,
+         from: ei,
+         message: Wi
+       } = ii;
+       const {
+         t: mi
+       } = (0, Ri.H)();
+       return (0, Oi.jsxs)("div", {
+         className: "GiftCardPrintCard",
+         children: [(0, Oi.jsx)("div", {
+           className: "GiftCardPrintCardBrand",
+           children: "bloxd.io"
+         }), "" !== Ui && (0, Oi.jsx)("div", {
+           children: mi("giftCard:printCardTo", {
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L459-L642` → after: `L124-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L124-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/286.js#L124-L136) · [Before (L459-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/286.js#L459-L642)

```diff
-       return {
-         gpu: null !== (VV = navigator.gpu) && void 0 !== VV ? VV : null,
-         webgl2: uV.i,
-         webgl1: () => function(VV) {
-           let GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BV.c;
-           try {
-             GV = VV.getContext("webgl")
-           } catch {
-             GV = null
-           }
-           if (null === GV) return [FG];
-           const kV = [];
-           try {
-             for (const iV of FV.extensions) null === GV.getExtension(iV) && kV.push(iV);
-             for (const [iV, lV] of Object.entries(FV.limits)) {
-               const VV = GV[iV],
- ... (168 more removed lines; see GitHub link above)
+       let {
+         cards: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, Ri.H)(), [Wi, mi] = (0, Si.useState)(Ui[0].code), [li, Gi] = (0, Si.useState)(""), [Ii, vi] = (0, Si.useState)(""), [Pi, Di] = (0, Si.useState)(""), Zi = null !== (ui = Ui.find((ii => ii.code === Wi))) && void 0 !== ui ? ui : Ui[0];
+       (0, ji.d)(Hi, !0);
+       const Xi = ii => `${ei("giftCard:codeGems",{gems:ii.gems.toLocaleString()})} \xb7 ${(0,qi.f)(ii.code)}`,
+         zi = {
+           card: Zi,
+           to: li,
+           from: Ii,
+           message: Pi
```
