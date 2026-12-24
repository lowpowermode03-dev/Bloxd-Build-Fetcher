# Changed — Bundle Modifications Report (Part 013 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `13 / 87` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 10. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L687-L692` → after: `L160-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L160-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L160-L174) · [Before (L687-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L687-L692)

```diff
-       const GV = await VV.json().catch((() => null));
-       return "object" === typeof GV && null !== GV && Number.isFinite(GV.version) ? "ours" : "other"
-     }
-     const LV = new class {
-       constructor(VV) {
-         this.deps = VV, this.autoRetriesLeft = 1, this.aliasFailedAt = null
+ 
+       function zi(ii, ui) {
+         let Ui = 0,
+           ei = null;
+         for (let Ri = ui; Ri < ii.length; Ri++) {
+           const ui = ii[Ri];
+           if (null !== ei) "\\" === ui ? Ri++ : ui === ei && (ei = null);
+           else if ('"' === ui || "'" === ui || "`" === ui) ei = ui;
+           else if ("([{".includes(ui)) Ui++;
+           else if (")]}".includes(ui)) {
+             if (0 === Ui) return Ri;
+             Ui--
+           }
+         }
+         return null
```

#### 11. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L694-L695` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L176-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L176-L179) · [Before (L694-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L694-L695)

```diff
-       hostFor(VV) {
-         return (0, kV.n)(VV) && this.holdsAlias() ? (0, kV.f)(VV) : VV
+ 
+       function Yi(ii) {
+         const ui = ii.replace(/\/\/.*$/, "").trim();
+         return Zi.test(ui) && !/[{;]$/.test(ui)
```

#### 12. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L697-L701` → after: `L181-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L181-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L181-L187) · [Before (L697-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L697-L701)

```diff
-       async afterJoinFailed(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         if (!this.deps.enabled) return null;
-         const iV = new URL(VV).hostname;
-         return (0, kV.l)(iV) ? await this.afterAliasJoinFailed(iV, GV, FV) : void 0 !== GV.gameServerUnreachable && this.checksJoinsTo(iV) && this.settle(await this.check(iV)) ? "reroute" : null
+ 
+       function di(ii, ui, Ui) {
+         var ei, Ri;
+         if (!mi.has(null !== (ei = yi(ii)) && void 0 !== ei ? ei : "") || null === ui.line) return !0;
+         const Wi = vi(ii),
+           li = xi(null !== (Ri = null === Ui || void 0 === Ui ? void 0 : Ui.constants) && void 0 !== Ri ? Ri : []);
+         return null !== Wi && si(Wi, ui.line, li)
```

#### 13. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L703-L704` → after: `L189-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L189-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L189-L207) · [Before (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L703-L704)

```diff
-       holdsAlias() {
-         return this.deps.enabled && "cloudflare" === this.heldRoute()
+ 
+       function si(ii, ui, Ui) {
+         var ei, Ri;
+         let Wi = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const mi = vi(ui);
+         if (null === mi) return !1;
+         const li = null !== (ei = Oi[null !== (Ri = yi(ui)) && void 0 !== Ri ? Ri : ""]) && void 0 !== ei ? ei : [],
+           Gi = ii => {
+             var ui;
+             return null !== (ui = Ii(ii, Ui)) && void 0 !== ui ? ui : ii.replace(/\s+/g, "").replace(/'/g, '"')
+           };
+         for (let vi = 1; vi < Math.max(ii.length, mi.length); vi++) {
+           var Si, Pi;
+           const ui = null !== (Si = ii[vi]) && void 0 !== Si ? Si : li[vi],
+             ei = null !== (Pi = mi[vi]) && void 0 !== Pi ? Pi : li[vi];
+           if (void 0 === ui || void 0 === ei) return !1;
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L706-L707` → after: `L209-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L209-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L209-L248) · [Before (L706-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L706-L707)

```diff
-       aliasFailurePending() {
-         return null !== this.aliasFailedAt
+       const Oi = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         ti = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         Ti = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         qi = /`([^`\n]+)`/g,
+         gi = 1e3;
+ 
+       function ri(ii, ui) {
+         if (null === ui || void 0 === ui || ii.length > gi || !ii.includes("api.")) return null;
+         const Ui = new Set([...ii.matchAll(Ri.d)].map((ii => {
+           let [ui] = ii;
+           return ui
+ ... (24 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L709-L710` → after: `L250-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L250-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L250-L278) · [Before (L709-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L709-L710)

```diff
-       hasAutoRetry() {
-         return this.autoRetriesLeft > 0
+       const ki = 4,
+         ji = 2,
+         ni = 50;
+ 
+       function Vi(ii) {
+         var ui, Ui;
+         if (null === ii || void 0 === ii) return null;
+         const ei = (null !== (ui = ii.calls) && void 0 !== ui ? ui : []).flatMap((ii => {
+             let {
+               name: ui,
+               strings: Ui,
+               where: ei
+             } = ii;
+             return "onPlayerJoin" !== (0, Ri.h)(ei) || void 0 === Ui[0] ? [] : "giveItem" === ui ? [Ui[0]] : "applyEffect" === ui ? [`the ${Ui[0]} effect`] : []
+           })),
+           Wi = (null !== (Ui = ii.messages) && void 0 !== Ui ? Ui : []).filter((ii => {
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L712-L713` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L280-L283) · [Before (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L712-L713)

```diff
-       takeAutoRetry() {
-         return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
+ 
+       function Hi(ii) {
+         var ui;
+         return ii.length <= 1 ? null !== (ui = ii[0]) && void 0 !== ui ? ui : "" : `${ii.slice(0,-1).join(", ")} and ${ii[ii.length-1]}`
```

#### 17. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L715-L717` → after: `L285-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L285-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L285-L288) · [Before (L715-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L715-L717)

```diff
-       async waitToRetry(VV) {
-         const GV = 1e3 + 2e3 * this.deps.random();
-         return await this.deps.sleep(GV, VV).then((() => !0), (() => !1))
+       const Ei = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+       function fi(ii) {
+         return new Set(ii.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((ii => "" === ii || Ei.has(ii) ? [] : /^(?:minutes?|mins?)$/.test(ii) ? ["min"] : /^(?:seconds?|secs?)$/.test(ii) ? ["sec"] : [ii.length > 3 && ii … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L719-L720` → after: `L290-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L290-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L290-L295) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L719-L720)

```diff
-       afterAutoRetryJoined(VV) {
-         this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", VV)
+ 
+       function Ni(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const ei = fi(ii),
+           Ri = fi(ui);
+         return ei.size >= 2 && ei.size >= Ui * Ri.size && [...ei].every((ii => Ri.has(ii)))
```

#### 19. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L722-L728` → after: `L297-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L297-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L297-L300) · [Before (L722-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L722-L728)

```diff
-       afterAutoRetryFailed(VV) {
-         if (!this.deps.enabled) return;
-         if (null === VV) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
-         const {
-           joinFailure: GV
-         } = VV;
-         void 0 === GV ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === GV.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", GV.code) : this.deps.report("game_server_route", `cf_retry_failed:${GV.at}`, GV.code)
+ 
+       function yi(ii) {
+         var ui, Ui;
+         return void 0 === ii ? null : null !== (ui = null === (Ui = /\bapi\.(\w+)/.exec(ii)) || void 0 === Ui ? void 0 : Ui[1]) && void 0 !== ui ? ui : null
```

#### 20. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L730-L733` → after: `L302-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L302-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L302-L379) · [Before (L730-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L730-L733)

```diff
-       afterMatchmade(VV) {
-         if (!this.deps.enabled || null === this.aliasFailedAt) return;
-         const GV = (0, kV.l)(new URL(VV).hostname);
-         this.deps.report("game_server_route", GV ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+       const Ki = .7,
+         ci = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+         oi = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+       function Fi(ii, ui, Ui, mi, vi) {
+         var Si, Di;
+         if (null === ii || null === ui || null === vi || void 0 === vi || ii.length > ei.u) return null;
+         const Zi = (null !== (Si = vi.messages) && void 0 !== Si ? Si : []).filter((ii => !ii.text.includes("\u2026"))),
+           Xi = xi(vi.constants),
+           Qi = [];
+         for (const ei of ii.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+           const ui = ei[1],
+             Ui = Object.hasOwn(Wi, ui) ? Wi[ui] : void 0,
+             Ri = void 0 === Ui ? null : Gi(ii, ei.index + ei[0].length),
+             mi = null === Ri || void 0 === Ui ? null : Ii(Ri[Ui], Xi);
+           null !== mi && Qi.push({
+ ... (62 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L735-L740` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L381-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L381-L393) · [Before (L735-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L735-L740)

```diff
-       async checkStalledJoin(VV, GV, FV) {
-         const kV = new URL(VV).hostname;
-         if (!this.deps.enabled || !this.checksJoinsTo(kV) || !await this.deps.seatLegs.whenSlow(GV)) return null;
-         const iV = this.deps.seatLegs.answered,
-           lV = await this.check(kV);
-         return FV() ? this.settle(lV) ? "blocked" : "reported" : "blocked" !== lV.outcome || GV.aborted || this.deps.seatLegs.answered !== iV ? null : (this.settle(lV), "blocked")
+ 
+       function xi(ii) {
+         return new Map(ii.flatMap((ii => {
+           var ui;
+           let {
+             name: Ui,
+             value: ei
+           } = ii;
+           const Ri = null === (ui = /^(["'`])(.*)\1$/.exec(ei)) || void 0 === ui ? void 0 : ui[2];
+           return void 0 === Ri ? [] : [
+             [Ui, Ri]
+           ]
+         })))
```

#### 22. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L742-L743` → after: `L395-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L395-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L395-L408) · [Before (L742-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L742-L743)

```diff
-       afterAliasJoinLeft(VV) {
-         this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", VV)
+     },
+     9824: (ii, ui, Ui) => {
+       Ui.d(ui, {
+         b: () => Ri,
+         d: () => ei,
+         h: () => Wi,
+         l: () => mi,
+         m: () => li
+       });
+       const ei = /\b(?:on[A-Z]\w*|tick)\b/g,
+         Ri = /tick|loop|update/i;
+ 
+       function Wi(ii) {
+         return ii.split(" > ")[0].trim()
```

#### 23. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L745-L755` → after: `L410-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L410-L412) · [Before (L745-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L745-L755)

```diff
-       afterJoined(VV) {
-         if (!this.deps.enabled) return;
-         this.aliasFailedAt = null;
-         const GV = new URL(VV).hostname,
-           FV = (0, kV.l)(GV);
-         if (FV) this.deps.report("game_server_route", "cf_join", 0);
-         else if (!(0, kV.n)(GV) || this.deps.random() >= .01) return;
-         const iV = FV ? (0, kV.h)(GV) : GV;
-         this.deps.delay(2e4).then((async () => {
-           await this.reportRtt(iV, "direct", "direct_failed"), await this.reportRtt((0, kV.f)(iV), "cf", "cf_failed")
-         }))
+ 
+       function mi(ii) {
+         return ii.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((ii => ii.split(">").map((ii => ii.trim()))))
```

#### 24. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L757` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L414-L415) · [Before (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L757)

```diff
-       async afterAliasJoinFailed(VV, GV, FV) {
+ 
+       function li(ii) {
```

#### 25. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L759-L766` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L417-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L417-L423) · [Before (L759-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L759-L766)

```diff
-         let {
-           gameServerUnreachable: iV,
-           joinFailure: lV
-         } = GV;
-         return void 0 === lV ? null : "refused" === lV.at ? (this.deps.report("game_server_route", "cf_join_refused", lV.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${lV.at}`, lV.code), null !== FV && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
-           route: "direct",
-           until: this.deps.now() + 36e5
-         }), null))
+         const Ui = ii.trim(),
+           ei = null === (ui = /^\((.*)\)$/.exec(Ui)) || void 0 === ui ? void 0 : ui[1];
+         if (void 0 === ei) return Ui;
+         let Ri = 0;
+         for (const Wi of ei)
+           if (Ri += "(" === Wi ? 1 : ")" === Wi ? -1 : 0, Ri < 0) return Ui;
+         return ei.trim()
```

#### 26. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L768-L769` → after: `L425-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L425-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L425-L442) · [Before (L768-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L768-L769)

```diff
-       checksJoinsTo(VV) {
-         return (0, kV.n)(VV) && "direct" !== this.heldRoute()
+     },
+     9813: (ii, ui, Ui) => {
+       Ui.d(ui, {
+         e: () => gi,
+         i: () => ri
+       });
+       var ei = Ui(9783),
+         Ri = Ui(8201);
+       const Wi = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
+         mi = /(<=|>=|<|>)\s*$/,
+         li = /^\s*(<=|>=|<|>)(?![<>=])/,
+         Gi = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
+         Ii = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
+         vi = 50,
+         Si = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L771-L779` → after: `L444-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L444-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L444-L463) · [Before (L771-L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L771-L779)

```diff
-       settle(VV) {
-         let {
-           outcome: GV,
-           cfMs: FV
-         } = VV;
-         return this.deps.report("game_server_route", GV, FV), "blocked" === GV && (this.store({
-           route: "cloudflare",
-           until: this.deps.now() + 1728e5
-         }), !0)
+ 
+       function Di(ii, ui, Ui) {
+         let ei = 0,
+           Ri = ui;
+         for (; Ri >= 0 && Ri < ii.length; Ri += Ui) {
+           const ui = ii[Ri],
+             Wi = 1 === Ui ? ")]}" : "([{";
+           if ((1 === Ui ? "([{" : ")]}").includes(ui)) ei++;
+           else if (Wi.includes(ui)) {
+             if (0 === ei) break;
+             ei--
+           } else if (0 === ei) {
+             const ei = 1 === Ui ? ii.slice(Ri, Ri + 2) : ii.slice(Ri - 1, Ri + 1),
+               Wi = ">" === ui && "=" === ii[Ri - 1];
+             if ("&&" === ei || "||" === ei || "?:,;".includes(ui) || "=" === ui && "<=" !== ei && ">=" !== ei || Wi) break;
+             if ("!" === ui && -1 === Ui && "=" !== ii[Ri + 1]) return null
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L781-L785` → after: `L465-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L465-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L465-L505) · [Before (L781-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L781-L785)

```diff
-       async check(VV) {
-         const GV = this.probeHost((0, kV.f)(VV));
-         if ("none" !== (await this.probeHost(VV)).answer) return {
-           outcome: "direct_reachable",
-           cfMs: 0
+       const Zi = {
+           bigger: "bigger = lasts longer",
+           smaller: "smaller = ends sooner"
+         },
+         Xi = {
+           bigger: "bigger = waits longer",
+           smaller: "smaller = waits less"
+         },
+         Qi = {
+           bigger: "bigger = happens more often",
+           smaller: "smaller = happens less often"
+         },
+         zi = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+       function Yi(ii) {
+         return ii.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+ ... (25 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L787-L796` → after: `L507-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L507-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L507-L530) · [Before (L787-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L787-L796)

```diff
-         const {
-           answer: FV,
-           ms: iV
-         } = await GV;
-         return "ours" !== FV && "ipv6Refused" !== FV ? {
-           outcome: "cf_unreachable",
-           cfMs: 0
-         } : "none" !== (await this.probeHost(VV)).answer ? {
-           outcome: "direct_reachable",
-           cfMs: iV
+         const li = `a bigger ${ii} makes \`${ui}\` true ${Ui?"more":"less"} often`,
+           Gi = function(ii, ui, Ui, ei) {
+             var Ri, Wi;
+             if (null === ui || ! function(ii) {
+                 const ui = Yi(ii);
+                 return ui.includes("void") || ui.includes("height") || "y" === ui.at(-1) && ui.some((ii => ti.test(ii)))
+               }(ii) || !Oi.test(ui)) return null;
+             const [mi, li] = ei ? ["sooner", "later"] : ["later", "sooner"], Gi = null !== Ui && /^-?\d+(?:\.\d+)?$/.test(Ui.trim()) ? Number(Ui) : null, Ii = null !== (Ri = null === Ui || void 0 === Ui || null === (Wi = Ui.trim().split(".")[1]) || void 0 === Wi ? void 0 : Wi.len … [truncated]
+             return {
+               bigger: `higher = players are caught ${mi}`,
+               smaller: `lower = players are caught ${li}`,
+               example: Si
+             }
+           }(ii, Ri, Wi, Ui !== mi);
+         var Ii;
+         return null === Gi ? Ui && null !== Ri && zi.test(Ri) ? {
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L798-L799` → after: `L532-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L532-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L532-L534) · [Before (L798-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L798-L799)

```diff
-           outcome: "ipv6Refused" === FV ? "blocked_ipv6" : "blocked",
-           cfMs: iV
+           hint: `${li}: ${Gi.bigger}${Gi.example}`,
+           bigger: Gi.bigger,
+           smaller: Gi.smaller
```

#### 31. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L802-L807` → after: `L537-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L537-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L537-L569) · [Before (L802-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L802-L807)

```diff
-       async reportRtt(VV, GV, FV) {
-         const kV = "ours" === (await this.probeHost(VV)).answer ? await this.probeHost(VV) : null;
-         "ours" === (null === kV || void 0 === kV ? void 0 : kV.answer) ? this.deps.report("game_server_rtt", GV, kV.ms): this.deps.report("game_server_rtt", FV, 0)
-       }
-       probeHost(VV) {
-         return this.deps.probe(`https://${VV}/version`, 8e3)
+ 
+       function qi(ii, ui) {
+         const Ui = (0, ei.f)(ii);
+         if (function(ii, ui) {
+             const Ui = new RegExp(`^\\s*${(0,ei.f)(ii)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...ui.matchAll(/\bsetTimeout\s*\(/g)].some((ii => {
+               const ei = function(ii, ui) {
+                 let Ui = 0,
+                   ei = null,
+                   Ri = -1;
+                 for (let Wi = ui; Wi < ii.length; Wi++) {
+                   const ui = ii[Wi];
+                   if (null !== ei) "\\" === ui ? Wi++ : ui === ei && (ei = null);
+                   else if ('"' === ui || "'" === ui || "`" === ui) ei = ui;
+                   else if ("([{".includes(ui)) Ui++;
+                   else if (")]}".includes(ui)) {
+ ... (17 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L809-L818` → after: `L571-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L571-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L571-L594) · [Before (L809-L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L809-L818)

```diff
-       stored() {
-         return function(VV) {
-           if ("object" !== typeof VV || null === VV) return null;
-           const {
-             route: GV,
-             until: FV
-           } = VV;
-           return "cloudflare" !== GV && "direct" !== GV || "number" !== typeof FV ? null : {
-             route: GV,
-             until: FV
+ 
+       function gi(ii, ui) {
+         var Ui;
+         return null !== (Ui = function(ii, ui, Ui) {
+           const Wi = `${(0,ei.f)(ii)}(?![\\w$])`,
+             vi = ii => (0, Ri.d)(ii, new RegExp(Wi), Ri.l).length > 0;
+           for (const ei of (0, Ri.d)(ui, new RegExp(Wi, "g"), Ri.l)) {
+             const Wi = ui.slice(0, ei.index),
+               Zi = ui.slice(ei.index + ii.length),
+               Xi = (0, Ri.d)(Wi, mi, (0, Ri.j)("<>=!"))[0];
+             if (void 0 !== Xi && Gi.test(Zi)) {
+               const ei = Xi[1],
+                 Ri = Di(ui, Wi.length - Xi[0].length - 1, -1);
+               if (null !== Ri && !vi(Ri)) {
+                 const ui = ei.startsWith(">") && Pi(ii) && Si.test(Ri);
+                 return Ti(ii, `${Ri} ${ei} ${ii}`, ei.startsWith("<"), ui, Ri, Ui, si.test(Zi))
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L820` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L596-L597) · [Before (L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L820)

```diff
-         }(this.deps.storage.getItem(XV))
+           return null
+         }(ii, ui, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== Ui ? Ui : qi(ii, ui)
```

#### 34. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L822-L827` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L599-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L599-L602) · [Before (L822-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L822-L827)

```diff
-       heldRoute() {
-         const VV = this.stored();
-         return null !== VV && VV.until > this.deps.now() ? VV.route : null
-       }
-       store(VV) {
-         this.deps.storage.setItem(XV, VV)
+ 
+       function ri(ii, ui) {
+         var Ui, ei;
+         return null !== (Ui = null === (ei = gi(ii, ui, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === ei ? void 0 : ei.hint) && void 0 !== Ui ? Ui : null
```

#### 35. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L829-L844` → after: `L604-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L604-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L604-L630) · [Before (L829-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L829-L844)

```diff
-     }({
-       storage: iV.j,
-       probe: async function(VV, GV) {
-         const FV = performance.now(),
-           kV = await (0, fV.p)(VV, {
-             cache: "no-store"
-           }, GV, (async VV => {
-             const GV = Math.round(performance.now() - FV);
-             return {
-               answer: await MV(VV),
-               ms: GV
-             }
-           }));
-         return null !== kV && void 0 !== kV ? kV : {
-           answer: "none",
-           ms: 0
+     },
+     9807: (ii, ui, Ui) => {
+         Ui.d(ui, {
+           A: () => Xi,
+           C: () => Qi,
+           G: () => Ai,
+           H: () => Yi,
+           e: () => Zi,
+           f: () => vi,
+           g: () => xi,
+           k: () => Ki,
+           n: () => Gi,
+           r: () => ni,
+           u: () => Hi,
+           w: () => ti,
+           y: () => Ci,
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L846-L991` → after: `L632-L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L632-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L632-L677) · [Before (L846-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L846-L991)

```diff
-       },
-       report: IV.Q,
-       enabled: !(0, lV.isDiscordClient)(),
-       now: Date.now,
-       random: Math.random,
-       delay: VV => new Promise((GV => {
-         setTimeout(GV, VV)
-       })),
-       sleep: KV.d,
-       seatLegs: yV.g
-     })
-   },
-   42107: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => MV,
-       c: () => dV,
- ... (130 more removed lines; see GitHub link above)
+ 
+         function Ii(ii, ui) {
+           const Ui = ii.charCodeAt(ui - 1);
+           return ii.slice(0, Ui >= 55296 && Ui <= 56319 ? ui - 1 : ui)
+         }
+ 
+         function vi(ii, ui) {
+           return ii.length <= ui ? ii : `${Ii(ii,Math.max(0,ui-1))}\u2026`
+         }
+         const Si = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
+           Pi = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
+           Di = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;
+ 
+         function Zi(ii) {
+           var ui, Ui, ei, Ri;
+           const Wi = Gi(ii, 1 / 0);
+ ... (30 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L993-L1068` → after: `L679-L1193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L679-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L679-L1193) · [Before (L993-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L993-L1068)

```diff
-           ...null !== CV && {
-             review: CV
-           }
-         };
-       return null !== mV && (0, IV.mc)(mV) ? (UV.lobbyName = (0, kV.g)(mV, (0, kV.r)(GV), FV), {
-         roomName: `classic_${dV.f}`,
-         joinOptions: UV
-       }) : {
-         roomName: GV,
-         joinOptions: UV
-       }
-     }
-   },
-   42140: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => iV
- ... (60 more removed lines; see GitHub link above)
+           si = .15,
+           Oi = 100,
+           ti = "Messages my game sends";
+ 
+         function Ti(ii) {
+           return ii.map((ii => {
+                 let {
+                   text: ui,
+                   where: Ui,
+                   line: ei
+                 } = ii;
+                 return void 0 === ei ? `- ${Ui}: ${JSON.stringify(vi(ui,Oi))}` : `- ${Ui}, current line ${Ri=ei,Ri.includes("`")?`\`\` ${Ri} \`\``: `\`${Ri}\``
+               }
+               `;var Ri}))}const qi=/[<>*/%+]|-\s*[\w(]|[!=]==?/,gi=.2;function ri(ii){return ii>=1e3?Math.round(ii/100)/10+"k":String(ii)}function ki(ii,ui){return ii.length>ui?`
+               $ {
+                 Ii(ii, ui - 2)
+ ... (499 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   9662: (VV, GV, FV) => {
+   9804: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/170.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/170.js#L6-L8)

```diff
-       b: () => fV,
-       f: () => iV,
-       g: () => lV
+       b: () => ei
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L173-L174` → after: `L9-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L9-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/170.js#L9-L48) · [Before (L173-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/170.js#L173-L174)

```diff
-         targetBytes: fV,
-         leastBytes: yV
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

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L176-L416` → after: `L50-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L50-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/170.js#L50-L184) · [Before (L176-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/170.js#L176-L416)

```diff
-       OV = {
-         targetBytes: KV,
-         leastBytes: yV
-       };
- 
-     function tV(VV) {
-       return VV >= iV.b ? oV : OV
-     }
-     const qV = 2 * lV;
- 
-     function AV(VV, GV, FV) {
-       return VV + GV + qV > FV
-     }
-     const TV = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? VV => {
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L4-L104) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L4)

```diff
-   42996: (VV, GV, FV) => {
+   10770: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi,
+       f: () => li
+     });
+     var ei = Ui(121);
+     const Ri = "AW-16469618203",
+       Wi = !(0, ei.isMobileApp)();
+ 
+     function mi() {
+       Wi && window.gtag("config", Ri)
+     }
+ 
+     function li() {
+       Wi && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${Ri}/ipUBCJKWoJUZEJvcqa09`
+ ... (85 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L106-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L106-L111) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L6)

```diff
-       getShaderKitDownloads: () => dV
+       loadCharacterCustomisationUI: () => Ku,
+       loadCharacterPreview: () => cu,
+       loadGameAheadOfCode: () => yu,
+       matchmakeAndPlay: () => au,
+       matchmakeForAhead: () => Gu,
+       setUpGame: () => ou
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L9` → after: `L113-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L113-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L113-L180) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L8-L9)

```diff
-     var kV = FV(9673);
-     const iV = "low high ultra".split(" ");
+     var ei = Ui(1515),
+       Ri = Ui(433),
+       Wi = Ui(22),
+       mi = Ui(7513),
+       li = Ui(42189),
+       Gi = Ui(1004),
+       Ii = Ui(2173),
+       vi = Ui(6157),
+       Si = Ui(6140),
+       Pi = Ui(42198),
+       Di = Ui(6131),
+       Zi = Ui(6167);
+     var Xi = Ui(121),
+       Qi = Ui(45),
+       zi = Ui(10660);
+     const Yi = "shaderPackListingCheckedAt",
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L12-L13` → after: `L183-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L183-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L183-L344) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L12-L13)

```diff
-       var FV, kV;
-       const iV = null !== (FV = null === (kV = /^\/\/ ?(.*)$/m.exec(GV)) || void 0 === kV ? void 0 : kV[1]) && void 0 !== FV ? FV : "";
+       if (!ii.isError() || ui.direct || ui.review) return null;
+       const {
+         code: Ui,
+         debugResult: ei
+       } = ii.asError(), {
+         YU: Wi,
+         gameRefused: mi,
+         rematch: li,
+         gameServerUnreachable: Gi,
+         joinFailure: Ii,
+         error: vi
+       } = ei;
+       return !0 === Wi || !0 === mi || !0 === li ? null : Ui === Ri.i.REQUEST_TO_MATCHMAKING ? (0, Bi.e)(vi) && !ui.updateRejoin && !0 !== ei.serverWaitEnded ? "matchmake" : null : Ui !== Ri.i.CONNECT_TO_GAME_SERVER || void 0 === Ii ? null : "refused" === Ii.at ? Ii.code === Mi.d … [truncated]
+     }
+     const uu = {
+       readFlag: () => (0, wi.l)(bi.h, {
+ ... (146 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L15-L20` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L346-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L346-L347) · [Before (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L15-L20)

```diff
-         name: VV,
-         fileName: VV,
-         detail: /^[^.]*\.?/.exec(iV)[0],
-         blob: () => new Blob([GV], {
-           type: "text/plain"
-         })
+         joinStarted: mi.d,
+         language: du.d.get().getCurrentLanguageCode()
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L25-L26` → after: `L364-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L364-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L364-L367) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L25-L26)

```diff
-       const GV = iV.indexOf(VV.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === GV ? iV.length : GV
+       (0, Tu.e)(), hu || (0, Ou.b)({
+         step: "skip",
+         reason: ii
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L30` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L394-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L394-L398) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L30)

```diff
-       return VV.name.localeCompare(GV.name)
+       (Nu ??= (0, wi.l)(bi.H).then((ii => !0 === ii), (() => !1)), Nu).then((async Ui => {
+         if (!Ui || !ui()) return;
+         const ei = await (0, qu.loadWasmPlay)();
+         ui() && ei.loadGameAheadOfCode(ii, ui)
+       })).catch((() => {}))
```

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L33-L41` → after: `L401-L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L401-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L401-L422) · [Before (L33-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L33-L41)

```diff
-     function yV(VV) {
-       const GV = new Map,
-         FV = [];
-       for (const [kV, fV] of VV) {
-         var iV;
-         const VV = kV.indexOf("/");
-         if (-1 === VV) {
-           kV.endsWith(".wgsl") && FV.push(lV(kV, fV));
-           continue
+     function Ku() {
+       return Promise.all([Ui.e(271), Ui.e(276)]).then((() => Ui(54659)))
+     }
+ 
+     function cu() {
+       return Ui.e(271).then((() => Ui(54666)))
+     }
+     async function ou() {
+       return await async function() {
+         if ((0, Yu.d)()) {
+           if ((0, li.d)()) try {
+             await (0, Yu.n)("wasm loads ahead");
+             const ii = await (0, qu.importClientLoad)();
+             hu = !0, (0, tu.j)("prefetch"), await Promise.race([ii.startLoadAheadOfJoin(gu()), ru()]), await (0, Yu.n)("wasm previews");
+             const {
+               pagePreviews: ui
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L43-L65` → after: `L424-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L424-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L424-L542) · [Before (L43-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L43-L65)

```diff
-         const KV = kV.slice(0, VV),
-           yV = null !== (iV = GV.get(KV)) && void 0 !== iV ? iV : new Map;
-         yV.set(kV.slice(VV + 1), fV), GV.set(KV, yV)
-       }
-       const yV = [...GV].map((VV => {
-           let [GV, FV] = VV;
-           return function(VV, GV) {
-             var FV;
-             const iV = GV.get("pack.json");
-             return {
-               name: iV && null !== (FV = JSON.parse(iV).name) && void 0 !== FV ? FV : VV,
-               fileName: `${VV}.zip`,
-               detail: [...GV.keys()].join(", "),
-               blob: () => {
-                 const FV = (0, kV.c)([...GV].map((GV => {
-                   let [FV, kV] = GV;
- ... (7 more removed lines; see GitHub link above)
+       }(), (0, qu.loadWasmPreviews)()
+     }
+     zu || (zu = !0, document.addEventListener("keydown", (ii => {
+       ! function(ii, ui) {
+         if (!Wi.c.get("isKeydownEnabled") || ii.repeat || (0, Du.b)(ii)) return;
+         if ("Escape" !== ii.key && (0, Du.f)(ii.target)) return;
+         const Ui = ii.code;
+         "Escape" === ii.key ? (0, Zu.h)(ii) : Xu.x.OpenSettingsPage.includes(Ui) ? (0, Zu.T)(ii, Su.r.SETTINGS) : Xu.x.OpenSettings.includes(Ui) ? (0, Zu.Q)(ii) : Xu.x.OpenCharacterCustomization.includes(Ui) ? (0, Pu.e)() || (0, Zu.T)(ii, Su.r.CUSTOMISATION, ui()) : Xu.x.ShowDebu … [truncated]
+           showDebugOverlay: !Wi.c.get("showDebugOverlay")
+         })
+       }(ii, Qu)
+     }))), (0, li.d)() ? (0, tu.d)((() => {
+       (0, Ii.g)(nu)
+     })) : ju("save_data");
+     const Fu = Wi.c.get("router");
+     null === Fu ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ii(ui) {
+ ... (103 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L69-L76` → after: `L577-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L577-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L577-L633) · [Before (L69-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L69-L76)

```diff
-           }(GV, FV)
-         })),
-         IV = VV => /^preset_/.test(VV.fileName),
-         dV = VV => Number(/^default\.zip$/.test(VV.fileName));
-       return {
-         packs: yV.filter((VV => !IV(VV))).sort(((VV, GV) => dV(GV) - dV(VV) || KV(VV, GV))),
-         presets: yV.filter(IV).sort(((VV, GV) => fV(VV) - fV(GV) || KV(VV, GV))),
-         apiFiles: FV
+           }(Di.endpoint, di, Gi);
+           let fi = null !== qi && void 0 !== qi ? qi : ji.blockedAt,
+             Ni = ji.result;
+           const yi = () => null === fi ? null : performance.now() - fi,
+             ai = Ni.isError() && !0 === Ni.asError().debugResult.rematch,
+             Mi = ai && !vi;
+           let bi = null;
+           if (!Ni.isError() || Yi || Gi.aborted || ai || null !== ji.blockedAt || ji.failureChecked || (bi = await Ki.g.afterJoinFailed(Di.endpoint, Ni.asError().debugResult, yi())), Ni.isError() && !Yi && ("reroute" === bi || !Gi.aborted && (Mi || null !== ji.blockedAt))) {
+             if (ai || (fi ??= performance.now(), gi.h.dS("gameServerRouteSwitched")), Gi.aborted) return eu(fi), Ru();
+             console.log("Matchmaking again"), Si.matchmadeAgain = !0;
+             const ii = await zi();
+             if (ii.isError()) return ii.asError().forward();
+             if (Gi.aborted) return eu(fi), Ru();
+             Ni = await di(Gi), bi = null, !Ni.isError() || Gi.aborted || ai && !Ti() || (bi = await Ki.g.afterJoinFailed(Di.endpoint, Ni.asError().debugResult, yi()))
+           }
+           if (Ni.isError() && "retry" === bi && !Gi.aborted && Ki.g.takeAutoRetry()) {
+ ... (41 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L78-L79` → after: `L635-L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L635-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L635-L662) · [Before (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L78-L79)

```diff
-     }
-     const IV = FV(43001);
+     }((async function(ii, ui) {
+       let {
+         place: Ui,
+         userContext: Wi,
+         direct: mi,
+         matchedAt: li,
+         rematch: Gi
+       } = ii;
+       const Ii = mi ? 1 / 0 : li;
+       let vi;
+       try {
+         vi = await (0, qu.loadWasmPlay)()
+       } catch (Si) {
+         return console.error("The wasm client did not load:", Si), (0, Ei.p)({
+           websocketUrl: null
+         }), ei.c.errorWithCode(String(Si), Ri.i.CONNECT_TO_GAME_SERVER, {
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L82` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L665) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L82)

```diff
-       return yV(new Map(IV.keys().filter((VV => VV.startsWith("./"))).sort().map((VV => [VV.slice(2), IV(VV)]))))
+       return (0, qu.loadWasmPlay)().catch((() => {})), xu(...arguments)
```

#### 13. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L85` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L668) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L85)

```diff
-   9673: (VV, GV, FV) => {
+   9851: (ii, ui, Ui) => {
```

#### 14. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L87` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L670-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L670-L671) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L87)

```diff
-       c: () => lV
+       e: () => vi,
+       g: () => Di
```

#### 15. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L89-L95` → after: `L673-L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L673-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L673-L875) · [Before (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L89-L95)

```diff
-     const kV = Array.from({
-       length: 256
-     }, ((VV, GV) => {
-       let FV = GV;
-       for (let kV = 0; kV < 8; kV++) FV = 1 & FV ? 3988292384 ^ FV >>> 1 : FV >>> 1;
-       return FV >>> 0
-     }));
+     var ei = Ui(9862),
+       Ri = Ui(45),
+       Wi = Ui(829),
+       mi = Ui(1495),
+       li = Ui(2487),
+       Gi = Ui(9859),
+       Ii = Ui(2427);
+     const vi = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       Si = "gameServerRoute";
+     async function Pi(ii) {
+       if (!ii.ok) {
+         const ui = await ii.text().catch((() => ""));
+         return 403 === ii.status && ui === ei.b ? "ipv6Refused" : "other"
+       }
+       const ui = await ii.json().catch((() => null));
+       return "object" === typeof ui && null !== ui && Number.isFinite(ui.version) ? "ours" : "other"
+ ... (187 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L97-L100` → after: `L877-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L877-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L877-L888) · [Before (L97-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L97-L100)

```diff
-     function iV(VV) {
-       let GV = 4294967295;
-       for (const FV of VV) GV = kV[255 & (GV ^ FV)] ^ GV >>> 8;
-       return (4294967295 ^ GV) >>> 0
+     function vi() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l;
+       (0, Wi.i)(ii, li)
+     }
+ 
+     function Si() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).setItem(Ii, !0)
+     }
+ 
+     function Pi() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l;
+       return (0, Wi.e)(ii, li)
```

#### 17. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L104-L105` → after: `L892-L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L892-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L892-L954) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L104-L105)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const FV = new TextEncoder,
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mi.l;
+       const Ui = (0, Wi.e)(ui, li),
+         vi = function(ii) {
+           const ui = ii.getItem(Gi);
+           return "string" !== typeof ui ? null : ui
+         }(ui),
+         Si = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).getItem(Ii)
+         }(ui);
+       let Pi;
+       return Pi = null !== Ui && null !== vi && (0, Wi.h)(ui, li) && function(ii, ui, Ui) {
+           const Ri = (0, ei.Lb)(ii),
+             Wi = (0, ei.Lb)(ui),
+             mi = (0, ei.Fb)(ii),
+             li = (0, ei.Fb)(ui);
+           return !(Ri !== Wi || !Ui) || Ri === Wi && mi === li
+ ... (47 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L107-L108` → after: `L956-L995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L956-L995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L956-L995) · [Before (L107-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L107-L108)

```diff
-           time: (lV = GV).getHours() << 11 | lV.getMinutes() << 5 | Math.floor(lV.getSeconds() / 2),
-           date: Math.max(1980, lV.getFullYear()) - 1980 << 9 | lV.getMonth() + 1 << 5 | lV.getDate()
+           cookies: (0, Qi.getAllCookiesForGameNameWithVariation)(ui),
+           isMobile: (0, Zi.isMobile)(),
+           isUsingCustomGameTexturePack: null !== Vi && ni(Vi),
+           generalCookies: {
+             joinDiscord: !!di.i.getItem("DiscordPressed"),
+             newGo: Di.c,
+             ...(0, Oi.g)(ii.getMetricsCookies()),
+             trafficCode: ji,
+             compliance: Zi.compliance,
+             [mi.e]: String(!(0, gi.e)())
+           },
+           browserInfo: {
+             ua: window.navigator.userAgent,
+             name: (0, Zi.getBrowserName)(),
+             version: (0, Zi.getBrowserVersion)(),
+             platform: navigator.platform,
+ ... (24 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L110-L121` → after: `L997-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L997-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L997-L1002) · [Before (L110-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L110-L121)

```diff
-       var lV;
-       const fV = [],
-         KV = [];
-       let yV = 0;
-       for (const LV of VV) {
-         const VV = FV.encode(LV.name),
-           GV = FV.encode(LV.text),
-           lV = iV(GV),
-           IV = new DataView(new ArrayBuffer(30));
-         IV.setUint32(0, 67324752, !0), IV.setUint16(4, 20, !0), IV.setUint16(6, 2048, !0), IV.setUint16(8, 0, !0), IV.setUint16(10, kV.time, !0), IV.setUint16(12, kV.date, !0), IV.setUint32(14, lV, !0), IV.setUint32(18, GV.length, !0), IV.setUint32(22, GV.length, !0), IV.setUint1 … [truncated]
-         const dV = new DataView(new ArrayBuffer(46));
-         dV.setUint32(0, 33639248, !0), dV.setUint16(4, 20, !0), dV.setUint16(6, 20, !0), dV.setUint16(8, 2048, !0), dV.setUint16(10, 0, !0), dV.setUint16(12, kV.time, !0), dV.setUint16(14, kV.date, !0), dV.setUint32(16, lV, !0), dV.setUint32(20, GV.length, !0), dV.setUint32(24, G … [truncated]
+       return null !== Vi && (0, Ii.zc)(Vi) ? (fi.lobbyName = (0, ei.i)(Vi, (0, ei.r)(ui), Ui), {
+         roomName: `classic_${vi.g}`,
+         joinOptions: fi
+       }) : {
+         roomName: ui,
+         joinOptions: fi
```

#### 20. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L132-L181` → after: `L1006-L1010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1006-L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L1006-L1010) · [Before (L132-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L132-L181)

```diff
-   43001: (VV, GV, FV) => {
-     var kV = {
-       "./bloxd-api.wgsl": 7798,
-       "./clouds/clouds.wgsl": 43008,
-       "./clouds/pack.json": 43012,
-       "./clouds/pack.wgsl": 43021,
-       "./crack/pack.json": 43030,
-       "./crack/pack.wgsl": 43037,
-       "./default/pack.json": 43039,
-       "./default/pack.wgsl": 7807,
-       "./dissolve/pack.json": 43043,
-       "./dissolve/pack.wgsl": 43052,
-       "./invert/pack.json": 43054,
-       "./invert/pack.wgsl": 43061,
-       "./preset_high/clouds.wgsl": 43069,
-       "./preset_high/common.wgsl": 43075,
- ... (34 more removed lines; see GitHub link above)
+   42240: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Ri
+     });
+     var ei = Ui(1612);
```

#### 21. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L184-L185` → after: `L1013-L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1013-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L1013-L1025) · [Before (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L184-L185)

```diff
-       var GV = lV(VV);
-       return FV(GV)
+       const ui = Math.round(performance.now());
+       if ("finish" === ii.step) {
+         const {
+           tookMs: Ui,
+           ...Ri
+         } = ii;
+         (0, ei.logClientMeasurement)("wasm_load_ahead", {
+           ms: ui,
+           took: Math.round(Ui)
+         }, Ri)
+       } else(0, ei.logClientMeasurement)("wasm_load_ahead", {
+         ms: ui
+       }, ii)
```

#### 22. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L189-L193` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L1039) · [Before (L189-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L189-L193)

```diff
-       if (!FV.o(kV, VV)) {
-         var GV = new Error("Cannot find module '" + VV + "'");
-         throw GV.code = "MODULE_NOT_FOUND", GV
-       }
-       return kV[VV]
+       return `${ei}${ii}`
```

#### 23. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L195-L326` → after: `L1041-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1041-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L1041-L1053) · [Before (L195-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L195-L326)

```diff
-     iV.keys = function() {
-       return Object.keys(kV)
-     }, iV.resolve = lV, VV.exports = iV, iV.id = 43001
-   },
-   43008: VV => {
-     VV.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
-   },
-   43012: VV => {
-     VV.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
-   },
-   43021: VV => {
-     VV.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
-   },
-   43030: VV => {
-     VV.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
-   },
- ... (116 more removed lines; see GitHub link above)
+ 
+     function Wi(ii) {
+       return ii.slice(ei.length)
+     }
+ 
+     function mi(ii) {
+       return ii.startsWith(Ri("game-server-"))
+     }
+ 
+     function li(ii) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(ii)
+     }
+     const Gi = "ipv6_unsupported"
```

#### 24. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L328-L329` → after: `L1055-L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L1055-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/171.js#L1055-L1064) · [Before (L328-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/171.js#L328-L329)

```diff
-   43252: VV => {
-     VV.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
+   42224: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Ri
+     });
+     var ei = Ui(143);
+ 
+     function Ri(ii) {
+       var ui, Ui;
+       return null !== (ui = null === (Ui = (0, ei.t)(ii)) || void 0 === Ui ? void 0 : Ui.defaultListedVariation) && void 0 !== ui ? ui : ii
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L4-L67) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/172.js#L4)

```diff
-   42215: (VV, GV, FV) => {
+   9859: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi,
+       g: () => Ri,
+       j: () => Wi
+     });
+     var ei = Ui(1129);
+     class Ri extends Error {
+       constructor(ii) {
+         super("The game server didn't answer in time"), this.leg = ii, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const Wi = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+ ... (48 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L8-L13` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L71) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/172.js#L8-L13)

```diff
-       l: () => dV,
-       m: () => KV,
-       q: () => XV,
-       t: () => jV,
-       x: () => fV,
-       z: () => LV
+       k: () => Wi
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L15-L56` → after: `L73-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L73-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L73-L77) · [Before (L15-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/172.js#L15-L56)

```diff
-     var kV = FV(2423);
-     let iV = !1;
-     const lV = [];
- 
-     function fV(VV) {
-       if (VV !== iV) {
-         iV = VV;
-         for (const VV of lV) VV()
-       }
-     }
- 
-     function KV(VV) {
-       lV.push(VV)
-     }
- 
-     function yV() {
- ... (26 more removed lines; see GitHub link above)
+     const ei = 1024,
+       Ri = 1024 * ei;
+ 
+     function Wi(ii) {
+       return (ii / Ri).toFixed(1)
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L59-L430` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L80) · [Before (L59-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/172.js#L59-L430)

```diff
-   12846: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => fV,
-       f: () => lV
-     });
-     var kV = FV(2626);
-     const iV = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       lV = VV => "string" === typeof VV.icon && "" !== VV.icon && "string" === typeof VV.keycode && iV.test(VV.keycode),
-       fV = VV => "Space" === VV ? "_" : kV.h[VV]
-   },
-   42131: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => lV,
-       h: () => fV,
-       i: () => KV
-     });
- ... (356 more removed lines; see GitHub link above)
+   41828: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L437` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L86-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L86-L87) · [Before (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/172.js#L437)

```diff
-       o: () => MV
+       n: () => Ii,
+       p: () => vi
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L439-L544` → after: `L89-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L89-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L89-L133) · [Before (L439-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/172.js#L439-L544)

```diff
-     var kV = FV(42234);
-     const iV = "data-camera-fade",
-       lV = "data-catches-game-presses",
-       fV = "data-camera-fade-layer";
- 
-     function KV(VV) {
-       return VV instanceof Element && VV.hasAttribute(lV)
-     }
-     let yV = null;
- 
-     function IV(VV) {
-       yV = VV
-     }
- 
-     function dV() {
-       const VV = document.createElement("div"),
- ... (90 more removed lines; see GitHub link above)
+     var ei = Ui(914);
+     const Ri = 32 * Ui(41550).h,
+       Wi = 6144,
+       mi = 4608,
+       li = 512,
+       Gi = function() {
+         const ii = Pi(ei.e.maxChunkHorizAddDistance + 1, ei.e.maxChunkVertAddDistance + 1);
+         let ui = ii;
+         for (; Si(ui) < ii;) ui++;
+         return ui
+       }();
+ 
+     function Ii(ii) {
+       return Math.floor(Ri * ii / Wi)
+     }
+ 
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L547-L555` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L136) · [Before (L547-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/172.js#L547-L555)

```diff
-   42234: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => kV,
-       d: () => iV
-     });
-     const kV = .12,
-       iV = 1 - 2 * kV
-   },
-   42809: (VV, GV, FV) => {
+   41840: (ii, ui, Ui) => {
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L558-L588` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L139) · [Before (L558-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/172.js#L558-L588)

```diff
-       g: () => KV,
-       i: () => yV
-     });
-     const kV = new Map,
-       iV = [];
- 
-     function lV() {
-       for (const VV of iV) VV()
-     }
- 
-     function fV(VV) {
-       var GV;
-       return kV.set(VV, (null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : 0) + 1), lV(), () => {
-         const GV = kV.get(VV) - 1;
-         0 === GV ? kV.delete(VV) : kV.set(VV, GV), lV()
-       }
- ... (15 more removed lines; see GitHub link above)
+       j: () => ti,
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L596` → after: `L144-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L144-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L144-L171) · [Before (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/172.js#L596)

```diff
-     var kV = FV(41457);
+     var ei = Ui(41550),
+       Ri = Ui(41828);
+     const Wi = 64 * ei.d,
+       mi = 40 * ei.h,
+       li = 36 * ei.h,
+       Gi = 20 * ei.h,
+       Ii = 2 * ei.h,
+       vi = 5 * ei.h,
+       Si = 3 * ei.h;
+ 
+     function Pi(ii) {
+       return "footprint" !== ii && "gcPressure" !== ii
+     }
+ 
+     function Di(ii) {
+       return Pi(ii) ? "wasm memory was refused" : "gcPressure" === ii ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L598-L599` → after: `L173-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L173-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L173-L193) · [Before (L598-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/172.js#L598-L599)

```diff
-       memoryBytes: () => 0,
-       busy: () => !1
+         targetBytes: mi,
+         leastBytes: Gi
+       },
+       Oi = {
+         targetBytes: li,
+         leastBytes: Gi
+       };
+ 
+     function ti(ii) {
+       return ii >= Ri.e ? si : Oi
+     }
+     const Ti = 2 * Wi;
+ 
+     function qi(ii, ui, Ui) {
+       return ii + ui + Ti > Ui
+     }
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L601-L711` → after: `L195-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L195-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/172.js#L195-L416) · [Before (L601-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/172.js#L601-L711)

```diff
-     let lV = null,
-       fV = null,
-       KV = null,
-       yV = iV;
- 
-     function IV(VV) {
-       lV = VV
-     }
- 
-     function dV() {
-       return lV
-     }
- 
-     function XV(VV) {
-       fV = VV, yV = null === VV ? iV : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV
-     }
- ... (95 more removed lines; see GitHub link above)
+     class ri {
+       constructor(ii, ui, Ui) {
+         let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gi;
+         this.memory = ii, this.readPeakStoredChunks = ui, this.onError = Ui, this.clock = ei, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
+           reserves: 0,
+           allocations: 0
+         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       }
+       setShed(ii, ui, Ui) {
+         this.shedding = {
+           shed: ii,
+           report: ui,
+           readDistanceInUse: Ui
+         }
+       }
+       setShedUntilBallast() {
+ ... (206 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L4)

```diff
-   43857: (VV, GV, FV) => {
+   42973: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L6)

```diff
-       default: () => eG
+       getShaderKitDownloads: () => vi
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L79` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L8-L9) · [Before (L8-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L8-L79)

```diff
-     FV(7981), FV(9736), FV(9699);
-     var kV = FV(76),
-       iV = FV(7972),
-       lV = FV(1565),
-       fV = FV(7890),
-       KV = FV(1897),
-       yV = FV(1988),
-       IV = FV(2043),
-       dV = FV(1979),
-       XV = FV(2069),
-       MV = FV(9727),
-       LV = FV(9733),
-       jV = FV(7969),
-       RV = FV(9755),
-       eV = FV(1649),
-       gV = FV(1870),
- ... (56 more removed lines; see GitHub link above)
+     var ei = Ui(9869);
+     const Ri = "low high ultra".split(" ");
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L81-L129` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L11-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L11-L21) · [Before (L81-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L81-L129)

```diff
-     function CV(VV) {
-       let {
-         picked: GV,
-         assets: FV,
-         onPick: iV
-       } = VV;
-       const {
-         t: fV
-       } = (0, lV.D)(), [KV, yV] = (0, kV.useState)((() => (0, tV.m)(GV) ? "symbols" : "items")), [IV, dV] = (0, kV.useState)(""), XV = (0, pV.k)(IV), MV = "" !== XV, {
-         shown: LV,
-         total: jV
-       } = (0, kV.useMemo)((() => (0, pV.d)(KV, XV)), [KV, XV]), RV = (0, kV.useMemo)((() => [{
-         value: "items",
-         label: fV("creatorMonetise:iconKind_items")
-       }, {
-         value: "symbols",
- ... (33 more removed lines; see GitHub link above)
+     function Wi(ii, ui) {
+       var Ui, ei;
+       const Ri = null !== (Ui = null === (ei = /^\/\/ ?(.*)$/m.exec(ui)) || void 0 === ei ? void 0 : ei[1]) && void 0 !== Ui ? Ui : "";
+       return {
+         name: ii,
+         fileName: ii,
+         detail: /^[^.]*\.?/.exec(Ri)[0],
+         blob: () => new Blob([ui], {
+           type: "text/plain"
+         })
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L139-L190` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L25-L26) · [Before (L139-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L139-L190)

```diff
-       let {
-         code: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, lV.D)(), [iV, fV] = (0, ZV.j)(), yV = (0, kV.useRef)(null), IV = FV(iV ? "general:copied" : "general:copy");
-       return (0, aV.jsxs)("div", {
-         className: "CodeSnippet",
-         children: [(0, aV.jsx)("pre", {
-           ref: yV,
-           className: "CodeSnippetText",
-           children: GV
-         }), (0, aV.jsx)("button", {
-           type: "button",
-           className: OV()("CodeSnippetCopy", {
-             CodeSnippetCopied: iV
- ... (36 more removed lines; see GitHub link above)
+       const ui = Ri.indexOf(ii.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === ui ? Ri.length : ui
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L193-L219` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L29-L30) · [Before (L193-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L193-L219)

```diff
-     function HV(VV) {
-       let {
-         kind: GV,
-         sku: FV
-       } = VV;
-       const {
-         t: kV
-       } = (0, lV.D)();
-       return (0, aV.jsxs)(aV.Fragment, {
-         children: [(0, aV.jsx)(WV, {
-           code: PV(GV, FV, {
-             prompt: kV(`creatorMonetise:codePrompt_${GV}`),
-             grant: kV(`creatorMonetise:codeGrant_${GV}`)
-           })
-         }), (0, aV.jsxs)("a", {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
- ... (11 more removed lines; see GitHub link above)
+     function li(ii, ui) {
+       return ii.name.localeCompare(ui.name)
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L225-L284` → after: `L34-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L34-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L34-L65) · [Before (L225-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L225-L284)

```diff
-       let {
-         kind: GV,
-         product: FV,
-         statusAction: iV,
-         form: fV,
-         assets: yV,
-         skuFollowsName: IV,
-         iconFollowsName: XV,
-         showCode: MV,
-         problemOf: LV,
-         update: jV,
-         showProblem: eV,
-         onSkuTyped: gV,
-         onPickIcon: YV
-       } = VV;
-       const {
- ... (44 more removed lines; see GitHub link above)
+       const ui = new Map,
+         Ui = [];
+       for (const [ei, mi] of ii) {
+         var Ri;
+         const ii = ei.indexOf("/");
+         if (-1 === ii) {
+           ei.endsWith(".wgsl") && Ui.push(Wi(ei, mi));
+           continue
+         }
+         const li = ei.slice(0, ii),
+           Gi = null !== (Ri = ui.get(li)) && void 0 !== Ri ? Ri : new Map;
+         Gi.set(ei.slice(ii + 1), mi), ui.set(li, Gi)
+       }
+       const Gi = [...ui].map((ii => {
+           let [ui, Ui] = ii;
+           return function(ii, ui) {
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L346-L393` → after: `L69-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L69-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L69-L77) · [Before (L346-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L346-L393)

```diff
-           }), !OV && (0, aV.jsx)("div", {
-             className: "CreatorProductEditorSkuText",
-             children: fV.sku
-           })]
-         }), MV && (0, aV.jsx)(JV.c, {
-           label: wV("creatorMonetise:codeLabel"),
-           children: (0, aV.jsx)(HV, {
-             kind: GV,
-             sku: fV.sku
-           })
-         })]
-       })
-     }
- 
-     function NV(VV) {
-       let {
- ... (32 more removed lines; see GitHub link above)
+           }(ui, Ui)
+         })),
+         Ii = ii => /^preset_/.test(ii.fileName),
+         vi = ii => Number(/^default\.zip$/.test(ii.fileName));
+       return {
+         packs: Gi.filter((ii => !Ii(ii))).sort(((ii, ui) => vi(ui) - vi(ii) || li(ii, ui))),
+         presets: Gi.filter(Ii).sort(((ii, ui) => mi(ii) - mi(ui) || li(ii, ui))),
+         apiFiles: Ui
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L395-L397` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L79) · [Before (L395-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L395-L397)

```diff
-     var zV = FV(10003),
-       bV = FV(9964),
-       hV = FV(9741);
+     const Ii = Ui(42977);
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L399-L558` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L81-L82) · [Before (L399-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L399-L558)

```diff
-     function QV(VV) {
-       let {
-         kind: GV,
-         game: FV,
-         product: iV,
-         assets: fV,
-         onSaved: KV,
-         close: yV
-       } = VV;
-       const {
-         t: IV
-       } = (0, lV.D)(), {
-         userContext: XV
-       } = (0, YV.e)(), MV = null === iV, [LV, jV] = (0, kV.useState)((() => null === iV ? (0, UV.G)(GV) : (0, UV.e)(iV))), [RV, eV] = (0, kV.useState)(new Set), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(!1), [AV, TV] = (0, kV.useState)(!1), [cV, BV] = (0, kV.us … [truncated]
-       (0, kV.useEffect)((() => {
-         if (MV) return (0, wV.d)((() => {
- ... (144 more removed lines; see GitHub link above)
+     function vi() {
+       return Gi(new Map(Ii.keys().filter((ii => ii.startsWith("./"))).sort().map((ii => [ii.slice(2), Ii(ii)]))))
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L560-L561` → after: `L84-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L84-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L84-L95) · [Before (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L560-L561)

```diff
-     var VG = FV(9994);
-     const GG = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];
+   },
+   9869: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Wi
+     });
+     const ei = Array.from({
+       length: 256
+     }, ((ii, ui) => {
+       let Ui = ui;
+       for (let ei = 0; ei < 8; ei++) Ui = 1 & Ui ? 3988292384 ^ Ui >>> 1 : Ui >>> 1;
+       return Ui >>> 0
+     }));
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L564-L589` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L98-L100) · [Before (L564-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L564-L589)

```diff
-       let {
-         JC: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, lV.D)();
-       return (0, aV.jsxs)(eV.e, {
-         level: 2,
-         surface: "card",
-         className: "CreatorProductEmpty",
-         children: [(0, aV.jsx)("ol", {
-           className: "CreatorProductEmptySteps",
-           children: GG.map(((VV, GV) => (0, aV.jsxs)("li", {
-             children: [(0, aV.jsx)("span", {
-               className: "CreatorProductEmptyStepNumber",
-               children: GV + 1
- ... (10 more removed lines; see GitHub link above)
+       let ui = 4294967295;
+       for (const Ui of ii) ui = ei[255 & (ui ^ Ui)] ^ ui >>> 8;
+       return (4294967295 ^ ui) >>> 0
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L594-L961` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L111-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L111-L129) · [Before (L594-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L594-L961)

```diff
-       let {
-         kind: FV,
-         game: iV,
-         countBySku: fV,
-         assets: yV,
-         canEdit: IV,
-         isDeveloper: XV,
-         onProduct: MV,
-         onDeleted: LV
-       } = VV;
-       const {
-         t: jV
-       } = (0, lV.D)(), [eV, gV] = (0, kV.useState)(void 0), YV = (0, kV.useMemo)((() => (0, bV.A)(iV.products.filter((VV => VV.kind === FV)))), [iV.products, FV]), wV = YV.filter((VV => "approved" === VV.status || "pendingReview" === VV.status)).length >= RV.l[FV], oV = IV && "pr … [truncated]
-         gV(VV)
-       }), []), tV = (0, kV.useCallback)((() => {
-         gV(null)
- ... (352 more removed lines; see GitHub link above)
+       const mi = [],
+         li = [];
+       let Gi = 0;
+       for (const Di of ii) {
+         const ii = Ui.encode(Di.name),
+           ui = Ui.encode(Di.text),
+           Wi = Ri(ui),
+           Ii = new DataView(new ArrayBuffer(30));
+         Ii.setUint32(0, 67324752, !0), Ii.setUint16(4, 20, !0), Ii.setUint16(6, 2048, !0), Ii.setUint16(8, 0, !0), Ii.setUint16(10, ei.time, !0), Ii.setUint16(12, ei.date, !0), Ii.setUint32(14, Wi, !0), Ii.setUint32(18, ui.length, !0), Ii.setUint32(22, ui.length, !0), Ii.setUint1 … [truncated]
+         const vi = new DataView(new ArrayBuffer(46));
+         vi.setUint32(0, 33639248, !0), vi.setUint16(4, 20, !0), vi.setUint16(6, 20, !0), vi.setUint16(8, 2048, !0), vi.setUint16(10, 0, !0), vi.setUint16(12, ei.time, !0), vi.setUint16(14, ei.date, !0), vi.setUint32(16, Wi, !0), vi.setUint32(20, ui.length, !0), vi.setUint32(24, u … [truncated]
+       }
+       const Ii = li.reduce(((ii, ui) => ii + ui.length), 0),
+         vi = new DataView(new ArrayBuffer(22));
+       vi.setUint32(0, 101010256, !0), vi.setUint16(8, ii.length, !0), vi.setUint16(10, ii.length, !0), vi.setUint32(12, Ii, !0), vi.setUint32(16, Gi, !0);
+       const Si = new Uint8Array(Gi + Ii + 22);
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L964-L975` → after: `L132-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L132-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L132-L181) · [Before (L964-L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L964-L975)

```diff
-   9716: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => XV,
-       f: () => dV,
-       j: () => IV
-     });
-     var kV = FV(9704),
-       iV = FV(786),
-       lV = FV(1565),
-       fV = FV(4260),
-       KV = FV(1878),
-       yV = FV(1444);
+   42977: (ii, ui, Ui) => {
+     var ei = {
+       "./bloxd-api.wgsl": 8050,
+       "./clouds/clouds.wgsl": 42984,
+       "./clouds/pack.json": 42993,
+       "./clouds/pack.wgsl": 42999,
+       "./crack/pack.json": 43001,
+       "./crack/pack.wgsl": 43003,
+       "./default/pack.json": 43012,
+       "./default/pack.wgsl": 8061,
+       "./dissolve/pack.json": 43015,
+       "./dissolve/pack.wgsl": 43023,
+       "./invert/pack.json": 43026,
+       "./invert/pack.wgsl": 43032,
+       "./preset_high/clouds.wgsl": 43038,
+       "./preset_high/common.wgsl": 43043,
+ ... (34 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L978-L982` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L184-L185) · [Before (L978-L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L978-L982)

```diff
-       const GV = (0, kV.b)(VV);
-       return 0 === GV ? (0, iV.I)(Math.round(VV)) : VV.toLocaleString(void 0, {
-         minimumFractionDigits: GV,
-         maximumFractionDigits: GV
-       })
+       var ui = Wi(ii);
+       return Ui(ui)
```

#### 16. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L993-L1027` → after: `L189-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L189-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/173.js#L189-L193) · [Before (L993-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/173.js#L993-L1027)

```diff
-       let {
-         earnings: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, lV.D)();
-       return null === GV ? (0, yV.jsx)("td", {
-         children: "-"
-       }) : (0, yV.jsxs)("td", {
-         className: "StudioLeaderboardEarnings",
-         children: [(0, yV.jsx)("div", {
-           className: "StudioLeaderboardEarningsTotal",
-           children: IV(GV.total)
-         }), (0, yV.jsx)("div", {
-           className: "StudioLeaderboardEarningsParts",
-           children: dV.map((VV => {
- ... (19 more removed lines; see GitHub link above)
+       if (!Ui.o(ei, ii)) {
+         var ui = new Error("Cannot find module '" + ii + "'");
+         throw ui.code = "MODULE_NOT_FOUND", ui
+       }
+       return ei[ii]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L4-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L4-L6)

```diff
-   54804: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       onCreatorPurchaseGameMessage: () => PG
+   42307: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Gi,
+       c: () => Xi,
+       e: () => vi,
+       g: () => li,
+       h: () => Si,
+       i: () => Zi,
+       m: () => mi,
+       q: () => Di
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L8-L41` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L15-L17) · [Before (L8-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L8-L41)

```diff
-     var kV = FV(2645),
-       iV = FV(42162),
-       lV = FV(1863),
-       fV = FV(1996),
-       KV = FV(4964),
-       yV = FV(3249),
-       IV = FV(5679);
-     FV(4759);
-     var dV = FV(2727),
-       XV = FV(1565),
-       MV = FV(4713),
-       LV = FV(4260),
-       jV = FV(76),
-       RV = FV(1414),
-       eV = FV.n(RV),
-       gV = FV(1979);
- ... (18 more removed lines; see GitHub link above)
+     var ei = Ui(7205);
+     let Ri = !1;
+     const Wi = new Set;
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L44-L63` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L20-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L20-L22) · [Before (L44-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L44-L63)

```diff
-       const [GV, FV] = (0, jV.useState)(!1);
-       return (0, jV.useEffect)((() => {
-         VV.open();
-         const GV = setTimeout((() => {
-           FV(!0)
-         }), VV.delayMs);
-         return () => {
-           clearTimeout(GV)
-         }
-       }), [VV]), {
-         ready: GV,
-         wrapperProps: {
-           "data-pad-arming": GV ? void 0 : "",
-           onPointerDownCapture: () => {
-             VV.pressStarted()
-           },
- ... (4 more removed lines; see GitHub link above)
+       if (ii !== Ri) {
+         Ri = ii;
+         for (const ii of Wi) ii()
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L70-L100` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L27-L29) · [Before (L70-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L70-L100)

```diff
-       let {
-         disabled: GV = !1,
-         loading: FV = !1,
-         onBuy: kV,
-         analyticsClick: iV,
-         children: lV
-       } = VV;
-       const [KV] = (0, jV.useState)((() => new YV(OV, (() => performance.now())))), {
-         ready: yV,
-         wrapperProps: IV
-       } = wV(KV);
-       return (0, oV.jsxs)("div", {
-         className: eV()("CreatorPurchaseBuy", {
-           CreatorPurchaseBuyFilling: !yV
-         }),
-         ...IV,
- ... (15 more removed lines; see GitHub link above)
+       return Wi.add(ii), () => {
+         Wi.delete(ii)
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L113-L124` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L32-L33) · [Before (L113-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L113-L124)

```diff
-     function UV(VV) {
-       let {
-         title: GV,
-         aside: FV
-       } = VV;
-       return (0, oV.jsxs)(BV.d, {
-         className: "CreatorPurchaseHeader",
-         children: [(0, oV.jsx)("span", {
-           className: "CreatorPurchaseTitle",
-           children: GV
-         }), FV]
-       })
+     function Gi() {
+       return Ri
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L127-L141` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L37-L38) · [Before (L127-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L127-L141)

```diff
-     function JV(VV) {
-       let {
-         kind: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, XV.D)();
-       return (0, oV.jsxs)("div", {
-         className: "CreatorPurchaseTestNotice",
-         children: [(0, oV.jsx)("div", {
-           children: FV("creatorPurchase:testFree")
-         }), "membership" === GV && (0, oV.jsx)("div", {
-           children: FV("creatorPurchase:testMembershipEnds")
-         })]
-       })
+     function vi() {
+       for (const ii of Ii) ii()
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L145-L157` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L42-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L42-L44) · [Before (L145-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L145-L157)

```diff
-       let {
-         icon: GV,
-         className: FV
-       } = VV;
-       return (0, oV.jsxs)("div", {
-         className: FV,
-         children: [(0, aV.m)(GV) && (0, oV.jsx)(mV.e, {
-           name: GV
-         }), !(0, aV.m)(GV) && (0, oV.jsx)(DV.e, {
-           itemName: GV,
-           amount: 0
-         })]
-       })
+       return Ii.add(ii), () => {
+         Ii.delete(ii)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L161-L181` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L49) · [Before (L161-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L161-L181)

```diff
-       let {
-         prompt: GV,
-         price: FV
-       } = VV;
-       return (0, oV.jsxs)("div", {
-         className: eV()("PremiumCurrencyPurchaseCard", {
-           CreatorPurchaseCardPriced: Boolean(FV)
-         }),
-         children: [(0, oV.jsx)(EV, {
-           icon: GV.icon,
-           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
-         }), (0, oV.jsxs)("div", {
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, oV.jsx)("b", {
-             children: GV.name
-           }), "" !== GV.description && (0, oV.jsx)("span", {
- ... (5 more removed lines; see GitHub link above)
+       Pi = ii
```

#### 9. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L184-L198` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L52-L53) · [Before (L184-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L184-L198)

```diff
-     function rV(VV) {
-       let {
-         hint: GV,
-         label: FV
-       } = VV;
-       return (0, oV.jsxs)(oV.Fragment, {
-         children: [(0, oV.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: GV
-         }), (0, oV.jsx)(gV.h, {
-           loading: !0,
-           className: "CreatorPurchaseWait",
-           children: FV
-         })]
-       })
+     function Zi() {
+       null !== Pi ? Pi() : console.warn("Chat button tapped with no chat box mounted")
```

#### 10. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L201-L213` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L56-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L56-L58) · [Before (L201-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L201-L213)

```diff
-     function ZV(VV) {
-       let {
-         messageKey: GV,
-         onRetry: FV
-       } = VV;
-       return (0, oV.jsx)(cV.c, {
-         messageKey: GV,
-         retry: FV,
-         unwrapped: !0,
-         noticeClassName: "CreatorPurchaseNotice",
-         buttonClassName: "CreatorPurchaseRetry",
-         padDefaultFocus: !0
-       })
+     function Xi() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return Ri || (0, ei.h)(ii)
```

#### 11. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L217-L220` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L81) · [Before (L217-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L217-L220)

```diff
-       return (0, oV.jsx)("div", {
-         className: "CreatorPurchaseBundlesLoading",
-         children: (0, oV.jsx)(CV.c, {})
-       })
+       return ei
```

#### 12. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L224-L241` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L85-L88) · [Before (L224-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L224-L241)

```diff
-       let {
-         ending: {
-           messageKey: GV,
-           tone: FV
-         },
-         item: kV
-       } = VV;
-       const {
-         t: iV
-       } = (0, XV.D)();
-       return (0, oV.jsx)("div", {
-         className: eV()("CreatorPurchaseNotice", {
-           CreatorPurchaseFailed: "failed" === FV
-         }),
-         children: iV(GV, {
-           item: kV
- ... (2 more removed lines; see GitHub link above)
+       if (ei === ii) return !1;
+       ei = ii;
+       for (const ui of Ri) ui();
+       return !0
```

#### 13. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L245-L328` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L92) · [Before (L245-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L245-L328)

```diff
-       var GV;
-       let {
-         shortBy: FV,
-         source: kV,
-         onPaid: iV,
-         onLogIn: lV,
-         onOpenStore: fV
-       } = VV;
-       const {
-         t: KV
-       } = (0, XV.D)(), {
-         bundles: yV,
-         loadFailed: IV,
-         retry: dV,
-         purchaseUnderWay: MV,
-         notice: RV,
- ... (68 more removed lines; see GitHub link above)
+       Ri.push(ii)
```

#### 14. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L330-L391` → after: `L94-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L94-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L94-L101) · [Before (L330-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L330-L391)

```diff
-     var PV = FV(3024),
-       HV = FV(39356);
- 
-     function nV(VV) {
-       let {
-         prompt: GV,
-         buy: FV,
-         store: kV,
-         data: iV,
-         spendable: lV,
-         shortOutcome: fV,
-         endings: KV,
-         gaveUp: yV,
-         onShort: IV
-       } = VV;
-       const dV = (0, PV.d)(),
- ... (46 more removed lines; see GitHub link above)
+   },
+   42823: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => ei
+     });
+     class ei {
+       constructor(ii) {
+         this.events = ii, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
```

#### 15. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L393-L409` → after: `L103-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L103-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L103-L116) · [Before (L393-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L393-L409)

```diff
-     }
- 
-     function xV(VV) {
-       let {
-         skip: GV = !1,
-         watch: FV
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const kV = (0, PV.d)(),
-         [iV, lV] = (0, jV.useState)(!GV),
-         fV = (0, jV.useCallback)((async () => {
-           lV(!0), await VV.refresh(), kV.current && lV(!1)
-         }), [kV, VV]);
-       return (0, jV.useEffect)((() => {
-         GV || fV()
-       }), [fV, GV]), (0, jV.useEffect)((() => GV || null === FV || void 0 === FV ? void 0 : FV()), [GV, FV]), {
-         reading: iV,
- ... (1 more removed lines; see GitHub link above)
+       addSample(ii, ui) {
+         if (null === ii) return this.recent.length = 0, void this.endEpisode(ui);
+         if (this.sampleSum += ii, this.sampleCount++, this.recent.push(ii), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ii), this.episode.sum += ii, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const Ui = function(ii) {
+           let ui = 0;
+           for (const Ui of ii) ui += Ui;
+           return ui / ii.length
+         }(this.recent);
+         this.minWindowAvg = null === this.minWindowAvg ? Ui : Math.min(this.minWindowAvg, Ui), null === this.episode && Ui < 20 ? (this.episode = {
+           startedAtMs: ui - 5e3,
+           minFps: Math.min(...this.recent),
+           sum: 5 * Ui,
+           count: 5
+         }, this.events.onEpisodeStarted(Ui)) : null !== this.episode && Ui >= 25 && this.endEpisode(ui)
```

#### 16. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L411-L423` → after: `L118-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L118-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L118-L136) · [Before (L411-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L411-L423)

```diff
-     }
-     const sV = {
-         priceChanged: {
-           messageKey: "creatorPurchase:priceChanged",
-           tone: "failed"
-         },
-         unavailable: {
-           messageKey: "creatorPurchase:notForSale",
-           tone: "failed"
-         },
-         failed: {
-           messageKey: "creatorPurchase:failed",
-           tone: "failed"
+       endEpisode(ii) {
+         if (null === this.episode) return;
+         const {
+           startedAtMs: ui,
+           minFps: Ui,
+           sum: ei,
+           count: Ri
+         } = this.episode;
+         this.episode = null, this.events.onEpisodeEnded({
+           startedAtMs: ui,
+           durationMs: ii - ui,
+           minFps: Wi(Ui),
+           avgFps: Wi(ei / Ri)
+         })
+       }
+       getTags() {
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L425-L432` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L138) · [Before (L425-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L425-L432)

```diff
-       },
-       NV = {
-         messageKey: "creatorPurchase:gemsOnTheWay",
-         tone: "info"
-       };
- 
-     function zV() {
-       return MV.premiumCurrencyWalletStore.refresh()
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L436-L527` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L142) · [Before (L436-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L436-L527)

```diff
-       var GV, FV;
-       let {
-         prompt: kV,
-         buy: iV,
-         onLogIn: lV,
-         onOpenStore: fV
-       } = VV;
-       const {
-         t: KV
-       } = (0, XV.D)(), yV = (0, dV.usePurchasesAllowed)(), IV = (0, MV.usePremiumCurrencyWalletState)(), jV = null !== (GV = null === (FV = IV.data) || void 0 === FV ? void 0 : FV.balance) && void 0 !== GV ? GV : null, RV = xV(MV.premiumCurrencyWalletStore, {
-         skip: kV.isTest
-       }), {
-         step: eV,
-         purchase: gV,
-         onPaid: YV
-       } = nV({
- ... (76 more removed lines; see GitHub link above)
+       return ii < 15 ? "<15" : ii < 30 ? "15-30" : ii < 50 ? "30-50" : "50+"
```

#### 19. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L548-L617` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L146) · [Before (L548-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L548-L617)

```diff
-       let {
-         item: GV,
-         coresNeeded: FV,
-         sku: kV,
-         upgrading: iV,
-         heldPlan: lV,
-         noPlan: fV,
-         tooFewSold: KV,
-         onPaid: yV,
-         onLogIn: IV
-       } = VV;
-       const {
-         t: dV
-       } = (0, XV.D)(), {
-         plans: MV,
-         loadFailed: LV,
- ... (54 more removed lines; see GitHub link above)
+       return Math.round(10 * ii) / 10
```

#### 20. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L621-L643` → after: `L156-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L156-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L156-L161) · [Before (L621-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L621-L643)

```diff
-       var GV, FV;
-       let {
-         cores: kV,
-         appStorePlanChange: iV,
-         tooFewSold: lV,
-         ...fV
-       } = VV;
-       const KV = (0, XG.h)(IG.i, !0),
-         yV = (0, dG.k)(KV),
-         IV = null !== (GV = null === (FV = KV.subscription) || void 0 === FV ? void 0 : FV.storePage) && void 0 !== GV ? GV : null;
-       if (KV.loading) return (0, oV.jsx)(WV, {});
-       if (KV.loadFailed && !KV.loaded) return (0, oV.jsx)(ZV, {
-         messageKey: "creatorPurchase:planLoadFailed",
-         onRetry: KV.reload
-       });
-       if (null === yV) {
- ... (7 more removed lines; see GitHub link above)
+       if ("error" === ii.type) {
+         const {
+           error: ui,
+           filename: Ui
+         } = ii;
+         return ui instanceof Error && (Ui.startsWith(window.location.origin) || Ui.startsWith("wasm://"))
```

#### 21. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L645-L705` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L163-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L163-L167) · [Before (L645-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L645-L705)

```diff
-       return (0, oV.jsx)(RG, {
-         ...fV,
-         upgrading: {
-           from: yV,
-           cores: kV
-         },
-         heldPlan: null,
-         tooFewSold: fV.noPlan
-       })
-     }
- 
-     function gG(VV) {
-       let {
-         url: GV,
-         cores: FV,
-         sku: kV,
- ... (45 more removed lines; see GitHub link above)
+       const ui = ii.reason;
+       if (ui instanceof Error) {
+         var Ui;
+         const ii = `${ui.name}: ${ui.message}`;
+         return !(0, ei.o)(null !== (Ui = ui.stack) && void 0 !== Ui ? Ui : "") && !(0, ei.l)(ii) && !(0, ei.m)(ii)
```

#### 22. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L707-L724` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L169) · [Before (L707-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L707-L724)

```diff
-     };
- 
-     function oG(VV) {
-       let {
-         shortfall: GV,
-         plural: FV
-       } = VV;
-       const {
-         t: kV,
-         selectedLanguage: iV
-       } = (0, XV.D)(), lV = wG.freeFrom[FV];
-       return (0, oV.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: kV(lV, {
-           memberships: (0, lG.e)(iV.code, lV, GV.toEnd),
-           date: (0, FG.d)(iV.code, lV, GV.until)
- ... (2 more removed lines; see GitHub link above)
+       return "string" === typeof ui && !(0, ei.l)(ui)
```

#### 23. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L726-L832` → after: `L171-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L171-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L171-L193) · [Before (L726-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L726-L832)

```diff
- 
-     function OG(VV) {
-       let {
-         shortfall: GV,
-         price: FV,
-         item: kV,
-         sku: iV,
-         onOpenMemberCores: lV,
-         onPaid: fV,
-         onLogIn: KV
-       } = VV;
-       const {
-         t: yV
-       } = (0, XV.D)(), IV = (0, dV.useMemberCorePlansSold)(), MV = 1 === GV.shortBy ? "one" : "other", LV = wG["ownTooFew" === GV.kind ? "more" : "free"][MV], jV = (0, oV.jsx)("div", {
-         className: "CreatorPurchaseShort SmallTextBold",
-         children: yV(LV, {
- ... (91 more removed lines; see GitHub link above)
+   },
+   42809: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Vi
+     });
+     var ei = Ui(22),
+       Ri = Ui(2633),
+       Wi = Ui(42232),
+       mi = Ui(31),
+       li = Ui(2190),
+       Gi = Ui(42811),
+       Ii = Ui(42307),
+       vi = Ui(13212),
+       Si = Ui(2280),
+       Pi = Ui(42315),
+       Di = Ui(42813),
+ ... (7 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L834-L835` → after: `L195-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L195-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L195-L204) · [Before (L834-L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L834-L835)

```diff
-         messageKey: "creatorPurchase:membershipNotLaunched",
-         tone: "info"
+         forward: "forward",
+         backward: "backward",
+         left: "left",
+         right: "right",
+         jump: "jump",
+         sprint: "sprint",
+         crouch: "crouch",
+         "primary-fire": "primary",
+         "alt-fire": "secondary",
+         "mid-fire": "middle"
```

#### 25. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L837-L858` → after: `L206-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L206-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L206-L389) · [Before (L837-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L837-L858)

```diff
- 
-     function TG() {
-       return QV.b.refetchWhileShown()
-     }
- 
-     function cG(VV) {
-       let {
-         price: GV,
-         item: FV
-       } = VV;
-       const {
-         t: kV,
-         selectedLanguage: iV
-       } = (0, XV.D)(), lV = (0, GG.e)(6e4), fV = 1 === GV ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
-       return (0, oV.jsx)("div", {
-         className: "CreatorPurchaseHint",
- ... (6 more removed lines; see GitHub link above)
+     const ti = [
+       [1, "Mouse1"],
+       [4, "Mouse2"],
+       [2, "Mouse3"],
+       [8, "Mouse4"],
+       [16, "Mouse5"]
+     ];
+     class Ti {
+       constructor(ii) {
+         this.source = ii, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(zi.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = … [truncated]
+           this.keyTable = null
+         })), ii.onPlayStateChanged((() => {
+           this.playStateChanged()
+         }))
+       }
+       onKey(ii) {
+ ... (168 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L862-L889` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L393-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L393-L394) · [Before (L862-L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L862-L889)

```diff
-       const {
-         t: GV
-       } = (0, XV.D)(), {
-         prompt: FV
-       } = VV;
-       return FV.isHeld ? (0, oV.jsx)(aG, {
-         prompt: FV,
-         title: GV("creatorPurchase:titleMember", {
-           item: FV.name
-         }),
-         children: (0, oV.jsx)(gV.h, {
-           className: "CreatorPurchaseOk",
-           padDefaultFocus: !0,
-           onClick: VV.onClose,
-           children: GV("creatorPurchase:ok")
-         })
- ... (12 more removed lines; see GitHub link above)
+       var ui;
+       return null !== (ui = ii.composedPath()[0]) && void 0 !== ui ? ui : ii.target
```

#### 27. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L892-L907` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L397-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L397-L400) · [Before (L892-L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L892-L907)

```diff
-     function aG(VV) {
-       let {
-         prompt: GV,
-         title: FV,
-         children: kV
-       } = VV;
-       return (0, oV.jsxs)("div", {
-         className: "PremiumCurrencyPurchase CreatorPurchase",
-         children: [(0, oV.jsx)(UV, {
-           title: FV,
-           aside: null
-         }), (0, oV.jsx)(uV, {
-           prompt: GV,
-           price: !1
-         }), kV]
-       })
+     function gi(ii, ui) {
+       return ii.push(ui), () => {
+         const Ui = ii.indexOf(ui); - 1 !== Ui && ii.splice(Ui, 1)
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L910-L1004` → after: `L406-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L406-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L406-L408) · [Before (L910-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L910-L1004)

```diff
-     function BG(VV) {
-       var GV, FV;
-       let {
-         prompt: kV,
-         buy: iV,
-         onOpenMemberCores: lV,
-         onLogIn: fV
-       } = VV;
-       const {
-         t: KV
-       } = (0, XV.D)(), yV = (0, VG.i)(QV.b, !1), {
-         reading: IV,
-         read: dV
-       } = xV(QV.b, {
-         skip: kV.isTest,
-         watch: TG
- ... (79 more removed lines; see GitHub link above)
+     function ni() {
+       var ii;
+       return (null !== (ii = Ri.e.get("customButtons")) && void 0 !== ii ? ii : []).filter(vi.g).map((ii => ii.keycode))
```

#### 29. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1121-L1135` → after: `L411-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L411-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L411-L425) · [Before (L1121-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1121-L1135)

```diff
-     function CG(VV) {
-       let {
-         prompt: GV,
-         gate: FV,
-         close: kV
-       } = VV;
-       const {
-         t: iV
-       } = (0, XV.D)(), {
-         wrapperProps: lV
-       } = wV(FV);
-       return (0, oV.jsxs)("div", {
-         className: "CreatorPurchaseSuccess",
-         style: {
-           "--okDelay": `${mG}ms`
+     function Vi() {
+       return null === ji && "0" !== String(Xi.i.getItem(ri)) && (ji = new Ti({
+         isInPlay: () => "inGame" === ei.c.get("gameState") && !(0, li.q)() && !(0, Wi.e)() && !(0, Di.b)(),
+         isTyping: Ii.c,
+         getBindings: () => ({
+           ...Zi.x,
+           customButtons: ni(),
+           pageKeys: (0, Gi.f)()
+         }),
+         ignoredActions: ki,
+         onBindingsChanged: ii => {
+           mi.h.subscribe("customBindingsChanged", ii), Ri.e.subscribe("customButtons", ii), Ri.e.subscribeReset(ii), (0, Gi.g)(ii)
+         },
+         onPlayStateChanged: ii => {
+           (0, Ii.g)(ii), (0, Wi.k)(ii), (0, li.C)(ii), mi.h.subscribe("appManagerUpdated|gameState", ii)
```

#### 30. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1137-L1198` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L427-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L427-L429) · [Before (L1137-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1137-L1198)

```diff
-         children: [(0, oV.jsx)(UV, {
-           title: iV("creatorPurchase:got", {
-             item: GV.name
-           }),
-           aside: GV.isTest && (0, oV.jsx)("span", {
-             className: "CreatorPurchaseTestBadge",
-             children: iV("creatorPurchase:testBadge")
-           })
-         }), (0, oV.jsxs)("div", {
-           className: "CreatorPurchaseSuccessBody",
-           children: [(0, oV.jsxs)("div", {
-             className: "CreatorPurchaseSuccessStage",
-             children: [(0, oV.jsx)("div", {
-               className: "CreatorPurchaseSuccessRays"
-             }), (0, oV.jsx)("div", {
-               className: "CreatorPurchaseSuccessConfetti",
- ... (46 more removed lines; see GitHub link above)
+         isOnGame: ii => ii instanceof Element && (0, Si.j)(ii) && !(0, Pi.j)(ii),
+         now: Qi.d
+       }), ji.listen(window, document)), ji
```

#### 31. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1202-L1285` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L447) · [Before (L1202-L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1202-L1285)

```diff
-       const {
-         prompt: GV
-       } = VV;
-       let FV = !1,
-         kV = !1,
-         iV = () => {},
-         dV = null;
-       const XV = () => {
-           dV ??= function(VV) {
-             const GV = new YV(mG, (() => performance.now())),
-               FV = lV.NotificationProvider.showCustomPopup({
-                 body: FV => (0, oV.jsx)(CG, {
-                   prompt: VV,
-                   gate: GV,
-                   close: FV
-                 }),
- ... (68 more removed lines; see GitHub link above)
+       return ii instanceof Element && ii.hasAttribute(Wi)
```

#### 32. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1290-L1292` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L451-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L451-L452) · [Before (L1290-L1292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1290-L1292)

```diff
-     function uG(VV, GV) {
-       const FV = VV.waitingBuy;
-       VV.waitingBuy = null, null === FV || void 0 === FV || FV.settle(GV)
+     function Ii(ii) {
+       Gi = ii
```

#### 33. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1295-L1300` → after: `L455-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L455-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L455-L460) · [Before (L1295-L1300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1295-L1300)

```diff
-     function rG(VV, GV) {
-       kV.gameBridge.send("answerCreatorPurchase", {
-         xK: VV,
-         accepted: !0,
-         sK: GV
-       })
+     function vi() {
+       const ii = document.createElement("div"),
+         {
+           style: ui
+         } = ii;
+       return ui.position = "absolute", ui.left = "0", ui.right = "0", ui.pointerEvents = "none", ii
```

#### 34. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1304-L1308` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L464-L465) · [Before (L1304-L1308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1304-L1308)

```diff
-       kV.gameBridge.send("answerCreatorPurchase", {
-         xK: VV,
-         accepted: !1,
-         sK: 0
-       })
+       const ui = vi();
+       return ui.style[ii] = "0", ui.style.height = 100 * ei.b + "%", ui.style.background = "#000000", ui.style.pointerEvents = "auto", Pi(ui), ui
```

#### 35. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1312` → after: `L469-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L469-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L469-L476) · [Before (L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1312)

```diff
-       return "notEnoughCores" === VV || "alreadyMember" === VV ? (console.warn(`Creator purchase: a product prompt got the membership state ${VV}`), "failed") : VV
+       ii.setAttribute(Wi, "");
+       const ui = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       ii.addEventListener("mousedown", Zi), ii.addEventListener("contextmenu", Di);
+       for (const Ui of ui) ii.addEventListener(Ui, Di);
+       return () => {
+         ii.removeAttribute(Wi), ii.removeEventListener("mousedown", Zi), ii.removeEventListener("contextmenu", Di);
+         for (const Ui of ui) ii.removeEventListener(Ui, Di)
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1316-L1351` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L480) · [Before (L1316-L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1316-L1351)

```diff
-       return "notEnough" === VV ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : VV
-     }
- 
-     function SG(VV, GV) {
-       const FV = {
-           sku: VV.cpSku,
-           name: VV.cpName,
-           description: VV.cpDescription,
-           icon: VV.cpIcon,
-           price: VV.cpPrice,
-           gameName: VV.cpGameName,
-           isTest: VV.cpIsTest,
-           isHeld: VV.cpIsHeld
-         },
-         kV = VV => FV => function(VV, GV, FV) {
-           return new Promise((kV => {
- ... (20 more removed lines; see GitHub link above)
+       ii.preventDefault(), ii.stopPropagation()
```

#### 37. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1355-L1356` → after: `L484-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L484-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L484-L492) · [Before (L1355-L1356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1355-L1356)

```diff
-       const GV = VV;
-       "prompt" === GV.cpMsg ? function(VV) {
+       Di(ii);
+       const ui = document.activeElement;
+       ui instanceof HTMLElement && ui !== document.body && ui.blur()
+     }
+     class Xi {
+       constructor(ii) {
+         this.getContainer = ii, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
+       }
+       setFade(ii, ui) {
```

#### 38. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1358-L1373` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L494) · [Before (L1358-L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1358-L1373)

```diff
-         if ((null === (GV = EG) || void 0 === GV ? void 0 : GV.xK) === VV.cpPromptId) return void(EG.declined ? ZG(EG.xK) : null !== EG.waitingBuy && rG(EG.xK, EG.waitingBuy.sK));
-         const FV = {
-             xK: VV.cpPromptId,
-             close: () => {},
-             showSuccess: () => {},
-             ended: !1,
-             declined: !1,
-             waitingBuy: null
-           },
-           kV = UG(SG(VV, FV));
-         FV.close = kV.close, FV.showSuccess = kV.showSuccess, EG = FV, (0, iV.d)((() => {
-           FV.ended = !0, kV.close(), uG(FV, "failed"), EG === FV && (EG = null)
-         })), kV.result.then((VV => {
-           "declined" !== VV || FV.ended || (FV.declined = !0, ZG(FV.xK))
-         }))
-       }(GV) : "state" === GV.cpMsg ? function(VV) {
+         if (!this.elements && ui <= 0) return;
```

#### 39. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1375-L1412` → after: `L496-L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L496-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L496-L500) · [Before (L1375-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1375-L1412)

```diff
-           cpPromptId: GV,
-           cpState: FV
-         } = VV, kV = EG, iV = "notEnough" === FV || "notEnoughCores" === FV;
-         (null === kV || void 0 === kV ? void 0 : kV.xK) !== GV || kV.ended || iV && null === kV.waitingBuy || (iV || (kV.ended = !0), "closed" === FV || null === kV.waitingBuy ? kV.close() : "purchased" === FV && kV.showSuccess(), uG(kV, "closed" === FV ? "failed" : FV))
-       }(GV) : console.warn("Creator purchase: unknown game message", VV)
-     }
-   },
-   10094: (VV, GV, FV) => {
-     function kV(VV, GV) {
-       return VV.active.reduce(((VV, GV) => VV + GV.cores), GV)
-     }
- 
-     function iV(VV, GV, FV) {
-       const iV = GV - VV.freeCores;
-       if (iV <= 0) return null;
-       const lV = kV(VV, GV);
- ... (22 more removed lines; see GitHub link above)
+           fade: ei
+         } = this.getElements(), Ri = null !== (Ui = Gi) && void 0 !== Ui ? Ui : this.getContainer();
+         ei.parentElement !== Ri && Ri.appendChild(ei);
+         const Wi = this.markHost(ui > 0 ? Gi : null, ui >= 1);
+         (ii !== this.colour || ui !== this.alpha || Wi) && (ii !== this.colour && (ei.style.background = ii), ei.style.opacity = String(ui), ei.style.display = ui > 0 ? "" : "none", this.fadeKeeperHosts(ui), this.colour = ii, this.alpha = ui)
```

#### 40. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1414-L1420` → after: `L502-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L502-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L502-L506) · [Before (L1414-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1414-L1420)

```diff
-       yV.sort(((VV, GV) => GV.cores - VV.cores));
-       const XV = [];
-       let MV = 0,
-         LV = 0;
-       for (const [kV, eV] of yV.entries()) {
-         if (MV >= fV) break;
-         XV.push(eV), MV += eV.cores, LV = kV
+       fadeKeeperHosts(ii) {
+         var ui;
+         const Ui = null === (ui = this.markedHost) || void 0 === ui ? void 0 : ui.parentElement;
+         if (Ui)
+           for (const ei of Ui.querySelectorAll("[data-camera-keeper-host]")) ei.style.setProperty("--camera-fade-alpha", String(ii))
```

#### 41. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1422-L1429` → after: `L508-L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L508-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L508-L545) · [Before (L1422-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1422-L1429)

```diff
-       const jV = XV[XV.length - 1],
-         RV = yV.findLast(((VV, GV) => GV > LV && MV - jV.cores + VV.cores >= fV));
-       return void 0 !== RV && (XV[XV.length - 1] = RV), {
-         shortBy: iV,
-         kind: "locked",
-         until: dV,
-         toEnd: XV,
-         upgradeTo: lV
+       setLetterbox(ii, ui) {
+         if (ii === this.letterbox) return;
+         if (!this.elements && !ii) return;
+         const {
+           top: Ui,
+           bottom: ei
+         } = this.getElements();
+         this.letterbox = ii;
+         const Ri = !ui || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
+         Ui.style.transition = Ri, ei.style.transition = Ri, Ui.style.transform = ii ? "translateY(0)" : "translateY(-100%)", ei.style.transform = ii ? "translateY(0)" : "translateY(100%)"
+       }
+       clear() {
+         const {
+           elements: ii
+         } = this;
+         ii && (this.markHost(null, !1), ii.fade.remove(), ii.top.remove(), ii.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1447` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L549) · [Before (L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1447)

```diff
-   39356: (VV, GV, FV) => {
+   42322: (ii, ui, Ui) => {
```

#### 43. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1449` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L551-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L551-L552) · [Before (L1449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1449)

```diff
-       d: () => fV
+       b: () => ei,
+       f: () => Ri
```

#### 44. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1451-L1491` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L554-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L554-L555) · [Before (L1451-L1491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1451-L1491)

```diff
-     var kV = FV(76);
-     const iV = 2e3,
-       lV = 10;
- 
-     function fV(VV) {
-       let {
-         waiting: GV,
-         store: FV,
-         data: fV,
-         arrived: KV,
-         onArrived: yV,
-         onGaveUp: IV
-       } = VV;
-       const dV = (0, kV.useRef)({
-         arrived: KV,
-         onArrived: yV,
- ... (25 more removed lines; see GitHub link above)
+     const ei = .12,
+       Ri = 1 - 2 * ei
```

#### 45. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1493` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L557) · [Before (L1493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1493)

```diff
-   10106: (VV, GV, FV) => {
+   42811: (ii, ui, Ui) => {
```

#### 46. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1495` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L559-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L559-L561) · [Before (L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1495)

```diff
-       d: () => iV
+       c: () => mi,
+       f: () => li,
+       g: () => Gi
```

#### 47. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1497` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L563-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L563-L564) · [Before (L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1497)

```diff
-     var kV = FV(1565);
+     const ei = new Map,
+       Ri = [];
```

#### 48. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1499-L1505` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L566-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L566-L567) · [Before (L1499-L1505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1499-L1505)

```diff
-     function iV(VV, GV, FV) {
-       return (0, kV.i)(VV, GV, function(VV) {
-         return 6e4 * Math.ceil(VV / 6e4)
-       }(FV), {
-         month: "short",
-         day: "numeric"
-       })
+     function Wi() {
+       for (const ii of Ri) ii()
```

#### 49. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1514-L1570` → after: `L570-L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L570-L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L570-L574) · [Before (L1514-L1570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1514-L1570)

```diff
-     function iV(VV, GV, FV) {
-       const iV = (0, kV.p)(VV, GV),
-         lV = FV.map((VV => {
-           let {
-             membershipName: GV,
-             game: FV
-           } = VV;
-           return null === FV ? GV : (0, kV.A)(iV, "memberCores:membershipInGame", {
-             membership: GV,
-             game: FV.name
-           })
-         }));
-       return new Intl.ListFormat(iV, {
-         type: "conjunction"
-       }).format(lV)
-     }
- ... (41 more removed lines; see GitHub link above)
+     function mi(ii) {
+       var ui;
+       return ei.set(ii, (null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : 0) + 1), Wi(), () => {
+         const ui = ei.get(ii) - 1;
+         0 === ui ? ei.delete(ii) : ei.set(ii, ui), Wi()
```

#### 50. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1576-L1584` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L579) · [Before (L1576-L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1576-L1584)

```diff
-       const {
-         userContext: VV
-       } = (0, KV.e)();
-       (0, kV.useEffect)((() => dV.refetchWhileShown()), []);
-       const GV = (0, iV.i)(dV, !0);
-       return GV.accountId === VV.whamm ? GV : {
-         ...GV,
-         data: null
-       }
+       return [...ei.keys()]
```

#### 51. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1587-L1588` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L582-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L582-L583) · [Before (L1587-L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1587-L1588)

```diff
-     function MV(VV, GV) {
-       return null !== VV && 0 === VV.ownedCores && GV.loaded && null === GV.subscription
+     function Gi(ii) {
+       Ri.push(ii)
```

#### 52. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1591` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L586) · [Before (L1591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1591)

```diff
-   10068: (VV, GV, FV) => {
+   42813: (ii, ui, Ui) => {
```

#### 53. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1594-L1598` → after: `L589-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L589-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L589-L596) · [Before (L1594-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1594-L1598)

```diff
-       d: () => IV,
-       e: () => fV,
-       h: () => dV,
-       i: () => KV,
-       k: () => lV
+       c: () => Qi,
+       f: () => zi,
+       j: () => vi,
+       l: () => Zi,
+       p: () => Pi,
+       r: () => Ii,
+       s: () => Di,
+       w: () => Si
```

#### 54. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1600-L1616` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L598) · [Before (L1600-L1616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1600-L1616)

```diff
-     var kV = FV(2762),
-       iV = FV(10071);
- 
-     function lV(VV, GV) {
-       var FV;
-       return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
-     }
- 
-     function fV(VV) {
-       return VV.flatMap((VV => {
-         const GV = (0, kV.I)(VV.productId);
-         return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
-           cores: GV,
-           pkg: VV
-         }]
-       })).sort(((VV, GV) => VV.cores - GV.cores))
- ... (1 more removed lines; see GitHub link above)
+     var ei = Ui(41550);
```

#### 55. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1618-L1619` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L600-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L600-L601) · [Before (L1618-L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1618-L1619)

```diff
-       entitlementId: kV.C,
-       placementId: kV.J
+       memoryBytes: () => 0,
+       busy: () => !1
```

#### 56. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1623-L1626` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L609) · [Before (L1623-L1626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1623-L1626)

```diff
-       return VV.flatMap((VV => {
-         const GV = (0, kV.I)(VV);
-         return null === GV ? (console.warn(`Billing: a MemberCore subscription can change to ${VV}, which is no MemberCore plan`), []) : [GV]
-       }))
+       Wi = ii
```

#### 57. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1629-L1630` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L612-L613) · [Before (L1629-L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1629-L1630)

```diff
-     function IV(VV, GV) {
-       return VV.filter((VV => GV.includes(VV.cores)))
+     function vi() {
+       return Wi
```

#### 58. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1633-L1641` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L616-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L616-L617) · [Before (L1633-L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1633-L1641)

```diff
-     function dV(VV, GV, FV) {
-       if (null === VV) return new Map;
-       let kV = [];
-       return VV.date.renews ? null !== GV && (kV = (0, iV.d)(FV, GV)) : kV = FV, new Map(kV.map((GV => {
-         let {
-           delegationId: FV
-         } = GV;
-         return [FV, VV.date.at]
-       })))
+     function Si(ii) {
+       mi = ii, Gi = null === ii ? Ri : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri
```

#### 59. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1658-L1659` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L620-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L620-L621) · [Before (L1658-L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1658-L1659)

```diff
-     function dV(VV) {
-       return null !== VV && VV.info.store === (0, fV.getBillingStore)()
+     function Pi() {
+       return mi
```

#### 60. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1663` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L625) · [Before (L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1663)

```diff
-       return (0, kV.useMemo)((() => null === VV ? [] : (0, yV.b)(VV)), [VV])
+       li = ii
```

#### 61. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1666-L1676` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L628-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L628-L629) · [Before (L1666-L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1666-L1676)

```diff
-     function MV(VV) {
-       let {
-         subscription: GV,
-         reload: FV
-       } = VV;
-       const kV = XV(dV(GV) ? GV.actions.changeTo : null);
-       return null === GV || 0 === kV.length ? null : {
-         subscription: GV,
-         levels: kV,
-         reload: FV
-       }
+     function Zi() {
+       return li
```

#### 62. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1679-L1691` → after: `L632-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L632-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L632-L634) · [Before (L1679-L1691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1679-L1691)

```diff
-     function LV(VV) {
-       let {
-         subscription: GV
-       } = VV;
-       const FV = dV(GV),
-         kV = XV(FV ? GV.actions.changeAtRenewalTo : null),
-         lV = FV ? GV.info.pendingProductId : null,
-         fV = null === lV ? null : (0, iV.I)(lV);
-       return null === GV || 0 === kV.length && null === fV ? null : {
-         subscription: GV,
-         levels: kV,
-         movingTo: fV
-       }
+     function Xi() {
+       var ii, ui;
+       return !0 === (null === (ii = mi) || void 0 === ii || null === (ui = ii.currentViewer) || void 0 === ui ? void 0 : ui.inPlayback)
```

#### 63. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1701-L1737` → after: `L637-L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L637-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L637-L641) · [Before (L1701-L1737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1701-L1737)

```diff
-     function RV(VV) {
-       let {
-         inPopup: GV = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const FV = (0, fV.useMemberCorePlansSold)(),
-         {
-           offer: dV,
-           purchaseUnderWay: XV,
-           notice: MV,
-           subscribeHeld: LV,
-           mountedRef: RV,
-           checkOut: eV,
-           retry: gV
-         } = (0, IV.g)(jV, VV),
-         [YV, wV] = (0, kV.useState)(!1);
-       let oV = null;
- ... (21 more removed lines; see GitHub link above)
+     function Qi(ii, ui, Ui) {
+       let Ri = "off";
+       return !0 === (null === ii || void 0 === ii ? void 0 : ii.recording) ? Ri = "rec" : ui ? Ri = "busy" : !0 === (null === ii || void 0 === ii ? void 0 : ii.clipping) && (Ri = "clip"), "off" === Ri && 0 === Ui ? null : {
+         recState: Ri,
+         recorderMiB: Math.round(Ui / ei.h)
```

#### 64. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1741` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L650) · [Before (L1741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1741)

```diff
-   10078: (VV, GV, FV) => {
+   41550: (ii, ui, Ui) => {
```

#### 65. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1744` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L653-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L653-L654) · [Before (L1744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1744)

```diff
-       h: () => YV
+       h: () => Ri,
+       k: () => Wi
```

#### 66. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1746-L1758` → after: `L656-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L656-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L656-L657) · [Before (L1746-L1758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1746-L1758)

```diff
-     var kV = FV(76),
-       iV = FV(4824),
-       lV = FV(4821),
-       fV = FV(162),
-       KV = FV(1472),
-       yV = FV(2223),
-       IV = FV(2727),
-       dV = FV(4875),
-       XV = FV(5132),
-       MV = FV(5136),
-       LV = FV(5113),
-       jV = FV(4801),
-       RV = FV(4808);
+     const ei = 1024,
+       Ri = 1024 * ei;
```

#### 67. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1760-L1768` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L659-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L659-L660) · [Before (L1760-L1768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1760-L1768)

```diff
-     function eV(VV, GV) {
-       let {
-         customerInfo: FV
-       } = VV;
-       const kV = (0, fV.d)(FV.entitlements, GV);
-       if (void 0 !== kV) return Object.entries(FV.subscriptions).find((VV => {
-         let [, GV] = VV;
-         return GV.productId === kV.productId && GV.store === kV.store && !(0, iV.k)(GV.status)
-       }))
+     function Wi(ii) {
+       return (ii / Ri).toFixed(1)
```

#### 68. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1772-L1773` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L678) · [Before (L1772-L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1772-L1773)

```diff
-       var GV;
-       return null !== (GV = VV.pendingProductId) && void 0 !== GV ? GV : VV.productId
+       return void 0 === ii ? -1 : Ri.indexOf(ii)
```

#### 69. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1777-L1875` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L682) · [Before (L1777-L1875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1777-L1875)

```diff
-       var FV;
-       const {
-         userContext: iV
-       } = (0, KV.e)(), YV = (0, IV.usePurchasesAllowed)(), wV = GV && YV, oV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.placementId) && void 0 !== FV ? FV : null, OV = (0, kV.useRef)(VV);
-       OV.current = VV;
-       const [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)(!1), [cV, pV] = (0, kV.useState)(!1), [aV, BV] = (0, kV.useState)(null), [mV, DV] = (0, kV.useState)(0);
-       (0, kV.useEffect)((() => {
-         if (!wV) return;
-         let VV = !1;
-         const GV = () => {
-           (async function(VV) {
-             var GV, FV;
-             const [kV, iV] = await Promise.all([(0, RV.getBillingClient)().getSubscriptions(), null === VV ? [] : (0, jV.i)(VV.placementId)]), lV = void 0 === (null === VV || void 0 === VV ? void 0 : VV.renewalPlacementIdOf) ? void 0 : eV(kV, VV.entitlementId), fV = void 0 === lV … [truncated]
-             return [kV, null === fV ? iV : await (0, jV.i)(fV)]
-           })(OV.current).then((GV => {
-             let [FV, kV] = GV;
- ... (83 more removed lines; see GitHub link above)
+       return li(ui) > li(ii) ? ui : ii
```

#### 70. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1878-L1888` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L685) · [Before (L1878-L1888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1878-L1888)

```diff
-   9784: (VV, GV, FV) => {
-     function kV(VV) {
-       let GV = lV[VV];
-       const FV = VV.split(" ");
-       if (FV.splice(FV.length - 2, 2), FV.length > 0) {
-         const VV = FV.join(" "),
-           kV = iV[VV];
-         kV && (GV = kV)
-       }
-       return GV
-     }
+   9900: (ii, ui, Ui) => {
```

#### 71. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1891-L2086` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L688) · [Before (L1891-L2086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L1891-L2086)

```diff
-       d: () => kV
-     });
-     const iV = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
-         Yellow: [254, 216, 61],
-         "Light Blue": [58, 179, 218],
- ... (180 more removed lines; see GitHub link above)
+       e: () => Wi,
```

#### 72. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2088-L2089` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L690) · [Before (L2088-L2089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L2088-L2089)

```diff
-       m: () => XV,
-       p: () => MV
+       k: () => Ii
```

#### 73. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2091-L2097` → after: `L692-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L692-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L692-L699) · [Before (L2091-L2097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L2091-L2097)

```diff
-     var kV = FV(9778),
-       iV = FV(9791),
-       lV = FV(9784),
-       fV = FV(162);
-     const KV = new Set(["Air", "Unloaded", "temp"]),
-       yV = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       IV = new Set(kV.f);
+     const ei = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ii => `Key${ii}`)), ...Array.from({
+         length: 10
+       }, ((ii, ui) => `Digit${ui}`)), ...Array.from({
+         length: 12
+       }, ((ii, ui) => `F${ui+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((ii, ui) => `Numpad${ui}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       Ri = new Map(ei.map(((ii, ui) => [ii, ui])));
```

#### 74. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2101` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L703) · [Before (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L2101)

```diff
-       return !KV.has(VV) && !yV.test(VV) && (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.name) === VV
+       return null !== (ui = Ri.get(ii)) && void 0 !== ui ? ui : 0
```

#### 75. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2105` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L708) · [Before (L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L2105)

```diff
-       return IV.has(VV)
+       return /^Key[A-Z]$/.test(ii) ? "letter" : /^(Digit|Numpad)\d$/.test(ii) ? "digit" : mi.has(ii) ? "symbol" : null
```

#### 76. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2109` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L713) · [Before (L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/174.js#L2109)

```diff
-       return dV(VV) || XV(VV)
+       return 1 << Gi.indexOf(ii)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L4)

```diff
-   43260: (VV, GV, FV) => {
+   43834: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L6-L8)

```diff
-       emptyColumnHeight: () => wV,
-       loadHeatmapSchematic: () => oV,
-       readSchematicBlocks: () => OV
+       default: () => zu
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L10` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L8-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L8-L25) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L10)

```diff
-     var kV = FV(3449),
+     Ui(8242), Ui(9931), Ui(9902);
+     var ei = Ui(80),
+       Ri = Ui(1470),
+       Wi = Ui(8144),
+       mi = Ui(1845),
+       li = Ui(1956),
+       Gi = Ui(2013),
+       Ii = Ui(1939),
+       vi = Ui(2038),
+       Si = Ui(9925),
+       Pi = Ui(9929),
+       Di = Ui(8225),
+       Zi = Ui(9952),
+       Xi = Ui(1557),
+       Qi = Ui(1807),
+       zi = Ui(1397),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L12-L41` → after: `L27-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L27-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L27-L93) · [Before (L12-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L12-L41)

```diff
-       lV = FV(3408),
-       fV = FV(43267),
-       KV = FV(948),
-       yV = FV(9799),
-       IV = FV(43285);
-     const dV = [{
-         name: "x",
-         type: "int"
-       }, {
-         name: "y",
-         type: "int"
-       }, {
-         name: "z",
-         type: "int"
-       }],
-       XV = [{
- ... (14 more removed lines; see GitHub link above)
+       Oi = Ui(9974),
+       ti = Ui(5328),
+       Ti = Ui(2304),
+       qi = Ui(7470),
+       gi = Ui(10212),
+       ri = Ui(9966),
+       ki = Ui(1366);
+     const ji = 40,
+       ni = (0, ei.memo)((function(ii) {
+         let {
+           name: ui,
+           assets: Ui,
+           picked: ei,
+           onPick: Ri
+         } = ii;
+         const Wi = (0, Oi.l)(ui) ? (0, ri.g)(ui) : ui;
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L43-L70` → after: `L95-L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L95-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L95-L309) · [Before (L43-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L43-L70)

```diff
-         name: "chunkData",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             fields: [...dV, {
-               name: "rle",
-               type: "bytes"
-             }]
-           }
-         }
-       }],
-       MV = iV().Type.forSchema({
-         type: "record",
-         fields: XV
-       }),
- ... (12 more removed lines; see GitHub link above)
+         value: "symbols",
+         label: mi("creatorMonetise:iconKind_symbols")
+       }]), [mi]);
+       return (0, ki.jsxs)("div", {
+         className: "CreatorProductIconPicker",
+         children: [(0, ki.jsx)(Ti.c, {
+           className: "CreatorProductIconSearch",
+           placeholderText: mi("creatorMonetise:iconSearch"),
+           ariaLabel: mi("creatorMonetise:iconSearch"),
+           onValueChange: vi,
+           enterKeyHint: "search",
+           passEscape: !0
+         }), !Pi && (0, ki.jsx)(ti.e, {
+           className: "CreatorProductIconKind",
+           options: Xi,
+           value: li,
+ ... (199 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L73-L93` → after: `L325-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L325-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L325-L356) · [Before (L73-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L73-L93)

```diff
-         }, {
-           name: "pasteOffset",
-           type: {
-             type: "record",
-             fields: dV
-           }
-         }]
-       }),
-       jV = 2,
-       RV = 6,
-       eV = 16,
-       gV = 4096,
-       YV = KV.h.UX,
-       wV = -2147483648;
-     async function oV(VV) {
-       const GV = await (0, IV.e)(),
- ... (5 more removed lines; see GitHub link above)
+         }), (0, ki.jsxs)(fi.g, {
+           label: di("creatorMonetise:skuLabel"),
+           caption: Oi ? di("creatorMonetise:skuHint") : void 0,
+           problem: Di("sku"),
+           children: [Oi && (0, ki.jsx)(Ti.c, {
+             className: "CreatorProductEditorInput CreatorProductEditorSku",
+             domRef: si,
+             defaultValue: li.sku,
+             maxLength: Zi.r,
+             placeholderText: "membership" === ui ? "vip" : "speed_boost",
+             autoCapitalize: "none",
+             autoCorrect: "off",
+             onValueChange: ii => {
+               zi(), Xi({
+                 sku: ii
+               })
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L95-L106` → after: `L358-L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L358-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L358-L424) · [Before (L95-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L95-L106)

```diff
-     async function OV(VV, GV) {
-       var FV;
-       if (VV.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const kV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength).getUint32(0, !0);
-       if (kV > RV) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const iV = (kV >= jV ? LV : MV).decode(lV.oX.from(VV.subarray(4)), 0).value;
-       if (!iV) throw new Error("The file isn't a schematic.");
-       if (0 === iV.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const KV = null !== (FV = iV.pasteOffset) && void 0 !== FV ? FV : {
-           x: 0,
-           y: 0,
-           z: 0
+ 
+     function wi(ii) {
+       let {
+         kind: ui,
+         price: Ui,
+         locked: ei,
+         problem: Wi,
+         onChange: mi,
+         onBlur: li
+       } = ii;
+       const {
+         t: Gi
+       } = (0, Ri.H)();
+       return (0, ki.jsx)(fi.g, {
+         label: Gi(`creatorMonetise:priceLabel_${ui}`),
+         caption: Gi(ei ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${ui}`, Ei.d),
+ ... (51 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L108-L126` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L426-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L426-L427) · [Before (L108-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L108-L126)

```diff
-         yV = [KV.x, KV.y, KV.z].map((VV => Math.floor(VV / YV))),
-         IV = iV.chunkData.map((VV => ({
-           x: VV.x + yV[0],
-           y: VV.y + yV[1],
-           z: VV.z + yV[2],
-           rle: VV.rle
-         }))),
-         dV = new Map;
-       for (const [lV, MV] of IV.entries()) {
-         const VV = new Uint16Array(YV ** 3);
-         fV.decode(MV.rle, VV), dV.set(`${MV.x},${MV.y},${MV.z}`, VV), lV % eV === eV - 1 && await AV()
-       }
-       const XV = (VV, GV, FV) => VV * YV * YV + GV * YV + FV,
-         gV = (VV, GV, FV) => {
-           var kV, iV;
-           const lV = Math.floor(VV / YV),
- ... (3 more removed lines; see GitHub link above)
+         xi = ii => {
+           li(ii), Gi()
```

#### 9. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L128-L155` → after: `L429-L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L429-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L429-L436) · [Before (L128-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L128-L155)

```diff
-         oV = new Map,
-         OV = [],
-         qV = [];
-       for (const [lV, fV] of IV.entries()) {
-         const VV = dV.get(`${fV.x},${fV.y},${fV.z}`),
-           FV = [fV.x * YV, fV.y * YV, fV.z * YV],
-           kV = (GV, kV, iV) => GV < 0 || kV < 0 || iV < 0 || GV >= YV || kV >= YV || iV >= YV ? gV(FV[0] + GV, FV[1] + kV, FV[2] + iV) : VV[XV(GV, kV, iV)],
-           iV = `${fV.x},${fV.z}`;
-         let KV = oV.get(iV);
-         void 0 === KV && (KV = {
-           chunkX: fV.x,
-           chunkZ: fV.z,
-           heights: new Int32Array(YV * YV).fill(wV),
-           colours: new Uint8Array(YV * YV * 3)
-         }, oV.set(iV, KV));
-         for (let lV = 0; lV < YV; lV++)
- ... (12 more removed lines; see GitHub link above)
+         ai = ii => {
+           fi(!0), yi(null), (0, Ci.v)(Si, {
+             schematicId: Ui.schematicId,
+             sku: Di.sku,
+             kind: ui,
+             listing: ii,
+             ...null === Wi ? {} : {
+               expectedVersion: Wi.version
```

#### 10. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L157-L165` → after: `L438-L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L438-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L438-L451) · [Before (L157-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L157-L165)

```diff
-         lV % eV === eV - 1 && await AV()
-       }
-       if (0 === OV.length) throw new Error("The schematic has no blocks in it.");
-       return {
-         name: iV.name,
-         surface: {
-           positions: Int32Array.from(OV),
-           colours: Uint8Array.from(qV),
-           count: OV.length / 3
+           }).then((Ui => {
+             if ("saved" !== Ui.outcome) {
+               if ("conflict" === Ui.outcome && null !== Ui.product) {
+                 if (Ui.product.kind === ui && (0, Ei.r)(Ui.product, ii) && null === Ui.product.rejectionReason) return void xi(Ui.product);
+                 li(Ui.product)
+               }
+               yi((0, Ei.m)(Ui, Pi)), fi(!1)
+             } else xi(Ui.product)
+           })).catch((ii => {
+             console.error("Failed to save a creator product", ii), yi({
+               field: null,
+               key: "creatorMonetise:saveFailed"
+             }), fi(!1)
+           }))
```

#### 11. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L167-L168` → after: `L453-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L453-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L453-L588) · [Before (L167-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L167-L168)

```diff
-         columnTops: [...oV.values()]
-       }
+         Ai = null === Wi ? null : Wi.live,
+         Mi = null !== Wi && null !== Ai && (null !== Wi.draft || (0, Li.k)(Wi)) && (0, ki.jsx)(Ii.U, {
+           className: "CreatorProductEditorBackToLive",
+           disabled: Vi,
+           onClick: () => {
+             ai(Ai)
+           },
+           children: vi(null === Wi.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
+         }),
+         bi = ii => {
+           fi(!0), yi(null), ii.then((ii => {
+             const {
+               product: ui,
+               problemKey: Ui
+             } = "deleted" in ii ? {
+               product: null,
+ ... (120 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L172-L174` → after: `L592-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L592-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L592-L667) · [Before (L172-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L172-L174)

```diff
-       if (0 === VV) return !0;
-       const GV = yV.l[VV];
-       return void 0 === GV || GV.gM || GV.transTex || !1 === GV.solid
+       var ui;
+       let {
+         kind: Ui,
+         game: Wi,
+         countBySku: li,
+         assets: Gi,
+         canEdit: vi,
+         isDeveloper: Si,
+         onProduct: Pi,
+         onDeleted: Di
+       } = ii;
+       const {
+         t: Xi
+       } = (0, Ri.H)(), [Qi, zi] = (0, ei.useState)(void 0), Yi = (0, ei.useMemo)((() => (0, Li.y)(Wi.products.filter((ii => ii.kind === Ui)))), [Wi.products, Ui]), di = Yi.filter((ii => "approved" === ii.status || "pendingReview" === ii.status)).length >= Zi.j[Ui], si = vi && "pr … [truncated]
+         zi(ii)
+       }), []), ti = (0, ei.useCallback)((() => {
+ ... (60 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L178-L222` → after: `L694-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L694-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L694-L714) · [Before (L178-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L178-L222)

```diff
-       let GV = 1 / 0,
-         FV = -1 / 0,
-         kV = 1 / 0,
-         iV = -1 / 0;
-       for (const {
-           chunkX: jV,
-           chunkZ: RV,
-           heights: eV
-         }
-         of VV) eV.forEach(((VV, lV) => {
-         if (VV === wV) return;
-         const fV = jV * YV + lV % YV,
-           KV = RV * YV + Math.floor(lV / YV);
-         GV = Math.min(GV, fV), FV = Math.max(FV, fV), kV = Math.min(kV, KV), iV = Math.max(iV, KV)
-       }));
-       const lV = FV - GV + 1,
- ... (29 more removed lines; see GitHub link above)
+       let {
+         label: ui,
+         icon: Ui,
+         value: ei,
+         lead: Ri
+       } = ii;
+       return (0, ki.jsxs)(Xi.e, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: si()("StudioMonetiseSalesStat", {
+           StudioMonetiseSalesStatLead: Ri
+         }),
+         children: [(0, ki.jsxs)("span", {
+           className: "StudioMonetiseSalesStatLabel",
+           children: [Ui, ui]
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L225-L228` → after: `L717-L779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L717-L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L717-L779) · [Before (L225-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L225-L228)

```diff
-     function AV() {
-       return new Promise((VV => {
-         setTimeout(VV, 0)
-       }))
+     function Su(ii) {
+       let {
+         state: ui,
+         hasApproved: Ui,
+         earnings: ei
+       } = ii;
+       const {
+         t: Wi
+       } = (0, Ri.H)(), li = "loaded" === ui.status && (ui.data.superGems > 0 || ui.data.bySku.length > 0);
+       return Ui || li || "error" === ui.status ? (0, ki.jsxs)("section", {
+         className: "StudioMonetiseSection StudioMonetiseSales",
+         children: [(0, ki.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, ki.jsx)(mi.e, {
+             name: "coins"
+           }), Wi("creatorMonetise:salesTitle")]
+ ... (47 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L230-L236` → after: `L781-L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L781-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L781-L786) · [Before (L230-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L230-L236)

```diff
-   },
-   43285: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => iV
-     });
-     var kV = FV(43292);
-     async function iV() {
+     const Pu = [];
+ 
+     function Du(ii) {
+       let {
+         status: ui
+       } = ii;
```

#### 16. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L238-L240` → after: `L788-L814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L788-L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L788-L814) · [Before (L238-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L238-L240)

```diff
-         averageColors: VV
-       } = await FV.e(9).then((() => FV(39539)));
-       return new kV.d(VV)
+         t: Ui
+       } = (0, Ri.H)(), [Wi, li] = (0, ei.useState)(!1), Gi = (0, Di.p)(ui, !0).canAccept, Pi = (0, ki.jsxs)(ki.Fragment, {
+         children: [(0, ki.jsx)(mi.e, {
+           name: Di.n.icon
+         }), Ui(Di.n.labelKey)]
+       });
+       return (0, ki.jsxs)("div", {
+         className: "StudioGameMonetiseEnable",
+         children: [(0, ki.jsx)("p", {
+           children: Ui(null !== ui.agreement ? "creatorMonetise:reacceptLine" : Di.n.lineKey)
+         }), Gi && (0, ki.jsx)(Ii.j, {
+           onClick: () => {
+             li(!0)
+           },
+           children: Pi
+         }), !Gi && (0, ki.jsx)(Ii.j, {
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L242-L281` → after: `L816-L957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L816-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L816-L957) · [Before (L242-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L242-L281)

```diff
-   },
-   43292: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => KV,
-       f: () => fV
-     });
-     var kV = FV(9799);
-     const iV = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       lV = [150, 150, 150],
-       fV = -2147483648;
-     class KV {
-       constructor(VV) {
-         this.averages = VV, this.byId = new Map
- ... (24 more removed lines; see GitHub link above)
+ 
+     function Zu(ii) {
+       let {
+         schematicId: ui,
+         gameName: Ui,
+         published: Gi,
+         earnings: Ii,
+         isOwner: vi,
+         isDeveloper: Si
+       } = ii;
+       const {
+         t: Pi
+       } = (0, Ri.H)(), {
+         state: Di,
+         onProduct: Zi,
+         onDeleted: Xi
+ ... (126 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L284` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L960) · [Before (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L284)

```diff
-   9924: (VV, GV, FV) => {
+   9910: (ii, ui, Ui) => {
```

#### 19. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L287` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L963-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L963-L964) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L287)

```diff
-       e: () => lV
+       e: () => vi,
+       g: () => Ii
```

#### 20. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L289-L294` → after: `L966-L971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L966-L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L966-L971) · [Before (L289-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L289-L294)

```diff
-     var kV = FV(9845);
-     const iV = "Air",
-       lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   43267: (VV, GV, FV) => {
-     var kV = FV(43276);
+     var ei = Ui(9905),
+       Ri = Ui(764),
+       Wi = Ui(1470),
+       mi = Ui(4469),
+       li = Ui(1815),
+       Gi = Ui(1366);
```

#### 21. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L297-L323` → after: `L974-L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L974-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L974-L978) · [Before (L297-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L297-L323)

```diff
-       for (var GV, FV, iV = 0, lV = VV.length, fV = 0; fV < VV.length;) {
-         for (GV = VV[fV], FV = 0; fV < lV && VV[fV] === GV;) ++fV, ++FV;
-         iV += kV.log2(FV) / 7 | 0, iV += kV.log2(GV >>> 0) / 7 | 0, iV += 2
-       }
-       return iV
-     }
-     GV.size = iV, GV.encode = function(VV, GV) {
-       GV || (GV = new Uint8Array(iV(VV)));
-       for (var FV, kV, lV = 0, fV = GV.length, KV = 0; KV < VV.length;) {
-         for (FV = VV[KV], kV = 0; KV < VV.length && VV[KV] === FV;) ++KV, ++kV;
-         for (; lV < fV && kV >= 128;) GV[lV++] = 128 + (127 & kV), kV >>>= 7;
-         if (lV >= fV) throw new Error("RLE buffer overflow");
-         for (GV[lV++] = kV, FV >>>= 0; lV < fV && FV >= 128;) GV[lV++] = 128 + (127 & FV), FV >>>= 7;
-         if (lV >= fV) throw new Error("RLE buffer overflow");
-         GV[lV++] = FV
-       }
- ... (11 more removed lines; see GitHub link above)
+       const ui = (0, ei.e)(ii);
+       return 0 === ui ? (0, Ri.Q)(Math.round(ii)) : ii.toLocaleString(void 0, {
+         minimumFractionDigits: ui,
+         maximumFractionDigits: ui
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L325-L326` → after: `L980-L987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L980-L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L980-L987) · [Before (L325-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L325-L326)

```diff
-   },
-   43276: (VV, GV) => {
+     const vi = [{
+       id: "superGems",
+       icon: (0, Gi.jsx)(mi.k, {})
+     }, {
+       id: "memberCores",
+       icon: (0, Gi.jsx)(mi.d, {})
+     }];
+ 
```

#### 23. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L328-L377` → after: `L989-L1023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L989-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L989-L1023) · [Before (L328-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/175.js#L328-L377)

```diff
-       var GV = 32;
-       return (VV &= -VV) && GV--, 65535 & VV && (GV -= 16), 16711935 & VV && (GV -= 8), 252645135 & VV && (GV -= 4), 858993459 & VV && (GV -= 2), 1431655765 & VV && (GV -= 1), GV
-     }
-     GV.INT_BITS = 32, GV.INT_MAX = 2147483647, GV.INT_MIN = -1 << 31, GV.sign = function(VV) {
-       return (VV > 0) - (VV < 0)
-     }, GV.abs = function(VV) {
-       var GV = VV >> 31;
-       return (VV ^ GV) - GV
-     }, GV.min = function(VV, GV) {
-       return GV ^ (VV ^ GV) & -(VV < GV)
-     }, GV.max = function(VV, GV) {
-       return VV ^ (VV ^ GV) & -(VV < GV)
-     }, GV.isPow2 = function(VV) {
-       return !(VV & VV - 1) && !!VV
-     }, GV.log2 = function(VV) {
-       var GV, FV;
- ... (34 more removed lines; see GitHub link above)
+       let {
+         earnings: ui
+       } = ii;
+       const {
+         t: Ui
+       } = (0, Wi.H)();
+       return null === ui ? (0, Gi.jsx)("td", {
+         children: "-"
+       }) : (0, Gi.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Gi.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: Ii(ui.total)
+         }), (0, Gi.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: vi.map((ii => {
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/176.js#L4)

```diff
-   43867: (VV, GV, FV) => {
+   55125: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/176.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/176.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => kV,
-       textureAnimationData: () => iV.v,
-       textureNameToIndex: () => iV.z
+       onCreatorPurchaseGameMessage: () => Mu
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L10-L11` → after: `L8-L1380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L8-L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/176.js#L8-L1380) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/176.js#L10-L11)

```diff
-     const kV = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((VV => [VV, `${VV}_block`])));
-     var iV = FV(9799)
+     var ei = Ui(2616),
+       Ri = Ui(42258),
+       Wi = Ui(1803),
+       mi = Ui(1970),
+       li = Ui(5180),
+       Gi = Ui(3235),
+       Ii = Ui(5961);
+     Ui(4977);
+     var vi = Ui(2696),
+       Si = Ui(1470),
+       Pi = Ui(4941),
+       Di = Ui(4469),
+       Zi = Ui(80),
+       Xi = Ui(1320),
+       Qi = Ui.n(Xi),
+       zi = Ui(1939);
+ ... (1357 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L13` → after: `L1382-L1439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1382-L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/176.js#L1382-L1439) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/176.js#L13)

```diff
-   9924: (VV, GV, FV) => {
+   10315: (ii, ui, Ui) => {
+     function ei(ii, ui) {
+       return ii.active.reduce(((ii, ui) => ii + ui.cores), ui)
+     }
+ 
+     function Ri(ii, ui, Ui) {
+       const Ri = ui - ii.freeCores;
+       if (Ri <= 0) return null;
+       const Wi = ei(ii, ui);
+       if (ii.ownedCores < ui) return {
+         shortBy: Ri,
+         kind: "ownTooFew",
+         owned: ii.ownedCores,
+         delegated: Wi - ui,
+         upgradeTo: Wi
+       };
+ ... (42 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L16` → after: `L1443-L2154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1443-L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/176.js#L1443-L2154) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/176.js#L16)

```diff
-       e: () => lV
+       g: () => ei,
+       j: () => Wi
+     })
+   },
+   39395: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => mi
+     });
+     var ei = Ui(80);
+     const Ri = 2e3,
+       Wi = 10;
+ 
+     function mi(ii) {
+       let {
+         waiting: ui,
+         store: Ui,
+ ... (696 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L18-L20` → after: `L2156-L2157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR2156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L2156-L2157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/176.js#L2156-L2157) · [Before (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/176.js#L18-L20)

```diff
-     var kV = FV(9845);
-     const iV = "Air",
-       lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     const ei = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Ri = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/177.js#L4)

```diff
-   42988: (VV, GV, FV) => {
+   43224: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L11` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L6-L8) · [Before (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/177.js#L6-L11)

```diff
-       getBlockFaces: () => MV,
-       getBlockTextureUrl: () => LV,
-       getIngameIconUrl: () => eV,
-       getItemIconUrl: () => RV,
-       getItemTextureUrl: () => jV,
-       getParticleTextureUrl: () => gV
+       emptyColumnHeight: () => di,
+       loadHeatmapSchematic: () => si,
+       readSchematicBlocks: () => Oi
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L13-L19` → after: `L10-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L10-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L10-L169) · [Before (L13-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/177.js#L13-L19)

```diff
-     var kV = FV(9874),
-       iV = FV(9791),
-       lV = FV(13530),
-       fV = FV(6152);
-     const KV = new Set,
-       yV = new Set;
-     let IV = null;
+     var ei = Ui(3469),
+       Ri = Ui.n(ei),
+       Wi = Ui(3430),
+       mi = Ui(43226),
+       li = Ui(914),
+       Gi = Ui(10003),
+       Ii = Ui(43232);
+     const vi = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (144 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L22-L32` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L172-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L172-L174) · [Before (L22-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/177.js#L22-L32)

```diff
-       KV.has(VV) || (KV.add(VV), yV.add(VV), IV ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${yV.size} names`, [...yV]), yV.clear(), IV = null
-       }), 1e3))
-     }
- 
-     function XV(VV, GV) {
-       try {
-         return (0, lV.getDefaultTexture)(VV, GV).url
-       } catch {
-         return dV(VV), null
-       }
+       if (0 === ii) return !0;
+       const ui = Gi.n[ii];
+       return void 0 === ui || ui.lP || ui.transTex || !1 === ui.solid
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L36-L38` → after: `L178-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L178-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L178-L236) · [Before (L36-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/177.js#L36-L38)

```diff
-       var GV, FV;
-       const lV = iV.m[VV];
-       if (!lV || lV.itemTexture || !lV.textureInfo) return null;
+       let ui = 1 / 0,
+         Ui = -1 / 0,
+         ei = 1 / 0,
+         Ri = -1 / 0;
+       for (const {
+           chunkX: Zi,
+           chunkZ: Xi,
+           heights: Qi
+         }
+         of ii) Qi.forEach(((ii, Wi) => {
+         if (ii === di) return;
+         const mi = Zi * Yi + Wi % Yi,
+           li = Xi * Yi + Math.floor(Wi / Yi);
+         ui = Math.min(ui, mi), Ui = Math.max(Ui, mi), ei = Math.min(ei, li), Ri = Math.max(Ri, li)
+       }));
+       const Wi = Ui - ui + 1,
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L40-L51` → after: `L238-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L238-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L238-L294) · [Before (L40-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/177.js#L40-L51)

```diff
-         textureInfo: KV,
-         texturePerSide: yV
-       } = lV, IV = VV => {
-         return "string" === typeof(GV = yV && Array.isArray(KV) ? KV[yV[VV]] : KV) ? XV(GV, fV.f.BLOCK) : GV && "object" === typeof GV && "animTextures" in GV ? XV((0, kV.i)(GV), fV.f.BLOCK) : null;
-         var GV
-       }, dV = IV(2);
-       return dV ? {
-         top: dV,
-         left: null !== (GV = IV(4)) && void 0 !== GV ? GV : dV,
-         right: null !== (FV = IV(0)) && void 0 !== FV ? FV : dV
-       } : null
-     }
+         averageColors: ii
+       } = await Ui.e(9).then((() => Ui(39557)));
+       return new ei.b(ii)
+     }
+   },
+   43237: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => li,
+       d: () => mi
+     });
+     var ei = Ui(10003);
+     const Ri = {
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
+       },
+       Wi = [150, 150, 150],
+ ... (41 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L54-L56` → after: `L297-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L297-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L297-L326) · [Before (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/177.js#L54-L56)

```diff
-       return XV(VV.replace(/\.png$/, ""), fV.f.BLOCK)
-     }
- 
+       for (var ui, Ui, Ri = 0, Wi = ii.length, mi = 0; mi < ii.length;) {
+         for (ui = ii[mi], Ui = 0; mi < Wi && ii[mi] === ui;) ++mi, ++Ui;
+         Ri += ei.log2(Ui) / 7 | 0, Ri += ei.log2(ui >>> 0) / 7 | 0, Ri += 2
+       }
+       return Ri
+     }
+     ui.size = Ri, ui.encode = function(ii, ui) {
+       ui || (ui = new Uint8Array(Ri(ii)));
+       for (var Ui, ei, Wi = 0, mi = ui.length, li = 0; li < ii.length;) {
+         for (Ui = ii[li], ei = 0; li < ii.length && ii[li] === Ui;) ++li, ++ei;
+         for (; Wi < mi && ei >= 128;) ui[Wi++] = 128 + (127 & ei), ei >>>= 7;
+         if (Wi >= mi) throw new Error("RLE buffer overflow");
+         for (ui[Wi++] = ei, Ui >>>= 0; Wi < mi && Ui >= 128;) ui[Wi++] = 128 + (127 & Ui), Ui >>>= 7;
+         if (Wi >= mi) throw new Error("RLE buffer overflow");
+         ui[Wi++] = Ui
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L58-L63` → after: `L328-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L328-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L328-L342) · [Before (L58-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/177.js#L58-L63)

```diff
-       var GV;
-       const FV = iV.m[VV];
-       return XV(null !== (GV = null === FV || void 0 === FV ? void 0 : FV.itemTexture) && void 0 !== GV ? GV : "string" === typeof(null === FV || void 0 === FV ? void 0 : FV.textureInfo) ? FV.textureInfo : VV, fV.f.ITEM)
-     }
- 
-     function RV(VV) {
+       var ui = 32;
+       return (ii &= -ii) && ui--, 65535 & ii && (ui -= 16), 16711935 & ii && (ui -= 8), 252645135 & ii && (ui -= 4), 858993459 & ii && (ui -= 2), 1431655765 & ii && (ui -= 1), ui
+     }
+     ui.INT_BITS = 32, ui.INT_MAX = 2147483647, ui.INT_MIN = -1 << 31, ui.sign = function(ii) {
+       return (ii > 0) - (ii < 0)
+     }, ui.abs = function(ii) {
+       var ui = ii >> 31;
+       return (ii ^ ui) - ui
+     }, ui.min = function(ii, ui) {
+       return ui ^ (ii ^ ui) & -(ii < ui)
+     }, ui.max = function(ii, ui) {
+       return ii ^ (ii ^ ui) & -(ii < ui)
+     }, ui.isPow2 = function(ii) {
+       return !(ii & ii - 1) && !!ii
+     }, ui.log2 = function(ii) {
```

#### 9. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L65-L244` → after: `L344-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L344-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L344-L377) · [Before (L65-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/177.js#L65-L244)

```diff
-       return iV.m[VV] ? null !== (GV = null === (FV = MV(VV)) || void 0 === FV ? void 0 : FV.top) && void 0 !== GV ? GV : jV(VV) : null
-     }
- 
-     function eV(VV) {
-       return XV(VV, fV.f.ICON)
-     }
- 
-     function gV(VV) {
-       try {
-         return Object(function() {
-           var VV = new Error("Cannot find module 'undefined'");
-           throw VV.code = "MODULE_NOT_FOUND", VV
-         }())
-       } catch {
-         return dV(VV), null
-       }
- ... (164 more removed lines; see GitHub link above)
+       return ui = (ii > 65535) << 4, ui |= Ui = ((ii >>>= ui) > 255) << 3, ui |= Ui = ((ii >>>= Ui) > 15) << 2, (ui |= Ui = ((ii >>>= Ui) > 3) << 1) | (ii >>>= Ui) >> 1
+     }, ui.log10 = function(ii) {
+       return ii >= 1e9 ? 9 : ii >= 1e8 ? 8 : ii >= 1e7 ? 7 : ii >= 1e6 ? 6 : ii >= 1e5 ? 5 : ii >= 1e4 ? 4 : ii >= 1e3 ? 3 : ii >= 100 ? 2 : ii >= 10 ? 1 : 0
+     }, ui.popCount = function(ii) {
+       return 16843009 * ((ii = (858993459 & (ii -= ii >>> 1 & 1431655765)) + (ii >>> 2 & 858993459)) + (ii >>> 4) & 252645135) >>> 24
+     }, ui.countTrailingZeros = Ui, ui.nextPow2 = function(ii) {
+       return ii += 0 === ii, --ii, ii |= ii >>> 1, ii |= ii >>> 2, ii |= ii >>> 4, ii |= ii >>> 8, (ii |= ii >>> 16) + 1
+     }, ui.prevPow2 = function(ii) {
+       return ii |= ii >>> 1, ii |= ii >>> 2, ii |= ii >>> 4, ii |= ii >>> 8, (ii |= ii >>> 16) - (ii >>> 1)
+     }, ui.parity = function(ii) {
+       return ii ^= ii >>> 16, ii ^= ii >>> 8, ii ^= ii >>> 4, 27030 >>> (ii &= 15) & 1
+     };
+     var ei = new Array(256);
+     ! function(ii) {
+       for (var ui = 0; ui < 256; ++ui) {
+         var Ui = ui,
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/178.js#L4-L13) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   42367: (VV, GV, FV) => {
+   43852: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       FORMER_BLOCK_IMAGE_NAMES: () => ei,
+       textureAnimationData: () => Ri.x,
+       textureNameToIndex: () => Ri.A
+     });
+     const ei = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ii => [ii, `${ii}_block`])));
+     var Ri = Ui(10003)
+   },
+   10132: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L119-L806` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/178.js#L18-L20) · [Before (L119-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/178.js#L119-L806)

```diff
-     let kV = null;
-     const iV = function(VV) {
-         const GV = {
-           cycle: VV,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return kV = GV, () => {
-           kV === GV && (kV = null)
-         }
-       },
-       lV = () => {
-         var VV;
-         return null !== (VV = kV) && void 0 !== VV && VV.canCycle() ? kV.cycle : null
-       }
-   },
-   65662: (VV, GV, FV) => {
- ... (672 more removed lines; see GitHub link above)
+     var ei = Ui(10042);
+     const Ri = "Air",
+       Wi = Object.freeze(new ei.f(Ri, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4-L7` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/179.js#L4-L11) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/179.js#L4-L7)

```diff
-   10047: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => KV,
-       d: () => yV
+   42965: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       getBlockFaces: () => Pi,
+       getBlockTextureUrl: () => Di,
+       getIngameIconUrl: () => Qi,
+       getItemIconUrl: () => Xi,
+       getItemTextureUrl: () => Zi,
+       getParticleTextureUrl: () => zi
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L9-L25` → after: `L13-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L13-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/179.js#L13-L31) · [Before (L9-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/179.js#L9-L25)

```diff
-     var kV = FV(5029),
-       iV = FV(4052),
-       lV = FV(5232),
-       fV = FV(1444);
- 
-     function KV(VV) {
-       let {
-         item: GV
-       } = VV;
-       if ("giftVoucher" === GV.kind) {
-         const VV = (0, kV.d)(GV.pack);
-         return null === VV ? null : (0, fV.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: VV,
-           alt: "",
-           draggable: !1
- ... (1 more removed lines; see GitHub link above)
+     var ei = Ui(10086),
+       Ri = Ui(9997),
+       Wi = Ui(13824),
+       mi = Ui(6466);
+     const li = new Set,
+       Gi = new Set;
+     let Ii = null;
+ 
+     function vi(ii) {
+       li.has(ii) || (li.add(ii), Gi.add(ii), Ii ??= setTimeout((() => {
+         console.warn(`Default textures: no default texture for ${Gi.size} names`, [...Gi]), Gi.clear(), Ii = null
+       }), 1e3))
+     }
+ 
+     function Si(ii, ui) {
+       try {
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L27-L65` → after: `L33-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L33-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/179.js#L33-L79) · [Before (L27-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/179.js#L27-L65)

```diff
-       const FV = function(VV) {
-         switch (VV.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: VV.multiplier
-             };
-           case "gameGold":
-             return {
-               kind: "gameCurrency", currency: VV.currency, amount: VV.amount
-             };
-           default:
-             return null
-         }
-       }(GV);
-       return null === FV ? null : (0, fV.jsx)(lV.e, {
-         reward: FV
- ... (23 more removed lines; see GitHub link above)
+     }
+ 
+     function Pi(ii) {
+       var ui, Ui;
+       const Wi = Ri.l[ii];
+       if (!Wi || Wi.itemTexture || !Wi.textureInfo) return null;
+       const {
+         textureInfo: li,
+         texturePerSide: Gi
+       } = Wi, Ii = ii => {
+         return "string" === typeof(ui = Gi && Array.isArray(li) ? li[Gi[ii]] : li) ? Si(ui, mi.f.BLOCK) : ui && "object" === typeof ui && "animTextures" in ui ? Si((0, ei.e)(ui), mi.f.BLOCK) : null;
+         var ui
+       }, vi = Ii(2);
+       return vi ? {
+         top: vi,
+         left: null !== (ui = Ii(4)) && void 0 !== ui ? ui : vi,
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L69-L550` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/179.js#L83) · [Before (L69-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/179.js#L69-L550)

```diff
-   10020: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => EV
-     });
-     FV(10029);
-     var kV = FV(76),
-       iV = FV(797),
-       lV = FV(7623),
-       fV = FV(1565),
-       KV = FV(2235),
-       yV = FV(1897),
-       IV = FV(1988),
-       dV = FV(2043),
-       XV = FV(1979),
-       MV = FV(10036),
-       LV = FV(1472),
- ... (466 more removed lines; see GitHub link above)
+   10161: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L554-L596` → after: `L87-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L87-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/179.js#L87-L246) · [Before (L554-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/179.js#L554-L596)

```diff
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(2645),
-       fV = FV(1422);
- 
-     function KV() {
-       const VV = (0, iV.o)();
-       (0, kV.useEffect)((() => {
-         lV.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), fV.f.close({
-           gameState: "landingPage"
-         })
-       }), [VV.key])
-     }
-   },
- ... (27 more removed lines; see GitHub link above)
+     const ei = {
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
+ ... (144 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L4)

```diff
-   10047: (VV, GV, FV) => {
+   42352: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L7` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L7-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L7-L12) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L7)

```diff
-       d: () => yV
+       g: () => Yi,
+       i: () => Di,
+       l: () => si,
+       p: () => Pi,
+       t: () => di,
+       w: () => zi
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L9-L12` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L14-L22) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L9-L12)

```diff
-     var kV = FV(5029),
-       iV = FV(4052),
-       lV = FV(5232),
-       fV = FV(1444);
+     var ei = Ui(39285),
+       Ri = Ui(4573),
+       Wi = Ui(4575),
+       mi = Ui(13175),
+       li = Ui(1928),
+       Gi = Ui(6951),
+       Ii = Ui(80),
+       vi = Ui(96),
+       Si = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L14-L42` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L24-L27) · [Before (L14-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L14-L42)

```diff
-     function KV(VV) {
-       let {
-         item: GV
-       } = VV;
-       if ("giftVoucher" === GV.kind) {
-         const VV = (0, kV.d)(GV.pack);
-         return null === VV ? null : (0, fV.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: VV,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const FV = function(VV) {
-         switch (VV.kind) {
-           case "xpBoost":
- ... (13 more removed lines; see GitHub link above)
+     function Pi() {
+       var ii;
+       return (0, li.i)(Ri.e, (0, Ri.u)()), (0, Si.jsx)(Si.Fragment, {
+         children: null === (ii = (0, Ri.u)()) || void 0 === ii ? void 0 : ii.content
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L121-L123` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L34) · [Before (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L121-L123)

```diff
-         onRenamed: FV,
-         passEscape: LV = !1,
-         autoFocus: jV = !1
+         show: Ui
```

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L125-L138` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L36-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L36-L38) · [Before (L125-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L125-L138)

```diff
-       const {
-         t: RV
-       } = (0, lV.D)(), {
-         userContext: eV
-       } = (0, yV.e)(), [gV, YV] = (0, kV.useState)(null !== (GV = eV.getPlayerName()) && void 0 !== GV ? GV : ""), [wV, oV] = (0, kV.useState)(null), [OV, tV] = (0, kV.useState)(!1), qV = (0, kV.useRef)(null), AV = (0, kV.useRef)(FV);
-       AV.current = FV;
-       const TV = (0, kV.useRef)(!0);
- 
-       function cV(VV) {
-         VV !== gV && ((0, iV.s)(VV) ? (VV = (0, iV.u)(VV), oV(RV("homePage:nameCharacters"))) : oV(null), qV.current && (qV.current.value = VV), YV(VV))
-       }
-       return (0, kV.useEffect)((() => (TV.current = !0, () => {
-         TV.current = !1
-       })), []), (0, kV.useEffect)((() => {
+       (0, li.i)(Ri.e, (0, Ri.u)());
+       const Gi = null === (ui = (0, Ri.u)()) || void 0 === ui ? void 0 : ui.menu;
+       return (0, Ii.useEffect)((() => {
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L140-L194` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L40-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L40-L44) · [Before (L140-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L140-L194)

```diff
-         YV(null !== (VV = eV.getPlayerName()) && void 0 !== VV ? VV : "")
-       }), [eV]), (0, kV.useEffect)((() => {
-         const VV = qV.current;
-         jV && VV && (VV.focus(), VV.setSelectionRange(VV.value.length, VV.value.length))
-       }), []), (0, MV.jsxs)(MV.Fragment, {
-         children: [(0, MV.jsxs)("div", {
-           className: "EnterAccNameDivWrapper",
-           "data-pad-initial-area": !0,
-           children: [(0, MV.jsxs)("div", {
-             className: "EnterAccNameInputRow",
-             children: [fV.featureFlags.canChangeName && (0, MV.jsx)(dV.c, {
-               className: "EnterName",
-               placeholderText: RV("homePage:enterName"),
-               maxLength: iV.k,
-               defaultValue: gV,
-               onValueChange: VV => {
- ... (39 more removed lines; see GitHub link above)
+         Ui || (null === Gi || void 0 === Gi || null === (ii = Gi.onClose) || void 0 === ii || ii.call(Gi), (0, Wi.p)())
+       }), [Ui, Gi]), (0, Ii.useEffect)((() => Ui ? (0, mi.g)(Wi.v, Wi.e) : void 0), [Ui]), (0, Si.jsx)(ei.d, {
+         showing: Ui,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Gi || void 0 === Gi ? void 0 : Gi.content
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L197-L213` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L47) · [Before (L197-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L197-L213)

```diff
-   },
-   38948: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => XV,
-       d: () => dV
-     });
-     var kV = FV(1565),
-       iV = FV(116),
-       lV = FV(7270),
-       fV = FV(1472),
-       KV = FV(1979),
-       yV = FV(1897),
-       IV = FV(1444);
- 
-     function dV(VV) {
-       return iV.featureFlags.useLogin && (null !== VV.loggedInInfo || VV.isLoggedIn())
- ... (1 more removed lines; see GitHub link above)
+     const Zi = new Map;
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L216-L236` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L50-L51) · [Before (L216-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L216-L236)

```diff
-       let {
-         className: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, kV.D)(), {
-         userContext: iV
-       } = (0, fV.e)();
-       return dV(iV) ? (0, IV.jsxs)(KV.N, {
-         onClick: () => {
-           (0, lV.i)(iV.whamm)
-         },
-         analyticsClick: {
-           id: "auth.sign_out",
-           value: iV.type
-         },
- ... (5 more removed lines; see GitHub link above)
+       let ui = Zi.get(ii);
+       return ui || (ui = new Gi.c, Zi.set(ii, ui)), ui
```

#### 10. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L270-L272` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L56) · [Before (L270-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L270-L272)

```diff
-         status: GV,
-         shownName: FV,
-         onRetry: kV
+         placement: ui = "bottom"
```

#### 11. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L274-L289` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L58-L64) · [Before (L274-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L274-L289)

```diff
-       const {
-         t: iV
-       } = (0, qV.D)();
-       return (0, cV.jsxs)("div", {
-         className: "PlayerProfileCentredMessage PlayerProfileError",
-         children: [(0, cV.jsx)(AV.e, {
-           name: "face-dizzy"
-         }), (0, cV.jsx)("div", {
-           className: "PlayerProfileErrorText",
-           children: "notFound" === GV ? iV("socialBar:playerNotFound", {
-             playerName: FV
-           }) : iV("playerProfile:loadFailed")
-         }), "failed" === GV && (0, cV.jsx)(TV.d, {
-           onClick: kV,
-           children: iV("general:tryAgain")
-         })]
+       const Ui = (0, Ii.useRef)(null);
+       return (0, Ii.useLayoutEffect)((() => Xi(ui).claim(Ui.current)), [ui]), (0, Si.jsx)("div", {
+         ref: Ui,
+         id: `clientGameHud-${ui}`,
+         style: {
+           display: "contents"
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L308-L345` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L69) · [Before (L308-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L308-L345)

```diff
-       let {
-         player: GV,
-         isEditing: FV,
-         onEdit: kV,
-         onClose: iV,
-         onRenamed: lV
-       } = VV;
-       const {
-         t: fV
-       } = (0, qV.D)();
-       if (FV) return (0, cV.jsxs)("div", {
-         className: "PlayerProfileNameEditor",
-         children: [(0, cV.jsx)(ZV.d, {
-           onRenamed: lV,
-           passEscape: !0,
-           autoFocus: !0
- ... (22 more removed lines; see GitHub link above)
+       return (0, Gi.g)(Xi(ii))
```

#### 13. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L354-L355` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L74-L75) · [Before (L354-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L354-L355)

```diff
-         previewRef: GV,
-         onClosed: FV
+         children: ui,
+         placement: Ui = "bottom"
```

#### 14. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L357-L378` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L77-L78) · [Before (L357-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L357-L378)

```diff
-       const {
-         t: iV
-       } = (0, qV.D)(), {
-         userContext: lV
-       } = (0, LV.e)(), fV = (0, vV.h)(), KV = (0, kV.useRef)(null);
-       return (0, kV.useEffect)((() => {
-         var VV;
-         const kV = KV.current;
-         !fV && kV && (KV.current = null, null !== (VV = GV.current) && void 0 !== VV && VV.isReady() && GV.current.setAllCosmetics(lV.getPlayerCosmetics()), kV.whenSaved().then((VV => {
-           "saved" === VV ? FV() : "failed" === VV && HV.i.showMessage({
-             translationKey: "homePage:saveOutfitFailed"
-           })
-         })))
-       }), [fV]), (0, cV.jsxs)(TV.d, {
-         className: "PlayerProfileCustomise",
-         onClick: () => {
- ... (6 more removed lines; see GitHub link above)
+       const ei = zi(Ui);
+       return ei ? (0, vi.createPortal)(ui, ei) : null
```

#### 15. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L380-L471` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L80) · [Before (L380-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L380-L471)

```diff
-     var xV = FV(2866),
-       sV = FV(2984),
-       NV = FV(38948),
-       zV = FV(1649);
- 
-     function bV(VV) {
-       let {
-         mode: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, qV.D)(), [iV, lV] = (0, kV.useState)(!1);
-       return "prominent" === GV ? (0, cV.jsxs)(zV.e, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
- ... (76 more removed lines; see GitHub link above)
+     const di = new Gi.c;
```

#### 16. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L474-L514` → after: `L83-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L83-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L83-L91) · [Before (L474-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L474-L514)

```diff
-       const {
-         t: VV
-       } = (0, qV.D)(), {
-         userContext: GV
-       } = (0, LV.e)(), FV = (0, KG.E)(GV);
-       if (null === FV || 0 === FV.items.length) return null;
-       const kV = (0, lG.d)(FV.items),
-         iV = function(VV) {
-           return VV.items.filter((VV => VV.isNew)).length
-         }(FV) > 0;
-       return (0, cV.jsxs)("section", {
-         className: "MetaInventoryProfileRow",
-         children: [(0, cV.jsxs)("h2", {
-           className: "MetaInventoryProfileRowTitle SmallTextBold",
-           children: [(0, cV.jsx)(kG.c, {}), VV("metaInventory:title")]
-         }), (0, cV.jsxs)(FG.LinkPreserveSearch, {
- ... (25 more removed lines; see GitHub link above)
+       const ii = (0, Gi.g)(di);
+       return (0, Si.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === ii ? void 0 : {
+           "--top-hud-floor": `${ii}px`
+         },
+         children: (0, Si.jsx)(Qi, {
+           placement: "topCentre"
+         })
```

#### 17. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L520-L523` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L104-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L104-L109) · [Before (L520-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L520-L523)

```diff
-         icon: GV,
-         label: FV,
-         value: kV,
-         tone: iV
+         children: ui,
+         showing: Ui,
+         globallyUniqueKey: Wi,
+         alwaysMountChildren: mi = !1,
+         doGameplayStartStopOnShow: li = !0,
+         keepsMovement: Gi = !1
```

#### 18. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L525-L541` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L111) · [Before (L525-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L525-L541)

```diff
-       return (0, cV.jsxs)(zV.e, {
-         level: 3,
-         className: `PlayerProfileStat PlayerProfileStat--${iV}`,
-         children: [(0, cV.jsx)(AV.e, {
-           name: GV,
-           className: "PlayerProfileStatIcon"
-         }), (0, cV.jsxs)("div", {
-           className: "PlayerProfileStatText",
-           children: [(0, cV.jsx)("div", {
-             className: "PlayerProfileStatLabel SmallTextLight",
-             children: FV
-           }), (0, cV.jsx)("div", {
-             className: "PlayerProfileStatValue",
-             children: kV
-           })]
-         })]
- ... (1 more removed lines; see GitHub link above)
+       return (0, Ri.b)(!0, Ui, Wi, Gi), (0, ei.e)(li, Ui), Ui || mi ? ui : null
```

#### 19. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L543-L559` → after: `L113-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L113-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L113-L131) · [Before (L543-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L543-L559)

```diff
-     var XG = FV(5171);
- 
-     function MG(VV) {
-       var GV;
-       let {
-         profile: FV
-       } = VV;
-       const {
-         t: kV,
-         selectedLanguage: iV
-       } = (0, qV.D)();
-       let lV = kV("homePage:profileUnknown");
-       if (FV.lastOnline) {
-         const VV = (0, qV.p)(iV.code, "homePage:profileTimeAgo");
-         lV = kV("homePage:profileTimeAgo", {
-           time: (0, QV.R)(VV, FV.lastOnline, Date.now())
- ... (1 more removed lines; see GitHub link above)
+   },
+   13175: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Wi,
+       g: () => Ri
+     });
+     let ei = null;
+     const Ri = function(ii) {
+         const ui = {
+           cycle: ii,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return ei = ui, () => {
+           ei === ui && (ei = null)
+         }
+       },
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L561-L593` → after: `L133-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L133-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L133-L140) · [Before (L561-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L561-L593)

```diff
-       let fV = kV("homePage:profileUnknown");
-       FV.accountCreatedAt && (fV = new Date(FV.accountCreatedAt).toLocaleDateString(void 0, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       }));
-       const KV = null !== (GV = FV.matchesPlayed) && void 0 !== GV ? GV : 0;
-       return (0, cV.jsxs)("div", {
-         className: "PlayerProfileStats",
-         children: [!0 !== FV.timePlayedHidden && (0, cV.jsx)(dG, {
-           tone: "indigo",
-           icon: "hourglass",
-           label: kV("homePage:profileTimePlayed"),
-           value: (0, XG.c)(FV.totalPlayMinutes)
-         }), (0, cV.jsx)(dG, {
-           tone: "teal",
- ... (17 more removed lines; see GitHub link above)
+   },
+   65762: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi
+     });
+     var ei = Ui(65766),
+       Ri = Ui(1366);
+     const Wi = 1.5;
```

#### 21. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L597` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L144-L146) · [Before (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L597)

```diff
-         releasedGames: GV
+         zoom: ui,
+         zoomInLabel: Ui,
+         zoomOutLabel: mi
```

#### 22. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L603-L621` → after: `L149-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L149-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L149-L165) · [Before (L603-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L603-L621)

```diff
-         className: "PlayerProfileGames",
-         children: [(0, cV.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: FV("homePage:profileReleasedGames")
-         }), 0 === GV.length && (0, cV.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: FV("homePage:profileNoReleasedGames")
-         }), GV.length > 0 && (0, cV.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: GV.map((VV => (0, cV.jsx)(LG.f, {
-             source: {
-               type: "preview",
-               preview: VV
-             },
-             gameWidth: "100%",
-             useLongRatio: !0,
- ... (3 more removed lines; see GitHub link above)
+         className: "ClientGameMapZoomControls",
+         children: [(0, Ri.jsx)("button", {
+           type: "button",
+           "aria-label": Ui,
+           disabled: ui.view.zoom >= ei.b,
+           onClick: () => {
+             ui.zoomBy(Wi)
+           },
+           children: "+"
+         }), (0, Ri.jsx)("button", {
+           type: "button",
+           "aria-label": mi,
+           disabled: ui.view.zoom <= 1,
+           onClick: () => {
+             ui.zoomBy(1 / Wi)
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L625-L631` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L169-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L169-L170) · [Before (L625-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L625-L631)

```diff
-     var RG = FV(38950),
-       eG = FV(6959);
-     var gG = FV(5288),
-       YG = FV(1878),
-       wG = FV(7045),
-       oG = FV(7047);
- 
+   },
+   65732: (ii, ui, Ui) => {
```

#### 24. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L983-L1023` → after: `L174-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L174-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L174-L187) · [Before (L983-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L983-L1023)

```diff
-         t: kV
-       } = (0, qV.D)(), iV = JG(), lV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.tags.filter(aG)) && void 0 !== GV ? GV : [];
-       return FV && 0 !== lV.length ? (0, cV.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, cV.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: kV("homePage:profileTagsTitle")
-         }), (0, cV.jsx)("div", {
-           className: "PlayerProfileTagsList",
-           children: lV.map((VV => {
-             const GV = iV(VV);
-             return (0, cV.jsx)("button", {
-               type: "button",
-               className: tV()("PlayerProfileTag", UG[BG(VV).rarity]),
-               onClick: () => {
-                 var GV;
- ... (25 more removed lines; see GitHub link above)
+         width: Ri,
+         height: Wi
+       } = Ui, mi = null !== (ei = ii.text) && void 0 !== ei ? ei : ii, li = (mi.x / 100 - .5) * Ri, Gi = (mi.y / 100 - .5) * Wi, Ii = Ri / 2 - ui.x;
+       if (null !== ii.text && Math.abs(li) <= Ii && Gi >= ui.top - Wi / 2 && Gi <= Wi / 2 - ui.bottom) return {
+         x: mi.x,
+         y: mi.y
+       };
+       const vi = Math.min(0 === li ? 1 / 0 : Ii / Math.abs(li), Gi > 0 ? (Wi / 2 - ui.bottom) / Gi : Gi < 0 ? (ui.top - Wi / 2) / Gi : 1 / 0);
+       return !Number.isFinite(vi) || vi < 0 ? {
+         x: 50,
+         y: 50
+       } : {
+         x: 50 + li * vi / Ri * 100,
+         y: 50 + Gi * vi / Wi * 100
```

#### 25. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1073-L1120` → after: `L190-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L190-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L190-L202) · [Before (L1073-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1073-L1120)

```diff
-     var ZG = FV(10169),
-       WG = FV(10254);
- 
-     function vG(VV) {
-       let {
-         name: GV,
-         isOwnProfile: FV,
-         source: kV,
-         goTo: iV,
-         openFullList: lV,
-         openOverlay: fV = ZG.h
-       } = VV;
-       const {
-         t: KV
-       } = (0, qV.D)();
-       return (0, cV.jsx)(WG.d, {
- ... (32 more removed lines; see GitHub link above)
+     Ui.d(ui, {
+       c: () => ei
+     })
+   },
+   65766: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Ri,
+       e: () => ei,
+       f: () => Gi,
+       i: () => vi,
+       m: () => Pi,
+       q: () => Si
+     });
```

#### 26. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1122-L1125` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L204-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L204-L206) · [Before (L1122-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1122-L1125)

```diff
-         playDays: "homePage:profileDaysPlayed",
-         timePlayed: "homePage:profileTimePlayed",
-         matchesPlayed: "homePage:profileMatchesPlayed",
-         matchHistory: "playerProfile:privacyMatchHistory"
+         zoom: 1,
+         x: 0,
+         y: 0
```

#### 27. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1128` → after: `L210-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L210-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L210-L213) · [Before (L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1128)

```diff
-         matchHistory: "playerProfile:privacyMatchHistoryNote"
+         x0: 0,
+         y0: 0,
+         x1: 1,
+         y1: 1
```

#### 28. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1130-L1138` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L215) · [Before (L1130-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1130-L1138)

```diff
-       GF = {
-         gameAndTime: "friendsFeed:playsGameAndTime",
-         gameOnly: "friendsFeed:playsGameOnly",
-         hidden: "friendsFeed:hidden"
-       },
-       FF = {
-         shown: "friendsFeed:shown",
-         hidden: "friendsFeed:hidden"
-       };
+       mi = .45;
```

#### 29. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1140-L1170` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L217-L218) · [Before (L1140-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1140-L1170)

```diff
-     function kF(VV) {
-       let {
-         labelKey: GV,
-         noteKey: FV,
-         values: kV,
-         valueLabelKeys: iV,
-         value: lV,
-         onChange: fV,
-         className: KV
-       } = VV;
-       const {
-         t: yV
-       } = (0, qV.D)();
-       return (0, cV.jsxs)("div", {
-         className: void 0 === KV ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${KV}`,
-         children: [(0, cV.jsx)("div", {
- ... (15 more removed lines; see GitHub link above)
+     function li(ii, ui, Ui) {
+       return Math.min(Ui, Math.max(ui, ii))
```

#### 30. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1173-L1209` → after: `L221-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L221-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L221-L229) · [Before (L1173-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1173-L1209)

```diff
-     function iF(VV) {
-       let {
-         privacy: GV,
-         setPrivacy: FV
-       } = VV;
-       const {
-         t: kV
-       } = (0, qV.D)();
-       return (0, cV.jsxs)(cV.Fragment, {
-         children: [(0, cV.jsxs)("div", {
-           className: "PlayerProfilePrivacyHeading",
-           children: [(0, cV.jsx)("div", {
-             className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-             children: kV("friendsFeed:privacyTitle")
-           }), (0, cV.jsx)("div", {
-             className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
- ... (21 more removed lines; see GitHub link above)
+     function Gi(ii, ui, Ui) {
+       const ei = Math.min(1, Ui * ui / ii),
+         Ri = Math.min(1, ii / (Ui * ui));
+       return {
+         x0: (1 - ei) / 2,
+         y0: (1 - Ri) / 2,
+         x1: (1 + ei) / 2,
+         y1: (1 + Ri) / 2
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1212-L1245` → after: `L232-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L232-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L232-L236) · [Before (L1212-L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1212-L1245)

```diff
-     function lF(VV) {
-       var GV;
-       let {
-         privacy: FV,
-         setVisibility: kV,
-         setFeedPrivacy: iV
-       } = VV;
-       const {
-         t: lV
-       } = (0, qV.D)(), fV = (0, zG.f)(FV), KV = null === fV || void 0 === fV ? void 0 : fV.profile, yV = null !== (GV = null === fV || void 0 === fV ? void 0 : fV.feed) && void 0 !== GV ? GV : null;
-       return (0, cV.jsxs)("div", {
-         className: "PromptGenericPopup PlayerProfilePrivacyPopup",
-         children: [(0, cV.jsx)(hG.d, {
-           children: lV("homePage:profilePrivacy")
-         }), (0, cV.jsxs)("div", {
-           className: "PlayerProfilePrivacySections",
- ... (18 more removed lines; see GitHub link above)
+     function Ii(ii, ui, Ui, ei) {
+       const Ri = ui * (ei - Ui);
+       if (Ri <= 1) return .5 - ui * (Ui + ei) / 2;
+       const Wi = mi * Math.min(1, Ri - 1);
+       return li(ii, 1 - ui * ei - Wi, Wi - ui * Ui)
```

#### 32. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1248-L1310` → after: `L239-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L239-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L239-L245) · [Before (L1248-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1248-L1310)

```diff
-     function fF(VV) {
-       let {
-         privacy: GV,
-         setVisibility: FV,
-         feedPrivacy: iV,
-         setFeedPrivacy: lV
-       } = VV;
-       const {
-         t: fV
-       } = (0, qV.D)(), KV = (0, kV.useMemo)((() => new zG.b), []);
-       (0, kV.useEffect)((() => {
-         KV.set({
-           profile: GV,
-           feed: iV
-         })
-       }), [KV, GV, iV]);
- ... (47 more removed lines; see GitHub link above)
+     function vi(ii, ui) {
+       const Ui = li(ii.zoom, 1, Ri);
+       return {
+         zoom: Ui,
+         x: Ii(ii.x, Ui, ui.x0, ui.x1),
+         y: Ii(ii.y, Ui, ui.y0, ui.y1)
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1314-L1420` → after: `L248-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L248-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L248-L256) · [Before (L1314-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1314-L1420)

```diff
-     function yF(VV) {
-       var GV, FV;
-       let {
-         profile: iV,
-         isOwnProfile: lV,
-         userContext: fV,
-         loginMode: KV,
-         ownPrivacy: {
-           privacy: yV,
-           setVisibility: IV
-         },
-         friendsFeed: dV,
-         ownAchievementsPlayer: XV,
-         refetchProfile: MV,
-         matchHistorySource: LV
-       } = VV;
- ... (91 more removed lines; see GitHub link above)
+     function Si(ii, ui, Ui, ei) {
+       let mi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Wi;
+       const Gi = li(ii.zoom * ui, 1, Ri),
+         Ii = Gi / ii.zoom;
+       return vi({
+         zoom: Gi,
+         x: Ui - (Ui - ii.x) * Ii,
+         y: ei - (ei - ii.y) * Ii
+       }, mi)
```

#### 34. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1424-L1742` → after: `L259-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L259-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L259-L265) · [Before (L1424-L1742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1424-L1742)

```diff
-     function dF() {
-       var VV, GV, FV, OV;
-       const qV = (0, IV.y)(),
-         {
-           playerName: AV,
-           playerUrlName: TV
-         } = (0, iV.r)(),
-         mV = (0, iV.o)(),
-         ZV = (0, lV.f)(mV.pathname),
-         vV = ZV && ("urlId" in ZV ? `urlId:${ZV.urlId}` : `name:${ZV.lowerCaseName}`),
-         SV = (0, kV.useRef)(vV);
-       SV.current = vV;
-       const {
-         userContext: PV,
-         isUserContextUpdating: HV
-       } = (0, LV.e)(), sV = (0, kV.useRef)(null), NV = (0, kV.useRef)(null), zV = (0, kV.useRef)(null), bV = (0, kV.useRef)(!1), GG = (0, kV.useRef)(null), [kG, iG] = (0, kV.useState)((() => {
- ... (303 more removed lines; see GitHub link above)
+     function Pi(ii, ui, Ui) {
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Wi;
+       return vi({
+         zoom: ii.zoom,
+         x: ii.x + ui,
+         y: ii.y + Ui
+       }, ei)
```

#### 35. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1745` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L268) · [Before (L1745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1745)

```diff
-   10290: (VV, GV, FV) => {
+   65777: (ii, ui, Ui) => {
```

#### 36. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1747-L1749` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L270) · [Before (L1747-L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1747-L1749)

```diff
-       d: () => LV,
-       g: () => RV,
-       h: () => jV
+       b: () => mi
```

#### 37. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1751-L1803` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L272-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L272-L274) · [Before (L1751-L1803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1751-L1803)

```diff
-     FV(10176);
-     var kV = FV(76),
-       iV = FV(10263),
-       lV = FV(1565),
-       fV = FV(1863),
-       KV = FV(1996),
-       yV = FV(1979),
-       IV = FV(1897),
-       dV = FV(10242),
-       XV = FV(10237),
-       MV = FV(1444);
- 
-     function LV(VV) {
-       let {
-         clips: GV,
-         saver: FV,
- ... (37 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(65781),
+       Wi = Ui(1366);
```

#### 38. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1807-L1809` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L278) · [Before (L1807-L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1807-L1809)

```diff
-         clips: GV,
-         saver: FV,
-         goTo: iV
+         icon: ui
```

#### 39. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1811-L1886` → after: `L280-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L280-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L280-L285) · [Before (L1811-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1811-L1886)

```diff
-       const {
-         t: LV,
-         selectedLanguage: jV
-       } = (0, lV.D)(), [RV, eV] = (0, kV.useState)(new Set), [gV] = (0, kV.useState)(Date.now), YV = (0, lV.p)(jV.code, "homePage:profileTimeAgo");
-       return (0, MV.jsx)("div", {
-         className: "MatchHistoryRows",
-         children: GV.map((VV => {
-           const GV = (0, XV.y)(VV.game);
-           return (0, MV.jsxs)("div", {
-             className: "SavedMatchRow",
-             children: [(0, MV.jsxs)("button", {
-               type: "button",
-               className: "MatchHistoryRow Result-none",
-               onClick: () => {
-                 iV((0, XV.F)(VV.key, VV.game))
-               },
- ... (60 more removed lines; see GitHub link above)
+       const Ui = (0, ei.useCallback)((ii => {
+         null === ii || void 0 === ii || ii.replaceChildren((0, Ri.b)(ui))
+       }), [ui]);
+       return (0, Wi.jsx)("span", {
+         className: "SkyblockMapIconSlot",
+         ref: Ui
```

#### 40. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1890` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L289) · [Before (L1890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1890)

```diff
-   38950: (VV, GV, FV) => {
+   65781: (ii, ui, Ui) => {
```

#### 41. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1892` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L291-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L291-L292) · [Before (L1892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1892)

```diff
-       d: () => gV
+       b: () => Ti,
+       c: () => ti
```

#### 42. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1894-L1904` → after: `L294-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L294-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L294-L311) · [Before (L1894-L1904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1894-L1904)

```diff
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(7134),
-       fV = FV(1565),
-       KV = FV(1897),
-       yV = FV(1979),
-       IV = FV(2019),
-       dV = FV(1863),
-       XV = FV(4480),
-       MV = FV(1649),
-       LV = FV(1444);
+     const ei = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
+       Ri = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
+       Wi = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
+     var mi = Ui(65790);
+     const li = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
+     var Gi = Ui(65793);
+     var Ii = Ui(65693);
+     var vi = Ui(65797);
+     const Si = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
+     Ui(80);
+     const Pi = Ui.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
+     const Di = Ui.p + "static/media/quest_talk.7d2326c7bdb6bc060cc0cde294f4fa89.svg",
+       Zi = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAANklEQVR4nGNgIBP8R8NYwX8QuH7nGRwzYFEMVwQzDcSetXgHdsXEKIIrJkYRusn4FVHdRJwAALfWRnO5uwepAAAAAElFTkSuQmCC";
+     var Xi = Ui(22961),
+       Qi = Ui(25031),
+       zi = Ui(27509),
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1906-L1930` → after: `L313-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L313-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L313-L397) · [Before (L1906-L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1906-L1930)

```diff
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
-       tiktok: {
-         icon: "tiktok",
-         color: "#0F0F0F",
-         name: "TikTok"
-       },
-       instagram: {
-         icon: "instagram",
-         color: "#E1306C",
-         name: "Instagram"
-       },
-       twitter: {
- ... (9 more removed lines; see GitHub link above)
+       ashen_fort: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUElEQVR4nGNgIAP8R6PR2RCBzRu2/kemQbirvQ/GRlUIwyAFIJyUkIFbobyUHhjjVAiSgCmM1p9HWCFI0YKYD/gVgjDMapAibAphQYENkwYAeH1pEdiBhHAAAAAASUVORK5CYII=",
+       auction: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+kApf/vw4qEFT8H6SoJsr8/5quIMKKg62VwIrxmfx/apEbWBKkCOQMbArhimB8YhThBUQpIggAQqYxE90Y9BMAAAAASUVORK5CYII=",
+       bank: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgIBP8R8NYwX8w+OoOwbfFcSr+/+ugAhi/X8zz/0gVD1aFCNNui6Ow0RWDBWGmIbPJVwhzFwgjs7G6EwcmDQAAuONyKxIgH/AAAAAASUVORK5CYII=",
+       carrot: Xi,
+       castle: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVUlEQVR4nGNgoAD8R8I4wf+pRW7/n2nrgzEDDsX/YQrxmfr/yIHdYAkQDWNP6uvDUAxXAMIgBSCcm5mJqRAkAVIUbK0ExgQV1kSZgzEuhXDPYMGkAQC0sV3YpEV43gAAAABJRU5ErkJggg==",
+       cinderfall: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATUlEQVR4nGNgoAD8h2K84P//N/5gjE/x/78dLHCFIDYuxWDJxqys/362tjgVwhXBFOJS/P+yCROKImNNbbAYhkJ000AKQRir9TgwaQAA9pxTDDdv+r4AAAAASUVORK5CYII=",
+       combat_1: Qi,
+       cow: li,
+       craft: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPklEQVR4nGNgIAH8JxIz/L+2JA2Mp6VZYGUzwBSCBPFhBphCYq0GKy7w0kARwCGGIgjHhBTiNxHdLTjECAMAZEReU1MzQpcAAAAASUVORK5CYII=",
+       dungeons: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQUlEQVR4nGNgIBP8R8NYwf++KbPhOKewHKtiuAJ5KT0wBinEphis6L+1AVwhiA0Sw6oQpgiGKVdIjBvBinFg0gAAOOVdfOFyr7kAAAAASUVORK5CYII=",
+       emberwatch: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgoAD8h2L8Cv6/8f//t4PlPy4N/48c2A2WACm6bMIEZk/q68NQDFYIwyAFIJybmYnbVJCJ+BTBFRIyjSSFcJ8TE0Q4AQDqiVfWwMcDkgAAAABJRU5ErkJggg==",
+       enemy: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAU0lEQVR4nGNgIBP8R8NYwf///W3/n3r4wjEDFsUYikB4s4o2hmKwhDY3L1wRiI1ToQgLK1whiI1TIQjnCYqBMUgRNoVgxSAJmCIQjdfnxAQPXgAAraZYPXKBMfkAAAAASUVORK5CYII=",
+       farm: Ui(30851),
+       farming_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+nbP//87SU8Cr+D1J0w1H///9LXjgV/4cpQsbYFIMlPjw+hILxKqyJMv8fbK1EuUKwYhyYNAAAbaVgzAUMTa8AAAAASUVORK5CYII=",
+       fishing: ei,
+       fishing_1: ei,
+ ... (69 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1933-L1948` → after: `L400-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L400-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L400-L402) · [Before (L1933-L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1933-L1948)

```diff
-     function RV(VV) {
-       let {
-         platform: GV
-       } = VV;
-       const FV = "youtube" === GV;
-       return (0, LV.jsxs)("span", {
-         className: iV()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: FV
-         }),
-         children: [FV && (0, LV.jsx)(XV.c, {
-           variant: "white"
-         }), !FV && (0, LV.jsx)(KV.e, {
-           name: jV[GV].icon,
-           kit: "brands"
-         })]
-       })
+     function Oi(ii, ui) {
+       const Ui = document.createElement("img");
+       return Ui.className = ui, Ui.src = ii, Ui.alt = "", Ui.draggable = !1, Ui
```

#### 45. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1952-L2069` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L406) · [Before (L1952-L2069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L1952-L2069)

```diff
-       let {
-         platform: GV,
-         link: FV,
-         editable: kV,
-         userContext: iV,
-         onLinksUpdated: XV
-       } = VV;
-       const {
-         t: eV
-       } = (0, fV.D)(), gV = jV[GV];
-       if (!FV && !kV) return null;
- 
-       function YV() {
-         var VV;
-         if (!iV || !XV) return;
-         dV.NotificationProvider.showInputPopup({
- ... (102 more removed lines; see GitHub link above)
+       return Object.hasOwn(si, ii) || ii.startsWith("npc_")
```

#### 46. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2073-L2094` → after: `L410-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L410-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L410-L416) · [Before (L2073-L2094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2073-L2094)

```diff
-       let {
-         socialLinks: GV,
-         editable: FV = !1,
-         userContext: kV,
-         onLinksUpdated: iV
-       } = VV;
-       if (!FV && 0 === GV.length) return null;
-       const fV = new Map(GV.map((VV => [VV.platform, VV]))),
-         KV = FV ? lV.l : GV.map((VV => VV.platform));
-       return (0, LV.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
-         children: (0, LV.jsx)("div", {
-           className: "PlayerProfileSocialLinksList",
-           children: KV.map((VV => (0, LV.jsx)(eV, {
-             platform: VV,
-             link: fV.get(VV),
- ... (6 more removed lines; see GitHub link above)
+       var ui;
+       const Ui = null !== (ui = si[ii]) && void 0 !== ui ? ui : ii.startsWith("npc_") ? mi : Zi;
+       if ("portal" !== ii) return Oi(Ui, "SkyblockMapIcon");
+       const ei = document.createElement("span");
+       ei.className = "SkyblockMapIcon Portal";
+       const Ri = document.createElement("span");
+       return Ri.className = "SkyblockMapIconTint", Ri.style.maskImage = Ri.style.webkitMaskImage = `url("${Si}")`, ei.append(Oi(Ui, "SkyblockMapIconLayer"), Ri, Oi(Si, "SkyblockMapIconLayer SkyblockMapIconShade")), ei
```

#### 47. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2097` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L419) · [Before (L2097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2097)

```diff
-   10151: (VV, GV, FV) => {
+   65813: (ii, ui, Ui) => {
```

#### 48. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2099-L2101` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L421) · [Before (L2099-L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2099-L2101)

```diff
-       c: () => fV,
-       d: () => KV,
-       e: () => IV
+       d: () => Wi
```

#### 49. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2103-L2110` → after: `L423-L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L423-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L423-L424) · [Before (L2103-L2110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2103-L2110)

```diff
-     var kV = FV(76),
-       iV = FV(2019),
-       lV = FV(10158);
- 
-     function fV() {
-       return FV.e(185).then((() => FV(43859)))
-     }
-     const KV = "own";
+     var ei = Ui(6028),
+       Ri = Ui(1470);
```

#### 50. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2113-L2174` → after: `L427-L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L427-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L427-L437) · [Before (L2113-L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2113-L2174)

```diff
-       return iV.e.setFriendsFeedPrivacy(VV, GV, FV)
-     }
- 
-     function IV(VV, GV) {
-       var FV;
-       const [IV, dV] = (0, kV.useState)(null), [XV, MV] = (0, kV.useState)(null), LV = (0, kV.useRef)({
-         userContext: VV,
-         target: GV
-       });
-       LV.current = {
-         userContext: VV,
-         target: GV
-       };
-       const jV = (0, kV.useRef)(0),
-         RV = (0, kV.useCallback)(((VV, GV) => {
-           const FV = () => LV.current.userContext === VV && LV.current.target === GV;
- ... (46 more removed lines; see GitHub link above)
+       const {
+         t: Wi
+       } = (0, Ri.H)();
+       (0, ei.e)(15e3, Ui);
+       const mi = Math.ceil((ui - Date.now()) / 6e4);
+       return mi <= 0 ? Wi(ii.rotatesSoon) : mi < 60 ? Wi(ii.rotatesMinutes, {
+         minutes: String(mi)
+       }) : Wi(ii.rotatesHours, {
+         hours: String(Math.floor(mi / 60)),
+         minutes: String(mi % 60)
+       })
```

#### 51. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2177` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L440) · [Before (L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2177)

```diff
-   10158: (VV, GV, FV) => {
+   65752: (ii, ui, Ui) => {
```

#### 52. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2179` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L442) · [Before (L2179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2179)

```diff
-       c: () => fV
+       b: () => Ri
```

#### 53. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2181-L2189` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L444) · [Before (L2181-L2189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2181-L2189)

```diff
-     var kV = FV(76),
-       iV = FV(1863);
- 
-     function lV(VV, GV, FV) {
-       const kV = {
-         ...VV
-       };
-       return kV[GV] = FV, kV
-     }
+     var ei = Ui(13801);
```

#### 54. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2191-L2253` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L446-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L446-L447) · [Before (L2191-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2191-L2253)

```diff
-     function fV(VV, GV, FV, fV, KV) {
-       const [yV, IV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)(GV);
-       dV !== GV && (XV(GV), IV(null));
-       const MV = (0, kV.useRef)({}),
-         LV = (0, kV.useRef)(0),
-         jV = (0, kV.useRef)(null),
-         RV = (0, kV.useRef)({}),
-         eV = (0, kV.useRef)(!0);
-       (0, kV.useEffect)((() => (eV.current = !0, () => {
-         eV.current = !1
-       })), []);
-       const gV = (0, kV.useCallback)(((VV, GV, FV) => {
-           IV((kV => {
-             const iV = (null === kV || void 0 === kV ? void 0 : kV.userContext) === VV ? kV.bySection : {};
-             return {
-               userContext: VV,
- ... (47 more removed lines; see GitHub link above)
+     function Ri(ii, ui) {
+       ii.playSound(ui, (0, ei.d)("rpgHandleSmallLeather"), 1, 1), ii.playSound(ui, "chestOpen", .6, 1)
```

#### 55. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2256` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L450) · [Before (L2256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2256)

```diff
-   10038: (VV, GV, FV) => {
+   65769: (ii, ui, Ui) => {
```

#### 56. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2258` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L452) · [Before (L2258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2258)

```diff
-       d: () => KV
+       e: () => li
```

#### 57. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2260-L2263` → after: `L454-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L454-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L454-L457) · [Before (L2260-L2263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2260-L2263)

```diff
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(2645),
-       fV = FV(1422);
+     var ei = Ui(80),
+       Ri = Ui(65766);
+     const Wi = 4,
+       mi = .0015;
```

#### 58. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2265-L2266` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L459-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L459-L460) · [Before (L2265-L2266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2265-L2266)

```diff
-     function KV() {
-       const VV = (0, iV.o)();
+     function li(ii, ui, Ui, li) {
+       const [Gi, Ii] = (0, ei.useState)(Ri.e);
```

#### 59. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2268-L2314` → after: `L462-L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L462-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L462-L480) · [Before (L2268-L2314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2268-L2314)

```diff
-         lV.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), fV.f.close({
-           gameState: "landingPage"
-         })
-       }), [VV.key])
-     }
-   },
-   38945: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV,
-       i: () => fV
-     });
-     var kV = FV(2645),
-       iV = FV(2019);
-     const lV = new class {
- ... (31 more removed lines; see GitHub link above)
+         Ii(Ri.e)
+       }), [Ui]), (0, ei.useEffect)((() => {
+         const Ui = ii.current;
+         if (!ui || !Ui) return;
+         const ei = () => (0, Ri.f)(Ui.clientWidth, Ui.clientHeight, li),
+           Gi = ii => {
+             const ui = Ui.getBoundingClientRect();
+             return {
+               x: (ii.clientX - ui.left) / ui.width,
+               y: (ii.clientY - ui.top) / ui.height
+             }
+           },
+           vi = new Map;
+         let Si = {
+             x: 0,
+             y: 0
+ ... (3 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2316-L2317` → after: `L482-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L482-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L482-L501) · [Before (L2316-L2317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2316-L2317)

```diff
-             for (const {
-                 Ii: kV
+             ii.preventDefault();
+             const ui = ii.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * ii.deltaY : ii.deltaY,
+               Ui = Gi(ii);
+             Ii((ii => (0, Ri.q)(ii, Math.exp(-ui * mi), Ui.x, Ui.y, ei())))
+           },
+           Xi = ii => {
+             "mouse" === ii.pointerType && 0 !== ii.button || (vi.set(ii.pointerId, Gi(ii)), 1 === vi.size && (Si = {
+               x: ii.clientX,
+               y: ii.clientY
+             }, Pi = !1), Di = 0)
+           },
+           Qi = ii => {
+             const ui = vi.get(ii.pointerId);
+             if (!ui) return;
+             const mi = Gi(ii);
+             if (vi.set(ii.pointerId, mi), 2 === vi.size) {
+ ... (4 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2319` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L503-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L503-L504) · [Before (L2319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2319)

```diff
-               of GV) this.latestSend.get(kV) === FV && (VV ? this.unsaved.delete(kV) : this.unsaved.set(kV, FV))
+               return Di = Ui, void(Pi = !0)
+             }!Pi && Math.hypot(ii.clientX - Si.x, ii.clientY - Si.y) < Wi || (Pi || (Pi = !0, Ui.setPointerCapture(ii.pointerId)), Ii((ii => (0, Ri.m)(ii, mi.x - ui.x, mi.y - ui.y, ei()))))
```

#### 62. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2321-L2346` → after: `L506-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L506-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L506-L520) · [Before (L2321-L2346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2321-L2346)

```diff
-           lV = this.heldWaiters;
-         this.heldWaiters = [];
-         const fV = iV.e.updateCosmetics(VV, GV).then((() => (kV(!0), !0)), (VV => (console.error("Failed to update cosmetics", VV), kV(!1), !1))),
-           KV = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
-         this.sendsInFlight++, this.inFlight = Promise.all([KV, fV]).then((VV => {
-           let [GV, FV] = VV;
-           return this.sendsInFlight--, GV && FV
-         })), this.inFlight.then((VV => {
-           for (const GV of lV) GV(VV)
-         }))
-       }
-       get sendCount() {
-         return this.sends
-       }
-       failedSince(VV) {
-         return [...this.unsaved.values()].some((GV => GV > VV))
- ... (10 more removed lines; see GitHub link above)
+           zi = ii => {
+             vi.delete(ii.pointerId), Di = 0
+           },
+           Yi = ii => {
+             Pi && (ii.stopPropagation(), ii.preventDefault(), Pi = !1)
+           },
+           di = new ResizeObserver((() => {
+             Ii((ii => (0, Ri.i)(ii, ei())))
+           }));
+         return di.observe(Ui), Ui.addEventListener("wheel", Zi, {
+           passive: !1
+         }), Ui.addEventListener("pointerdown", Xi), Ui.addEventListener("pointermove", Qi), Ui.addEventListener("pointerup", zi), Ui.addEventListener("pointercancel", zi), Ui.addEventListener("click", Yi, !0), () => {
+           di.disconnect(), Ui.removeEventListener("wheel", Zi), Ui.removeEventListener("pointerdown", Xi), Ui.removeEventListener("pointermove", Qi), Ui.removeEventListener("pointerup", zi), Ui.removeEventListener("pointercancel", zi), Ui.removeEventListener("click", Yi, !0)
+         }
+       }), [ii, ui, Ui, li]);
```

#### 63. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2348-L2350` → after: `L522-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L522-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L522-L525) · [Before (L2348-L2350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2348-L2350)

```diff
-         whenSaved: async () => {
-           const GV = await lV.whenSaved();
-           return lV.failedSince(VV) ? "failed" : GV ? "saved" : "unsaved"
+         view: Gi,
+         zoomBy: ui => {
+           const Ui = ii.current;
+           Ui && Ii((ii => (0, Ri.q)(ii, ui, .5, .5, (0, Ri.f)(Ui.clientWidth, Ui.clientHeight, li))))
```

#### 64. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2365` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L530) · [Before (L2365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2365)

```diff
-   38937: (VV, GV, FV) => {
+   10232: (ii, ui, Ui) => {
```

#### 65. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2367-L2370` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L532-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L532-L533) · [Before (L2367-L2370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2367-L2370)

```diff
-       d: () => YV,
-       e: () => IV,
-       g: () => RV,
-       j: () => jV
+       b: () => Ri,
+       e: () => mi
```

#### 66. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2372-L2408` → after: `L535-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L535-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L535-L737) · [Before (L2372-L2408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2372-L2408)

```diff
-     var kV = FV(453),
-       iV = FV(1634),
-       lV = FV(1572),
-       fV = FV(1475),
-       KV = FV(2421);
-     const yV = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
- 
-     function IV(VV) {
-       return yV[VV]
-     }
- 
- ... (21 more removed lines; see GitHub link above)
+     const ei = [{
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
+ ... (187 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2411-L2444` → after: `L746-L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L746-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L746-L750) · [Before (L2411-L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2411-L2444)

```diff
-     async function jV(VV) {
-       const GV = await XV(VV, "/index/name/random", {});
-       return MV(GV) ? GV : "err" in GV ? LV(GV.err) : (VV.setPlayerName(GV.name), {
-         outcome: "changed",
-         name: GV.name
-       })
-     }
-     async function RV(VV, GV) {
-       const FV = await XV(VV, "/index/name/update", {
-         name: GV
-       });
-       return MV(FV) ? FV : "err" in FV ? LV(FV.err) : FV.nameExists ? {
-         outcome: "taken"
-       } : (VV.setPlayerName(GV), {
-         outcome: "changed",
-         name: GV
- ... (18 more removed lines; see GitHub link above)
+     const Wi = ei.map((ii => {
+       let {
+         threshold: ui,
+         suffix: Ui
+       } = ii;
```

#### 68. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2446` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L752-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L752-L753) · [Before (L2446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2446)

```diff
-         outcome: "taken"
+         threshold: Number(ui),
+         suffix: Ui
```

#### 69. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2450-L2458` → after: `L778-L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L778-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L778-L803) · [Before (L2450-L2458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2450-L2458)

```diff
-   10145: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV,
-       i: () => iV,
-       m: () => lV
-     });
-     const kV = 50,
-       iV = ["gameAndTime", "gameOnly", "hidden"],
-       lV = ["shown", "hidden"]
+   22961: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   25031: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   27509: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   29199: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   30830: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   30851: ii => {
+ ... (10 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2460` → after: `L805-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L805-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L805-L807) · [Before (L2460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/180.js#L2460)

```diff
-   10029: () => {}
+   65797: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAT0lEQVR4nGNgIAP8h2JcfDD4X2lg/D9RRhQmCWbnq6piKAYrRMf52BSCTHAU54QrArGRbEA18ev3X3CFIDZOq2GmwkzDqxAdY/U5DkwaAACgalVtqFSm5wAAAABJRU5ErkJggg=="
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L4-L69) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L4)

```diff
-   39018: (VV, GV, FV) => {
+   10257: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => li,
+       f: () => Gi
+     });
+     var ei = Ui(5259),
+       Ri = Ui(4054),
+       Wi = Ui(5516),
+       mi = Ui(1366);
+ 
+     function li(ii) {
+       let {
+         item: ui
+       } = ii;
+       if ("giftVoucher" === ui.kind) {
+         const ii = (0, ei.c)(ui.pack);
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L6` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L71) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L6)

```diff
-       MetaInventoryTutorial: () => CV
+       default: () => yi
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L8-L207` → after: `L73-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L73-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L73-L96) · [Before (L8-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L8-L207)

```diff
-     FV(10029);
-     var kV = FV(76),
-       iV = FV(89),
-       lV = FV(2054),
-       fV = FV(21),
-       KV = FV(12823),
-       yV = FV(1565),
-       IV = FV(1979),
-       dV = FV(1878),
-       XV = FV(39026),
-       MV = FV(1472),
-       LV = FV(6681),
-       jV = FV(481),
-       RV = FV(1422),
-       eV = FV(1428),
-       gV = FV(1863),
- ... (184 more removed lines; see GitHub link above)
+     Ui(10240);
+     var ei = Ui(80),
+       Ri = Ui(778),
+       Wi = Ui(7820),
+       mi = Ui(1470),
+       li = Ui(2209),
+       Gi = Ui(1845),
+       Ii = Ui(1956),
+       vi = Ui(2013),
+       Si = Ui(1939),
+       Pi = Ui(10242),
+       Di = Ui(1397),
+       Zi = Ui(6956),
+       Xi = Ui(1545),
+       Qi = Ui(2199),
+       zi = Ui(1803),
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L211-L249` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L100-L101) · [Before (L211-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L211-L249)

```diff
-         tutorial: GV,
-         step: FV,
-         enabled: kV = !0
-       } = VV;
-       const iV = jV(GV);
-       return kV && iV === FV
-     }
- 
-     function gV(VV, GV) {
-       const FV = (0, MV.u)(VV),
-         kV = FV.indexOf(GV);
-       return !FV.slice(kV + 1).some((GV => (0, MV.D)(VV, GV)))
-     }
- 
-     function YV(VV, GV, FV, kV) {
-       let {
- ... (23 more removed lines; see GitHub link above)
+         item: ui,
+         close: Ui
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L253-L254` → after: `L105-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L105-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L105-L440) · [Before (L253-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L253-L254)

```diff
-       } = (0, XV.D)(), KV = gV(GV, FV);
-       return (0, LV.jsxs)(LV.Fragment, {
+       } = (0, mi.H)(), {
+         userContext: Wi
+       } = (0, Di.d)(), {
+         friends: Ii
+       } = (0, Qi.j)(), vi = (0, ei.useMemo)((() => (0, Qi.e)(Ii).slice(0, 5)), [Ii]), [Pi, Zi] = (0, ei.useState)(""), [zi, ri] = (0, ei.useState)(null), [ki, ji] = (0, ei.useState)(null), ni = (0, ei.useRef)(null), Vi = (0, ti.j)(), {
+         suggestions: Hi,
+         loaded: Ei
+       } = (0, ti.n)({
+         selfName: Wi.getPlayerName(),
+         max: Vi ? void 0 : 0
+       }), [fi, Ni] = (0, ei.useState)(null), {
+         showPicker: yi,
+         showChooseFriendLink: Ki,
+         typeNameInstead: ci,
+         chooseFriendInstead: oi
+       } = (0, ti.f)({
+ ... (320 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L256-L257` → after: `L442-L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L442-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L442-L454) · [Before (L256-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L256-L257)

```diff
-           className: "TutorialStepText",
-           children: kV
+           className: "MetaInventoryPageBackground",
+           children: (0, gi.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${Wi})`
+             }
+           })
+         }), (0, gi.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, gi.jsx)(Si.b, {
+             onClick: Oi,
+             children: ii("general:back")
+           })
```

#### 7. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L259-L278` → after: `L456-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L456-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L456-L510) · [Before (L259-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L259-L278)

```diff
-           className: "TutorialStepButtons",
-           children: [(0, MV.z)(GV, FV) && (0, LV.jsx)(yV.e, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === lV || void 0 === lV || lV(), (0, MV.w)(GV, FV)
-             },
-             children: fV("tutorial:back")
-           }), !iV && (0, LV.jsx)(yV.d, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               (0, MV.i)(FV)
-             },
-             padDefaultFocus: !0,
-             children: fV(KV ? "tutorial:done" : "tutorial:next")
-           }), !KV && (0, LV.jsx)(yV.e, {
-             className: "TutorialStepButton",
- ... (4 more removed lines; see GitHub link above)
+           className: "MetaInventoryPageBody",
+           children: [(0, gi.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, gi.jsx)(Zi.b, {}), ii("metaInventory:title")]
+           }), Ki && (0, gi.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, gi.jsx)(Ii.e, {})
+           }), null === Qi && !Ki && (0, gi.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+             children: [(0, gi.jsx)(Gi.e, {
+               name: "face-dizzy"
+             }), (0, gi.jsx)("div", {
+               className: "MetaInventoryPageMessageText",
+               children: ii("metaInventory:loadFailed")
+             }), (0, gi.jsx)(Si.e, {
+               onClick: () => {
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L283-L372` → after: `L515-L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L515-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L515-L560) · [Before (L283-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L283-L372)

```diff
-     const oV = 6;
- 
-     function OV(VV) {
-       let {
-         rect: GV,
-         margin: FV
-       } = VV;
-       const kV = Math.max(0, GV.top - FV),
-         iV = GV.bottom + FV,
-         lV = Math.max(0, GV.left - FV),
-         fV = GV.right + FV;
-       return (0, LV.jsxs)(LV.Fragment, {
-         children: [(0, LV.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
- ... (74 more removed lines; see GitHub link above)
+   },
+   10263: (ii, ui, Ui) => {
+     function ei(ii) {
+       switch (ii.kind) {
+         case "giftVoucher":
+           return `voucher:${ii.pack}`;
+         case "xpBoost":
+           return `boost:${ii.multiplier}:${ii.minutes}`;
+         case "gameGold":
+           return `gold:${ii.currency}:${ii.amount}`
+       }
+     }
+ 
+     function Ri(ii) {
+       const ui = new Map;
+       for (const Ri of ii) {
+ ... (30 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L374-L446` → after: `L562-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L562-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L562-L565) · [Before (L374-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L374-L446)

```diff
-         null === YV || void 0 === YV || YV()
-       }), [wV, YV]), (0, lV.useEffect)((() => {
-         if (dV || !GV || !YV) return;
-         const VV = new ResizeObserver((() => {
-           YV()
-         }));
-         return VV.observe(GV), GV.parentElement && VV.observe(GV.parentElement), () => {
-           VV.disconnect()
-         }
-       }), [GV, dV, YV]), (0, lV.useEffect)((() => {
-         dV && (null === GV || void 0 === GV || GV.scrollIntoView({
-           block: "nearest",
-           inline: "nearest"
-         }))
-       }), [GV, dV]);
-       const tV = (0, lV.useCallback)((VV => {
- ... (57 more removed lines; see GitHub link above)
+         Wi.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), mi.h.close({
+           gameState: "landingPage"
```

#### 10. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L448` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L567) · [Before (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L448)

```diff
-       }), (0, IV.n)()) : null
+       }), [ii.key])
```

#### 11. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L451` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L570) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L451)

```diff
-   12823: (VV, GV, FV) => {
+   10242: (ii, ui, Ui) => {
```

#### 12. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L453-L458` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L572) · [Before (L453-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L453-L458)

```diff
-       e: () => LV,
-       h: () => MV,
-       i: () => iV.l,
-       k: () => iV.o,
-       n: () => iV.r,
-       r: () => iV.v
+       c: () => Gi
```

#### 13. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L460-L521` → after: `L574-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L574-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L574-L594) · [Before (L460-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L460-L521)

```diff
-     var kV = FV(3180),
-       iV = FV(1664);
-     const lV = VV => {
-         const GV = [];
-         let FV = VV;
-         for (; FV && FV !== document.body;) {
-           const VV = getComputedStyle(FV).zIndex;
-           "auto" !== VV && GV.push(Number(VV) || 0), FV = FV.parentElement
-         }
-         return GV.reverse()
-       },
-       fV = (VV, GV) => {
-         const FV = ((VV, GV) => {
-           const FV = Math.max(VV.length, GV.length);
-           for (let lV = 0; lV < FV; lV++) {
-             var kV, iV;
- ... (46 more removed lines; see GitHub link above)
+     var ei = Ui(778),
+       Ri = Ui(2013),
+       Wi = Ui(7315),
+       mi = Ui(10248),
+       li = Ui(1397);
+ 
+     function Gi() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+       const ui = (0, Ri.useNavigatePreserveSearch)(),
+         {
+           userContext: Ui
+         } = (0, li.d)();
+       (0, mi.b)();
+       const Gi = () => {
+         const Wi = (0, Ri.getPreviousLocation)();
+         null !== ii ? ui(Wi === ii ? -1 : ii) : null === Wi || Wi.startsWith("/play") ? ui((0, ei.k)({
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L523-L686` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L596) · [Before (L523-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/181.js#L523-L686)

```diff
-   39031: (VV, GV, FV) => {
-     FV.d(GV, {
-       D: () => TV,
-       F: () => JV,
-       I: () => EV,
-       L: () => uV,
-       O: () => UV,
-       Q: () => rV,
-       e: () => yV,
-       i: () => aV,
-       m: () => KV,
-       n: () => CV,
-       r: () => cV,
-       u: () => tV,
-       w: () => DV,
-       z: () => mV
- ... (148 more removed lines; see GitHub link above)
+   10240: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L4-L98) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L4)

```diff
-   10104: (VV, GV, FV) => {
+   10257: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => li,
+       f: () => Gi
+     });
+     var ei = Ui(5259),
+       Ri = Ui(4054),
+       Wi = Ui(5516),
+       mi = Ui(1366);
+ 
+     function li(ii) {
+       let {
+         item: ui
+       } = ii;
+       if ("giftVoucher" === ui.kind) {
+         const ii = (0, ei.c)(ui.pack);
+ ... (79 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L8-L22` → after: `L107-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L107-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L107-L118) · [Before (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L8-L22)

```diff
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(76),
-       fV = FV(2762),
-       KV = FV(167),
-       yV = FV(2076),
-       IV = FV(10066),
-       dV = FV(1565),
-       XV = FV(1863),
-       MV = FV(2043),
-       LV = FV(7988),
-       jV = FV(1979),
-       RV = FV(10106),
-       eV = FV(1444);
-     const gV = (0, lV.memo)((function(VV) {
+     var ei = Ui(80),
+       Ri = Ui(1545),
+       Wi = Ui(1470),
+       mi = Ui(121),
+       li = Ui(38974),
+       Gi = Ui(1397),
+       Ii = Ui(1939),
+       vi = Ui(2304),
+       Si = Ui(1845),
+       Pi = Ui(1366);
+ 
+     function Di(ii) {
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L25-L27` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L121-L123) · [Before (L25-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L25-L27)

```diff
-         delegation: FV,
-         endsAt: kV,
-         compact: gV = !1
+         onRenamed: Ui,
+         passEscape: Di = !1,
+         autoFocus: Zi = !1
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L30-L46` → after: `L126-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L126-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L126-L138) · [Before (L30-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L30-L46)

```diff
-         t: YV,
-         selectedLanguage: wV
-       } = (0, dV.D)(), [oV, OV] = (0, lV.useState)(!1), [tV, qV] = (0, lV.useState)(null), {
-         delegationId: AV,
-         game: TV,
-         membershipName: cV,
-         cores: pV,
-         lockedUntil: aV,
-         unlocked: BV
-       } = FV, mV = null !== (GV = null === TV || void 0 === TV ? void 0 : TV.name) && void 0 !== GV ? GV : YV("memberCores:unavailableGame"), DV = (0, fV.G)(pV), CV = BV || Date.now() >= aV, UV = VV => YV("memberCores:lockedUntil", {
-         date: (0, RV.d)(wV.code, "memberCores:lockedUntil", VV)
-       });
-       let JV = null;
-       null !== kV ? JV = YV("memberCores:endsOn", {
-         date: (0, RV.d)(wV.code, "memberCores:endsOn", kV)
-       }) : CV || (JV = UV(aV));
- ... (1 more removed lines; see GitHub link above)
+         t: Xi
+       } = (0, Wi.H)(), {
+         userContext: Qi
+       } = (0, Gi.d)(), [zi, Yi] = (0, ei.useState)(null !== (ui = Qi.getPlayerName()) && void 0 !== ui ? ui : ""), [di, si] = (0, ei.useState)(null), [Oi, ti] = (0, ei.useState)(!1), Ti = (0, ei.useRef)(null), qi = (0, ei.useRef)(Ui);
+       qi.current = Ui;
+       const gi = (0, ei.useRef)(!0);
+ 
+       function ri(ii) {
+         ii !== zi && ((0, Ri.q)(ii) ? (ii = (0, Ri.s)(ii), si(Xi("homePage:nameCharacters"))) : si(null), Ti.current && (Ti.current.value = ii), Yi(ii))
+       }
+       return (0, ei.useEffect)((() => (gi.current = !0, () => {
+         gi.current = !1
+       })), []), (0, ei.useEffect)((() => {
```

#### 5. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L48-L62` → after: `L140-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L140-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L140-L156) · [Before (L48-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L48-L62)

```diff
-         if (await async function(VV, GV, FV) {
-             return !0 === await XV.NotificationProvider.showPromptPopup({
-               title: null === GV ? "memberCores:endTitle" : "memberCores:endTitleInGame",
-               subtitle: "memberCores:endSubtitle",
-               textOpts: {
-                 title: {
-                   membership: VV,
-                   game: GV
-                 },
-                 subtitle: {
-                   cores: FV
-                 },
-                 cancelText: {
-                   membership: VV
-                 }
+         Yi(null !== (ii = Qi.getPlayerName()) && void 0 !== ii ? ii : "")
+       }), [Qi]), (0, ei.useEffect)((() => {
+         const ii = Ti.current;
+         Zi && ii && (ii.focus(), ii.setSelectionRange(ii.value.length, ii.value.length))
+       }), []), (0, Pi.jsxs)(Pi.Fragment, {
+         children: [(0, Pi.jsxs)("div", {
+           className: "EnterAccNameDivWrapper",
+           "data-pad-initial-area": !0,
+           children: [(0, Pi.jsxs)("div", {
+             className: "EnterAccNameInputRow",
+             children: [mi.featureFlags.canChangeName && (0, Pi.jsx)(vi.c, {
+               className: "EnterName",
+               placeholderText: Xi("homePage:enterName"),
+               maxLength: Ri.k,
+               defaultValue: zi,
+               onValueChange: ii => {
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L64-L82` → after: `L158-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L158-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L158-L276) · [Before (L64-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L64-L82)

```diff
-               confirmText: "memberCores:end",
-               confirmTooltip: "",
-               cancelText: "memberCores:keep",
-               cancelTooltip: "",
-               tone: "destructive",
-               unlockPointerKey: "memberCoreEnd"
-             }).getResult()
-           }(cV, null !== (VV = null === TV || void 0 === TV ? void 0 : TV.name) && void 0 !== VV ? VV : null, DV)) {
-           OV(!0), qV(null);
-           try {
-             const VV = await IV.b.end(AV);
-             "locked" === VV.outcome && qV(UV(VV.lockedUntil))
-           } catch (GV) {
-             console.error("MemberCores: ending a delegation failed:", GV), qV(YV("memberCores:endFailed"))
-           } finally {
-             OV(!1)
- ... (3 more removed lines; see GitHub link above)
+               forcedText: Oi || !mi.featureFlags.canChangeName ? zi : null,
+               blurOnEnter: !0,
+               passEscape: Di,
+               domRef: Ti
+             }), (0, Pi.jsx)(Ii.e, {
+               className: "ChooseRandomNameButton",
+               onClick: () => {
+                 ri((0, Ri.h)())
+               },
+               children: (0, Pi.jsx)(Si.e, {
+                 name: "dice",
+                 className: "ChooseRandomNameIcon"
+               })
+             }), !mi.featureFlags.canChangeName && (0, Pi.jsx)("div", {
+               className: "EnterName NoInput",
+               children: (0, Ri.e)(zi, !mi.featureFlags.canSeeRealPlayerNames)
+ ... (103 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L84-L97` → after: `L278-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L278-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L278-L367) · [Before (L84-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L84-L97)

```diff
-         className: iV()("MemberCoreDelegation", {
-           MemberCoreDelegationCompact: gV
-         }),
-         children: [!gV && null !== TV && (0, eV.jsx)(MV.LinkPreserveSearch, {
-           "aria-label": TV.name,
-           to: (0, yV.x)((0, KV.C)(TV.schematicId), null === TV.urlId ? null : {
-             urlId: TV.urlId,
-             name: TV.name
-           }),
-           children: (0, eV.jsx)("div", {
-             className: "MemberCoreDelegationImage",
-             children: (0, eV.jsx)(LV.d, {
-               game: TV
-             })
+         className: "PlayerProfileCentredMessage PlayerProfileError",
+         children: [(0, ri.jsx)(qi.e, {
+           name: "face-dizzy"
+         }), (0, ri.jsx)("div", {
+           className: "PlayerProfileErrorText",
+           children: "notFound" === ui ? Ri("socialBar:playerNotFound", {
+             playerName: Ui
+           }) : Ri("playerProfile:loadFailed")
+         }), "failed" === ui && (0, ri.jsx)(gi.e, {
+           onClick: ei,
+           children: Ri("general:tryAgain")
+         })]
+       })
+     }
+     var ji = Ui(10486),
+       ni = Ui(7304),
+ ... (74 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L99-L100` → after: `L369-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L369-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L369-L530) · [Before (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L99-L100)

```diff
-         }), !gV && null === TV && (0, eV.jsx)("div", {
-           className: "MemberCoreDelegationImage"
+         })))
+       }), [mi]), (0, ri.jsxs)(gi.e, {
+         className: "PlayerProfileCustomise",
+         onClick: () => {
+           li.current = (0, Ai.h)(), (0, ai.d)("profile")
+         },
+         children: [(0, ri.jsx)(qi.e, {
+           name: "shirt"
+         }), Ri("general:customize")]
+       })
+     }
+     var Ji = Ui(2829),
+       wi = Ui(2975),
+       Bi = Ui(38992),
+       Li = Ui(1557);
+ 
+ ... (146 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L102` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L532) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L102)

```diff
-           className: "MemberCoreDelegationText",
+           className: "PlayerProfileStatText",
```

#### 10. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L104-L107` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L534) · [Before (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L104-L107)

```diff
-             className: "MemberCoreDelegationName",
-             children: cV
-           }), (0, eV.jsx)("div", {
-             className: "MemberCoreDelegationGameName",
+             className: "PlayerProfileStatLabel SmallTextLight",
```

#### 11. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L110-L113` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L537) · [Before (L110-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L110-L113)

```diff
-             className: "MemberCoreDelegationStatus",
-             children: null === JV ? DV : `${DV} \xb7 ${JV}`
-           }), null !== tV && (0, eV.jsx)("div", {
-             className: "MemberCoreDelegationError",
+             className: "PlayerProfileStatValue",
```
