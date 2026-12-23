# Changed — Bundle Modifications Report (Part 121 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `121 / 199` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 120](part-120.md) · [Part 122 →](part-122.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 14. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L706-L707` → after: `L209-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L209-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L209-L248) · [Before (L706-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L706-L707)

```diff
-       aliasFailurePending() {
-         return null !== this.aliasFailedAt
+       const OV = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         tV = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         qV = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         AV = /`([^`\n]+)`/g,
+         TV = 1e3;
+ 
+       function cV(VV, GV) {
+         if (null === GV || void 0 === GV || VV.length > TV || !VV.includes("api.")) return null;
+         const FV = new Set([...VV.matchAll(iV.h)].map((VV => {
+           let [GV] = VV;
+           return GV
+ ... (24 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L709-L710` → after: `L250-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L250-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L250-L278) · [Before (L709-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L709-L710)

```diff
-       hasAutoRetry() {
-         return this.autoRetriesLeft > 0
+       const pV = 4,
+         aV = 2,
+         BV = 50;
+ 
+       function mV(VV) {
+         var GV, FV;
+         if (null === VV || void 0 === VV) return null;
+         const kV = (null !== (GV = VV.calls) && void 0 !== GV ? GV : []).flatMap((VV => {
+             let {
+               name: GV,
+               strings: FV,
+               where: kV
+             } = VV;
+             return "onPlayerJoin" !== (0, iV.i)(kV) || void 0 === FV[0] ? [] : "giveItem" === GV ? [FV[0]] : "applyEffect" === GV ? [`the ${FV[0]} effect`] : []
+           })),
+           lV = (null !== (FV = VV.messages) && void 0 !== FV ? FV : []).filter((VV => {
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L712-L713` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L280-L283) · [Before (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L712-L713)

```diff
-       takeAutoRetry() {
-         return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
+ 
+       function DV(VV) {
+         var GV;
+         return VV.length <= 1 ? null !== (GV = VV[0]) && void 0 !== GV ? GV : "" : `${VV.slice(0,-1).join(", ")} and ${VV[VV.length-1]}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L715-L717` → after: `L285-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L285-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L285-L288) · [Before (L715-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L715-L717)

```diff
-       async waitToRetry(kk) {
-         const mk = 1e3 + 2e3 * this.deps.random();
-         return await this.deps.sleep(mk, kk).then((() => !0), (() => !1))
+       const CV = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+       function UV(VV) {
+         return new Set(VV.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((VV => "" === VV || CV.has(VV) ? [] : /^(?:minutes?|mins?)$/.test(VV) ? ["min"] : /^(?:seconds?|secs?)$/.test(VV) ? ["sec"] : [VV.length > 3 && VV … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L719-L720` → after: `L290-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L290-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L290-L295) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L719-L720)

```diff
-       afterAutoRetryJoined(kk) {
-         this.deps.enabled && this.deps.Ej("game_server_route", "cf_retry_joined", kk)
+ 
+       function JV(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const kV = UV(VV),
+           iV = UV(GV);
+         return kV.size >= 2 && kV.size >= FV * iV.size && [...kV].every((VV => iV.has(VV)))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L722-L728` → after: `L297-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L297-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L297-L300) · [Before (L722-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L722-L728)

```diff
-       afterAutoRetryFailed(kk) {
-         if (!this.deps.enabled) return;
-         if (null === kk) return void this.deps.Ej("game_server_route", "cf_retry_failed:matchmake", 0);
-         const {
-           joinFailure: mk
-         } = kk;
-         void 0 === mk ? this.deps.Ej("game_server_route", "cf_retry_failed:other", 0) : "refused" === mk.at ? this.deps.Ej("game_server_route", "cf_retry_failed:refused", mk.code) : this.deps.Ej("game_server_route", `cf_retry_failed:${mk.at}`, mk.code)
+ 
+       function EV(VV) {
+         var GV, FV;
+         return void 0 === VV ? null : null !== (GV = null === (FV = /\bapi\.(\w+)/.exec(VV)) || void 0 === FV ? void 0 : FV[1]) && void 0 !== GV ? GV : null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L730-L733` → after: `L302-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L302-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L302-L379) · [Before (L730-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L730-L733)

```diff
-       afterMatchmade(kk) {
-         if (!this.deps.enabled || null === this.aliasFailedAt) return;
-         const mk = (0, Qk.m)(new URL(kk).hostname);
-         this.deps.Ej("game_server_route", mk ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+       const uV = .7,
+         rV = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+         ZV = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+       function WV(VV, GV, FV, fV, dV) {
+         var XV, LV;
+         if (null === VV || null === GV || null === dV || void 0 === dV || VV.length > kV.r) return null;
+         const jV = (null !== (XV = dV.messages) && void 0 !== XV ? XV : []).filter((VV => !VV.text.includes("\u2026"))),
+           RV = vV(dV.constants),
+           eV = [];
+         for (const kV of VV.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+           const GV = kV[1],
+             FV = Object.hasOwn(lV, GV) ? lV[GV] : void 0,
+             iV = void 0 === FV ? null : yV(VV, kV.index + kV[0].length),
+             fV = null === iV || void 0 === FV ? null : IV(iV[FV], RV);
+           null !== fV && eV.push({
+ ... (62 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L735-L740` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L381-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L381-L393) · [Before (L735-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L735-L740)

```diff
-       async checkStalledJoin(kk, mk, Gk) {
-         const Qk = new URL(kk).hostname;
-         if (!this.deps.enabled || !this.checksJoinsTo(Qk) || !await this.deps.seatLegs.whenSlow(mk)) return null;
-         const hk = this.deps.seatLegs.answered,
-           ck = await this.check(Qk);
-         return Gk() ? this.settle(ck) ? "blocked" : "reported" : "blocked" !== ck.outcome || mk.aborted || this.deps.seatLegs.answered !== hk ? null : (this.settle(ck), "blocked")
+ 
+       function vV(VV) {
+         return new Map(VV.flatMap((VV => {
+           var GV;
+           let {
+             name: FV,
+             value: kV
+           } = VV;
+           const iV = null === (GV = /^(["'`])(.*)\1$/.exec(kV)) || void 0 === GV ? void 0 : GV[2];
+           return void 0 === iV ? [] : [
+             [FV, iV]
+           ]
+         })))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L742-L743` → after: `L395-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L395-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L395-L408) · [Before (L742-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L742-L743)

```diff
-       afterAliasJoinLeft(kk) {
-         this.deps.enabled && this.deps.Ej("game_server_route", "cf_join_left", kk)
+     },
+     9626: (VV, GV, FV) => {
+       FV.d(GV, {
+         d: () => iV,
+         h: () => kV,
+         i: () => lV,
+         k: () => fV,
+         n: () => KV
+       });
+       const kV = /\b(?:on[A-Z]\w*|tick)\b/g,
+         iV = /tick|loop|update/i;
+ 
+       function lV(VV) {
+         return VV.split(" > ")[0].trim()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L745-L755` → after: `L410-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L410-L412) · [Before (L745-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L745-L755)

```diff
-       afterJoined(kk) {
-         if (!this.deps.enabled) return;
-         this.aliasFailedAt = null;
-         const mk = new URL(kk).hostname,
-           Gk = (0, Qk.m)(mk);
-         if (Gk) this.deps.Ej("game_server_route", "cf_join", 0);
-         else if (!(0, Qk.n)(mk) || this.deps.random() >= .01) return;
-         const hk = Gk ? (0, Qk.k)(mk) : mk;
-         this.deps.delay(2e4).then((async () => {
-           await this.reportRtt(hk, "direct", "direct_failed"), await this.reportRtt((0, Qk.g)(hk), "cf", "cf_failed")
-         }))
+ 
+       function fV(VV) {
+         return VV.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((VV => VV.split(">").map((VV => VV.trim()))))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L757` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L414-L415) · [Before (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L757)

```diff
-       async afterAliasJoinFailed(kk, mk, Gk) {
+ 
+       function KV(VV) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L759-L766` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L417-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L417-L423) · [Before (L759-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L759-L766)

```diff
-         let {
-           gameServerUnreachable: hk,
-           joinFailure: ck
-         } = mk;
-         return void 0 === ck ? null : "refused" === ck.at ? (this.deps.Ej("game_server_route", "cf_join_refused", ck.code), null) : (this.deps.Ej("game_server_route", `cf_join_failed:${ck.at}`, ck.code), null !== Gk && this.deps.Ej("game_server_route", "cf_failed_since_route", Gk … [truncated]
-           route: "direct",
-           until: this.deps.now() + 36e5
-         }), null))
+         const FV = VV.trim(),
+           kV = null === (GV = /^\((.*)\)$/.exec(FV)) || void 0 === GV ? void 0 : GV[1];
+         if (void 0 === kV) return FV;
+         let iV = 0;
+         for (const lV of kV)
+           if (iV += "(" === lV ? 1 : ")" === lV ? -1 : 0, iV < 0) return FV;
+         return kV.trim()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L768-L769` → after: `L425-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L425-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L425-L442) · [Before (L768-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L768-L769)

```diff
-       checksJoinsTo(kk) {
-         return (0, Qk.n)(kk) && "direct" !== this.heldRoute()
+     },
+     9611: (VV, GV, FV) => {
+       FV.d(GV, {
+         c: () => TV,
+         e: () => cV
+       });
+       var kV = FV(9577),
+         iV = FV(7954);
+       const lV = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
+         fV = /(<=|>=|<|>)\s*$/,
+         KV = /^\s*(<=|>=|<|>)(?![<>=])/,
+         yV = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
+         IV = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
+         dV = 50,
+         XV = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L771-L779` → after: `L444-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L444-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L444-L463) · [Before (L771-L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L771-L779)

```diff
-       settle(kk) {
-         let {
-           outcome: mk,
-           cfMs: Gk
-         } = kk;
-         return this.deps.Ej("game_server_route", mk, Gk), "blocked" === mk && (this.store({
-           route: "cloudflare",
-           until: this.deps.now() + 1728e5
-         }), !0)
+ 
+       function LV(VV, GV, FV) {
+         let kV = 0,
+           iV = GV;
+         for (; iV >= 0 && iV < VV.length; iV += FV) {
+           const GV = VV[iV],
+             lV = 1 === FV ? ")]}" : "([{";
+           if ((1 === FV ? "([{" : ")]}").includes(GV)) kV++;
+           else if (lV.includes(GV)) {
+             if (0 === kV) break;
+             kV--
+           } else if (0 === kV) {
+             const kV = 1 === FV ? VV.slice(iV, iV + 2) : VV.slice(iV - 1, iV + 1),
+               lV = ">" === GV && "=" === VV[iV - 1];
+             if ("&&" === kV || "||" === kV || "?:,;".includes(GV) || "=" === GV && "<=" !== kV && ">=" !== kV || lV) break;
+             if ("!" === GV && -1 === FV && "=" !== VV[iV + 1]) return null
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L781-L785` → after: `L465-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L465-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L465-L505) · [Before (L781-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L781-L785)

```diff
-       async check(kk) {
-         const mk = this.probeHost((0, Qk.g)(kk));
-         if ("none" !== (await this.probeHost(kk)).answer) return {
-           outcome: "direct_reachable",
-           cfMs: 0
+       const jV = {
+           bigger: "bigger = lasts longer",
+           smaller: "smaller = ends sooner"
+         },
+         RV = {
+           bigger: "bigger = waits longer",
+           smaller: "smaller = waits less"
+         },
+         eV = {
+           bigger: "bigger = happens more often",
+           smaller: "smaller = happens less often"
+         },
+         gV = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+       function YV(VV) {
+         return VV.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+ ... (25 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L787-L796` → after: `L507-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L507-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L507-L530) · [Before (L787-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L787-L796)

```diff
-         const {
-           answer: Gk,
-           ms: hk
-         } = await mk;
-         return "ours" !== Gk && "ipv6Refused" !== Gk ? {
-           outcome: "cf_unreachable",
-           cfMs: 0
-         } : "none" !== (await this.probeHost(kk)).answer ? {
-           outcome: "direct_reachable",
-           cfMs: hk
+         const KV = `a bigger ${VV} makes \`${GV}\` true ${FV?"more":"less"} often`,
+           yV = function(VV, GV, FV, kV) {
+             var iV, lV;
+             if (null === GV || ! function(VV) {
+                 const GV = YV(VV);
+                 return GV.includes("void") || GV.includes("height") || "y" === GV.at(-1) && GV.some((VV => tV.test(VV)))
+               }(VV) || !OV.test(GV)) return null;
+             const [fV, KV] = kV ? ["sooner", "later"] : ["later", "sooner"], yV = null !== FV && /^-?\d+(?:\.\d+)?$/.test(FV.trim()) ? Number(FV) : null, IV = null !== (iV = null === FV || void 0 === FV || null === (lV = FV.trim().split(".")[1]) || void 0 === lV ? void 0 : lV.len … [truncated]
+             return {
+               bigger: `higher = players are caught ${fV}`,
+               smaller: `lower = players are caught ${KV}`,
+               example: XV
+             }
+           }(VV, iV, lV, FV !== fV);
+         var IV;
+         return null === yV ? FV && null !== iV && gV.test(iV) ? {
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L798-L799` → after: `L532-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L532-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L532-L534) · [Before (L798-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L798-L799)

```diff
-           outcome: "ipv6Refused" === Gk ? "blocked_ipv6" : "blocked",
-           cfMs: hk
+           hint: `${KV}: ${yV.bigger}${yV.example}`,
+           bigger: yV.bigger,
+           smaller: yV.smaller
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L802-L807` → after: `L537-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L537-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L537-L569) · [Before (L802-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L802-L807)

```diff
-       async reportRtt(kk, mk, Gk) {
-         const Qk = "ours" === (await this.probeHost(kk)).answer ? await this.probeHost(kk) : null;
-         "ours" === (null === Qk || void 0 === Qk ? void 0 : Qk.answer) ? this.deps.Ej("game_server_rtt", mk, Qk.ms): this.deps.Ej("game_server_rtt", Gk, 0)
-       }
-       probeHost(kk) {
-         return this.deps.probe(`https://${kk}/version`, 8e3)
+ 
+       function AV(VV, GV) {
+         const FV = (0, kV.f)(VV);
+         if (function(VV, GV) {
+             const FV = new RegExp(`^\\s*${(0,kV.f)(VV)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...GV.matchAll(/\bsetTimeout\s*\(/g)].some((VV => {
+               const kV = function(VV, GV) {
+                 let FV = 0,
+                   kV = null,
+                   iV = -1;
+                 for (let lV = GV; lV < VV.length; lV++) {
+                   const GV = VV[lV];
+                   if (null !== kV) "\\" === GV ? lV++ : GV === kV && (kV = null);
+                   else if ('"' === GV || "'" === GV || "`" === GV) kV = GV;
+                   else if ("([{".includes(GV)) FV++;
+                   else if (")]}".includes(GV)) {
+ ... (17 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L809-L818` → after: `L571-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L571-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L571-L594) · [Before (L809-L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L809-L818)

```diff
-       stored() {
-         return function(kk) {
-           if ("object" !== typeof kk || null === kk) return null;
-           const {
-             route: mk,
-             until: Gk
-           } = kk;
-           return "cloudflare" !== mk && "direct" !== mk || "number" !== typeof Gk ? null : {
-             route: mk,
-             until: Gk
+ 
+       function TV(VV, GV) {
+         var FV;
+         return null !== (FV = function(VV, GV, FV) {
+           const lV = `${(0,kV.f)(VV)}(?![\\w$])`,
+             dV = VV => (0, iV.d)(VV, new RegExp(lV), iV.k).length > 0;
+           for (const kV of (0, iV.d)(GV, new RegExp(lV, "g"), iV.k)) {
+             const lV = GV.slice(0, kV.index),
+               jV = GV.slice(kV.index + VV.length),
+               RV = (0, iV.d)(lV, fV, (0, iV.i)("<>=!"))[0];
+             if (void 0 !== RV && yV.test(jV)) {
+               const kV = RV[1],
+                 iV = LV(GV, lV.length - RV[0].length - 1, -1);
+               if (null !== iV && !dV(iV)) {
+                 const GV = kV.startsWith(">") && MV(VV) && XV.test(iV);
+                 return qV(VV, `${iV} ${kV} ${VV}`, kV.startsWith("<"), GV, iV, FV, oV.test(jV))
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L820` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L596-L597) · [Before (L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L820)

```diff
-         }(this.deps.storage.getItem(jk))
+           return null
+         }(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== FV ? FV : AV(VV, GV)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L822-L827` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L599-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L599-L602) · [Before (L822-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L822-L827)

```diff
-       heldRoute() {
-         const kk = this.stored();
-         return null !== kk && kk.until > this.deps.now() ? kk.route : null
-       }
-       store(kk) {
-         this.deps.storage.setItem(jk, kk)
+ 
+       function cV(VV, GV) {
+         var FV, kV;
+         return null !== (FV = null === (kV = TV(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === kV ? void 0 : kV.hint) && void 0 !== FV ? FV : null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L829-L844` → after: `L604-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L604-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L604-L630) · [Before (L829-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L829-L844)

```diff
-     }({
-       storage: hk.j,
-       probe: async function(kk, mk) {
-         const Gk = performance.now(),
-           Qk = await (0, xk.s)(kk, {
-             cache: "no-store"
-           }, mk, (async kk => {
-             const mk = Math.round(performance.now() - Gk);
-             return {
-               answer: await Mk(kk),
-               ms: mk
-             }
-           }));
-         return null !== Qk && void 0 !== Qk ? Qk : {
-           answer: "none",
-           ms: 0
+     },
+     9607: (VV, GV, FV) => {
+         FV.d(GV, {
+           B: () => JV,
+           F: () => RV,
+           I: () => eV,
+           J: () => PV,
+           K: () => YV,
+           c: () => jV,
+           f: () => dV,
+           j: () => vV,
+           m: () => uV,
+           o: () => yV,
+           q: () => BV,
+           u: () => DV,
+           w: () => tV,
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L846-L991` → after: `L632-L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L632-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L632-L677) · [Before (L846-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L846-L991)

```diff
-       },
-       Ej: dk.M,
-       enabled: !(0, ck.isDiscordClient)(),
-       now: Date.now,
-       random: Math.random,
-       delay: kk => new Promise((mk => {
-         setTimeout(mk, kk)
-       })),
-       sleep: Hk.e,
-       seatLegs: Jk.i
-     })
-   },
-   42077: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Mk,
-       h: () => Zk,
- ... (130 more removed lines; see GitHub link above)
+ 
+         function IV(VV, GV) {
+           const FV = VV.charCodeAt(GV - 1);
+           return VV.slice(0, FV >= 55296 && FV <= 56319 ? GV - 1 : GV)
+         }
+ 
+         function dV(VV, GV) {
+           return VV.length <= GV ? VV : `${IV(VV,Math.max(0,GV-1))}\u2026`
+         }
+         const XV = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
+           MV = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
+           LV = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;
+ 
+         function jV(VV) {
+           var GV, FV, kV, iV;
+           const lV = yV(VV, 1 / 0);
+ ... (30 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L993-L1068` → after: `L679-L1193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L679-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L679-L1193) · [Before (L993-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/167.js#L993-L1068)

```diff
-           ...null !== ak && {
-             review: ak
-           }
-         };
-       return null !== uk && (0, dk.rc)(uk) ? (wk.lobbyName = (0, Qk.i)(uk, (0, Qk.r)(mk), Gk), {
-         roomName: `classic_${Zk.f}`,
-         joinOptions: wk
-       }) : {
-         roomName: mk,
-         joinOptions: wk
-       }
-     }
-   },
-   42107: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => hk
- ... (60 more removed lines; see GitHub link above)
+           oV = .15,
+           OV = 100,
+           tV = "Messages my game sends";
+ 
+         function qV(VV) {
+           return VV.map((VV => {
+                 let {
+                   text: GV,
+                   where: FV,
+                   line: kV
+                 } = VV;
+                 return void 0 === kV ? `- ${FV}: ${JSON.stringify(dV(GV,OV))}` : `- ${FV}, current line ${iV=kV,iV.includes("`")?`\`\` ${iV} \`\``: `\`${iV}\``
+               }
+               `;var iV}))}const AV=/[<>*/%+]|-\s*[\w(]|[!=]==?/,TV=.2;function cV(VV){return VV>=1e3?Math.round(VV/100)/10+"k":String(VV)}function pV(VV,GV){return VV.length>GV?`
+               $ {
+                 IV(VV, GV - 2)
+ ... (499 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/168.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/168.js#L4)

```diff
-   9605: (kk, mk, Gk) => {
+   9598: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/168.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/168.js#L6-L8)

```diff
-       d: () => xk,
-       e: () => hk,
-       i: () => ck
+       c: () => kV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L173-L174` → after: `L9-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L9-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/168.js#L9-L48) · [Before (L173-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/168.js#L173-L174)

```diff
-         targetBytes: xk,
-         leastBytes: Jk
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L176-L416` → after: `L50-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L50-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/168.js#L50-L184) · [Before (L176-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/168.js#L176-L416)

```diff
-       Ck = {
-         targetBytes: Hk,
-         leastBytes: Jk
-       };
- 
-     function Rk(kk) {
-       return kk >= hk.d ? qk : Ck
-     }
-     const Pk = 2 * ck;
- 
-     function Lk(kk, mk, Gk) {
-       return kk + mk + Pk > Gk
-     }
-     const ik = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? kk => {
- ... (225 more removed lines; see GitHub link above)
+       lobbyTeamColumns: null,
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       strictLavaBuckets: !1,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+ ... (119 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L104) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L4)

```diff
-   43027: (kk, mk, Gk) => {
+   10505: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => fV,
+       e: () => KV
+     });
+     var kV = FV(116);
+     const iV = "AW-16469618203",
+       lV = !(0, kV.isMobileApp)();
+ 
+     function fV() {
+       lV && window.gtag("config", iV)
+     }
+ 
+     function KV() {
+       lV && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${iV}/ipUBCJKWoJUZEJvcqa09`
+ ... (85 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L6` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L106-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L106-L111) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L6)

```diff
-       getShaderKitDownloads: () => Zk
+       loadCharacterCustomisationUI: () => EG,
+       loadCharacterPreview: () => uG,
+       loadGameAheadOfCode: () => JG,
+       matchmakeAndPlay: () => vG,
+       matchmakeForAhead: () => fG,
+       setUpGame: () => rG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L8-L9` → after: `L113-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L113-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L113-L180) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L8-L9)

```diff
-     var Qk = Gk(9621);
-     const hk = "low high ultra".split(" ");
+     var kV = FV(1614),
+       iV = FV(453),
+       lV = FV(21),
+       fV = FV(7282),
+       KV = FV(42091),
+       yV = FV(1021),
+       IV = FV(2193),
+       dV = FV(5846),
+       XV = FV(5834),
+       MV = FV(42096),
+       LV = FV(5822),
+       jV = FV(5860);
+     var RV = FV(116),
+       eV = FV(36),
+       gV = FV(10419);
+     const YV = "shaderPackListingCheckedAt",
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L12-L13` → after: `L183-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L183-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L183-L344) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L12-L13)

```diff
-       var Gk, Qk;
-       const hk = null !== (Gk = null === (Qk = /^\/\/ ?(.*)$/m.exec(mk)) || void 0 === Qk ? void 0 : Qk[1]) && void 0 !== Gk ? Gk : "";
+       if (!VV.isError() || GV.direct || GV.review) return null;
+       const {
+         code: FV,
+         debugResult: kV
+       } = VV.asError(), {
+         uG: lV,
+         gameRefused: fV,
+         rematch: KV,
+         gameServerUnreachable: yV,
+         joinFailure: IV,
+         error: dV
+       } = kV;
+       return !0 === lV || !0 === fV || !0 === KV ? null : FV === iV.o.REQUEST_TO_MATCHMAKING ? (0, NV.c)(dV) && !GV.updateRejoin && !0 !== kV.serverWaitEnded ? "matchmake" : null : FV !== iV.o.CONNECT_TO_GAME_SERVER || void 0 === IV ? null : "refused" === IV.at ? IV.code === HV.e … [truncated]
+     }
+     const QV = {
+       readFlag: () => (0, sV.o)(nV.h, {
+ ... (146 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L15-L20` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L346-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L346-L347) · [Before (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L15-L20)

```diff
-         name: kk,
-         fileName: kk,
-         detail: /^[^.]*\.?/.exec(hk)[0],
-         blob: () => new Blob([mk], {
-           type: "text/plain"
-         })
+         joinStarted: fV.d,
+         language: gG.f.get().getCurrentLanguageCode()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L25-L26` → after: `L364-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L364-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L364-L367) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L25-L26)

```diff
-       const mk = hk.indexOf(kk.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === mk ? hk.length : mk
+       (0, OG.e)(), qG || (0, wG.c)({
+         step: "skip",
+         reason: VV
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L30` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L394-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L394-L398) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L30)

```diff
-       return kk.name.localeCompare(mk.name)
+       (UG ??= (0, sV.o)(nV.G).then((VV => !0 === VV), (() => !1)), UG).then((async FV => {
+         if (!FV || !GV()) return;
+         const kV = await (0, tG.loadWasmPlay)();
+         GV() && kV.loadGameAheadOfCode(VV, GV)
+       })).catch((() => {}))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L33-L41` → after: `L401-L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L401-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L401-L422) · [Before (L33-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L33-L41)

```diff
-     function Jk(kk) {
-       const mk = new Map,
-         Gk = [];
-       for (const [Qk, xk] of kk) {
-         var hk;
-         const kk = Qk.indexOf("/");
-         if (-1 === kk) {
-           Qk.endsWith(".wgsl") && Gk.push(ck(Qk, xk));
-           continue
+     function EG() {
+       return Promise.all([FV.e(269), FV.e(274)]).then((() => FV(54386)))
+     }
+ 
+     function uG() {
+       return FV.e(269).then((() => FV(54394)))
+     }
+     async function rG() {
+       return await async function() {
+         if ((0, eG.e)()) {
+           if ((0, KV.d)()) try {
+             await (0, eG.m)("wasm loads ahead");
+             const VV = await (0, tG.importClientLoad)();
+             qG = !0, (0, oG.n)("prefetch"), await Promise.race([VV.startLoadAheadOfJoin(AG()), TG()]), await (0, eG.m)("wasm previews");
+             const {
+               pagePreviews: GV
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L43-L65` → after: `L424-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L424-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L424-L542) · [Before (L43-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L43-L65)

```diff
-         const Hk = Qk.slice(0, kk),
-           Jk = null !== (hk = mk.get(Hk)) && void 0 !== hk ? hk : new Map;
-         Jk.set(Qk.slice(kk + 1), xk), mk.set(Hk, Jk)
-       }
-       const Jk = [...mk].map((kk => {
-           let [mk, Gk] = kk;
-           return function(kk, mk) {
-             var Gk;
-             const hk = mk.get("pack.json");
-             return {
-               name: hk && null !== (Gk = JSON.parse(hk).name) && void 0 !== Gk ? Gk : kk,
-               fileName: `${kk}.zip`,
-               detail: [...mk.keys()].join(", "),
-               blob: () => {
-                 const Gk = (0, Qk.b)([...mk].map((mk => {
-                   let [Gk, Qk] = mk;
- ... (7 more removed lines; see GitHub link above)
+       }(), (0, tG.loadWasmPreviews)()
+     }
+     RG || (RG = !0, document.addEventListener("keydown", (VV => {
+       ! function(VV, GV) {
+         if (!lV.e.get("isKeydownEnabled") || VV.repeat || (0, XG.d)(VV)) return;
+         if ("Escape" !== VV.key && (0, XG.e)(VV.target)) return;
+         const FV = VV.code;
+         "Escape" === VV.key ? (0, MG.j)(VV) : LG.y.OpenSettingsPage.includes(FV) ? (0, MG.N)(VV, IG.j.SETTINGS) : LG.y.OpenSettings.includes(FV) ? (0, MG.M)(VV) : LG.y.OpenCharacterCustomization.includes(FV) ? (0, dG.e)() || (0, MG.N)(VV, IG.j.CUSTOMISATION, GV()) : LG.y.ShowDebu … [truncated]
+           showDebugOverlay: !lV.e.get("showDebugOverlay")
+         })
+       }(VV, jG)
+     }))), (0, KV.d)() ? (0, oG.d)((() => {
+       (0, IV.g)(aG)
+     })) : pG("save_data");
+     const ZG = lV.e.get("router");
+     null === ZG ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function VV(GV) {
+ ... (103 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L69-L76` → after: `L577-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L577-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L577-L633) · [Before (L69-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L69-L76)

```diff
-           }(mk, Gk)
-         })),
-         dk = kk => /^preset_/.test(kk.fileName),
-         Zk = kk => Number(/^default\.zip$/.test(kk.fileName));
-       return {
-         packs: Jk.filter((kk => !dk(kk))).sort(((kk, mk) => Zk(mk) - Zk(kk) || Hk(kk, mk))),
-         presets: Jk.filter(dk).sort(((kk, mk) => xk(kk) - xk(mk) || Hk(kk, mk))),
-         apiFiles: Gk
+           }(LV.endpoint, wV, yV);
+           let UV = null !== AV && void 0 !== AV ? AV : aV.blockedAt,
+             JV = aV.result;
+           const EV = () => null === UV ? null : performance.now() - UV,
+             SV = JV.isError() && !0 === JV.asError().debugResult.rematch,
+             HV = SV && !dV;
+           let nV = null;
+           if (!JV.isError() || YV || yV.aborted || SV || null !== aV.blockedAt || aV.failureChecked || (nV = await uV.d.afterJoinFailed(LV.endpoint, JV.asError().debugResult, EV())), JV.isError() && !YV && ("reroute" === nV || !yV.aborted && (HV || null !== aV.blockedAt))) {
+             if (SV || (UV ??= performance.now(), TV.i.wX("gameServerRouteSwitched")), yV.aborted) return GG(UV), FG();
+             console.log("Matchmaking again"), XV.matchmadeAgain = !0;
+             const VV = await gV();
+             if (VV.isError()) return VV.asError().forward();
+             if (yV.aborted) return GG(UV), FG();
+             JV = await wV(yV), nV = null, !JV.isError() || yV.aborted || SV && !qV() || (nV = await uV.d.afterJoinFailed(LV.endpoint, JV.asError().debugResult, EV()))
+           }
+           if (JV.isError() && "retry" === nV && !yV.aborted && uV.d.takeAutoRetry()) {
+ ... (41 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L78-L79` → after: `L635-L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L635-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L635-L662) · [Before (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L78-L79)

```diff
-     }
-     const dk = Gk(43031);
+     }((async function(VV, GV) {
+       let {
+         place: FV,
+         userContext: lV,
+         direct: fV,
+         matchedAt: KV,
+         rematch: yV
+       } = VV;
+       const IV = fV ? 1 / 0 : KV;
+       let dV;
+       try {
+         dV = await (0, tG.loadWasmPlay)()
+       } catch (XV) {
+         return console.error("The wasm client did not load:", XV), (0, CV.o)({
+           websocketUrl: null
+         }), kV.c.errorWithCode(String(XV), iV.o.CONNECT_TO_GAME_SERVER, {
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L82` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L665) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L82)

```diff
-       return Jk(new Map(dk.keys().filter((kk => kk.startsWith("./"))).sort().map((kk => [kk.slice(2), dk(kk)]))))
+       return (0, tG.loadWasmPlay)().catch((() => {})), WG(...arguments)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L85` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L668) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L85)

```diff
-   9621: (kk, mk, Gk) => {
+   9659: (VV, GV, FV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L87` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L670-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L670-L671) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L87)

```diff
-       b: () => ck
+       b: () => dV,
+       d: () => LV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L89-L95` → after: `L673-L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L673-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L673-L875) · [Before (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L89-L95)

```diff
-     const Qk = Array.from({
-       length: 256
-     }, ((kk, mk) => {
-       let Gk = mk;
-       for (let Qk = 0; Qk < 8; Qk++) Gk = 1 & Gk ? 3988292384 ^ Gk >>> 1 : Gk >>> 1;
-       return Gk >>> 0
-     }));
+     var kV = FV(9669),
+       iV = FV(36),
+       lV = FV(862),
+       fV = FV(1591),
+       KV = FV(2534),
+       yV = FV(9662),
+       IV = FV(2490);
+     const dV = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       XV = "gameServerRoute";
+     async function MV(VV) {
+       if (!VV.ok) {
+         const GV = await VV.text().catch((() => ""));
+         return 403 === VV.status && GV === kV.b ? "ipv6Refused" : "other"
+       }
+       const GV = await VV.json().catch((() => null));
+       return "object" === typeof GV && null !== GV && Number.isFinite(GV.version) ? "ours" : "other"
+ ... (187 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L97-L100` → after: `L877-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L877-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L877-L888) · [Before (L97-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L97-L100)

```diff
-     function hk(kk) {
-       let mk = 4294967295;
-       for (const Gk of kk) mk = Qk[255 & (mk ^ Gk)] ^ mk >>> 8;
-       return (4294967295 ^ mk) >>> 0
+     function dV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
+       (0, lV.j)(VV, KV)
+     }
+ 
+     function XV() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).setItem(IV, !0)
+     }
+ 
+     function MV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
+       return (0, lV.c)(VV, KV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L104-L105` → after: `L892-L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L892-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L892-L954) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L104-L105)

```diff
-       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const Gk = new TextEncoder,
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV.m;
+       const FV = (0, lV.c)(GV, KV),
+         dV = function(VV) {
+           const GV = VV.getItem(yV);
+           return "string" !== typeof GV ? null : GV
+         }(GV),
+         XV = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).getItem(IV)
+         }(GV);
+       let MV;
+       return MV = null !== FV && null !== dV && (0, lV.g)(GV, KV) && function(VV, GV, FV) {
+           const iV = (0, kV.Ab)(VV),
+             lV = (0, kV.Ab)(GV),
+             fV = (0, kV.vb)(VV),
+             KV = (0, kV.vb)(GV);
+           return !(iV !== lV || !FV) || iV === lV && fV === KV
+ ... (47 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L107-L108` → after: `L956-L995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L956-L995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L956-L995) · [Before (L107-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L107-L108)

```diff
-           time: (ck = mk).getHours() << 11 | ck.getMinutes() << 5 | Math.floor(ck.getSeconds() / 2),
-           date: Math.max(1980, ck.getFullYear()) - 1980 << 9 | ck.getMonth() + 1 << 5 | ck.getDate()
+           cookies: (0, eV.getAllCookiesForGameNameWithVariation)(GV),
+           isMobile: (0, jV.isMobile)(),
+           isUsingCustomGameTexturePack: null !== mV && BV(mV),
+           generalCookies: {
+             joinDiscord: !!wV.j.getItem("DiscordPressed"),
+             newGo: LV.c,
+             ...(0, OV.f)(VV.getMetricsCookies()),
+             trafficCode: aV,
+             compliance: jV.compliance,
+             [fV.d]: String(!(0, TV.d)())
+           },
+           browserInfo: {
+             ua: window.navigator.userAgent,
+             name: (0, jV.getBrowserName)(),
+             version: (0, jV.getBrowserVersion)(),
+             platform: navigator.platform,
+ ... (24 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L110-L121` → after: `L997-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L997-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L997-L1002) · [Before (L110-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L110-L121)

```diff
-       var ck;
-       const xk = [],
-         Hk = [];
-       let Jk = 0;
-       for (const nk of kk) {
-         const kk = Gk.encode(nk.name),
-           mk = Gk.encode(nk.text),
-           ck = hk(mk),
-           dk = new DataView(new ArrayBuffer(30));
-         dk.setUint32(0, 67324752, !0), dk.setUint16(4, 20, !0), dk.setUint16(6, 2048, !0), dk.setUint16(8, 0, !0), dk.setUint16(10, Qk.time, !0), dk.setUint16(12, Qk.date, !0), dk.setUint32(14, ck, !0), dk.setUint32(18, mk.length, !0), dk.setUint32(22, mk.length, !0), dk.setUint1 … [truncated]
-         const Zk = new DataView(new ArrayBuffer(46));
-         Zk.setUint32(0, 33639248, !0), Zk.setUint16(4, 20, !0), Zk.setUint16(6, 20, !0), Zk.setUint16(8, 2048, !0), Zk.setUint16(10, 0, !0), Zk.setUint16(12, Qk.time, !0), Zk.setUint16(14, Qk.date, !0), Zk.setUint32(16, ck, !0), Zk.setUint32(20, mk.length, !0), Zk.setUint32(24, m … [truncated]
+       return null !== mV && (0, IV.mc)(mV) ? (UV.lobbyName = (0, kV.g)(mV, (0, kV.r)(GV), FV), {
+         roomName: `classic_${dV.f}`,
+         joinOptions: UV
+       }) : {
+         roomName: GV,
+         joinOptions: UV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L132-L181` → after: `L1006-L1010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1006-L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L1006-L1010) · [Before (L132-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L132-L181)

```diff
-   43031: (kk, mk, Gk) => {
-     var Qk = {
-       "./bloxd-api.wgsl": 7728,
-       "./clouds/clouds.wgsl": 43040,
-       "./clouds/pack.json": 43043,
-       "./clouds/pack.wgsl": 43045,
-       "./crack/pack.json": 43054,
-       "./crack/pack.wgsl": 43063,
-       "./default/pack.json": 43072,
-       "./default/pack.wgsl": 7743,
-       "./dissolve/pack.json": 43080,
-       "./dissolve/pack.wgsl": 43084,
-       "./invert/pack.json": 43086,
-       "./invert/pack.wgsl": 43093,
-       "./preset_high/clouds.wgsl": 43099,
-       "./preset_high/common.wgsl": 43104,
- ... (34 more removed lines; see GitHub link above)
+   42140: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => iV
+     });
+     var kV = FV(1699);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L184-L185` → after: `L1013-L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1013-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L1013-L1025) · [Before (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L184-L185)

```diff
-       var mk = ck(kk);
-       return Gk(mk)
+       const GV = Math.round(performance.now());
+       if ("finish" === VV.step) {
+         const {
+           tookMs: FV,
+           ...iV
+         } = VV;
+         (0, kV.logClientMeasurement)("wasm_load_ahead", {
+           ms: GV,
+           took: Math.round(FV)
+         }, iV)
+       } else(0, kV.logClientMeasurement)("wasm_load_ahead", {
+         ms: GV
+       }, VV)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L189-L193` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L1039) · [Before (L189-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L189-L193)

```diff
-       if (!Gk.o(Qk, kk)) {
-         var mk = new Error("Cannot find module '" + kk + "'");
-         throw mk.code = "MODULE_NOT_FOUND", mk
-       }
-       return Qk[kk]
+       return `${kV}${VV}`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L195-L326` → after: `L1041-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1041-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L1041-L1053) · [Before (L195-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L195-L326)

```diff
-     hk.keys = function() {
-       return Object.keys(Qk)
-     }, hk.resolve = ck, kk.exports = hk, hk.id = 43031
-   },
-   43040: kk => {
-     kk.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
-   },
-   43043: kk => {
-     kk.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
-   },
-   43045: kk => {
-     kk.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
-   },
-   43054: kk => {
-     kk.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
-   },
- ... (116 more removed lines; see GitHub link above)
+ 
+     function lV(VV) {
+       return VV.slice(kV.length)
+     }
+ 
+     function fV(VV) {
+       return VV.startsWith(iV("game-server-"))
+     }
+ 
+     function KV(VV) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(VV)
+     }
+     const yV = "ipv6_unsupported"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L328-L329` → after: `L1055-L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1055-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L1055-L1064) · [Before (L328-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/169.js#L328-L329)

```diff
-   43285: kk => {
-     kk.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
+   42125: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => iV
+     });
+     var kV = FV(146);
+ 
+     function iV(VV) {
+       var GV, FV;
+       return null !== (GV = null === (FV = (0, kV.q)(VV)) || void 0 === FV ? void 0 : FV.defaultListedVariation) && void 0 !== GV ? GV : VV
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L4)

```diff
-   13320: (kk, mk, Gk) => {
+   9662: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L6-L295` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L6-L8) · [Before (L6-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L6-L295)

```diff
-       d: () => qk
-     });
-     var Qk = Gk(1500),
-       hk = Gk(1288),
-       ck = Gk(1291),
-       xk = Gk.n(ck),
-       Hk = Gk(68),
-       Jk = Gk(1958),
-       dk = Gk(4999),
-       Zk = Gk(1424),
-       jk = Gk(4002),
-       Mk = Gk(1922),
-       nk = Gk(4925),
-       ek = Gk(4639),
-       Xk = Gk(5066),
-       Uk = Gk(1355),
- ... (274 more removed lines; see GitHub link above)
+       b: () => fV,
+       f: () => iV,
+       g: () => lV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L297-L672` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L10-L13) · [Before (L297-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L297-L672)

```diff
-     var Qk = Gk(1500),
-       hk = Gk(439),
-       ck = Gk(5240),
-       xk = Gk(5189),
-       Hk = Gk(5259),
-       Jk = Gk(6507),
-       dk = Gk(1424),
-       Zk = Gk(39),
-       jk = Gk(2300),
-       Mk = Gk(1770),
-       nk = Gk(1913),
-       ek = Gk(1291),
-       Xk = Gk.n(ek),
-       Uk = Gk(2214),
-       gk = Gk(68),
-       lk = Gk(87),
- ... (360 more removed lines; see GitHub link above)
+     var kV = FV(1173);
+     class iV extends Error {
+       constructor(VV) {
+         super("The game server didn't answer in time"), this.leg = VV, this.name = "SeatRequestTimedOut"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L675-L863` → after: `L16-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L16-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L16-L36) · [Before (L675-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L675-L863)

```diff
- 
-     function Km(kk) {
-       var mk, Gk, Qk;
-       return null !== (mk = null !== (Gk = (0, am.k)() ? function(kk) {
-         for (const [mk, Gk] of Object.entries(wm)) {
-           const Qk = [mk, ...Gk.map((kk => (0, Gm.Ab)(mk, kk)))];
-           if (Qk.includes(kk)) return Qk
-         }
-         return null
-       }(kk) : null) && void 0 !== Gk ? Gk : null === (Qk = Zm.e[kk]) || void 0 === Qk ? void 0 : Qk.listedVariations) && void 0 !== mk ? mk : null
-     }
-     const bm = (0, jm.e)() ? (0, gk.lazy)((() => Promise.all([Gk.e(314), Gk.e(308), Gk.e(312), Gk.e(316), Gk.e(295)]).then((() => Gk(44382))))) : null;
- 
-     function tm() {
-       const {
-         gameNameWithVariation: kk
- ... (173 more removed lines; see GitHub link above)
+     const lV = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+       add() {
+         this.count++;
+         for (const VV of this.waiting) VV()
+       }
+       remove() {
+         this.count--
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L865-L915` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L38-L39) · [Before (L865-L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L865-L915)

```diff
-         return document.addEventListener("pointerdown", kk, !0), document.addEventListener("keydown", mk, !0), () => {
-           document.removeEventListener("pointerdown", kk, !0), document.removeEventListener("keydown", mk, !0)
-         }
-       }), []), (0, Pk.e)("Enter", (kk => {
-         const mk = kk.target instanceof Element ? kk.target : null;
-         if (kk.defaultPrevented || null !== mk && void 0 !== mk && mk.closest("input, textarea, select")) return;
-         const Gk = null === mk || void 0 === mk ? void 0 : mk.closest("a, button");
-         Gk && Gk !== XG.current || (kk.preventDefault(), IG())
-       })), (0, Lk.c)(Ak.navigateToHomePage);
-       const UG = QG.length > 0 || hG.length > 0,
-         gG = QG[0],
-         lG = Cm.asksLeader || !kG.useRejoinLastLobbyButton || 0 === QG.length,
-         pG = Wm && null === kG.ownerSocialPreviewWithoutLocation,
-         qG = Vk.getPlayerName() === (null === tm || void 0 === tm || null === (mk = tm.owner) || void 0 === mk ? void 0 : mk.name),
-         CG = Vk.playerHasRank("developer") || Vk.playerHasRank("admin") && qG ? (0, Qm.f)(qm.gameNameWithVariation, !0) : null,
-         oG = null !== (Gk = null === (Hk = kG.badges.find((kk => "event" === kk.type))) || void 0 === Hk ? void 0 : Hk.event) && void 0 !== Gk ? Gk : null,
- ... (35 more removed lines; see GitHub link above)
+           this.waiting.add(FV), VV.addEventListener("abort", FV, {
+             once: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L917-L1430` → after: `L41-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L41-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L41-L64) · [Before (L917-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L917-L1430)

```diff
-         });
-       (0, gk.useEffect)((() => {
-         if (!Wm || Fk) return;
-         let kk = !0;
-         const mk = (0, mm.t)(qm.gameNameWithVariation);
-         return Bk.b.getGame(Vk, mk).then((mk => {
-           kk && (mk.takenDown ? fm({
-             ownGame: mk
-           }) : eG(mk))
-         })).catch((mk => {
-           const Gk = null !== (0, Bk.g)(mk);
-           Gk || console.error("Failed to get Custom Game information", mk), kk && (Gk ? fm({
-             ownGame: null
-           }) : (0, Ak.navigateToHomePage)())
-         })), Bk.b.getFavouriteGames(Vk).then((Gk => {
-           kk && sm((kk => ({
- ... (498 more removed lines; see GitHub link above)
+         }))
+       }
+     };
+     class fV {
+       constructor(VV) {
+         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new kV.c(45e3, VV), this.slow = new kV.c(8e3, (() => {
+           this.countedSlow = !0, lV.add()
+         }))
+       }
+       restart() {
+         lV.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       }
+       stop() {
+         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       }
+       answered() {
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1433` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L67) · [Before (L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1433)

```diff
-   9634: (kk, mk, Gk) => {
+   41457: (VV, GV, FV) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1437-L1448` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L73-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L73-L74) · [Before (L1437-L1448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1437-L1448)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1913),
-       ck = Gk(1958),
-       xk = Gk(2983),
-       Hk = Gk(1355),
-       Jk = Gk(1922),
-       dk = Gk(1770),
-       Zk = Gk(1807),
-       jk = Gk(1291),
-       Mk = Gk.n(jk),
-       nk = Gk(9629),
-       ek = Gk(1322);
+     const kV = 1024,
+       iV = 1024 * kV;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1451-L1600` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L77) · [Before (L1451-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1451-L1600)

```diff
-       let {
-         info: mk,
-         className: Gk
-       } = kk;
-       const {
-         statusText: Qk,
-         rowText: hk
-       } = (0, nk.e)();
-       return (0, ek.jsxs)("div", {
-         className: Mk()("GameApprovalInfoDetails", Gk),
-         children: [(0, ek.jsxs)("div", {
-           className: Mk()("GameApprovalInfoSummary", mk.overallPassed ? "Passed" : "Failed"),
-           children: [(0, ek.jsx)(Zk.c, {
-             name: mk.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, ek.jsx)("span", {
-             children: Qk(mk.status)
- ... (134 more removed lines; see GitHub link above)
+       return (VV / iV).toFixed(1)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1603` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L80) · [Before (L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1603)

```diff
-   9629: (kk, mk, Gk) => {
+   41714: (VV, GV, FV) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1606` → after: `L83-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L83-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L83-L87) · [Before (L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1606)

```diff
-       e: () => xk
+       e: () => yV,
+       g: () => KV,
+       h: () => fV,
+       k: () => IV,
+       n: () => dV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1608-L1617` → after: `L89-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L89-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L89-L99) · [Before (L1608-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1608-L1617)

```diff
-     var Qk = Gk(450),
-       hk = Gk(1424);
-     const ck = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
+     var kV = FV(948);
+     const iV = 32 * FV(41457).c,
+       lV = 6144,
+       fV = 4608,
+       KV = 512,
+       yV = function() {
+         const VV = MV(kV.h.maxChunkHorizAddDistance + 1, kV.h.maxChunkVertAddDistance + 1);
+         let GV = VV;
+         for (; XV(GV) < VV;) GV++;
+         return GV
+       }();
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1619-L1678` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L101-L102) · [Before (L1619-L1678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1619-L1678)

```diff
-     function xk() {
-       const {
-         t: kk,
-         selectedLanguage: mk
-       } = (0, hk.F)();
-       return {
-         statusText: mk => kk(ck[mk]),
-         rowText: Gk => {
-           const ck = (kk, Gk) => (0, Qk.V)((0, hk.o)(mk.code, kk), 0, Gk),
-             xk = (mk, Gk) => null === Gk ? mk : kk("studio:approvalWithMinDays", {
-               value: mk,
-               days: Gk
-             });
-           switch (Gk.kind) {
-             case "ownerAccountAge": {
-               const mk = Gk.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
- ... (44 more removed lines; see GitHub link above)
+     function IV(VV) {
+       return Math.floor(iV * VV / lV)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1682` → after: `L106-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L106-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L106-L114) · [Before (L1682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1682)

```diff
-       return null === kk.manualOverride && kk.rows.some((kk => "reportHold" === kk.kind && !kk.passed))
+       const GV = XV(VV);
+       let FV = kV.h.maxChunkHorizAddDistance,
+         iV = kV.h.maxChunkVertAddDistance;
+       if (MV(FV + 1, iV + 1) <= GV) return null;
+       for (; MV(FV + 1, iV + 1) > GV && (FV > 0 || iV > 0);) FV > iV ? FV-- : iV--;
+       return {
+         horizontal: FV,
+         vertical: iV
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1704-L1735` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L117-L118) · [Before (L1704-L1735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1704-L1735)

```diff
-     function Uk(kk, mk) {
-       const Gk = !0 === mk.debugResult.gameRefused,
-         ck = Gk || mk.code === Qk.i.REQUEST_TO_MATCHMAKING ? (0, nk.p)(mk.message) : null;
-       if (null !== ck) return Ck(kk, kk((0, nk.t)(ck)), kk(nk.r[ck])), !0;
-       if (Gk) return async function(kk) {
-         const {
-           gameNameWithVariation: mk,
-           lobbyName: Gk,
-           shownLobbyName: Qk
-         } = Jk.gameBridge.latest("connectedGame"), hk = "classic" === mk && (0, Hk.r)(Gk) ? Qk : await (0, dk.j)(kk, mk, Gk);
-         return "" !== hk ? kk("general:cantJoinGame", {
-           game: hk
-         }) : kk("general:cantJoinThisGame")
-       }(kk).then((Gk => {
-         Ck(kk, Gk, mk.message)
-       })), !0;
- ... (16 more removed lines; see GitHub link above)
+     function XV(VV) {
+       return VV - Math.floor(VV / 6)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1739-L1741` → after: `L122-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L122-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L122-L128) · [Before (L1739-L1741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1739-L1741)

```diff
-       !0 !== (null === mk || void 0 === mk ? void 0 : mk.takenDown) ? Ck(kk, kk("general:cantJoinThisGame"), hk.c.customGameTakenDown.text) : pk(kk, "lock", kk("studio:gameTakenDownTitle", {
-         game: mk.name
-       }), kk("studio:viewInStudio"), mk.schematicId)
+       const FV = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && GV >= 2 && VV >= 2.5,
+         kV = Math.max(VV, GV);
+       let iV = 0;
+       for (let lV = -kV; lV <= kV; lV++)
+         for (let fV = -kV; fV <= kV; fV++)
+           for (let KV = -kV; KV <= kV; KV++) LV(VV, GV, lV, FV && 1 === Math.abs(fV) ? 0 : fV, KV) && iV++;
+       return iV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1744-L1770` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L131-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L131-L133) · [Before (L1744-L1770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1744-L1770)

```diff
-     function lk() {
-       return (0, ck.t)(Jk.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function pk(kk, mk, Gk, Qk, hk) {
-       !0 === await jk.NotificationProvider.showPromptPopup({
-         icon: mk,
-         title: Gk,
-         confirmText: Qk,
-         cancelText: kk("general:cancel")
-       }).getResult() && (0, ek.navigatePreserveSearch)((0, Xk.p)((0, xk.e)(hk), "manage"))
-     }
-     async function qk(kk) {
-       try {
-         return await Zk.b.getGame(await Mk.userContextManager.getCurrentUserContext(), kk, !0)
-       } catch (mk) {
-         return (0, Zk.f)(mk) || console.error(`Failed to get game ${kk}`, mk), null
- ... (11 more removed lines; see GitHub link above)
+     function LV(VV, GV, FV, kV, iV) {
+       const lV = FV * FV + iV * iV;
+       return VV === GV ? lV + kV * kV <= VV * VV : VV > GV ? Math.abs(kV) <= GV && lV + kV * kV <= VV * VV : lV <= VV * VV && lV + kV * kV <= GV * GV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1773` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L136) · [Before (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1773)

```diff
-   13099: (kk, mk, Gk) => {
+   41724: (VV, GV, FV) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1775-L1777` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L138-L139) · [Before (L1775-L1777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1775-L1777)

```diff
-       b: () => ck,
-       f: () => Jk,
-       h: () => xk,
+       e: () => cV,
+       j: () => tV,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1780-L1781` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L142) · [Before (L1780-L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1780-L1781)

```diff
-       r: () => nk,
-       t: () => Mk
+       v: () => LV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1783-L1784` → after: `L144-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L144-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L144-L152) · [Before (L1783-L1784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1783-L1784)

```diff
-     var Qk = Gk(906),
-       hk = Gk(7066);
+     var kV = FV(41457),
+       iV = FV(41714);
+     const lV = 64 * kV.b,
+       fV = 40 * kV.c,
+       KV = 36 * kV.c,
+       yV = 20 * kV.c,
+       IV = 2 * kV.c,
+       dV = 5 * kV.c,
+       XV = 3 * kV.c;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1787` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L155) · [Before (L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1787)

```diff
-       return xk(kk) === Qk.c.gameOrPluginOnPlayerAuthRejected.code
+       return "footprint" !== VV && "gcPressure" !== VV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1791` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L159) · [Before (L1791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1791)

```diff
-       return "object" === typeof kk && null !== kk ? kk.code : void 0
+       return MV(VV) ? "wasm memory was refused" : "gcPressure" === VV ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1793` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L161-L165) · [Before (L1793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1793)

```diff
-     const Hk = new Set([Qk.c.failedConnectionArgs.code, Qk.c.failedConnectionArgs2.code, Qk.c.failedConnectionArgs4.code, Qk.c.failedConnectionArgs5.code]);
+     const jV = 2 * kV.c,
+       RV = 4 * kV.c,
+       eV = 35 * kV.c + jV + RV,
+       gV = 6.5 * kV.c,
+       YV = 132.5 * kV.b;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1796-L1801` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L168-L169) · [Before (L1796-L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1796-L1801)

```diff
-       return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && Hk.has(kk.code)
-     }
-     let dk = 0;
- 
-     function Zk() {
-       return dk++, 1 === dk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+       const GV = gV + (0, iV.k)(VV) + VV * YV;
+       return Math.ceil((2 * eV + GV) / lV) * lV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1805-L1806` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L182) · [Before (L1805-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1805-L1806)

```diff
-       var mk;
-       return null !== (mk = Object.keys(hk.b).find((mk => hk.b[mk] === kk))) && void 0 !== mk ? mk : null
+       return VV >= iV.b ? oV : OV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1809-L1810` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L186-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L186-L187) · [Before (L1809-L1810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1809-L1810)

```diff
-     function Mk(kk) {
-       return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     function AV(VV, GV, FV) {
+       return VV + GV + qV > FV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1813-L1816` → after: `L190-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L190-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L190-L416) · [Before (L1813-L1816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/170.js#L1813-L1816)

```diff
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? VV => {
+         requestIdleCallback(VV)
+       } : null
+     };
+     class cV {
+       constructor(VV, GV, FV) {
+         let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TV;
+         this.memory = VV, this.readPeakStoredChunks = GV, this.onError = FV, this.clock = kV, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
+           reserves: 0,
+           allocations: 0
+         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       }
+       setShed(VV, GV, FV) {
+         this.shedding = {
+           shed: VV,
+ ... (211 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L13` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L6) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L13)

```diff
-   42183: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Jk,
-       f: () => Xk,
-       g: () => Zk,
-       h: () => Hk,
-       i: () => jk,
-       m: () => ek,
-       o: () => xk,
-       p: () => nk
+   42996: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       getShaderKitDownloads: () => dV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L15-L28` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L9) · [Before (L15-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L15-L28)

```diff
-     var Qk = Gk(2300);
-     let hk = !1;
-     const ck = [];
- 
-     function xk(kk) {
-       if (kk !== hk) {
-         hk = kk;
-         for (const kk of ck) kk()
-       }
-     }
- 
-     function Hk(kk) {
-       ck.push(kk)
-     }
+     var kV = FV(9673);
+     const iV = "low high ultra".split(" ");
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L30-L128` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L11-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L11-L19) · [Before (L30-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L30-L128)

```diff
-     function Jk() {
-       return hk
-     }
-     const dk = new Set;
- 
-     function Zk() {
-       for (const kk of dk) kk()
-     }
- 
-     function jk(kk) {
-       return dk.add(kk), () => {
-         dk.delete(kk)
-       }
-     }
-     let Mk = null;
- 
- ... (83 more removed lines; see GitHub link above)
+     function lV(VV, GV) {
+       var FV, kV;
+       const iV = null !== (FV = null === (kV = /^\/\/ ?(.*)$/m.exec(GV)) || void 0 === kV ? void 0 : kV[1]) && void 0 !== FV ? FV : "";
+       return {
+         name: VV,
+         fileName: VV,
+         detail: /^[^.]*\.?/.exec(iV)[0],
+         blob: () => new Blob([GV], {
+           type: "text/plain"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L140` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L25-L26) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L140)

```diff
-       return kk < 15 ? "<15" : kk < 30 ? "15-30" : kk < 50 ? "30-50" : "50+"
+       const GV = iV.indexOf(VV.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === GV ? iV.length : GV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L143-L144` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L29-L30) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L143-L144)

```diff
-     function ck(kk) {
-       return Math.round(10 * kk) / 10
+     function KV(VV, GV) {
+       return VV.name.localeCompare(GV.name)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L154-L162` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L34-L36) · [Before (L154-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L154-L162)

```diff
-       if ("error" === kk.type) {
-         const {
-           error: mk,
-           filename: Gk
-         } = kk;
-         return mk instanceof Error && (Gk.startsWith(window.location.origin) || Gk.startsWith("wasm://"))
-       }
-       const mk = kk.reason;
-       if (mk instanceof Error) {
+       const GV = new Map,
+         FV = [];
+       for (const [kV, fV] of VV) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L164-L288` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L38-L41) · [Before (L164-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L164-L288)

```diff
-         const kk = `${mk.name}: ${mk.message}`;
-         return !(0, Qk.o)(null !== (Gk = mk.stack) && void 0 !== Gk ? Gk : "") && !(0, Qk.k)(kk) && !(0, Qk.n)(kk)
-       }
-       return "string" === typeof mk && !(0, Qk.k)(mk)
-     }
-   },
-   42850: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => uk
-     });
-     var Qk = Gk(19),
-       hk = Gk(2600),
-       ck = Gk(42099),
-       xk = Gk(27),
-       Hk = Gk(2113),
-       Jk = Gk(42852),
- ... (109 more removed lines; see GitHub link above)
+         const VV = kV.indexOf("/");
+         if (-1 === VV) {
+           kV.endsWith(".wgsl") && FV.push(lV(kV, fV));
+           continue
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L290-L368` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L43-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L43-L67) · [Before (L290-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L290-L368)

```diff
-       }
-       keyUp(kk) {
-         const mk = this.source.now();
-         this.release(kk, mk) && this.updateActionBits(mk)
-       }
-       setMouseButtons(kk, mk, Gk) {
-         const Qk = kk ^ this.mouseButtons;
-         if (0 === Qk) return;
-         const hk = Qk & kk;
-         this.gameButtons = this.gameButtons & ~hk & kk | (Gk ? hk : 0), this.mouseButtons = kk, this.mouseShortcut = mk;
-         for (const [ck, xk] of Rk) 0 !== (Qk & ck) && (0 === (kk & ck) ? this.keyUp((0, gk.h)(xk)) : !this.typing && this.source.isInPlay() && this.keyDown(xk, mk))
-       }
-       reconcile() {
-         const kk = this.playStateChangedAtMs,
-           mk = this.typingTarget;
-         if (this.updateTyping(function(kk) {
- ... (63 more removed lines; see GitHub link above)
+         const KV = kV.slice(0, VV),
+           yV = null !== (iV = GV.get(KV)) && void 0 !== iV ? iV : new Map;
+         yV.set(kV.slice(VV + 1), fV), GV.set(KV, yV)
+       }
+       const yV = [...GV].map((VV => {
+           let [GV, FV] = VV;
+           return function(VV, GV) {
+             var FV;
+             const iV = GV.get("pack.json");
+             return {
+               name: iV && null !== (FV = JSON.parse(iV).name) && void 0 !== FV ? FV : VV,
+               fileName: `${VV}.zip`,
+               detail: [...GV.keys()].join(", "),
+               blob: () => {
+                 const FV = (0, kV.c)([...GV].map((GV => {
+                   let [FV, kV] = GV;
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L370-L386` → after: `L69-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L69-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L69-L76) · [Before (L370-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L370-L386)

```diff
-           }
-           return {
-             bound: Gk,
-             actionBits: Qk
-           }
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(kk) {
-         this.typingTarget = kk, this.setTyping(this.source.isTyping(kk))
-       }
-       setTyping(kk) {
-         kk && !this.typing ? (this.typing = !0, this.releaseAll()) : !kk && this.typing && this.playStateChanged(), this.typing = kk
-       }
-       emit(kk, mk, Gk, Qk, hk, ck) {
-         const xk = gk.e[kk];
-         this.lastRecordMs = Math.max(this.lastRecordMs, ck);
- ... (1 more removed lines; see GitHub link above)
+           }(GV, FV)
+         })),
+         IV = VV => /^preset_/.test(VV.fileName),
+         dV = VV => Number(/^default\.zip$/.test(VV.fileName));
+       return {
+         packs: yV.filter((VV => !IV(VV))).sort(((VV, GV) => dV(GV) - dV(VV) || KV(VV, GV))),
+         presets: yV.filter(IV).sort(((VV, GV) => fV(VV) - fV(GV) || KV(VV, GV))),
+         apiFiles: FV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L389-L402` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L79) · [Before (L389-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L389-L402)

```diff
- 
-     function Lk(kk) {
-       var mk;
-       return null !== (mk = kk.composedPath()[0]) && void 0 !== mk ? mk : kk.target
-     }
- 
-     function ik(kk, mk) {
-       return kk.push(mk), () => {
-         const Gk = kk.indexOf(mk); - 1 !== Gk && kk.splice(Gk, 1)
-       }
-     }
-     const Ik = "replayInput",
-       Tk = new Set([...ek.H, ...ek.n].filter((kk => "replayViewerOpen" !== kk && "toggleFreeCam" !== kk)));
-     let vk = null;
+     const IV = FV(43001);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L405-L427` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L82) · [Before (L405-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L405-L427)

```diff
-       var kk;
-       return (null !== (kk = hk.c.get("customButtons")) && void 0 !== kk ? kk : []).filter(Zk.h).map((kk => kk.keycode))
-     }
- 
-     function uk() {
-       return null === vk && "0" !== String(Xk.j.getItem(Ik)) && (vk = new Pk({
-         isInPlay: () => "inGame" === Qk.b.get("gameState") && !(0, Hk.p)() && !(0, ck.d)() && !(0, nk.b)(),
-         isTyping: dk.f,
-         getBindings: () => ({
-           ...ek.A,
-           customButtons: Sk(),
-           pageKeys: (0, Jk.g)()
-         }),
-         ignoredActions: Tk,
-         onBindingsChanged: kk => {
-           xk.l.subscribe("customBindingsChanged", kk), hk.c.subscribe("customButtons", kk), hk.c.subscribeReset(kk), (0, Jk.j)(kk)
- ... (7 more removed lines; see GitHub link above)
+       return yV(new Map(IV.keys().filter((VV => VV.startsWith("./"))).sort().map((VV => [VV.slice(2), IV(VV)]))))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L430` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L85) · [Before (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L430)

```diff
-   42195: (kk, mk, Gk) => {
+   9673: (VV, GV, FV) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L432-L437` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L87) · [Before (L432-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L432-L437)

```diff
-       d: () => xk,
-       h: () => Xk,
-       j: () => hk,
-       l: () => Hk,
-       p: () => dk,
-       t: () => Mk
+       c: () => lV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L439-L479` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L89-L95) · [Before (L439-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L439-L479)

```diff
-     var Qk = Gk(42199);
-     const hk = "data-camera-fade",
-       ck = "data-catches-game-presses",
-       xk = "data-camera-fade-layer";
- 
-     function Hk(kk) {
-       return kk instanceof Element && kk.hasAttribute(ck)
-     }
-     let Jk = null;
- 
-     function dk(kk) {
-       Jk = kk
-     }
- 
-     function Zk() {
-       const kk = document.createElement("div"),
- ... (25 more removed lines; see GitHub link above)
+     const kV = Array.from({
+       length: 256
+     }, ((VV, GV) => {
+       let FV = GV;
+       for (let kV = 0; kV < 8; kV++) FV = 1 & FV ? 3988292384 ^ FV >>> 1 : FV >>> 1;
+       return FV >>> 0
+     }));
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L482-L565` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L98-L100) · [Before (L482-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L482-L565)

```diff
-       nk(kk);
-       const mk = document.activeElement;
-       mk instanceof HTMLElement && mk !== document.body && mk.blur()
-     }
-     class Xk {
-       constructor(kk) {
-         this.getContainer = kk, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(kk, mk) {
-         var Gk;
-         if (!this.elements && mk <= 0) return;
-         const {
-           fade: Qk
-         } = this.getElements(), hk = null !== (Gk = Jk) && void 0 !== Gk ? Gk : this.getContainer();
-         Qk.parentElement !== hk && hk.appendChild(Qk);
-         const ck = this.markHost(mk > 0 ? Jk : null, mk >= 1);
- ... (68 more removed lines; see GitHub link above)
+       let GV = 4294967295;
+       for (const FV of VV) GV = kV[255 & (GV ^ FV)] ^ GV >>> 8;
+       return (4294967295 ^ GV) >>> 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L570-L581` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L111-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L111-L129) · [Before (L570-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L570-L581)

```diff
-       return Qk.set(kk, (null !== (mk = Qk.get(kk)) && void 0 !== mk ? mk : 0) + 1), ck(), () => {
-         const mk = Qk.get(kk) - 1;
-         0 === mk ? Qk.delete(kk) : Qk.set(kk, mk), ck()
-       }
-     }
- 
-     function Hk() {
-       return [...Qk.keys()]
-     }
- 
-     function Jk(kk) {
-       hk.push(kk)
+       const fV = [],
+         KV = [];
+       let yV = 0;
+       for (const LV of VV) {
+         const VV = FV.encode(LV.name),
+           GV = FV.encode(LV.text),
+           lV = iV(GV),
+           IV = new DataView(new ArrayBuffer(30));
+         IV.setUint32(0, 67324752, !0), IV.setUint16(4, 20, !0), IV.setUint16(6, 2048, !0), IV.setUint16(8, 0, !0), IV.setUint16(10, kV.time, !0), IV.setUint16(12, kV.date, !0), IV.setUint32(14, lV, !0), IV.setUint32(18, GV.length, !0), IV.setUint32(22, GV.length, !0), IV.setUint1 … [truncated]
+         const dV = new DataView(new ArrayBuffer(46));
+         dV.setUint32(0, 33639248, !0), dV.setUint16(4, 20, !0), dV.setUint16(6, 20, !0), dV.setUint16(8, 2048, !0), dV.setUint16(10, 0, !0), dV.setUint16(12, kV.time, !0), dV.setUint16(14, kV.date, !0), dV.setUint32(16, lV, !0), dV.setUint32(20, GV.length, !0), dV.setUint32(24, G … [truncated]
+       }
+       const IV = KV.reduce(((VV, GV) => VV + GV.length), 0),
+         dV = new DataView(new ArrayBuffer(22));
+       dV.setUint32(0, 101010256, !0), dV.setUint16(8, VV.length, !0), dV.setUint16(10, VV.length, !0), dV.setUint32(12, IV, !0), dV.setUint32(16, yV, !0);
+       const XV = new Uint8Array(yV + IV + 22);
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L584-L599` → after: `L132-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L132-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L132-L180) · [Before (L584-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L584-L599)

```diff
-   42860: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Xk,
-       c: () => Uk,
-       f: () => gk,
-       g: () => Zk,
-       h: () => ek,
-       k: () => Mk,
-       m: () => dk,
-       o: () => nk,
-       s: () => jk
-     });
-     var Qk = Gk(41412);
-     const hk = {
-       memoryBytes: () => 0,
-       busy: () => !1
+   43001: (VV, GV, FV) => {
+     var kV = {
+       "./bloxd-api.wgsl": 7798,
+       "./clouds/clouds.wgsl": 43008,
+       "./clouds/pack.json": 43012,
+       "./clouds/pack.wgsl": 43021,
+       "./crack/pack.json": 43030,
+       "./crack/pack.wgsl": 43037,
+       "./default/pack.json": 43039,
+       "./default/pack.wgsl": 7807,
+       "./dissolve/pack.json": 43043,
+       "./dissolve/pack.wgsl": 43052,
+       "./invert/pack.json": 43054,
+       "./invert/pack.wgsl": 43061,
+       "./preset_high/clouds.wgsl": 43069,
+       "./preset_high/common.wgsl": 43075,
+ ... (33 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L607-L611` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L184-L185) · [Before (L607-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L607-L611)

```diff
-       ck = kk
-     }
- 
-     function Zk() {
-       return ck
+       var GV = lV(VV);
+       return FV(GV)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L615-L639` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L189-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L189-L191) · [Before (L615-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L615-L639)

```diff
-       xk = kk, Jk = null === kk ? hk : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk
-     }
- 
-     function Mk() {
-       return xk
-     }
- 
-     function nk(kk) {
-       Hk = kk
-     }
- 
-     function ek() {
-       return Hk
-     }
- 
-     function Xk() {
- ... (9 more removed lines; see GitHub link above)
+       if (!FV.o(kV, VV)) {
+         var GV = new Error("Cannot find module '" + VV + "'");
+         throw GV.code = "MODULE_NOT_FOUND", GV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L642-L646` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L195-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L195-L197) · [Before (L642-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L642-L646)

```diff
- 
-     function gk() {
-       var kk, mk;
-       return Uk(null !== (kk = null === (mk = xk) || void 0 === mk ? void 0 : mk.recorder.current) && void 0 !== kk ? kk : null, Jk.busy(), Jk.memoryBytes())
-     }
+     iV.keys = function() {
+       return Object.keys(kV)
+     }, iV.resolve = lV, VV.exports = iV, iV.id = 43001
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L648-L659` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L199-L200) · [Before (L648-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L648-L659)

```diff
-   41412: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Qk,
-       f: () => hk,
-       h: () => ck
-     });
-     const Qk = 1024,
-       hk = 1024 * Qk;
- 
-     function ck(kk) {
-       return (kk / hk).toFixed(1)
-     }
+   43008: VV => {
+     VV.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L661-L681` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L202-L203) · [Before (L661-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L661-L681)

```diff
-   9648: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Qk,
-       c: () => ck,
-       d: () => hk,
-       g: () => xk,
-       j: () => Jk,
-       l: () => Hk
-     });
-     const Qk = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       hk = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       ck = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       xk = 3;
- 
-     function Hk(kk) {
-       return void 0 === kk ? -1 : hk.indexOf(kk)
- ... (5 more removed lines; see GitHub link above)
+   43012: VV => {
+     VV.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L683-L712` → after: `L205-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L205-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L205-L329) · [Before (L683-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/171.js#L683-L712)

```diff
-   9655: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Qk,
-       h: () => ck,
-       k: () => Hk,
-       n: () => dk
-     });
-     const Qk = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((kk => `Key${kk}`)), ...Array.from({
-         length: 10
-       }, ((kk, mk) => `Digit${mk}`)), ...Array.from({
-         length: 12
-       }, ((kk, mk) => `F${mk+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((kk, mk) => `Numpad${mk}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       hk = new Map(Qk.map(((kk, mk) => [kk, mk])));
- 
- ... (14 more removed lines; see GitHub link above)
+   43021: VV => {
+     VV.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
+   },
+   43030: VV => {
+     VV.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
+   },
+   43037: VV => {
+     VV.exports = "// Blocks randomly crack along edges in textures, mostly near the camera.\n\nconst MIN_DARKEN = 0.2;     // The least a block's cracks darken; 0 is none.\nconst MAX_DARKEN = 0.8;     // The most a block's cracks darken; 1 is black.\nconst MIN_THRESHOLD = 0.01; / … [truncated]
+   },
+   43039: VV => {
+     VV.exports = '{ "apiVersion": 5, "name": "Default", "author": "Bloxd" }\n'
+   },
+   43043: VV => {
+     VV.exports = '{ "apiVersion": 5, "name": "Dissolve", "author": "Bloxd" }\n'
+   },
+   43052: VV => {
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L6)

```diff
-   43895: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       default: () => gm
+   42215: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => yV,
+       h: () => RV,
+       l: () => dV,
+       m: () => KV,
+       q: () => XV,
+       t: () => jV,
+       x: () => fV,
+       z: () => LV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L8-L60` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L15-L17) · [Before (L8-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L8-L60)

```diff
-     Gk(7901), Gk(9701), Gk(9657);
-     var Qk = Gk(68),
-       hk = Gk(7888),
-       ck = Gk(1424),
-       xk = Gk(7810),
-       Hk = Gk(1807),
-       Jk = Gk(1922),
-       dk = Gk(1976),
-       Zk = Gk(1913),
-       jk = Gk(2005),
-       Mk = Gk(9685),
-       nk = Gk(9692),
-       ek = Gk(7884),
-       Xk = Gk(9720),
-       Uk = Gk(1500),
-       gk = Gk(1762),
- ... (37 more removed lines; see GitHub link above)
+     var kV = FV(2423);
+     let iV = !1;
+     const lV = [];
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L63-L78` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L20-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L20-L23) · [Before (L63-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L63-L78)

```diff
-       let {
-         names: mk,
-         assets: Gk,
-         picked: Qk,
-         onPick: hk
-       } = kk;
-       const ck = (0, ik.b)();
-       return (0, vk.jsx)("div", {
-         className: "CreatorProductIconGrid",
-         children: (ck ? mk : mk.slice(0, Sk)).map((kk => (0, vk.jsx)(uk, {
-           name: kk,
-           assets: Gk,
-           picked: kk === Qk,
-           onPick: hk
-         }, kk)))
-       })
+       if (VV !== iV) {
+         iV = VV;
+         for (const VV of lV) VV()
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L82-L129` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L27) · [Before (L82-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L82-L129)

```diff
-       let {
-         picked: mk,
-         assets: Gk,
-         onPick: hk
-       } = kk;
-       const {
-         t: xk
-       } = (0, ck.F)(), [Hk, Jk] = (0, Qk.useState)((() => (0, Rk.j)(mk) ? "symbols" : "items")), [dk, Zk] = (0, Qk.useState)(""), jk = (0, Tk.m)(dk), Mk = "" !== jk, {
-         shown: nk,
-         total: ek
-       } = (0, Qk.useMemo)((() => (0, Tk.c)(Hk, jk)), [Hk, jk]), Xk = (0, Qk.useMemo)((() => [{
-         value: "items",
-         label: xk("creatorMonetise:iconKind_items")
-       }, {
-         value: "symbols",
-         label: xk("creatorMonetise:iconKind_symbols")
- ... (32 more removed lines; see GitHub link above)
+       lV.push(VV)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L138-L167` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L30-L31) · [Before (L138-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L138-L167)

```diff
-     function tk(kk) {
-       let {
-         code: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, ck.F)(), [hk, xk] = (0, bk.m)(), Jk = (0, Qk.useRef)(null), dk = Gk(hk ? "general:copied" : "general:copy");
-       return (0, vk.jsxs)("div", {
-         className: "CodeSnippet",
-         children: [(0, vk.jsx)("pre", {
-           ref: Jk,
-           className: "CodeSnippetText",
-           children: mk
-         }), (0, vk.jsx)("button", {
-           type: "button",
-           className: Ck()("CodeSnippetCopy", {
- ... (14 more removed lines; see GitHub link above)
+     function yV() {
+       return iV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L169-L181` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L33) · [Before (L169-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L169-L181)

```diff
-     var Bk = Gk(9920);
-     const Nk = {
-       product: {
-         promptMethod: "api.promptProductPurchase",
-         callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
-         idParam: "productId"
-       },
-       membership: {
-         promptMethod: "api.promptMembershipPurchase",
-         callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
-         idParam: "membershipId"
-       }
-     };
+     const IV = new Set;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L183-L190` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L35-L36) · [Before (L183-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L183-L190)

```diff
-     function Wk(kk, mk, Gk) {
-       const Qk = JSON.stringify(mk),
-         {
-           promptMethod: hk,
-           callback: ck,
-           idParam: xk
-         } = Nk[kk];
-       return [`// ${Gk.prompt}`, `// ${hk}(playerId, ${Qk})`, "", ck, `\tif (${xk} === ${Qk}) {`, `\t\t// ${Gk.grant}`, "\t}", "}"].join("\n")
+     function dV() {
+       for (const VV of IV) VV()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L194-L219` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L40-L42) · [Before (L194-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L194-L219)

```diff
-       let {
-         kind: mk,
-         sku: Gk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, ck.F)();
-       return (0, vk.jsxs)(vk.Fragment, {
-         children: [(0, vk.jsx)(tk, {
-           code: Wk(mk, Gk, {
-             prompt: Qk(`creatorMonetise:codePrompt_${mk}`),
-             grant: Qk(`creatorMonetise:codeGrant_${mk}`)
-           })
-         }), (0, vk.jsxs)("a", {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           href: Bk.h,
- ... (10 more removed lines; see GitHub link above)
+       return IV.add(VV), () => {
+         IV.delete(VV)
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L221-L222` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L44) · [Before (L221-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L221-L222)

```diff
-     var zk = Gk(9957),
-       Ak = Gk(9954);
+     let MV = null;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L225-L357` → after: `L47-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L47-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L47-L86) · [Before (L225-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L225-L357)

```diff
-       let {
-         kind: mk,
-         product: Gk,
-         statusAction: hk,
-         form: xk,
-         assets: Jk,
-         skuFollowsName: dk,
-         iconFollowsName: jk,
-         showCode: Mk,
-         problemOf: nk,
-         update: ek,
-         showProblem: Uk,
-         onSkuTyped: gk,
-         onPickIcon: lk
-       } = kk;
-       const {
- ... (117 more removed lines; see GitHub link above)
+       MV = VV
+     }
+ 
+     function jV() {
+       null !== MV ? MV() : console.warn("Chat button tapped with no chat box mounted")
+     }
+ 
+     function RV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return iV || (0, kV.isTextEntry)(VV)
+     }
+   },
+   12846: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => fV,
+       f: () => lV
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L361-L391` → after: `L90-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L90-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L90-L128) · [Before (L361-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L361-L391)

```diff
-       let {
-         kind: mk,
-         price: Gk,
-         locked: Qk,
-         problem: hk,
-         onChange: xk,
-         onBlur: Hk
-       } = kk;
-       const {
-         t: Jk
-       } = (0, ck.F)();
-       return (0, vk.jsx)(Ek.f, {
-         label: Jk(`creatorMonetise:priceLabel_${mk}`),
-         caption: Jk(Qk ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${mk}`, wk.g),
-         problem: hk,
-         children: (0, vk.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+       iV.push(VV)
+     }
+   },
+   42831: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => kV
+     });
+     class kV {
+       constructor(VV) {
+         this.events = VV, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(VV, GV) {
+         if (null === VV) return this.recent.length = 0, void this.endEpisode(GV);
+         if (this.sampleSum += VV, this.sampleCount++, this.recent.push(VV), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, VV), this.episode.sum += VV, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const FV = function(VV) {
+           let GV = 0;
+ ... (23 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L393` → after: `L130-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L130-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L130-L136) · [Before (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L393)

```diff
-       })
+       }
+       getTags() {
+         return null === this.minWindowAvg ? null : {
+           fps_min_bucket: iV(this.minWindowAvg),
+           fps_avg_bucket: iV(this.sampleSum / this.sampleCount)
+         }
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L400-L415` → after: `L140-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L140-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L140-L216) · [Before (L400-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L400-L415)

```diff
-       let {
-         kind: mk,
-         game: Gk,
-         product: hk,
-         assets: xk,
-         onSaved: Hk,
-         close: Jk
-       } = kk;
-       const {
-         t: dk
-       } = (0, ck.F)(), {
-         userContext: jk
-       } = (0, lk.b)(), Mk = null === hk, [nk, ek] = (0, Qk.useState)((() => null === hk ? (0, wk.x)(mk) : (0, wk.d)(hk))), [Xk, Uk] = (0, Qk.useState)(new Set), [qk, Ck] = (0, Qk.useState)(!1), [Rk, Pk] = (0, Qk.useState)(!1), [Lk, ik] = (0, Qk.useState)(!1), [Ik, Sk] = (0, Qk.us … [truncated]
-       (0, Qk.useEffect)((() => {
-         if (Mk) return (0, pk.h)((() => {
-           (0, Tk.g)()
+       return VV < 15 ? "<15" : VV < 30 ? "15-30" : VV < 50 ? "30-50" : "50+"
+     }
+ 
+     function lV(VV) {
+       return Math.round(10 * VV) / 10
+     }
+   },
+   42793: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => iV
+     });
+     var kV = FV(1742);
+ 
+     function iV(VV) {
+       if ("error" === VV.type) {
+         const {
+ ... (61 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L417-L500` → after: `L218-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L218-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L218-L244) · [Before (L417-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L417-L500)

```diff
-       }), [Mk]);
-       const Ok = (0, wk.i)(mk, nk, Mk ? Gk.products : null),
-         Kk = Object.keys(Ok).length > 0,
-         bk = (0, wk.v)(hk, nk),
-         tk = kk => {
-           Yk(null), ek((mk => ({
-             ...mk,
-             ...kk
-           })))
-         },
-         Bk = kk => {
-           Hk(kk), Jk()
-         },
-         Nk = kk => {
-           Dk(!0), Yk(null), (0, sk.l)(jk, {
-             schematicId: Gk.schematicId,
- ... (68 more removed lines; see GitHub link above)
+       }
+       onKey(VV) {
+         return TV(this.keyListeners, VV)
+       }
+       onUnboundKey(VV) {
+         return this.onKey(((GV, FV, kV, iV, lV, fV) => {
+           FV && iV && !kV && VV(GV, fV)
+         }))
+       }
+       onActions(VV) {
+         return TV(this.actionsListeners, VV)
+       }
+       onPointerLock(VV) {
+         return TV(this.pointerLockListeners, VV)
+       }
+       getActionBits() {
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L502-L512` → after: `L246-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L246-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L246-L262) · [Before (L502-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L502-L512)

```diff
-       }) : (0, vk.jsxs)(gk.i, {
-         close: Jk,
-         className: "CreatorProductEditor",
-         title: Rk ? "creatorMonetise:iconTitle" : km,
-         padStartsOn: "content",
-         confirm: Rk ? void 0 : {
-           text: "creatorMonetise:sendForReview",
-           disabled: bk || uk,
-           loading: uk,
-           onClick: () => {
-             Kk ? Uk(new Set(Object.keys(Ok))) : Nk((0, wk.l)(nk))
+         return !1
+       }
+       listen(VV, GV) {
+         this.doc = GV, this.typingTarget = GV.activeElement, this.typing = this.source.isTyping(GV.activeElement), this.pointerLocked = null !== GV.pointerLockElement;
+         const FV = {
+           capture: !0,
+           passive: !0
+         };
+         VV.addEventListener("keydown", (VV => {
+           this.updateTyping(AV(VV)), VV.isComposing || this.typing || this.keyDown(VV.code, VV.altKey || VV.ctrlKey || VV.metaKey)
+         }), FV), VV.addEventListener("keyup", (VV => {
+           this.typing || ("MetaLeft" === VV.code || "MetaRight" === VV.code ? this.releaseAll() : this.keyUp((0, gV.d)(VV.code)))
+         }), FV);
+         const kV = VV => {
+           if ("pointerdown" === VV.type ? this.pointersDown.set(VV.pointerId, this.source.now()) : "pointerup" === VV.type && this.pointersDown.delete(VV.pointerId), "mouse" === VV.pointerType && VV.isTrusted) {
+             const GV = ("pointerdown" === VV.type || 0 !== this.gameButtons) && this.source.isOnGame(AV(VV));
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L514-L518` → after: `L264-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L264-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L264-L280) · [Before (L514-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L514-L518)

```diff
-         },
-         cancel: Rk ? {
-           text: "general:back",
-           onClick: () => {
-             Pk(!1)
+         };
+         VV.addEventListener("pointerdown", kV, FV), VV.addEventListener("pointermove", kV, FV), VV.addEventListener("pointerup", kV, FV), VV.addEventListener("pointercancel", (VV => {
+           this.pointersDown.delete(VV.pointerId)
+         }), FV), VV.addEventListener("focusin", (VV => {
+           this.updateTyping(AV(VV))
+         }), FV), VV.addEventListener("focusout", (VV => {
+           this.updateTyping(VV.relatedTarget)
+         }), FV), VV.addEventListener("blur", (GV => {
+           GV.target === VV && this.releaseAll()
+         }), FV), GV.addEventListener("visibilitychange", (() => {
+           GV.hidden && this.releaseAll()
+         })), GV.addEventListener("pointerlockchange", (() => {
+           const VV = null !== GV.pointerLockElement;
+           if (VV !== this.pointerLocked) {
+             this.pointerLocked = VV;
+             const GV = this.source.now();
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L520-L531` → after: `L282-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L282-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L282-L348) · [Before (L520-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L520-L531)

```diff
-         } : {
-           text: "general:cancel",
-           onClick: Jk
-         },
-         footer: Ak,
-         children: [Rk && (0, vk.jsx)(ak, {
-           picked: nk.icon,
-           assets: xk,
-           onPick: kk => {
-             tk({
-               icon: kk
-             }), ik(!0), Pk(!1)
+         }))
+       }
+       keyDown(VV, GV) {
+         const FV = (0, gV.d)(VV);
+         if (0 === this.held[FV]) {
+           const VV = this.source.now();
+           this.press(FV, GV, VV) && this.updateActionBits(VV)
+         }
+       }
+       keyUp(VV) {
+         const GV = this.source.now();
+         this.release(VV, GV) && this.updateActionBits(GV)
+       }
+       setMouseButtons(VV, GV, FV) {
+         const kV = VV ^ this.mouseButtons;
+         if (0 === kV) return;
+ ... (51 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L533-L555` → after: `L350-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L350-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L350-L373) · [Before (L533-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L533-L555)

```diff
-         }), !Rk && (0, vk.jsx)(yk, {
-           kind: mk,
-           product: hk,
-           statusAction: Fk,
-           form: nk,
-           assets: xk,
-           skuFollowsName: Mk && !qk,
-           iconFollowsName: Mk && !Lk,
-           showCode: void 0 === Ok.sku,
-           problemOf: kk => {
-             if ((null === Ek || void 0 === Ek ? void 0 : Ek.field) === kk) return dk(Ek.key, wk.g);
-             const mk = Xk.has(kk) ? Ok[kk] : void 0;
-             return void 0 === mk ? null : dk(mk, wk.g)
-           },
-           update: tk,
-           showProblem: kk => {
- ... (7 more removed lines; see GitHub link above)
+         }
+         if (GV !== this.actionBits) {
+           this.actionBits = GV, this.lastRecordMs = Math.max(this.lastRecordMs, VV);
+           for (const FV of this.actionsListeners) FV(GV, VV)
+         }
+       }
+       getKeyTable() {
+         return this.keyTable ??= function(VV, GV) {
+           const FV = new Uint8Array(gV.b.length),
+             kV = new Uint16Array(gV.b.length);
+           FV[0] = 1;
+           for (const iV of oV) FV[(0, gV.d)(iV)] = 1;
+           for (const [iV, lV] of Object.entries(VV)) {
+             if (GV.has(iV)) continue;
+             const VV = OV[iV],
+               fV = void 0 === VV ? 0 : (0, gV.k)(VV);
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L557-L558` → after: `L375-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L375-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L375-L387) · [Before (L557-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L557-L558)

```diff
-         })]
-       })
+         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
+       }
+       updateTyping(VV) {
+         this.typingTarget = VV, this.setTyping(this.source.isTyping(VV))
+       }
+       setTyping(VV) {
+         VV && !this.typing ? (this.typing = !0, this.releaseAll()) : !VV && this.typing && this.playStateChanged(), this.typing = VV
+       }
+       emit(VV, GV, FV, kV, iV, lV) {
+         const fV = gV.b[VV];
+         this.lastRecordMs = Math.max(this.lastRecordMs, lV);
+         for (const KV of this.keyListeners) KV(fV, GV, FV, kV, iV, lV)
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L564-L589` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L391-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L391-L392) · [Before (L564-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L564-L589)

```diff
-       let {
-         rD: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, ck.F)();
-       return (0, vk.jsxs)(Uk.c, {
-         level: 2,
-         surface: "card",
-         className: "CreatorProductEmpty",
-         children: [(0, vk.jsx)("ol", {
-           className: "CreatorProductEmptySteps",
-           children: Gm.map(((kk, mk) => (0, vk.jsxs)("li", {
-             children: [(0, vk.jsx)("span", {
-               className: "CreatorProductEmptyStepNumber",
-               children: mk + 1
- ... (10 more removed lines; see GitHub link above)
+       var GV;
+       return null !== (GV = VV.composedPath()[0]) && void 0 !== GV ? GV : VV.target
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L592` → after: `L395-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L395-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L395-L404) · [Before (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L592)

```diff
-     function hm(kk) {
+     function TV(VV, GV) {
+       return VV.push(GV), () => {
+         const FV = VV.indexOf(GV); - 1 !== FV && VV.splice(FV, 1)
+       }
+     }
+     const cV = "replayInput",
+       pV = new Set([...jV.F, ...jV.k].filter((VV => "replayViewerOpen" !== VV && "toggleFreeCam" !== VV)));
+     let aV = null;
+ 
+     function BV() {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L594-L671` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L406) · [Before (L594-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L594-L671)

```diff
-       let {
-         kind: Gk,
-         game: hk,
-         countBySku: xk,
-         assets: Jk,
-         canEdit: dk,
-         isDeveloper: jk,
-         onProduct: Mk,
-         onDeleted: nk
-       } = kk;
-       const {
-         t: ek
-       } = (0, ck.F)(), [Uk, gk] = (0, Qk.useState)(void 0), lk = (0, Qk.useMemo)((() => (0, rk.D)(hk.products.filter((kk => kk.kind === Gk)))), [hk.products, Gk]), pk = lk.filter((kk => "approved" === kk.status || "pendingReview" === kk.status)).length >= Xk.h[Gk], qk = dk && "pr … [truncated]
-         gk(kk)
-       }), []), Rk = (0, Qk.useCallback)((() => {
-         gk(null)
- ... (62 more removed lines; see GitHub link above)
+       return (null !== (VV = iV.b.get("customButtons")) && void 0 !== VV ? VV : []).filter(dV.f).map((VV => VV.keycode))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L673-L692` → after: `L408-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L408-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L408-L416) · [Before (L673-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L673-L692)

```diff
-     var cm = Gk(439),
-       xm = Gk(4204),
-       Hm = Gk(9672);
-     const Jm = [{
-         id: "superGems",
-         icon: (0, vk.jsx)(xm.g, {}),
-         lead: !0
-       }, {
-         id: "members",
-         icon: (0, vk.jsx)(Hk.c, {
-           name: "user-group"
-         })
-       }, {
-         id: "coresDelegated",
-         icon: (0, vk.jsx)(xm.e, {})
-       }],
- ... (4 more removed lines; see GitHub link above)
+ 
+     function mV() {
+       return null === aV && "0" !== String(RV.j.getItem(cV)) && (aV = new qV({
+         isInPlay: () => "inGame" === kV.e.get("gameState") && !(0, KV.n)() && !(0, lV.e)() && !(0, LV.d)(),
+         isTyping: IV.h,
+         getBindings: () => ({
+           ...jV.y,
+           customButtons: BV(),
+           pageKeys: (0, yV.g)()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L694-L695` → after: `L418-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L418-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L418-L442) · [Before (L694-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L694-L695)

```diff
-         lead: !0
-       }, ...Hm.f];
+         ignoredActions: pV,
+         onBindingsChanged: VV => {
+           fV.i.subscribe("customBindingsChanged", VV), iV.b.subscribe("customButtons", VV), iV.b.subscribeReset(VV), (0, yV.i)(VV)
+         },
+         onPlayStateChanged: VV => {
+           (0, IV.m)(VV), (0, lV.i)(VV), (0, KV.B)(VV), fV.i.subscribe("appManagerUpdated|gameState", VV)
+         },
+         isOnGame: VV => VV instanceof Element && (0, XV.p)(VV) && !(0, MV.j)(VV),
+         now: eV.e
+       }), aV.listen(window, document)), aV
+     }
+   },
+   42226: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => fV,
+       g: () => RV,
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L698-L718` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L445) · [Before (L698-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L698-L718)

```diff
-       let {
-         label: mk,
-         icon: Gk,
-         value: Qk,
-         lead: hk
-       } = kk;
-       return (0, vk.jsxs)(Uk.c, {
-         level: 2,
-         surface: "card",
-         as: "li",
-         className: Ck()("StudioMonetiseSalesStat", {
-           StudioMonetiseSalesStatLead: hk
-         }),
-         children: [(0, vk.jsxs)("span", {
-           className: "StudioMonetiseSalesStatLabel",
-           children: [Gk, mk]
- ... (5 more removed lines; see GitHub link above)
+       return VV instanceof Element && VV.hasAttribute(lV)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L722-L783` → after: `L450-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L450-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L450-L458) · [Before (L722-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L722-L783)

```diff
-       let {
-         state: mk,
-         hasApproved: Gk,
-         earnings: Qk
-       } = kk;
-       const {
-         t: hk
-       } = (0, ck.F)(), xk = "loaded" === mk.status && (mk.data.superGems > 0 || mk.data.bySku.length > 0);
-       return Gk || xk || "error" === mk.status ? (0, vk.jsxs)("section", {
-         className: "StudioMonetiseSection StudioMonetiseSales",
-         children: [(0, vk.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, vk.jsx)(Hk.c, {
-             name: "coins"
-           }), hk("creatorMonetise:salesTitle")]
-         }), (0, vk.jsx)("ul", {
- ... (46 more removed lines; see GitHub link above)
+       yV = VV
+     }
+ 
+     function dV() {
+       const VV = document.createElement("div"),
+         {
+           style: GV
+         } = VV;
+       return GV.position = "absolute", GV.left = "0", GV.right = "0", GV.pointerEvents = "none", VV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L788-L818` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L462-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L462-L463) · [Before (L788-L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L788-L818)

```diff
-       let {
-         status: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, ck.F)(), [xk, Jk] = (0, Qk.useState)(!1), dk = (0, ek.o)(mk, !0).canAccept && hk.e, nk = (0, vk.jsxs)(vk.Fragment, {
-         children: [(0, vk.jsx)(Hk.c, {
-           name: ek.n.icon
-         }), Gk(ek.n.labelKey)]
-       });
-       return (0, vk.jsxs)("div", {
-         className: "StudioGameMonetiseEnable",
-         children: [(0, vk.jsx)("p", {
-           children: Gk(null !== mk.agreement ? "creatorMonetise:reacceptLine" : ek.n.lineKey)
-         }), dk && (0, vk.jsx)(Zk.k, {
-           onClick: () => {
- ... (15 more removed lines; see GitHub link above)
+       const GV = dV();
+       return GV.style[VV] = "0", GV.style.height = 100 * kV.b + "%", GV.style.background = "#000000", GV.style.pointerEvents = "auto", MV(GV), GV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L822-L892` → after: `L467-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L467-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L467-L565) · [Before (L822-L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L822-L892)

```diff
-       let {
-         schematicId: mk,
-         gameName: Gk,
-         published: hk,
-         earnings: dk,
-         isOwner: Zk,
-         isDeveloper: jk
-       } = kk;
-       const {
-         t: Mk
-       } = (0, ck.F)(), {
-         state: nk,
-         onProduct: ek,
-         onDeleted: Xk
-       } = (0, sk.m)(mk), Uk = (0, sk.s)(mk), gk = (0, Qk.useMemo)((() => "loaded" === Uk.status ? new Map(Uk.data.bySku.map((kk => {
-         let {
- ... (55 more removed lines; see GitHub link above)
+       VV.setAttribute(lV, "");
+       const GV = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       VV.addEventListener("mousedown", jV), VV.addEventListener("contextmenu", LV);
+       for (const FV of GV) VV.addEventListener(FV, LV);
+       return () => {
+         VV.removeAttribute(lV), VV.removeEventListener("mousedown", jV), VV.removeEventListener("contextmenu", LV);
+         for (const FV of GV) VV.removeEventListener(FV, LV)
+       }
+     }
+ 
+     function LV(VV) {
+       VV.preventDefault(), VV.stopPropagation()
+     }
+ 
+     function jV(VV) {
+       LV(VV);
+ ... (83 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L896-L908` → after: `L569-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L569-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L569-L645) · [Before (L896-L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L896-L908)

```diff
-       let {
-         ownerDbId: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, ck.F)();
-       return (0, vk.jsxs)(dk.LinkPreserveSearch, {
-         className: "StudioMonetiseLink StudioMonetiseArrowLink",
-         to: (0, Bk.c)(mk),
-         children: [Gk("creatorMonetise:creatorDashboard"), (0, vk.jsx)(Hk.c, {
-           name: "arrow-right"
-         })]
-       })
+       var GV;
+       return kV.set(VV, (null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : 0) + 1), lV(), () => {
+         const GV = kV.get(VV) - 1;
+         0 === GV ? kV.delete(VV) : kV.set(VV, GV), lV()
+       }
+     }
+ 
+     function KV() {
+       return [...kV.keys()]
+     }
+ 
+     function yV(VV) {
+       iV.push(VV)
+     }
+   },
+   42815: (VV, GV, FV) => {
+ ... (61 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L912-L945` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L658) · [Before (L912-L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L912-L945)

```diff
-       let {
-         isDeveloper: mk,
-         ...Gk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, ck.F)(), hk = (0, ek.r)(void 0, {
-         refresh: !0
-       });
-       if ("loading" === hk.kind) return (0, vk.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, vk.jsx)(Jk.b, {})
-       });
-       if ("error" === hk.kind) return (0, vk.jsx)("div", {
-         className: "StudioPageMessage",
-         children: Qk("creatorMonetise:failedToLoad")
- ... (18 more removed lines; see GitHub link above)
+       return (VV / iV).toFixed(1)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L949-L964` → after: `L676-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L676-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L676-L680) · [Before (L949-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L949-L964)

```diff
-       let {
-         isOwner: mk,
-         isDeveloper: Gk,
-         ...Qk
-       } = kk;
-       return (0, vk.jsxs)("div", {
-         className: "StudioMonetise StudioGameMonetise",
-         children: [mk && (0, vk.jsx)(Um, {
-           ...Qk,
-           isDeveloper: Gk
-         }), !mk && (0, vk.jsx)(em, {
-           ...Qk,
-           isOwner: !1,
-           isDeveloper: Gk
-         })]
-       })
+       return void 0 === VV ? -1 : iV.indexOf(VV)
+     }
+ 
+     function yV(VV, GV) {
+       return KV(GV) > KV(VV) ? GV : VV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L967` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L683) · [Before (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L967)

```diff
-   9672: (kk, mk, Gk) => {
+   9696: (VV, GV, FV) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L970-L971` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L687-L688) · [Before (L970-L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L970-L971)

```diff
-       f: () => Zk,
-       g: () => dk
+       h: () => KV,
+       k: () => IV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L973-L978` → after: `L690-L703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L690-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L690-L703) · [Before (L973-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L973-L978)

```diff
-     var Qk = Gk(9661),
-       hk = Gk(434),
-       ck = Gk(1424),
-       xk = Gk(4204),
-       Hk = Gk(1770),
-       Jk = Gk(1322);
+     const kV = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((VV => `Key${VV}`)), ...Array.from({
+         length: 10
+       }, ((VV, GV) => `Digit${GV}`)), ...Array.from({
+         length: 12
+       }, ((VV, GV) => `F${GV+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((VV, GV) => `Numpad${GV}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       iV = new Map(kV.map(((VV, GV) => [VV, GV])));
+ 
+     function lV(VV) {
+       var GV;
+       return null !== (GV = iV.get(VV)) && void 0 !== GV ? GV : 0
+     }
+     const fV = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L981-L985` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L706) · [Before (L981-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L981-L985)

```diff
-       const mk = (0, Qk.b)(kk);
-       return 0 === mk ? (0, hk.x)(Math.round(kk)) : kk.toLocaleString(void 0, {
-         minimumFractionDigits: mk,
-         maximumFractionDigits: mk
-       })
+       return /^Key[A-Z]$/.test(VV) ? "letter" : /^(Digit|Numpad)\d$/.test(VV) ? "digit" : fV.has(VV) ? "symbol" : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L987-L993` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L708) · [Before (L987-L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L987-L993)

```diff
-     const Zk = [{
-       id: "superGems",
-       icon: (0, Jk.jsx)(xk.g, {})
-     }, {
-       id: "memberCores",
-       icon: (0, Jk.jsx)(xk.e, {})
-     }];
+     const yV = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L996-L1030` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L711) · [Before (L996-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/172.js#L996-L1030)

```diff
-       let {
-         earnings: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, ck.F)();
-       return null === mk ? (0, Jk.jsx)("td", {
-         children: "-"
-       }) : (0, Jk.jsxs)("td", {
-         className: "StudioLeaderboardEarnings",
-         children: [(0, Jk.jsx)("div", {
-           className: "StudioLeaderboardEarningsTotal",
-           children: dk(mk.total)
-         }), (0, Jk.jsx)("div", {
-           className: "StudioLeaderboardEarningsParts",
-           children: Zk.map((kk => {
- ... (19 more removed lines; see GitHub link above)
+       return 1 << yV.indexOf(VV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L4)

```diff
-   54944: (kk, mk, Gk) => {
+   43857: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L6)

```diff
-       onCreatorPurchaseGameMessage: () => Vm
+       default: () => eG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L20` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L26) · [Before (L8-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L20)

```diff
-     var Qk = Gk(2579),
-       hk = Gk(42122),
-       ck = Gk(1757),
-       xk = Gk(1935),
-       Hk = Gk(4915),
-       Jk = Gk(3231),
-       dk = Gk(5684);
-     Gk(4692);
-     var Zk = Gk(1424),
-       jk = Gk(4650),
-       Mk = Gk(4204),
-       nk = Gk(68),
-       ek = Gk(1291),
+     FV(7981), FV(9736), FV(9699);
+     var kV = FV(76),
+       iV = FV(7972),
+       lV = FV(1565),
+       fV = FV(7890),
+       KV = FV(1897),
+       yV = FV(1988),
+       IV = FV(2043),
+       dV = FV(1979),
+       XV = FV(2069),
+       MV = FV(9727),
+       LV = FV(9733),
+       jV = FV(7969),
+       RV = FV(9755),
+       eV = FV(1649),
+       gV = FV(1870),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L22-L57` → after: `L28-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L28-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L28-L53) · [Before (L22-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L22-L57)

```diff
-       Uk = Gk(1913);
-     class gk {
-       constructor(kk, mk) {
-         this.delayMs = kk, this.now = mk, this.readyAt = null, this.pressStartedAt = null
-       }
-       open() {
-         this.readyAt = this.now() + this.delayMs
-       }
-       isReady() {
-         return null !== this.readyAt && this.now() >= this.readyAt
-       }
-       pressStarted() {
-         this.pressStartedAt = this.now()
-       }
-       takeClick() {
-         const kk = this.pressStartedAt;
- ... (20 more removed lines; see GitHub link above)
+       tV = FV(9775),
+       qV = FV(5086),
+       AV = FV(2351),
+       TV = FV(7231),
+       cV = FV(10010),
+       pV = FV(9767),
+       aV = FV(1444);
+     const BV = 40,
+       mV = (0, kV.memo)((function(VV) {
+         let {
+           name: GV,
+           assets: FV,
+           picked: kV,
+           onPick: iV
+         } = VV;
+         const lV = (0, tV.m)(GV) ? (0, pV.i)(GV) : GV;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L59-L66` → after: `L55-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L55-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L55-L60) · [Before (L59-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L59-L66)

```diff
-           onKeyDownCapture: mk => {
-             if ("Enter" === mk.key || " " === mk.key) return mk.repeat || !kk.isReady() ? (mk.preventDefault(), void mk.stopPropagation()) : void kk.pressStarted()
-           }
-         }
-       }
-     }
-     var pk = Gk(1322);
-     const qk = 3e3;
+           children: (0, aV.jsx)(cV.c, {
+             name: GV,
+             assets: FV
+           })
+         })
+       }));
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L70-L74` → after: `L64-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L64-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L64-L67) · [Before (L70-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L70-L74)

```diff
-         disabled: mk = !1,
-         loading: Gk = !1,
-         onBuy: Qk,
-         analyticsClick: hk,
-         children: ck
+         names: GV,
+         assets: FV,
+         picked: kV,
+         onPick: iV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L76-L98` → after: `L69-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L69-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L69-L77) · [Before (L76-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L76-L98)

```diff
-       const [Hk] = (0, nk.useState)((() => new gk(qk, (() => performance.now())))), {
-         ready: Jk,
-         wrapperProps: dk
-       } = lk(Hk);
-       return (0, pk.jsxs)("div", {
-         className: Xk()("CreatorPurchaseBuy", {
-           CreatorPurchaseBuyFilling: !Jk
-         }),
-         ...dk,
-         children: [(0, pk.jsx)(Uk.k, {
-           disabled: mk,
-           loading: Gk,
-           padDefaultFocus: !0,
-           onClick: () => {
-             Hk.takeClick() && null === document.pointerLockElement && (hk && (0, xk.reportAnalyticsClick)(hk), Qk())
-           },
- ... (7 more removed lines; see GitHub link above)
+       const lV = (0, TV.b)();
+       return (0, aV.jsx)("div", {
+         className: "CreatorProductIconGrid",
+         children: (lV ? GV : GV.slice(0, BV)).map((VV => (0, aV.jsx)(mV, {
+           name: VV,
+           assets: FV,
+           picked: VV === kV,
+           onPick: iV
+         }, VV)))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L114-L115` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L83-L85) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L114-L115)

```diff
-         title: mk,
-         aside: Gk
+         picked: GV,
+         assets: FV,
+         onPick: iV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L117-L122` → after: `L87-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L87-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L87-L128) · [Before (L117-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L117-L122)

```diff
-       return (0, pk.jsxs)(vk.d, {
-         className: "CreatorPurchaseHeader",
-         children: [(0, pk.jsx)("span", {
-           className: "CreatorPurchaseTitle",
-           children: mk
-         }), Gk]
+       const {
+         t: fV
+       } = (0, lV.D)(), [KV, yV] = (0, kV.useState)((() => (0, tV.m)(GV) ? "symbols" : "items")), [IV, dV] = (0, kV.useState)(""), XV = (0, pV.k)(IV), MV = "" !== XV, {
+         shown: LV,
+         total: jV
+       } = (0, kV.useMemo)((() => (0, pV.d)(KV, XV)), [KV, XV]), RV = (0, kV.useMemo)((() => [{
+         value: "items",
+         label: fV("creatorMonetise:iconKind_items")
+       }, {
+         value: "symbols",
+         label: fV("creatorMonetise:iconKind_symbols")
+       }]), [fV]);
+       return (0, aV.jsxs)("div", {
+         className: "CreatorProductIconPicker",
+         children: [(0, aV.jsx)(AV.c, {
+           className: "CreatorProductIconSearch",
+ ... (26 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L128` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L140) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L128)

```diff
-         kind: mk
+         code: GV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L132` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L144) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L132)

```diff
-       } = (0, Zk.F)();
+       } = (0, lV.D)(), [iV, fV] = (0, ZV.j)(), yV = (0, kV.useRef)(null), IV = FV(iV ? "general:copied" : "general:copy");
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L134-L138` → after: `L146-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L146-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L146-L165) · [Before (L134-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L134-L138)

```diff
-         className: "CreatorPurchaseTestNotice",
-         children: [(0, pk.jsx)("div", {
-           children: Gk("creatorPurchase:testFree")
-         }), "membership" === mk && (0, pk.jsx)("div", {
-           children: Gk("creatorPurchase:testMembershipEnds")
+         className: "CodeSnippet",
+         children: [(0, aV.jsx)("pre", {
+           ref: yV,
+           className: "CodeSnippetText",
+           children: GV
+         }), (0, aV.jsx)("button", {
+           type: "button",
+           className: OV()("CodeSnippetCopy", {
+             CodeSnippetCopied: iV
+           }),
+           title: IV,
+           "aria-label": IV,
+           onClick: () => {
+             (0, rV.f)(GV).then(fV, (VV => {
+               console.error("Failed to copy a code snippet", VV), document.getSelection().selectAllChildren(yV.current)
+             }))
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L145-L146` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L195-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L195-L196) · [Before (L145-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L145-L146)

```diff
-         icon: mk,
-         className: Gk
+         kind: GV,
+         sku: FV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L148-L154` → after: `L198-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L198-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L198-L217) · [Before (L148-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L148-L154)

```diff
-       return (0, pk.jsxs)("div", {
-         className: Gk,
-         children: [(0, Tk.j)(mk) && (0, pk.jsx)(Sk.c, {
-           name: mk
-         }), !(0, Tk.j)(mk) && (0, pk.jsx)(uk.b, {
-           itemName: mk,
-           amount: 0
+       const {
+         t: kV
+       } = (0, lV.D)();
+       return (0, aV.jsxs)(aV.Fragment, {
+         children: [(0, aV.jsx)(WV, {
+           code: PV(GV, FV, {
+             prompt: kV(`creatorMonetise:codePrompt_${GV}`),
+             grant: kV(`creatorMonetise:codeGrant_${GV}`)
+           })
+         }), (0, aV.jsxs)("a", {
+           className: "StudioMonetiseLink StudioMonetiseArrowLink",
+           href: vV.f,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           onClick: VV => {
+             (0, uV.g)(VV, `${EV.c}${vV.f}`)
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L161-L162` → after: `L226-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L226-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L226-L238) · [Before (L161-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L161-L162)

```diff
-         prompt: mk,
-         price: Gk
+         kind: GV,
+         product: FV,
+         statusAction: iV,
+         form: fV,
+         assets: yV,
+         skuFollowsName: IV,
+         iconFollowsName: XV,
+         showCode: MV,
+         problemOf: LV,
+         update: jV,
+         showProblem: eV,
+         onSkuTyped: gV,
+         onPickIcon: YV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L165-L170` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L244-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L244-L247) · [Before (L165-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L165-L170)

```diff
-         className: Xk()("PremiumCurrencyPurchaseCard", {
-           CreatorPurchaseCardPriced: Boolean(Gk)
-         }),
-         children: [(0, pk.jsx)(Ek, {
-           icon: mk.icon,
-           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
+         className: "CreatorProductEditorForm",
+         children: [null !== FV && (0, aV.jsx)(nV.h, {
+           product: FV,
+           action: iV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L172-L177` → after: `L249-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L249-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L249-L348) · [Before (L172-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L172-L177)

```diff
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, pk.jsx)("b", {
-             children: mk.name
-           }), "" !== mk.description && (0, pk.jsx)("span", {
-             className: "CreatorPurchaseDescription",
-             children: mk.description
+           className: "CreatorProductEditorTop",
+           "data-pad-initial-area": !0,
+           children: [(0, aV.jsxs)(dV.W, {
+             className: "CreatorProductEditorIcon",
+             ariaLabel: wV("creatorMonetise:iconChange"),
+             onClick: YV,
+             children: [(0, aV.jsx)(cV.c, {
+               name: fV.icon,
+               assets: yV
+             }), (0, aV.jsx)("span", {
+               className: "CreatorProductEditorIconLabel",
+               children: (0, aV.jsx)(KV.e, {
+                 name: "pen"
+               })
+             })]
+           }), (0, aV.jsx)(JV.c, {
+ ... (84 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L179` → after: `L350-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L350-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L350-L356) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L179)

```diff
-         }), Gk]
+         }), MV && (0, aV.jsx)(JV.c, {
+           label: wV("creatorMonetise:codeLabel"),
+           children: (0, aV.jsx)(HV, {
+             kind: GV,
+             sku: fV.sku
+           })
+         })]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L185-L186` → after: `L362-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L362-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L362-L367) · [Before (L185-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L185-L186)

```diff
-         hint: mk,
-         label: Gk
+         kind: GV,
+         price: FV,
+         locked: kV,
+         problem: iV,
+         onChange: fV,
+         onBlur: KV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L188-L196` → after: `L369-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L369-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L369-L392) · [Before (L188-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L188-L196)

```diff
-       return (0, pk.jsxs)(pk.Fragment, {
-         children: [(0, pk.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: mk
-         }), (0, pk.jsx)(Uk.k, {
-           loading: !0,
-           className: "CreatorPurchaseWait",
-           children: Gk
-         })]
+       const {
+         t: yV
+       } = (0, lV.D)();
+       return (0, aV.jsx)(JV.c, {
+         label: yV(`creatorMonetise:priceLabel_${GV}`),
+         caption: yV(kV ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${GV}`, UV.g),
+         problem: iV,
+         children: (0, aV.jsxs)("div", {
+           className: "CreatorProductEditorPrice",
+           children: [(0, aV.jsx)(xV.e, {
+             kind: GV
+           }), kV && (0, aV.jsx)("div", {
+             className: "CreatorProductEditorPriceLocked",
+             children: FV
+           }), !kV && (0, aV.jsx)(AV.c, {
+             className: "CreatorProductEditorInput",
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L202-L203` → after: `L401-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L401-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L401-L406) · [Before (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L202-L203)

```diff
-         messageKey: mk,
-         onRetry: Gk
+         kind: GV,
+         game: FV,
+         product: iV,
+         assets: fV,
+         onSaved: KV,
+         close: yV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L205-L218` → after: `L408-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L408-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L408-L557) · [Before (L205-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L205-L218)

```diff
-       return (0, pk.jsx)(ik.f, {
-         messageKey: mk,
-         retry: Gk,
-         unwrapped: !0,
-         noticeClassName: "CreatorPurchaseNotice",
-         buttonClassName: "CreatorPurchaseRetry",
-         padDefaultFocus: !0
-       })
-     }
- 
-     function bk() {
-       return (0, pk.jsx)("div", {
-         className: "CreatorPurchaseBundlesLoading",
-         children: (0, pk.jsx)(Dk.b, {})
+       const {
+         t: IV
+       } = (0, lV.D)(), {
+         userContext: XV
+       } = (0, YV.e)(), MV = null === iV, [LV, jV] = (0, kV.useState)((() => null === iV ? (0, UV.G)(GV) : (0, UV.e)(iV))), [RV, eV] = (0, kV.useState)(new Set), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(!1), [AV, TV] = (0, kV.useState)(!1), [cV, BV] = (0, kV.us … [truncated]
+       (0, kV.useEffect)((() => {
+         if (MV) return (0, wV.d)((() => {
+           (0, pV.f)()
+         }))
+       }), [MV]);
+       const uV = (0, UV.k)(GV, LV, MV ? FV.products : null),
+         rV = Object.keys(uV).length > 0,
+         ZV = (0, UV.D)(iV, LV),
+         WV = VV => {
+           EV(null), jV((GV => ({
+             ...GV,
+ ... (134 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L224-L228` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L565) · [Before (L224-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L224-L228)

```diff
-         ending: {
-           messageKey: mk,
-           tone: Gk
-         },
-         item: Qk
+         JC: GV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L232-L239` → after: `L569-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L569-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L569-L588) · [Before (L232-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L232-L239)

```diff
-       } = (0, Zk.F)();
-       return (0, pk.jsx)("div", {
-         className: Xk()("CreatorPurchaseNotice", {
-           CreatorPurchaseFailed: "failed" === Gk
-         }),
-         children: hk(mk, {
-           item: Qk
-         })
+       } = (0, lV.D)();
+       return (0, aV.jsxs)(eV.e, {
+         level: 2,
+         surface: "card",
+         className: "CreatorProductEmpty",
+         children: [(0, aV.jsx)("ol", {
+           className: "CreatorProductEmptySteps",
+           children: GG.map(((VV, GV) => (0, aV.jsxs)("li", {
+             children: [(0, aV.jsx)("span", {
+               className: "CreatorProductEmptyStepNumber",
+               children: GV + 1
+             }), FV(`creatorMonetise:${VV}`)]
+           }, VV)))
+         }), (0, aV.jsxs)(dV.h, {
+           className: "CreatorProductEmptyAdd",
+           onClick: GV,
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L246-L250` → after: `L595-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L595-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L595-L602) · [Before (L246-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L246-L250)

```diff
-         shortBy: Gk,
-         source: Qk,
-         onPaid: hk,
-         onLogIn: ck,
-         onOpenStore: xk
+         kind: FV,
+         game: iV,
+         countBySku: fV,
+         assets: yV,
+         canEdit: IV,
+         isDeveloper: XV,
+         onProduct: MV,
+         onDeleted: LV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L254-L282` → after: `L606-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L606-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L606-L647) · [Before (L254-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L254-L282)

```diff
-       } = (0, Zk.F)(), {
-         bundles: Jk,
-         loadFailed: dk,
-         retry: jk,
-         purchaseUnderWay: ek,
-         notice: Uk,
-         buyBundle: gk
-       } = (0, Rk.e)(ck), [lk, qk] = (0, nk.useState)(null), Tk = (0, pk.jsx)("div", {
-         className: "CreatorPurchaseShort SmallTextBold",
-         children: Hk("creatorPurchase:shortBy", {
-           amount: Gk.toLocaleString()
-         })
-       });
-       if (dk) return (0, pk.jsxs)(pk.Fragment, {
-         children: [Tk, (0, pk.jsx)(Kk, {
-           messageKey: "homePage:premiumCurrencyBundlesUnavailable",
- ... (13 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), [eV, gV] = (0, kV.useState)(void 0), YV = (0, kV.useMemo)((() => (0, bV.A)(iV.products.filter((VV => VV.kind === FV)))), [iV.products, FV]), wV = YV.filter((VV => "approved" === VV.status || "pendingReview" === VV.status)).length >= RV.l[FV], oV = IV && "pr … [truncated]
+         gV(VV)
+       }), []), tV = (0, kV.useCallback)((() => {
+         gV(null)
+       }), []), qV = (0, kV.useCallback)((() => {
+         gV(void 0)
+       }), []), AV = void 0 === eV || null === eV ? null : null !== (GV = YV.find((VV => VV.sku === eV))) && void 0 !== GV ? GV : null;
+       return (0, aV.jsxs)("section", {
+         className: "StudioMonetiseSection",
+         children: [(0, aV.jsxs)("div", {
+           className: "CreatorProductListHead",
+           children: [(0, aV.jsxs)("div", {
+             className: "CreatorProductListTitle",
+             children: [(0, aV.jsxs)("h2", {
+               className: "StudioMonetiseSectionTitle",
+               children: [(0, aV.jsx)(xV.e, {
+ ... (26 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L284-L307` → after: `L649-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L649-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L649-L657) · [Before (L284-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L284-L307)

```diff
-             const mk = kk === uk;
-             return (0, pk.jsxs)("button", {
-               type: "button",
-               className: Xk()("CreatorPurchaseBundle", {
-                 Selected: mk
-               }),
-               "aria-pressed": mk,
-               disabled: ek,
-               onClick: () => {
-                 qk(kk.sku)
-               },
-               children: [(0, pk.jsxs)("span", {
-                 className: "CreatorPurchaseBundleGems",
-                 children: [(0, pk.jsx)(Mk.f, {
-                   amount: kk.amount,
-                   className: "CreatorPurchaseBundleAmount"
- ... (8 more removed lines; see GitHub link above)
+             var GV;
+             return (0, aV.jsx)(VG.e, {
+               product: VV,
+               count: null === fV ? null : null !== (GV = fV.get(VV.sku)) && void 0 !== GV ? GV : 0,
+               assets: yV,
+               isDeveloper: XV,
+               onEdit: IV ? OV : void 0,
+               onProduct: MV,
+               onDeleted: LV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L310-L334` → after: `L660-L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L660-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L660-L666) · [Before (L310-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L310-L334)

```diff
-         }), Sk && Dk > 0 && (0, pk.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: Hk("creatorPurchase:leftOver", {
-             amount: Dk.toLocaleString()
-           })
-         }), !Sk && (0, pk.jsx)(Ik.b, {
-           className: "CreatorPurchaseMoreGems",
-           onClick: xk,
-           children: Hk("creatorPurchase:getMoreGems")
-         }), (0, pk.jsx)(ik.c, {
-           notice: Uk,
-           className: "CreatorPurchaseNotice"
-         }), (0, pk.jsx)(Ck, {
-           loading: ek,
-           analyticsClick: {
-             id: "creator_purchase.bundle_suggestion",
- ... (9 more removed lines; see GitHub link above)
+         }), void 0 !== eV && (null === eV || null !== AV) && (0, aV.jsx)(QV, {
+           kind: FV,
+           game: iV,
+           product: AV,
+           assets: yV,
+           onSaved: MV,
+           close: qV
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L338-L339` → after: `L670-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L670-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L670-L692) · [Before (L338-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L338-L339)

```diff
-     var Nk = Gk(2983),
-       Wk = Gk(39232);
+     var iG = FV(481),
+       lG = FV(4260),
+       fG = FV(9716);
+     const KG = [{
+         id: "superGems",
+         icon: (0, aV.jsx)(lG.l, {}),
+         lead: !0
+       }, {
+         id: "members",
+         icon: (0, aV.jsx)(KV.e, {
+           name: "user-group"
+         })
+       }, {
+         id: "coresDelegated",
+         icon: (0, aV.jsx)(lG.i, {})
+       }],
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L343-L351` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L696-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L696-L699) · [Before (L343-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L343-L351)

```diff
-         prompt: mk,
-         buy: Gk,
-         store: Qk,
-         data: hk,
-         spendable: ck,
-         shortOutcome: xk,
-         endings: Hk,
-         gaveUp: Jk,
-         onShort: dk
+         label: GV,
+         icon: FV,
+         value: kV,
+         lead: iV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L353-L355` → after: `L701-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L701-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L701-L706) · [Before (L353-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L353-L355)

```diff
-       const Zk = (0, Nk.b)(),
-         [jk, Mk] = (0, nk.useState)({
-           kind: "choose"
+       return (0, aV.jsxs)(eV.e, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: OV()("StudioMonetiseSalesStat", {
+           StudioMonetiseSalesStatLead: iV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L357-L440` → after: `L708-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L708-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L708-L715) · [Before (L357-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L357-L440)

```diff
-         ek = (0, nk.useCallback)((() => {
-           (async () => {
-             let kk;
-             Mk({
-               kind: "buying"
-             });
-             try {
-               kk = await Gk(mk.price)
-             } catch (hk) {
-               console.error("Creator purchase: sending failed", mk.sku, hk), kk = "failed"
-             }
-             if ("purchased" !== kk) {
-               if (Zk.current) kk === xk ? (await dk(), Zk.current && Mk({
-                 kind: "choose"
-               })) : Mk({
-                 kind: "ended",
- ... (68 more removed lines; see GitHub link above)
+         children: [(0, aV.jsxs)("span", {
+           className: "StudioMonetiseSalesStatLabel",
+           children: [FV, GV]
+         }), (0, aV.jsx)("span", {
+           className: "StudioMonetiseSalesStatValue",
+           children: kV
+         })]
+       })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L446-L449` → after: `L720-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L720-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L720-L722) · [Before (L446-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L446-L449)

```diff
-         prompt: Qk,
-         buy: hk,
-         onLogIn: ck,
-         onOpenStore: xk
+         state: GV,
+         hasApproved: FV,
+         earnings: kV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L453-L480` → after: `L726-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L726-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L726-L771) · [Before (L453-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L453-L480)

```diff
-       } = (0, Zk.F)(), Jk = (0, jk.usePremiumCurrencyWalletState)(), dk = null !== (mk = null === (Gk = Jk.data) || void 0 === Gk ? void 0 : Gk.balance) && void 0 !== mk ? mk : null, nk = zk(jk.premiumCurrencyWalletStore, {
-         skip: Qk.isTest
-       }), {
-         step: ek,
-         purchase: Xk,
-         onPaid: Uk
-       } = Vk({
-         prompt: Qk,
-         buy: hk,
-         store: jk.premiumCurrencyWalletStore,
-         data: Jk.data,
-         spendable: kk => kk.balance,
-         shortOutcome: "notEnough",
-         endings: Ak,
-         gaveUp: yk,
-         onShort: Fk
- ... (12 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), fV = "loaded" === GV.status && (GV.data.superGems > 0 || GV.data.bySku.length > 0);
+       return FV || fV || "error" === GV.status ? (0, aV.jsxs)("section", {
+         className: "StudioMonetiseSection StudioMonetiseSales",
+         children: [(0, aV.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, aV.jsx)(KV.e, {
+             name: "coins"
+           }), iV("creatorMonetise:salesTitle")]
+         }), (0, aV.jsx)("ul", {
+           className: "StudioMonetiseSalesStats",
+           children: KG.map((VV => {
+             let {
+               id: FV,
+               icon: kV,
+               lead: lV
+             } = VV;
+ ... (30 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L527-L528` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L780) · [Before (L527-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L527-L528)

```diff
-       });
-       var ik
+       }) : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L530-L547` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L782) · [Before (L530-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L530-L547)

```diff
-     var rk = Gk(2702),
-       sk = Gk(10009),
-       km = Gk(4658),
-       mm = Gk(5748),
-       Gm = Gk(10051),
-       Qm = Gk(2711),
-       hm = Gk(2672),
-       cm = Gk(3184),
-       xm = Gk(10072),
-       Hm = Gk(450),
-       Jm = Gk(5104),
-       dm = Gk(5136),
-       Zm = Gk(10014),
-       jm = Gk(10021),
-       Mm = Gk(10023),
-       nm = Gk(4156),
- ... (2 more removed lines; see GitHub link above)
+     const XG = [];
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L551-L559` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L786) · [Before (L551-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L551-L559)

```diff
-         item: mk,
-         coresNeeded: Gk,
-         sku: Qk,
-         upgrading: hk,
-         heldPlan: ck,
-         noPlan: xk,
-         tooFewSold: Hk,
-         onPaid: Jk,
-         onLogIn: dk
+         status: GV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L563-L577` → after: `L790-L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L790-L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L790-L793) · [Before (L563-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L563-L577)

```diff
-       } = (0, Zk.F)(), {
-         plans: Mk,
-         loadFailed: nk,
-         retry: ek,
-         purchaseUnderWay: Xk,
-         subscribeHeld: Uk,
-         notice: gk,
-         subscribePlan: lk,
-         changePlan: qk
-       } = (0, jm.d)(dk, {
-         inPopup: !0
-       }), Rk = (0, Mm.e)(Zm.o, null !== ck), Pk = null !== Rk.subscription && Rk.subscription.info.currentPeriodEnd <= Date.now();
-       if (nk) return (0, pk.jsx)(Kk, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: ek
+       } = (0, lV.D)(), [fV, yV] = (0, kV.useState)(!1), IV = (0, jV.r)(GV, !0).canAccept && iV.e, LV = (0, aV.jsxs)(aV.Fragment, {
+         children: [(0, aV.jsx)(KV.e, {
+           name: jV.o.icon
+         }), FV(jV.o.labelKey)]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L579-L607` → after: `L795-L801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L795-L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L795-L801) · [Before (L579-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L579-L607)

```diff
-       if (null === Mk || Rk.loading) return (0, pk.jsx)(bk, {});
-       if (null !== ck && Pk) return ck;
-       const Lk = null === hk ? (0, Zm.s)(Mk, Gk) : (0, Zm.s)((0, Zm.g)(Mk, hk.from.levels), hk.cores);
-       if (null === Lk) return 0 === Mk.length ? xk : Hk;
-       const Ik = (0, Jm.h)(jk, Lk.pkg, "long"),
-         Tk = 1 === Gk;
-       let vk = "creatorPurchase:planNeedsBigger";
-       return null !== hk ? vk = Tk ? "creatorPurchase:planUpgrade_one" : "creatorPurchase:planUpgrade_other" : Lk.cores === Gk && (vk = Tk ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, pk.jsxs)(pk.Fragment, {
-         children: [(0, pk.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: jk(vk, {
-             item: mk,
-             count: Gk,
-             cores: Lk.cores,
-             price: Ik,
-             lock: (0, Hm.Y)(rk.e)
- ... (13 more removed lines; see GitHub link above)
+       return (0, aV.jsxs)("div", {
+         className: "StudioGameMonetiseEnable",
+         children: [(0, aV.jsx)("p", {
+           children: FV(null !== GV.agreement ? "creatorMonetise:reacceptLine" : jV.o.lineKey)
+         }), IV && (0, aV.jsx)(dV.h, {
+           onClick: () => {
+             yV(!0)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L609-L616` → after: `L803-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L803-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L803-L809) · [Before (L609-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L609-L616)

```diff
-           onBuy: () => {
-             !async function() {
-               const kk = function(kk) {
-                   return `creatorMembership:${kk}`
-                 }(Qk),
-                 mk = await (null === hk ? lk(Lk, kk) : qk(hk.from, Lk, kk));
-               "completed" === (null === mk || void 0 === mk ? void 0 : mk.kind) && Jk()
-             }()
+           children: LV
+         }), !IV && (0, aV.jsx)(dV.h, {
+           to: XV.u.monetise,
+           children: LV
+         }), fV && (0, aV.jsx)(MV.b, {
+           close: () => {
+             yV(!1)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L618-L620` → after: `L811-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L811-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L811-L813) · [Before (L618-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L618-L620)

```diff
-           children: jk(null === hk ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
-         }), (0, Xm.d)() && (0, pk.jsx)(Xm.b, {
-           pkg: Lk.pkg
+           mode: {
+             kind: "accept"
+           }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L628-L631` → after: `L820-L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L820-L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L820-L825) · [Before (L628-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L628-L631)

```diff
-         cores: Qk,
-         appStorePlanChange: hk,
-         tooFewSold: ck,
-         ...xk
+         schematicId: GV,
+         gameName: FV,
+         published: iV,
+         earnings: IV,
+         isOwner: dV,
+         isDeveloper: XV
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L633-L639` → after: `L827-L847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L827-L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L827-L847) · [Before (L633-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L633-L639)

```diff
-       const Hk = (0, Mm.e)(Zm.o, !0),
-         Jk = (0, jm.h)(Hk),
-         dk = null !== (mk = null === (Gk = Hk.subscription) || void 0 === Gk ? void 0 : Gk.storePage) && void 0 !== mk ? mk : null;
-       if (Hk.loading) return (0, pk.jsx)(bk, {});
-       if (Hk.loadFailed && !Hk.loaded) return (0, pk.jsx)(Kk, {
-         messageKey: "creatorPurchase:planLoadFailed",
-         onRetry: Hk.reload
+       const {
+         t: MV
+       } = (0, lV.D)(), {
+         state: LV,
+         onProduct: jV,
+         onDeleted: RV
+       } = (0, hV.A)(GV), eV = (0, hV.L)(GV), gV = (0, kV.useMemo)((() => "loaded" === eV.status ? new Map(eV.data.bySku.map((VV => {
+         let {
+           sku: GV,
+           count: FV
+         } = VV;
+         return [GV, FV]
+       }))) : null), [eV]), YV = (0, fV.c)(), wV = "loaded" === LV.status ? LV.data.products : XG, oV = (0, kV.useMemo)((() => ({
+         schematicId: GV,
+         name: FV,
+         published: iV,
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L641-L657` → after: `L849-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L849-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L849-L888) · [Before (L641-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L641-L657)

```diff
-       if (null === Jk) {
-         const kk = hk && (0, Xm.d)() && "appStore" === (null === dk || void 0 === dk ? void 0 : dk.store) ? dk.url : null;
-         return null === kk ? xk.noPlan : (0, pk.jsx)(lm, {
-           url: kk,
-           cores: Qk,
-           sku: xk.sku,
-           tooFewSold: ck
-         })
-       }
-       return (0, pk.jsx)(Um, {
-         ...xk,
-         upgrading: {
-           from: Jk,
-           cores: Qk
-         },
-         heldPlan: null,
- ... (1 more removed lines; see GitHub link above)
+       if ("error" === LV.status) return (0, aV.jsx)("div", {
+         className: "StudioPageMessage",
+         children: MV("creatorMonetise:productsFailed")
+       });
+       const OV = wV.some((VV => "approved" === VV.status)),
+         tV = XV && !dV && wV.some((VV => (0, bV.p)(VV)));
+       return (0, aV.jsxs)(aV.Fragment, {
+         children: [tV && (0, aV.jsx)("div", {
+           className: "StudioMonetiseDevNote SmallTextLight",
+           children: MV("creatorMonetise:devOnly")
+         }), OV && !iV && (0, aV.jsxs)("div", {
+           className: "StudioMonetiseNotice",
+           children: [(0, aV.jsx)(KV.e, {
+             name: "lock"
+           }), MV("creatorMonetise:gameUnpublished")]
+         }), (0, aV.jsx)(dG, {
+ ... (24 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L663-L666` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L894) · [Before (L663-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L663-L666)

```diff
-         url: mk,
-         cores: Gk,
-         sku: Qk,
-         tooFewSold: hk
+         ownerDbId: GV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L670-L691` → after: `L898-L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L898-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L898-L904) · [Before (L670-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L670-L691)

```diff
-       } = (0, Zk.F)(), {
-         plans: xk,
-         loadFailed: Jk,
-         retry: dk
-       } = (0, jm.d)(Hk.d, {
-         inPopup: !0
-       });
-       return Jk ? (0, pk.jsx)(Kk, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: dk
-       }) : null === xk ? (0, pk.jsx)(bk, {}) : null === (0, Zm.s)(xk, Gk) ? hk : (0, pk.jsx)(Uk.ab, {
-         className: "CreatorPurchaseMemberCores",
-         analyticsClick: {
-           id: "creator_purchase.store_plan_page",
-           value: Qk
-         },
- ... (6 more removed lines; see GitHub link above)
+       } = (0, lV.D)();
+       return (0, aV.jsxs)(IV.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: (0, vV.c)(GV),
+         children: [FV("creatorMonetise:creatorDashboard"), (0, aV.jsx)(KV.e, {
+           name: "arrow-right"
+         })]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L716-L740` → after: `L910-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L910-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L910-L911) · [Before (L716-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L716-L740)

```diff
-         shortfall: mk,
-         plural: Gk
-       } = kk;
-       const {
-         t: Qk,
-         selectedLanguage: hk
-       } = (0, Zk.F)(), ck = qm.freeFrom[Gk];
-       return (0, pk.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Qk(ck, {
-           memberships: (0, xm.b)(hk.code, ck, mk.toEnd),
-           date: (0, Gm.c)(hk.code, ck, mk.until)
-         })
-       })
-     }
- 
- ... (9 more removed lines; see GitHub link above)
+         isDeveloper: GV,
+         ...FV
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L744-L774` → after: `L915-L924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L915-L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L915-L924) · [Before (L744-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L744-L774)

```diff
-       } = (0, Zk.F)(), dk = (0, hm.useMemberCorePlansSold)(), jk = 1 === mk.shortBy ? "one" : "other", Mk = qm["ownTooFew" === mk.kind ? "more" : "free"][jk], nk = (0, pk.jsx)("div", {
-         className: "CreatorPurchaseShort SmallTextBold",
-         children: Jk(Mk, {
-           count: mk.shortBy
-         })
-       }), ek = (0, pk.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Jk("creatorPurchase:coresNotSoldHere")
-       }), Xk = dk && (0, pm.g)(mk), gk = kk => (0, pk.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Jk("creatorPurchase:noPlanGivesCores", {
-           cores: String(kk)
-         })
-       }), lk = (0, pk.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Jk("creatorPurchase:coresRanOutHint")
- ... (15 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), iV = (0, jV.v)(void 0, {
+         refresh: !0
+       });
+       if ("loading" === iV.kind) return (0, aV.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, aV.jsx)(yV.c, {})
+       });
+       if ("error" === iV.kind) return (0, aV.jsx)("div", {
+         className: "StudioPageMessage",
+         children: kV("creatorMonetise:failedToLoad")
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L905-L991` → after: `L927-L940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L927-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L927-L940) · [Before (L905-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L905-L991)

```diff
-         t: xk
-       } = (0, Zk.F)(), Hk = (0, km.h)(sk.d, !1), {
-         reading: Jk,
-         read: dk
-       } = zk(sk.d, {
-         skip: Gk.isTest,
-         watch: im
-       }), jk = (0, nk.useCallback)((() => {
-         dk()
-       }), [dk]), {
-         step: ek,
-         purchase: Xk,
-         onPaid: Uk
-       } = Vk({
-         prompt: Gk,
-         buy: Qk,
- ... (71 more removed lines; see GitHub link above)
+         tab: fV
+       } = iV.status;
+       return (0, aV.jsxs)(aV.Fragment, {
+         children: ["monetiseManage" === fV && (0, aV.jsx)(LG, {
+           ...FV,
+           isOwner: !0,
+           isDeveloper: GV
+         }), "monetiseRevoked" === fV && (0, aV.jsx)(LV.c, {
+           status: iV.status
+         }), "monetiseOnboarding" === fV && (0, aV.jsx)(MG, {
+           status: iV.status
+         }), null === fV && (0, aV.jsx)("div", {
+           className: "StudioPageMessage",
+           children: kV("creatorMonetise:notOpenYet")
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1112-L1114` → after: `L947-L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L947-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L947-L949) · [Before (L1112-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L1112-L1114)

```diff
-         prompt: mk,
-         gate: Gk,
-         close: Qk
+         isOwner: GV,
+         isDeveloper: FV,
+         ...kV
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1122-L1185` → after: `L952-L959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L952-L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L952-L959) · [Before (L1122-L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L1122-L1185)

```diff
-         className: "CreatorPurchaseSuccess",
-         style: {
-           "--okDelay": `${Dm}ms`
-         },
-         children: [(0, pk.jsx)(ak, {
-           title: hk("creatorPurchase:got", {
-             item: mk.name
-           }),
-           aside: mk.isTest && (0, pk.jsx)("span", {
-             className: "CreatorPurchaseTestBadge",
-             children: hk("creatorPurchase:testBadge")
-           })
-         }), (0, pk.jsxs)("div", {
-           className: "CreatorPurchaseSuccessBody",
-           children: [(0, pk.jsxs)("div", {
-             className: "CreatorPurchaseSuccessStage",
- ... (48 more removed lines; see GitHub link above)
+         className: "StudioMonetise StudioGameMonetise",
+         children: [GV && (0, aV.jsx)(RG, {
+           ...kV,
+           isDeveloper: FV
+         }), !GV && (0, aV.jsx)(LG, {
+           ...kV,
+           isOwner: !1,
+           isDeveloper: FV
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1369-L1518` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L964) · [Before (L1369-L1518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L1369-L1518)

```diff
-   10041: (kk, mk, Gk) => {
-     function Qk(kk, mk) {
-       return kk.active.reduce(((kk, mk) => kk + mk.cores), mk)
-     }
- 
-     function hk(kk, mk, Gk) {
-       const hk = mk - kk.freeCores;
-       if (hk <= 0) return null;
-       const ck = Qk(kk, mk);
-       if (kk.ownedCores < mk) return {
-         shortBy: hk,
-         kind: "ownTooFew",
-         owned: kk.ownedCores,
-         delegated: ck - mk,
-         upgradeTo: ck
-       };
- ... (134 more removed lines; see GitHub link above)
+   9716: (VV, GV, FV) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1524-L1647` → after: `L970-L975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L970-L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L970-L975) · [Before (L1524-L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L1524-L1647)

```diff
-     var Qk = Gk(68),
-       hk = Gk(4658),
-       ck = Gk(1958),
-       xk = Gk(2122),
-       Hk = Gk(1355),
-       Jk = Gk(1362);
-     class dk extends hk.b {
-       constructor() {
-         super("MemberCore delegations", ((kk, mk) => ck.b.makeSocialApiRequest("/social/membercores/mine", kk, {}, {
-           retries: mk ? 0 : 1,
-           minTimeout: 3e3
-         })))
-       }
-       refetchWhileShown() {
-         return this.watchAccount(), this.refreshOnPush(xk.d, "memberships")
-       }
- ... (108 more removed lines; see GitHub link above)
+     var kV = FV(9704),
+       iV = FV(786),
+       lV = FV(1565),
+       fV = FV(4260),
+       KV = FV(1878),
+       yV = FV(1444);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1650-L1663` → after: `L978-L982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L978-L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L978-L982) · [Before (L1650-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L1650-L1663)

```diff
-       return (0, Qk.useMemo)((() => null === kk ? [] : (0, Jk.c)(kk)), [kk])
-     }
- 
-     function Mk(kk) {
-       let {
-         subscription: mk,
-         reload: Gk
-       } = kk;
-       const Qk = jk(Zk(mk) ? mk.actions.changeTo : null);
-       return xk.memberCoreUpgradesOffered && null !== mk && 0 !== Qk.length ? {
-         subscription: mk,
-         levels: Qk,
-         reload: Gk
-       } : null
+       const GV = (0, kV.b)(VV);
+       return 0 === GV ? (0, iV.I)(Math.round(VV)) : VV.toLocaleString(void 0, {
+         minimumFractionDigits: GV,
+         maximumFractionDigits: GV
+       })
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1668` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L994) · [Before (L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L1668)

```diff
-         subscription: mk
+         earnings: GV
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1766-L1786` → after: `L997-L1024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L997-L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L997-L1024) · [Before (L1766-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L1766-L1786)

```diff
-         userContext: hk
-       } = (0, Hk.b)(), lk = (0, dk.usePurchasesAllowed)(), pk = mk && lk, qk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.placementId) && void 0 !== Gk ? Gk : null, Ck = (0, Qk.useRef)(kk);
-       Ck.current = kk;
-       const [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(!1), [Ik, Tk] = (0, Qk.useState)(!1), [vk, Sk] = (0, Qk.useState)(null), [uk, Dk] = (0, Qk.useState)(0);
-       (0, Qk.useEffect)((() => {
-         if (!pk) return;
-         let kk = !1;
-         const mk = () => {
-           (async function(kk) {
-             var mk, Gk;
-             const [Qk, hk] = await Promise.all([(0, Xk.getBillingClient)().getSubscriptions(), null === kk ? [] : (0, ek.i)(kk.placementId)]), ck = void 0 === (null === kk || void 0 === kk ? void 0 : kk.renewalPlacementIdOf) ? void 0 : Uk(Qk, kk.entitlementId), xk = void 0 === ck … [truncated]
-             return [Qk, null === xk ? hk : await (0, ek.i)(xk)]
-           })(Ck.current).then((mk => {
-             let [Gk, Qk] = mk;
-             kk || (Pk({
-               for: hk,
- ... (5 more removed lines; see GitHub link above)
+         t: FV
+       } = (0, lV.D)();
+       return null === GV ? (0, yV.jsx)("td", {
+         children: "-"
+       }) : (0, yV.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, yV.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: IV(GV.total)
+         }), (0, yV.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: dV.map((VV => {
+             let {
+               id: kV,
+               icon: iV
+             } = VV;
+ ... (12 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1788-L2130` → after: `L1026-L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L1026-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L1026-L1027) · [Before (L1788-L2130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/173.js#L1788-L2130)

```diff
-         };
-         mk();
-         const Gk = Jk.d.addRefetchListener("billing", mk);
-         return () => {
-           kk = !0, Gk()
-         }
-       }), [pk, hk, qk, uk]);
-       const ak = pk && null !== kk && null !== Rk && Rk.for === hk,
-         wk = ak ? function(kk, mk, Gk, Qk) {
-           var hk, Hk;
-           const Jk = (0, nk.b)(kk.customerInfo, mk, Qk),
-             Zk = null === Jk ? void 0 : Uk(kk, mk);
-           if (null === Jk || void 0 === Zk) return null;
-           const [Mk, ek] = Zk, Xk = (0, dk.getBillingStore)(), lk = (0, dk.getBillingSurface)(), pk = gk(ek), qk = ek.store === Xk && null !== (hk = Gk.find((kk => kk.productId === pk))) && void 0 !== hk ? hk : null;
-           return {
-             key: Mk,
- ... (327 more removed lines; see GitHub link above)
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L4)

```diff
-   43293: (kk, mk, Gk) => {
+   54804: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L6-L8)

```diff
-       emptyColumnHeight: () => pk,
-       loadHeatmapSchematic: () => qk,
-       readSchematicBlocks: () => Ck
+       onCreatorPurchaseGameMessage: () => PG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L10` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L21) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L10)

```diff
-     var Qk = Gk(3436),
+     var kV = FV(2645),
+       iV = FV(42162),
+       lV = FV(1863),
+       fV = FV(1996),
+       KV = FV(4964),
+       yV = FV(3249),
+       IV = FV(5679);
+     FV(4759);
+     var dV = FV(2727),
+       XV = FV(1565),
+       MV = FV(4713),
+       LV = FV(4260),
+       jV = FV(76),
+       RV = FV(1414),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L12-L19` → after: `L23-L1013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L23-L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L23-L1013) · [Before (L12-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L12-L19)

```diff
-       ck = Gk(3398),
-       xk = Gk(43300),
-       Hk = Gk(906),
-       Jk = Gk(9761),
-       dk = Gk(43317);
-     const Zk = [{
-         name: "x",
-         type: "int"
+       gV = FV(1979);
+     class YV {
+       constructor(VV, GV) {
+         this.delayMs = VV, this.now = GV, this.readyAt = null, this.pressStartedAt = null
+       }
+       open() {
+         this.readyAt = this.now() + this.delayMs
+       }
+       isReady() {
+         return null !== this.readyAt && this.now() >= this.readyAt
+       }
+       pressStarted() {
+         this.pressStartedAt = this.now()
+       }
+       takeClick() {
+         const VV = this.pressStartedAt;
+ ... (975 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L21-L22` → after: `L1015-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1015-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1015-L1020) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L21-L22)

```diff
-         name: "y",
-         type: "int"
+         angle: 180,
+         reach: 1.1,
+         delayMs: 0,
+         colour: 1,
+         size: 1.2,
+         spin: -540
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L24-L29` → after: `L1022-L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1022-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1022-L1027) · [Before (L24-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L24-L29)

```diff
-         name: "z",
-         type: "int"
-       }],
-       jk = [{
-         name: "name",
-         type: "string"
+         angle: -15,
+         reach: .8,
+         delayMs: 30,
+         colour: 2,
+         size: .8,
+         spin: -360
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L31-L35` → after: `L1029-L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1029-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1029-L1034) · [Before (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L31-L35)

```diff
-         name: "startOffset",
-         type: {
-           type: "record",
-           fields: Zk
-         }
+         angle: -165,
+         reach: .8,
+         delayMs: 30,
+         colour: 3,
+         size: .8,
+         spin: 360
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L37-L41` → after: `L1036-L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1036-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1036-L1076) · [Before (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L37-L41)

```diff
-         name: "dimensions",
-         type: {
-           type: "record",
-           fields: Zk
-         }
+         angle: 15,
+         reach: .95,
+         delayMs: 60,
+         colour: 4,
+         size: 1,
+         spin: 450
+       }, {
+         angle: 165,
+         reach: .95,
+         delayMs: 60,
+         colour: 0,
+         size: 1,
+         spin: -450
+       }, {
+         angle: -30,
+         reach: 1,
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L43-L51` → after: `L1078-L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1078-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1078-L1240) · [Before (L43-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L43-L51)

```diff
-         name: "chunkData",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             fields: [...Zk, {
-               name: "rle",
-               type: "bytes"
-             }]
+         angle: -60,
+         reach: .6,
+         delayMs: 50,
+         colour: 0,
+         size: .9,
+         spin: 420
+       }, {
+         angle: -120,
+         reach: .6,
+         delayMs: 50,
+         colour: 1,
+         size: .9,
+         spin: -420
+       }, {
+         angle: 55,
+         reach: .6,
+ ... (147 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L54-L70` → after: `L1243-L1266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1243-L1266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1243-L1266) · [Before (L54-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L54-L70)

```diff
-       }],
-       Mk = hk().Type.forSchema({
-         type: "record",
-         fields: jk
-       }),
-       nk = hk().Type.forSchema({
-         type: "record",
-         fields: [...jk, {
-           name: "blockData",
-           type: {
-             type: "array",
-             items: {
-               type: "record",
-               fields: [...Zk, {
-                 name: "data",
-                 type: "bytes"
- ... (1 more removed lines; see GitHub link above)
+       }
+       const jV = lV.NotificationProvider.showCustomPopup({
+         body: GV => {
+           iV = GV;
+           const FV = () => {
+             GV(), (0, KV.c)()
+           };
+           return "membership" === VV.kind ? (0, oV.jsx)(pG, {
+             prompt: VV.prompt,
+             buy: LV(VV.buy),
+             onOpenMemberCores: () => {
+               GV(), (0, IV.c)(VV.prompt)
+             },
+             onLogIn: FV,
+             onClose: GV
+           }) : (0, oV.jsx)(bV, {
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L72-L89` → after: `L1268-L1274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1268-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1268-L1274) · [Before (L72-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L72-L89)

```diff
-           }
-         }, {
-           name: "pasteOffset",
-           type: {
-             type: "record",
-             fields: Zk
-           }
-         }]
-       }),
-       ek = 2,
-       Xk = 6,
-       Uk = 16,
-       gk = 4096,
-       lk = Hk.f.Nj,
-       pk = -2147483648;
-     async function qk(kk) {
- ... (2 more removed lines; see GitHub link above)
+           })
+         },
+         middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
+         dismiss: MV,
+         onExitButton: MV,
+         unlockPointerKey: "CreatorPurchase"
+       });
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L91-L92` → after: `L1276-L1284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1276-L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1276-L1284) · [Before (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L91-L92)

```diff
-         surface: Gk.surface,
-         topDown: Pk(Gk.columnTops)
+         result: jV.getResult().then((() => (FV || GV.isHeld || (0, fV.reportAnalyticsClick)({
+           id: "creator_purchase.decline",
+           value: GV.sku
+         }), FV ? "purchased" : "declined"))),
+         showSuccess: XV,
+         close: () => {
+           var VV;
+           jV.tearDownNotification(), null === (VV = dV) || void 0 === VV || VV()
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L95-L106` → after: `L1287-L1328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1287-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1287-L1328) · [Before (L95-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L95-L106)

```diff
-     async function Ck(kk, mk) {
-       var Gk;
-       if (kk.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const Qk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength).getUint32(0, !0);
-       if (Qk > Xk) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const hk = (Qk >= ek ? nk : Mk).decode(ck.Tj.from(kk.subarray(4)), 0).value;
-       if (!hk) throw new Error("The file isn't a schematic.");
-       if (0 === hk.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const Hk = null !== (Gk = hk.pasteOffset) && void 0 !== Gk ? Gk : {
-           x: 0,
-           y: 0,
-           z: 0
+     const JG = 24e4;
+     let EG = null;
+ 
+     function uG(VV, GV) {
+       const FV = VV.waitingBuy;
+       VV.waitingBuy = null, null === FV || void 0 === FV || FV.settle(GV)
+     }
+ 
+     function rG(VV, GV) {
+       kV.gameBridge.send("answerCreatorPurchase", {
+         xK: VV,
+         accepted: !0,
+         sK: GV
+       })
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L108-L118` → after: `L1330-L1350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1330-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1330-L1350) · [Before (L108-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L108-L118)

```diff
-         Jk = [Hk.x, Hk.y, Hk.z].map((kk => Math.floor(kk / lk))),
-         dk = hk.chunkData.map((kk => ({
-           x: kk.x + Jk[0],
-           y: kk.y + Jk[1],
-           z: kk.z + Jk[2],
-           rle: kk.rle
-         }))),
-         Zk = new Map;
-       for (const [ck, Mk] of dk.entries()) {
-         const kk = new Uint16Array(lk ** 3);
-         xk.decode(Mk.rle, kk), Zk.set(`${Mk.x},${Mk.y},${Mk.z}`, kk), ck % Uk === Uk - 1 && await Lk()
+         kV = VV => FV => function(VV, GV, FV) {
+           return new Promise((kV => {
+             const iV = setTimeout((() => {
+               console.warn(`Creator purchase: no answer to Buy on prompt ${VV.xK}`), uG(VV, "failed")
+             }), JG);
+             VV.waitingBuy = {
+               sK: GV,
+               settle: VV => {
+                 clearTimeout(iV), kV(FV(VV))
+               }
+             }, rG(VV.xK, GV)
+           }))
+         }(GV, FV, VV);
+       return "product" === VV.cpProductKind ? {
+         kind: "product",
+         prompt: FV,
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L120-L129` → after: `L1352-L1400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1352-L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1352-L1400) · [Before (L120-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L120-L129)

```diff
-       const jk = (kk, mk, Gk) => kk * lk * lk + mk * lk + Gk,
-         gk = (kk, mk, Gk) => {
-           var Qk, hk;
-           const ck = Math.floor(kk / lk),
-             xk = Math.floor(mk / lk),
-             Hk = Math.floor(Gk / lk);
-           return null !== (Qk = null === (hk = Zk.get(`${ck},${xk},${Hk}`)) || void 0 === hk ? void 0 : hk[jk(kk - ck * lk, mk - xk * lk, Gk - Hk * lk)]) && void 0 !== Qk ? Qk : 0
-         },
-         qk = new Map,
-         Ck = [],
+     }
+ 
+     function PG(VV) {
+       const GV = VV;
+       "prompt" === GV.cpMsg ? function(VV) {
+         var GV;
+         if ((null === (GV = EG) || void 0 === GV ? void 0 : GV.xK) === VV.cpPromptId) return void(EG.declined ? ZG(EG.xK) : null !== EG.waitingBuy && rG(EG.xK, EG.waitingBuy.sK));
+         const FV = {
+             xK: VV.cpPromptId,
+             close: () => {},
+             showSuccess: () => {},
+             ended: !1,
+             declined: !1,
+             waitingBuy: null
+           },
+           kV = UG(SG(VV, FV));
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L132-L157` → after: `L1419-L1420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1419-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1419-L1420) · [Before (L132-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L132-L157)

```diff
-         const kk = Zk.get(`${xk.x},${xk.y},${xk.z}`),
-           Gk = [xk.x * lk, xk.y * lk, xk.z * lk],
-           Qk = (mk, Qk, hk) => mk < 0 || Qk < 0 || hk < 0 || mk >= lk || Qk >= lk || hk >= lk ? gk(Gk[0] + mk, Gk[1] + Qk, Gk[2] + hk) : kk[jk(mk, Qk, hk)],
-           hk = `${xk.x},${xk.z}`;
-         let Hk = qk.get(hk);
-         void 0 === Hk && (Hk = {
-           chunkX: xk.x,
-           chunkZ: xk.z,
-           heights: new Int32Array(lk * lk).fill(pk),
-           colours: new Uint8Array(lk * lk * 3)
-         }, qk.set(hk, Hk));
-         for (let ck = 0; ck < lk; ck++)
-           for (let hk = 0; hk < lk; hk++)
-             for (let xk = 0; xk < lk; xk++) {
-               const Jk = kk[jk(ck, hk, xk)];
-               if (0 === Jk) continue;
- ... (10 more removed lines; see GitHub link above)
+         if (MV >= fV) break;
+         XV.push(eV), MV += eV.cores, LV = kV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L159-L167` → after: `L1422-L1429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1422-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1422-L1429) · [Before (L159-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L159-L167)

```diff
-       if (0 === Ck.length) throw new Error("The schematic has no blocks in it.");
-       return {
-         name: hk.name,
-         surface: {
-           positions: Int32Array.from(Ck),
-           colours: Uint8Array.from(Pk),
-           count: Ck.length / 3
-         },
-         columnTops: [...qk.values()]
+       const jV = XV[XV.length - 1],
+         RV = yV.findLast(((VV, GV) => GV > LV && MV - jV.cores + VV.cores >= fV));
+       return void 0 !== RV && (XV[XV.length - 1] = RV), {
+         shortBy: iV,
+         kind: "locked",
+         until: dV,
+         toEnd: XV,
+         upgradeTo: lV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L172-L174` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1438) · [Before (L172-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L172-L174)

```diff
-       if (0 === kk) return !0;
-       const mk = Jk.g[kk];
-       return void 0 === mk || mk.CM || mk.transTex || !1 === mk.solid
+       return "ownTooFew" === VV.kind && 0 === VV.owned && VV.delegated > 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L178-L208` → after: `L1456-L1488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1456-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1456-L1488) · [Before (L178-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L178-L208)

```diff
-       let mk = 1 / 0,
-         Gk = -1 / 0,
-         Qk = 1 / 0,
-         hk = -1 / 0;
-       for (const {
-           chunkX: ek,
-           chunkZ: Xk,
-           heights: Uk
-         }
-         of kk) Uk.forEach(((kk, ck) => {
-         if (kk === pk) return;
-         const xk = ek * lk + ck % lk,
-           Hk = Xk * lk + Math.floor(ck / lk);
-         mk = Math.min(mk, xk), Gk = Math.max(Gk, xk), Qk = Math.min(Qk, Hk), hk = Math.max(hk, Hk)
-       }));
-       const ck = Gk - mk + 1,
- ... (15 more removed lines; see GitHub link above)
+       let {
+         waiting: GV,
+         store: FV,
+         data: fV,
+         arrived: KV,
+         onArrived: yV,
+         onGaveUp: IV
+       } = VV;
+       const dV = (0, kV.useRef)({
+         arrived: KV,
+         onArrived: yV,
+         onGaveUp: IV
+       });
+       dV.current = {
+         arrived: KV,
+         onArrived: yV,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L210-L222` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1490) · [Before (L210-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L210-L222)

```diff
-         of kk) Uk.forEach(((kk, mk) => {
-         const hk = ek * lk + mk % lk,
-           ck = Xk * lk + Math.floor(mk / lk),
-           xk = Math.floor((ck - Qk) / Hk) * Jk + Math.floor((Gk - hk) / Hk);
-         kk === pk || kk <= nk[xk] || (nk[xk] = kk, Mk.data.set(gk.subarray(3 * mk, 3 * mk + 3), 4 * xk), Mk.data[4 * xk + 3] = 255)
-       }));
-       return jk.putImageData(Mk, 0, 0), {
-         maxX: Gk,
-         minZ: Qk,
-         width: Jk * Hk,
-         depth: dk * Hk,
-         canvas: Zk
-       }
+       }), [GV, FV])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L225-L228` → after: `L1499-L1505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1499-L1505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1499-L1505) · [Before (L225-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L225-L228)

```diff
-     function Lk() {
-       return new Promise((kk => {
-         setTimeout(kk, 0)
-       }))
+     function iV(VV, GV, FV) {
+       return (0, kV.i)(VV, GV, function(VV) {
+         return 6e4 * Math.ceil(VV / 6e4)
+       }(FV), {
+         month: "short",
+         day: "numeric"
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L231` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1508) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L231)

```diff
-   43317: (kk, mk, Gk) => {
+   10120: (VV, GV, FV) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L233` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1510) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L233)

```diff
-       b: () => hk
+       e: () => iV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L235-L240` → after: `L1512-L1528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1512-L1528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1512-L1528) · [Before (L235-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L235-L240)

```diff
-     var Qk = Gk(43323);
-     async function hk() {
-       const {
-         averageColors: kk
-       } = await Gk.e(9).then((() => Gk(39389)));
-       return new Qk.c(kk)
+     var kV = FV(1565);
+ 
+     function iV(VV, GV, FV) {
+       const iV = (0, kV.p)(VV, GV),
+         lV = FV.map((VV => {
+           let {
+             membershipName: GV,
+             game: FV
+           } = VV;
+           return null === FV ? GV : (0, kV.A)(iV, "memberCores:membershipInGame", {
+             membership: GV,
+             game: FV.name
+           })
+         }));
+       return new Intl.ListFormat(iV, {
+         type: "conjunction"
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L243` → after: `L1531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1531) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L243)

```diff
-   43323: (kk, mk, Gk) => {
+   10066: (VV, GV, FV) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L245-L246` → after: `L1533-L1535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1533-L1535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1533-L1535) · [Before (L245-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L245-L246)

```diff
-       c: () => Hk,
-       f: () => xk
+       b: () => dV,
+       f: () => MV,
+       j: () => XV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L248-L257` → after: `L1537-L1548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1537-L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1537-L1548) · [Before (L248-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L248-L257)

```diff
-     var Qk = Gk(9761);
-     const hk = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       ck = [150, 150, 150],
-       xk = -2147483648;
-     class Hk {
-       constructor(kk) {
-         this.averages = kk, this.byId = new Map
+     var kV = FV(76),
+       iV = FV(4722),
+       lV = FV(2019),
+       fV = FV(2223),
+       KV = FV(1472),
+       yV = FV(1475);
+     class IV extends iV.d {
+       constructor() {
+         super("MemberCore delegations", ((VV, GV) => lV.e.makeSocialApiRequest("/social/membercores/mine", VV, {}, {
+           retries: GV ? 0 : 1,
+           minTimeout: 3e3
+         })))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L259-L267` → after: `L1550-L1551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1550-L1551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1550-L1551) · [Before (L259-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L259-L267)

```diff
-       get(kk) {
-         var mk, Gk, xk, Hk, Jk;
-         const dk = this.byId.get(kk);
-         if (void 0 !== dk) return dk;
-         const Zk = null !== (mk = null === (Gk = Qk.g[kk]) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : "",
-           jk = Zk.split("|")[0],
-           Mk = null !== (xk = this.averages[Zk]) && void 0 !== xk ? xk : this.averages[jk],
-           nk = null !== (Hk = null !== (Jk = null === Mk || void 0 === Mk ? void 0 : Mk[0]) && void 0 !== Jk ? Jk : hk[jk]) && void 0 !== Hk ? Hk : 0 === (null === Mk || void 0 === Mk ? void 0 : Mk.length) ? null : ck;
-         return this.byId.set(kk, nk), nk
+       refetchWhileShown() {
+         return this.watchAccount(), this.refreshOnPush(fV.c, "memberships")
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L269-L272` → after: `L1553-L1564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1553-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1553-L1564) · [Before (L269-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L269-L272)

```diff
-       getDrawnIds() {
-         const kk = new Uint8Array(65536);
-         for (let mk = 1; mk < 65536; mk++) void 0 !== Qk.g[mk] && null !== this.get(mk) && (kk[mk] = 1);
-         return kk
+       async end(VV) {
+         const GV = {
+             delegationId: VV
+           },
+           FV = await this.send("/social/membercores/end", GV);
+         return "ended" === FV.outcome && this.refresh(), FV
+       }
+       async endLockNow(VV) {
+         const GV = {
+           delegationId: VV
+         };
+         await this.send("/social/membercores/end-lock-now", GV), this.refresh()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L274-L280` → after: `L1566-L1570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1566-L1570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1566-L1570) · [Before (L274-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L274-L280)

```diff
-       drawPixel(kk, mk, Gk, Qk, hk, ck) {
-         const Hk = function(kk, mk, Gk) {
-             const Qk = kk - mk + (kk - Gk);
-             return Math.max(.65, Math.min(1.2, .97 + .055 * Qk))
-           }(Qk, hk === xk ? Qk : hk, ck === xk ? Qk : ck),
-           Jk = this.get(Gk);
-         kk[mk] = Jk[0] * Hk, kk[mk + 1] = Jk[1] * Hk, kk[mk + 2] = Jk[2] * Hk, kk[mk + 3] = 255
+       async send(VV, GV) {
+         return await lV.e.makeSocialApiRequest(VV, await yV.userContextManager.getCurrentUserContext(), GV, {
+           retries: 0,
+           minTimeout: 3e3
+         })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L284` → after: `L1591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1591) · [Before (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L284)

```diff
-   9886: (kk, mk, Gk) => {
+   10068: (VV, GV, FV) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L287` → after: `L1594-L1598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1594-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1594-L1598) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L287)

```diff
-       d: () => ck
+       d: () => IV,
+       e: () => fV,
+       h: () => dV,
+       i: () => KV,
+       k: () => lV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L289-L291` → after: `L1600-L1642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1600-L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1600-L1642) · [Before (L289-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L289-L291)

```diff
-     var Qk = Gk(9799);
-     const hk = "Air",
-       ck = Object.freeze(new Qk.d(hk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     var kV = FV(2762),
+       iV = FV(10071);
+ 
+     function lV(VV, GV) {
+       var FV;
+       return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
+     }
+ 
+     function fV(VV) {
+       return VV.flatMap((VV => {
+         const GV = (0, kV.I)(VV.productId);
+         return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
+           cores: GV,
+           pkg: VV
+         }]
+       })).sort(((VV, GV) => VV.cores - GV.cores))
+ ... (27 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L293-L294` → after: `L1644-L1656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1644-L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1644-L1656) · [Before (L293-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L293-L294)

```diff
-   43300: (kk, mk, Gk) => {
-     var Qk = Gk(43308);
+   10076: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => RV,
+       g: () => LV,
+       k: () => MV
+     });
+     var kV = FV(76),
+       iV = FV(2762),
+       lV = FV(5104),
+       fV = FV(2727),
+       KV = FV(10066),
+       yV = FV(10068),
+       IV = FV(5334);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L297-L299` → after: `L1659-L1675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1659-L1675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1659-L1675) · [Before (L297-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L297-L299)

```diff
-       for (var mk, Gk, hk = 0, ck = kk.length, xk = 0; xk < kk.length;) {
-         for (mk = kk[xk], Gk = 0; xk < ck && kk[xk] === mk;) ++xk, ++Gk;
-         hk += Qk.log2(Gk) / 7 | 0, hk += Qk.log2(mk >>> 0) / 7 | 0, hk += 2
+       return null !== VV && VV.info.store === (0, fV.getBillingStore)()
+     }
+ 
+     function XV(VV) {
+       return (0, kV.useMemo)((() => null === VV ? [] : (0, yV.b)(VV)), [VV])
+     }
+ 
+     function MV(VV) {
+       let {
+         subscription: GV,
+         reload: FV
+       } = VV;
+       const kV = XV(dV(GV) ? GV.actions.changeTo : null);
+       return null === GV || 0 === kV.length ? null : {
+         subscription: GV,
+         levels: kV,
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L303-L311` → after: `L1678-L1690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1678-L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1678-L1690) · [Before (L303-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L303-L311)

```diff
-     mk.size = hk, mk.encode = function(kk, mk) {
-       mk || (mk = new Uint8Array(hk(kk)));
-       for (var Gk, Qk, ck = 0, xk = mk.length, Hk = 0; Hk < kk.length;) {
-         for (Gk = kk[Hk], Qk = 0; Hk < kk.length && kk[Hk] === Gk;) ++Hk, ++Qk;
-         for (; ck < xk && Qk >= 128;) mk[ck++] = 128 + (127 & Qk), Qk >>>= 7;
-         if (ck >= xk) throw new Error("RLE buffer overflow");
-         for (mk[ck++] = Qk, Gk >>>= 0; ck < xk && Gk >= 128;) mk[ck++] = 128 + (127 & Gk), Gk >>>= 7;
-         if (ck >= xk) throw new Error("RLE buffer overflow");
-         mk[ck++] = Gk
+ 
+     function LV(VV) {
+       let {
+         subscription: GV
+       } = VV;
+       const FV = dV(GV),
+         kV = XV(FV ? GV.actions.changeAtRenewalTo : null),
+         lV = FV ? GV.info.pendingProductId : null,
+         fV = null === lV ? null : (0, iV.I)(lV);
+       return null === GV || 0 === kV.length && null === fV ? null : {
+         subscription: GV,
+         levels: kV,
+         movingTo: fV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L313-L321` → after: `L1692-L1885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1692-L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1692-L1885) · [Before (L313-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L313-L321)

```diff
-       return mk
-     }, mk.decode = function(kk, mk) {
-       for (var Gk, Qk, hk, ck, xk = mk.length, Hk = kk.length, Jk = 0, dk = 0; dk < Hk;) {
-         for (Gk = 0, Qk = 0; dk < Hk && kk[dk] >= 128;) Gk += (127 & kk[dk++]) << Qk, Qk += 7;
-         if (Gk += kk[dk++] << Qk, dk >= Hk) throw new Error("RLE buffer underrun");
-         if (Jk + Gk > xk) throw new Error("Chunk buffer overflow");
-         for (hk = 0, Qk = 0; dk < Hk && kk[dk] >= 128;) hk += (127 & kk[dk++]) << Qk, Qk += 7;
-         if (dk >= Hk) throw new Error("RLE buffer underrun");
-         for (hk += kk[dk++] << Qk, ck = 0; ck < Gk; ++ck) mk[Jk++] = hk
+     }
+     const jV = {
+       placementId: iV.J,
+       plan: {
+         item: iV.J
+       },
+       loadPreview: null
+     };
+ 
+     function RV(VV) {
+       let {
+         inPopup: GV = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const FV = (0, fV.useMemberCorePlansSold)(),
+         {
+           offer: dV,
+ ... (178 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L326-L342` → after: `L1919-L2122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1919-L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1919-L2122) · [Before (L326-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L326-L342)

```diff
-   43308: (kk, mk) => {
-     function Gk(kk) {
-       var mk = 32;
-       return (kk &= -kk) && mk--, 65535 & kk && (mk -= 16), 16711935 & kk && (mk -= 8), 252645135 & kk && (mk -= 4), 858993459 & kk && (mk -= 2), 1431655765 & kk && (mk -= 1), mk
-     }
-     mk.INT_BITS = 32, mk.INT_MAX = 2147483647, mk.INT_MIN = -1 << 31, mk.sign = function(kk) {
-       return (kk > 0) - (kk < 0)
-     }, mk.abs = function(kk) {
-       var mk = kk >> 31;
-       return (kk ^ mk) - mk
-     }, mk.min = function(kk, mk) {
-       return mk ^ (kk ^ mk) & -(kk < mk)
-     }, mk.max = function(kk, mk) {
-       return kk ^ (kk ^ mk) & -(kk < mk)
-     }, mk.isPow2 = function(kk) {
-       return !(kk & kk - 1) && !!kk
- ... (1 more removed lines; see GitHub link above)
+   9951: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => kV
+     });
+     const kV = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+ ... (188 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L344-L363` → after: `L2124-L2141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2124-L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L2124-L2141) · [Before (L344-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L344-L363)

```diff
-       return mk = (kk > 65535) << 4, mk |= Gk = ((kk >>>= mk) > 255) << 3, mk |= Gk = ((kk >>>= Gk) > 15) << 2, (mk |= Gk = ((kk >>>= Gk) > 3) << 1) | (kk >>>= Gk) >> 1
-     }, mk.log10 = function(kk) {
-       return kk >= 1e9 ? 9 : kk >= 1e8 ? 8 : kk >= 1e7 ? 7 : kk >= 1e6 ? 6 : kk >= 1e5 ? 5 : kk >= 1e4 ? 4 : kk >= 1e3 ? 3 : kk >= 100 ? 2 : kk >= 10 ? 1 : 0
-     }, mk.popCount = function(kk) {
-       return 16843009 * ((kk = (858993459 & (kk -= kk >>> 1 & 1431655765)) + (kk >>> 2 & 858993459)) + (kk >>> 4) & 252645135) >>> 24
-     }, mk.countTrailingZeros = Gk, mk.nextPow2 = function(kk) {
-       return kk += 0 === kk, --kk, kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) + 1
-     }, mk.prevPow2 = function(kk) {
-       return kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) - (kk >>> 1)
-     }, mk.parity = function(kk) {
-       return kk ^= kk >>> 16, kk ^= kk >>> 8, kk ^= kk >>> 4, 27030 >>> (kk &= 15) & 1
-     };
-     var Qk = new Array(256);
-     ! function(kk) {
-       for (var mk = 0; mk < 256; ++mk) {
-         var Gk = mk,
- ... (4 more removed lines; see GitHub link above)
+       return ("GrayscaleArmour" === (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.type) || Object.hasOwn(lV.b, VV)) && null !== (FV = (0, lV.d)(VV)) && void 0 !== FV ? FV : null
+     }
+   },
+   10071: (VV, GV, FV) => {
+     function kV(VV, GV) {
+       let FV = function(VV) {
+         let GV = 0;
+         for (const {
+             cores: FV
+           }
+           of VV) GV += FV;
+         return GV
+       }(VV);
+       const kV = [],
+         iV = [...VV].sort(((VV, GV) => GV.startedAt - VV.startedAt));
+       for (const lV of iV) {
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L365-L377` → after: `L2143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L2143) · [Before (L365-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/174.js#L365-L377)

```diff
-     }(Qk), mk.reverse = function(kk) {
-       return Qk[255 & kk] << 24 | Qk[kk >>> 8 & 255] << 16 | Qk[kk >>> 16 & 255] << 8 | Qk[kk >>> 24 & 255]
-     }, mk.interleave2 = function(kk, mk) {
-       return (kk = 1431655765 & ((kk = 858993459 & ((kk = 252645135 & ((kk = 16711935 & ((kk &= 65535) | kk << 8)) | kk << 4)) | kk << 2)) | kk << 1)) | (mk = 1431655765 & ((mk = 858993459 & ((mk = 252645135 & ((mk = 16711935 & ((mk &= 65535) | mk << 8)) | mk << 4)) | mk << 2)) | … [truncated]
-     }, mk.deinterleave2 = function(kk, mk) {
-       return (kk = 65535 & ((kk = 16711935 & ((kk = 252645135 & ((kk = 858993459 & ((kk = kk >>> mk & 1431655765) | kk >>> 1)) | kk >>> 2)) | kk >>> 4)) | kk >>> 16)) << 16 >> 16
-     }, mk.interleave3 = function(kk, mk, Gk) {
-       return kk = 1227133513 & ((kk = 3272356035 & ((kk = 251719695 & ((kk = 4278190335 & ((kk &= 1023) | kk << 16)) | kk << 8)) | kk << 4)) | kk << 2), (kk |= (mk = 1227133513 & ((mk = 3272356035 & ((mk = 251719695 & ((mk = 4278190335 & ((mk &= 1023) | mk << 16)) | mk << 8)) | m … [truncated]
-     }, mk.deinterleave3 = function(kk, mk) {
-       return (kk = 1023 & ((kk = 4278190335 & ((kk = 251719695 & ((kk = 3272356035 & ((kk = kk >>> mk & 1227133513) | kk >>> 2)) | kk >>> 4)) | kk >>> 8)) | kk >>> 16)) << 22 >> 22
-     }, mk.nextCombination = function(kk) {
-       var mk = kk | kk - 1;
-       return mk + 1 | (~mk & -~mk) - 1 >>> Gk(kk) + 1
+       return kV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/175.js#L4)

```diff
-   43909: (kk, mk, Gk) => {
+   43260: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/175.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/175.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => Qk,
-       textureAnimationData: () => hk.m,
-       textureNameToIndex: () => hk.o
+       emptyColumnHeight: () => wV,
+       loadHeatmapSchematic: () => oV,
+       readSchematicBlocks: () => OV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L10-L13` → after: `L10-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L10-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/175.js#L10-L231) · [Before (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/175.js#L10-L13)

```diff
-     const Qk = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((kk => [kk, `${kk}_block`])));
-     var hk = Gk(9761)
-   },
-   9886: (kk, mk, Gk) => {
+     var kV = FV(3449),
+       iV = FV.n(kV),
+       lV = FV(3408),
+       fV = FV(43267),
+       KV = FV(948),
+       yV = FV(9799),
+       IV = FV(43285);
+     const dV = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (206 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L15-L16` → after: `L233-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L233-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/175.js#L233-L246) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/175.js#L15-L16)

```diff
-       b: () => hk,
-       d: () => ck
+       e: () => iV
+     });
+     var kV = FV(43292);
+     async function iV() {
+       const {
+         averageColors: VV
+       } = await FV.e(9).then((() => FV(39539)));
+       return new kV.d(VV)
+     }
+   },
+   43292: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => KV,
+       f: () => fV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L20` → after: `L291-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L291-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/175.js#L291-L378) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/175.js#L20)

```diff
-       ck = Object.freeze(new Qk.d(hk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+       lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   },
+   43267: (VV, GV, FV) => {
+     var kV = FV(43276);
+ 
+     function iV(VV) {
+       for (var GV, FV, iV = 0, lV = VV.length, fV = 0; fV < VV.length;) {
+         for (GV = VV[fV], FV = 0; fV < lV && VV[fV] === GV;) ++fV, ++FV;
+         iV += kV.log2(FV) / 7 | 0, iV += kV.log2(GV >>> 0) / 7 | 0, iV += 2
+       }
+       return iV
+     }
+     GV.size = iV, GV.encode = function(VV, GV) {
+       GV || (GV = new Uint8Array(iV(VV)));
+       for (var FV, kV, lV = 0, fV = GV.length, KV = 0; KV < VV.length;) {
+         for (FV = VV[KV], kV = 0; KV < VV.length && VV[KV] === FV;) ++KV, ++kV;
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   43021: (kk, mk, Gk) => {
+   43867: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L6-L11` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/176.js#L6-L8) · [Before (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/176.js#L6-L11)

```diff
-       getBlockFaces: () => Mk,
-       getBlockTextureUrl: () => nk,
-       getIngameIconUrl: () => Uk,
-       getItemIconUrl: () => Xk,
-       getItemTextureUrl: () => ek,
-       getParticleTextureUrl: () => gk
+       FORMER_BLOCK_IMAGE_NAMES: () => kV,
+       textureAnimationData: () => iV.v,
+       textureNameToIndex: () => iV.z
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L13-L81` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/176.js#L10-L11) · [Before (L13-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/176.js#L13-L81)

```diff
-     var Qk = Gk(9852),
-       hk = Gk(9752),
-       ck = Gk(13507),
-       xk = Gk(6147);
-     const Hk = new Set,
-       Jk = new Set;
-     let dk = null;
- 
-     function Zk(kk) {
-       Hk.has(kk) || (Hk.add(kk), Jk.add(kk), dk ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${Jk.size} names`, [...Jk]), Jk.clear(), dk = null
-       }), 1e3))
-     }
- 
-     function jk(kk, mk) {
-       try {
- ... (53 more removed lines; see GitHub link above)
+     const kV = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((VV => [VV, `${VV}_block`])));
+     var iV = FV(9799)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L83` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/176.js#L13) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/176.js#L83)

```diff
-   9903: (kk, mk, Gk) => {
+   9924: (VV, GV, FV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L85` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/176.js#L15-L16) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/176.js#L85)

```diff
-       b: () => Qk
+       d: () => iV,
+       e: () => lV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L87-L245` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/176.js#L18-L20) · [Before (L87-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/176.js#L87-L245)

```diff
-     const Qk = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (143 more removed lines; see GitHub link above)
+     var kV = FV(9845);
+     const iV = "Air",
+       lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/177.js#L4-L83) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/177.js#L4)

```diff
-   65786: (kk, mk, Gk) => {
+   42988: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       getBlockFaces: () => MV,
+       getBlockTextureUrl: () => LV,
+       getIngameIconUrl: () => eV,
+       getItemIconUrl: () => RV,
+       getItemTextureUrl: () => jV,
+       getParticleTextureUrl: () => gV
+     });
+     var kV = FV(9874),
+       iV = FV(9791),
+       lV = FV(13530),
+       fV = FV(6152);
+     const KV = new Set,
+       yV = new Set;
+     let IV = null;
+ ... (64 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L71` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/177.js#L85) · [Before (L6-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/177.js#L6-L71)

```diff
-       c: () => xk
-     });
-     var Qk = Gk(65791),
-       hk = Gk(1322);
-     const ck = 1.5;
- 
-     function xk(kk) {
-       let {
-         zoom: mk,
-         zoomInLabel: Gk,
-         zoomOutLabel: xk
-       } = kk;
-       return (0, hk.jsxs)("div", {
-         className: "ClientGameMapZoomControls",
-         children: [(0, hk.jsx)("button", {
-           type: "button",
- ... (50 more removed lines; see GitHub link above)
+       d: () => kV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L74-L98` → after: `L88-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L88-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/177.js#L88-L243) · [Before (L74-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/177.js#L74-L98)

```diff
-         zoom: 1,
-         x: 0,
-         y: 0
-       },
-       hk = 12,
-       ck = {
-         x0: 0,
-         y0: 0,
-         x1: 1,
-         y1: 1
-       },
-       xk = .45;
- 
-     function Hk(kk, mk, Gk) {
-       return Math.min(Gk, Math.max(mk, kk))
-     }
- ... (9 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+ ... (140 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L4)

```diff
-   9988: (kk, mk, Gk) => {
+   42367: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L12) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L7)

```diff
-       b: () => Hk,
-       f: () => Jk
+       e: () => eV,
+       f: () => YV,
+       i: () => LV,
+       m: () => oV,
+       o: () => MV,
+       q: () => wV,
+       t: () => gV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L9-L12` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L14-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L14-L29) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L9-L12)

```diff
-     var Qk = Gk(4999),
-       hk = Gk(3999),
-       ck = Gk(5236),
-       xk = Gk(1322);
+     var kV = FV(39246),
+       iV = FV(4327),
+       lV = FV(4334),
+       fV = FV(12809),
+       KV = FV(1966),
+       yV = FV(6679),
+       IV = FV(76),
+       dV = FV(89),
+       XV = FV(1444);
+ 
+     function MV() {
+       var VV;
+       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
+         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
+       })
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L16` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L34) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L16)

```diff
-         item: mk
+         show: FV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L18-L42` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L36-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L36-L44) · [Before (L18-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L18-L42)

```diff
-       if ("giftVoucher" === mk.kind) {
-         const kk = (0, Qk.b)(mk.pack);
-         return null === kk ? null : (0, xk.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: kk,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const Gk = function(kk) {
-         switch (kk.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: kk.multiplier
-             };
-           case "gameGold":
- ... (9 more removed lines; see GitHub link above)
+       (0, KV.f)(iV.d, (0, iV.A)());
+       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
+       return (0, IV.useEffect)((() => {
+         var VV;
+         FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
+       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
+         showing: FV,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === yV || void 0 === yV ? void 0 : yV.content
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L46-L66` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L49-L51) · [Before (L46-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L46-L66)

```diff
-     function Jk(kk, mk) {
-       switch (kk.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, hk.h)(kk.pack), detail: mk("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: mk("metaInventory:xpBoostTitle", {
-               multiplier: kk.multiplier
-             }), detail: mk("metaInventory:xpBoostDetail", {
-               minutes: kk.minutes
-             })
-           };
-         case "gameGold":
-           return {
- ... (5 more removed lines; see GitHub link above)
+     function RV(VV) {
+       let GV = jV.get(VV);
+       return GV || (GV = new yV.b, jV.set(VV, GV)), GV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L100-L101` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L56) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L100-L101)

```diff
-         item: mk,
-         close: Gk
+         placement: GV = "bottom"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L103-L228` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L58-L64) · [Before (L103-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L103-L228)

```diff
-       const {
-         t: hk
-       } = (0, xk.F)(), {
-         userContext: ck
-       } = (0, nk.b)(), {
-         friends: dk
-       } = (0, Uk.k)(), Zk = (0, Qk.useMemo)((() => (0, Uk.f)(dk).slice(0, 5)), [dk]), [Mk, ek] = (0, Qk.useState)(""), [gk, Ik] = (0, Qk.useState)(null), [Tk, vk] = (0, Qk.useState)(null), Sk = (0, Qk.useRef)(null), uk = (0, Rk.i)(), {
-         suggestions: Dk,
-         loaded: ak
-       } = (0, Rk.k)({
-         selfName: ck.getPlayerName(),
-         max: uk ? void 0 : 0
-       }), [wk, Ek] = (0, Qk.useState)(null), {
-         showPicker: Yk,
-         showChooseFriendLink: Ok,
-         typeNameInstead: Kk,
- ... (110 more removed lines; see GitHub link above)
+       const FV = (0, IV.useRef)(null);
+       return (0, IV.useLayoutEffect)((() => RV(GV).claim(FV.current)), [GV]), (0, XV.jsx)("div", {
+         ref: FV,
+         id: `clientGameHud-${GV}`,
+         style: {
+           display: "contents"
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L233-L240` → after: `L68-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L68-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L68-L91) · [Before (L233-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L233-L240)

```diff
-     function vk(kk, mk, Gk) {
-       if (null === kk.expiresAt) return mk("metaInventory:noExpiry");
-       if (kk.expiresAt <= Gk) return mk("metaInventory:expired");
-       const Qk = (0, Tk.e)(Math.ceil((kk.expiresAt - Gk) / 6e4));
-       return "blockPass" === kk.source ? mk("metaInventory:expiresWithSeason", {
-         time: Qk
-       }) : mk("metaInventory:expiresIn", {
-         time: Qk
+     function gV(VV) {
+       return (0, yV.f)(RV(VV))
+     }
+ 
+     function YV(VV) {
+       let {
+         children: GV,
+         placement: FV = "bottom"
+       } = VV;
+       const kV = gV(FV);
+       return kV ? (0, dV.createPortal)(GV, kV) : null
+     }
+     const wV = new yV.b;
+ 
+     function oV() {
+       const VV = (0, yV.f)(wV);
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L243` → after: `L94-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L94-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L94-L100) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L243)

```diff
-     var Sk = Gk(9994);
+   },
+   39246: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV
+     });
+     var kV = FV(7025),
+       iV = FV(7008);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L247-L249` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L104-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L104-L109) · [Before (L247-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L247-L249)

```diff
-         item: mk,
-         busy: Gk,
-         onAct: Qk
+         children: GV,
+         showing: FV,
+         globallyUniqueKey: lV,
+         alwaysMountChildren: fV = !1,
+         doGameplayStartStopOnShow: KV = !0,
+         keepsMovement: yV = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L251-L272` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L111) · [Before (L251-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L251-L272)

```diff
-       const {
-         t: hk
-       } = (0, xk.F)(), ck = () => {
-         Qk(mk)
-       };
-       switch (mk.kind) {
-         case "xpBoost":
-           return (0, ik.jsx)(jk.k, {
-             className: "MetaInventoryItemAction",
-             disabled: Gk,
-             onClick: ck,
-             children: hk("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, ik.jsx)(jk.d, {
- ... (6 more removed lines; see GitHub link above)
+       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L274` → after: `L113-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L113-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L113-L140) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L274)

```diff
-     const Dk = new Set;
+   },
+   12809: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => lV,
+       h: () => iV
+     });
+     let kV = null;
+     const iV = function(VV) {
+         const GV = {
+           cycle: VV,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return kV = GV, () => {
+           kV === GV && (kV = null)
+         }
+       },
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L278-L281` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L144-L146) · [Before (L278-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L278-L281)

```diff
-         stack: mk,
-         busy: Gk,
-         newIds: hk,
-         onAct: ck
+         zoom: GV,
+         zoomInLabel: FV,
+         zoomOutLabel: fV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L292-L311` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L149-L155) · [Before (L292-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L292-L311)

```diff
-         className: "MetaInventoryItem",
-         onClick: Xk,
-         children: [Mk && (0, ik.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: Hk("metaInventory:new")
-         }), (0, ik.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, ik.jsx)(Pk.b, {
-             item: Zk
-           }), mk.items.length > 1 && (0, ik.jsxs)("span", {
-             className: "MetaInventoryItemCount SmallTextBold",
-             children: ["\xd7", mk.items.length]
-           })]
-         }), (0, ik.jsxs)("div", {
-           ...(0, jk.pb)(),
-           "data-pad-focusable": !0,
- ... (4 more removed lines; see GitHub link above)
+         className: "ClientGameMapZoomControls",
+         children: [(0, iV.jsx)("button", {
+           type: "button",
+           "aria-label": FV,
+           disabled: GV.view.zoom >= kV.b,
+           onClick: () => {
+             GV.zoomBy(lV)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L313-L326` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L157-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L157-L163) · [Before (L313-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L313-L326)

```diff
-           children: [(0, ik.jsx)("div", {
-             className: "MetaInventoryItemTitle",
-             children: nk
-           }), (0, ik.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: ek
-           }), Jk && (0, ik.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: vk(Zk, Hk, Date.now())
-           })]
-         }), (0, ik.jsx)("div", {
-           className: "MetaInventoryItemActionSlot",
-           onClick: kk => {
-             kk.stopPropagation()
+           children: "+"
+         }), (0, iV.jsx)("button", {
+           type: "button",
+           "aria-label": fV,
+           disabled: GV.view.zoom <= 1,
+           onClick: () => {
+             GV.zoomBy(1 / lV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L328-L332` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L165) · [Before (L328-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L328-L332)

```diff
-           children: (0, ik.jsx)(uk, {
-             item: Zk,
-             busy: Gk,
-             onAct: ck
-           })
+           children: "\u2212"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L339` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L278) · [Before (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L339)

```diff
-         boost: mk
+         icon: GV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L341-L343` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L280-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L280-L282) · [Before (L341-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L341-L343)

```diff
-       const {
-         t: Gk
-       } = (0, xk.F)();
+       const FV = (0, kV.useCallback)((VV => {
+         null === VV || void 0 === VV || VV.replaceChildren((0, iV.b)(GV))
+       }), [GV]);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L345-L349` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L284-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L284-L285) · [Before (L345-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L345-L349)

```diff
-         className: "MetaInventorySectionNote",
-         children: Gk("metaInventory:running", {
-           multiplier: mk.multiplier,
-           minutes: Math.max(1, Math.ceil(mk.endsInMs / 6e4))
-         })
+         className: "SkyblockMapIconSlot",
+         ref: FV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L354-L376` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L406) · [Before (L354-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L354-L376)

```diff
-       let {
-         title: mk,
-         stacks: Gk,
-         busy: Qk,
-         newIds: hk,
-         onAct: ck,
-         note: xk
-       } = kk;
-       return 0 === Gk.length ? null : (0, ik.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, ik.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [mk, xk]
-         }), (0, ik.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: Gk.map((kk => (0, ik.jsx)(ak, {
- ... (7 more removed lines; see GitHub link above)
+       return Object.hasOwn(oV, VV) || VV.startsWith("npc_")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L379` → after: `L409-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L409-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L409-L426) · [Before (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L379)

```diff
-     function Yk() {
+     function qV(VV) {
+       var GV;
+       const FV = null !== (GV = oV[VV]) && void 0 !== GV ? GV : VV.startsWith("npc_") ? fV : jV;
+       if ("portal" !== VV) return OV(FV, "SkyblockMapIcon");
+       const kV = document.createElement("span");
+       kV.className = "SkyblockMapIcon Portal";
+       const iV = document.createElement("span");
+       return iV.className = "SkyblockMapIconTint", iV.style.maskImage = iV.style.webkitMaskImage = `url("${XV}")`, kV.append(OV(FV, "SkyblockMapIconLayer"), iV, OV(XV, "SkyblockMapIconLayer SkyblockMapIconShade")), kV
+     }
+   },
+   65719: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => lV
+     });
+     var kV = FV(5743),
+       iV = FV(1565);
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L382-L512` → after: `L429-L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L429-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L429-L436) · [Before (L382-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L382-L512)

```diff
-       } = (0, xk.F)(), mk = (0, Zk.useNavigatePreserveSearch)(), {
-         userContext: Gk,
-         isUserContextUpdating: Xk
-       } = (0, nk.b)(), Uk = (0, Lk.G)(Gk), lk = (0, Lk.r)(), [pk, qk] = (0, Qk.useState)(!1), Ck = (0, Mk.e)(), Rk = (0, Lk.z)();
-       (0, Qk.useEffect)((() => {
-         Rk && mk((0, hk.d)({
-           name: Gk.getPlayerName()
-         }), {
-           replace: !0
-         })
-       }), [Rk, mk, Gk]);
-       const [Pk, Tk] = (0, Qk.useState)(null);
-       (0, Qk.useEffect)((() => {
-         Tk(null)
-       }), [Gk]), (0, Qk.useEffect)((() => {
-         if (null === Uk || null !== Pk) return;
- ... (115 more removed lines; see GitHub link above)
+       } = (0, iV.D)();
+       (0, kV.e)(15e3, FV);
+       const fV = Math.ceil((GV - Date.now()) / 6e4);
+       return fV <= 0 ? lV(VV.rotatesSoon) : fV < 60 ? lV(VV.rotatesMinutes, {
+         minutes: String(fV)
+       }) : lV(VV.rotatesHours, {
+         hours: String(Math.floor(fV / 60)),
+         minutes: String(fV % 60)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L516-L526` → after: `L440-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L440-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L440-L444) · [Before (L516-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L516-L526)

```diff
-   9994: (kk, mk, Gk) => {
-     function Qk(kk) {
-       switch (kk.kind) {
-         case "giftVoucher":
-           return `voucher:${kk.pack}`;
-         case "xpBoost":
-           return `boost:${kk.multiplier}:${kk.minutes}`;
-         case "gameGold":
-           return `gold:${kk.currency}:${kk.amount}`
-       }
-     }
+   65648: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => iV
+     });
+     var kV = FV(13507);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L528-L544` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L446-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L446-L447) · [Before (L528-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L528-L544)

```diff
-     function hk(kk) {
-       const mk = new Map;
-       for (const hk of kk) {
-         var Gk;
-         const kk = Qk(hk);
-         mk.set(kk, [...null !== (Gk = mk.get(kk)) && void 0 !== Gk ? Gk : [], hk])
-       }
-       return [...mk.entries()].map((kk => {
-         let [mk, Gk] = kk;
-         return {
-           key: mk,
-           items: [...Gk].sort(((kk, mk) => {
-             var Gk, Qk;
-             return (null !== (Gk = kk.expiresAt) && void 0 !== Gk ? Gk : 1 / 0) - (null !== (Qk = mk.expiresAt) && void 0 !== Qk ? Qk : 1 / 0) || kk.createdAt - mk.createdAt
-           }))
-         }
- ... (1 more removed lines; see GitHub link above)
+     function iV(VV, GV) {
+       VV.playSound(GV, (0, kV.h)("rpgHandleSmallLeather"), 1, 1), VV.playSound(GV, "chestOpen", .6, 1)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L550` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L450) · [Before (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L550)

```diff
-   9981: (kk, mk, Gk) => {
+   65673: (VV, GV, FV) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L552` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L452) · [Before (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L552)

```diff
-       b: () => Hk
+       c: () => KV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L554-L557` → after: `L454-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L454-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L454-L457) · [Before (L554-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L554-L557)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1991),
-       ck = Gk(2579),
-       xk = Gk(1298);
+     var kV = FV(76),
+       iV = FV(65667);
+     const lV = 4,
+       fV = .0015;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L559-L560` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L459-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L459-L460) · [Before (L559-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L559-L560)

```diff
-     function Hk() {
-       const kk = (0, hk.n)();
+     function KV(VV, GV, FV, KV) {
+       const [yV, IV] = (0, kV.useState)(iV.c);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L562-L567` → after: `L462-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L462-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L462-L527) · [Before (L562-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L562-L567)

```diff
-         ck.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), xk.f.close({
-           gameState: "landingPage"
-         })
-       }), [kk.key])
+         IV(iV.c)
+       }), [FV]), (0, kV.useEffect)((() => {
+         const FV = VV.current;
+         if (!GV || !FV) return;
+         const kV = () => (0, iV.e)(FV.clientWidth, FV.clientHeight, KV),
+           yV = VV => {
+             const GV = FV.getBoundingClientRect();
+             return {
+               x: (VV.clientX - GV.left) / GV.width,
+               y: (VV.clientY - GV.top) / GV.height
+             }
+           },
+           dV = new Map;
+         let XV = {
+             x: 0,
+             y: 0
+ ... (50 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L570` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L530) · [Before (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L570)

```diff
-   9976: (kk, mk, Gk) => {
+   9974: (VV, GV, FV) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L572` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L532-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L532-L533) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L572)

```diff
-       e: () => Jk
+       b: () => iV,
+       f: () => fV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L574-L578` → after: `L535-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L535-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L535-L715) · [Before (L574-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L574-L578)

```diff
-     var Qk = Gk(763),
-       hk = Gk(1976),
-       ck = Gk(6983),
-       xk = Gk(9981),
-       Hk = Gk(1355);
+     const kV = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (165 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L580-L593` → after: `L717-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L717-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L717-L775) · [Before (L580-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L580-L593)

```diff
-     function Jk() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-       const mk = (0, hk.useNavigatePreserveSearch)(),
-         {
-           userContext: Gk
-         } = (0, Hk.b)();
-       (0, xk.b)();
-       const Jk = () => {
-         const ck = (0, hk.getPreviousLocation)();
-         null !== kk ? mk(ck === kk ? -1 : kk) : null === ck || ck.startsWith("/play") ? mk((0, Qk.d)({
-           name: Gk.getPlayerName()
-         })) : mk(-1)
-       };
-       return (0, ck.c)(Jk), Jk
+     function iV(VV) {
+       let GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof VV) {
+         if (!Number.isFinite(VV)) return "0";
+         if (Math.abs(VV) < 100) {
+           const GV = VV < 0 ? "-" : "",
+             FV = Math.abs(VV);
+           return FV >= 10 ? `${GV}${FV.toFixed(1).replace(/\.0$/,"")}` : `${GV}${FV.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         GV = BigInt(Math.floor(VV))
+       } else GV = VV;
+       const iV = GV < 0n ? -GV : GV,
+         lV = GV < 0n ? "-" : "",
+         fV = iV.toString();
+       if (fV.length <= FV) return `${lV}${fV}`;
+       const KV = 3 * Math.floor((fV.length - 1) / 3);
+ ... (43 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L596` → after: `L778-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L778-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L778-L807) · [Before (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/178.js#L596)

```diff
-   9968: () => {}
+   22470: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   24564: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   27047: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   28798: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   30511: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   30524: VV => {
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/179.js#L4)

```diff
-   9988: (kk, mk, Gk) => {
+   10047: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/179.js#L6-L7)

```diff
-       b: () => Hk,
-       f: () => Jk
+       c: () => KV,
+       d: () => yV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L9-L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/179.js#L9-L12)

```diff
-     var Qk = Gk(4999),
-       hk = Gk(3999),
-       ck = Gk(5236),
-       xk = Gk(1322);
+     var kV = FV(5029),
+       iV = FV(4052),
+       lV = FV(5232),
+       fV = FV(1444);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/179.js#L19)

```diff
-         const kk = (0, Qk.b)(mk.pack);
+         const VV = (0, kV.d)(GV.pack);
```
