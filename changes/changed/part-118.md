# Changed — Bundle Modifications Report (Part 118 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `118 / 199` (**345** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 117](part-117.md) · [Part 119 →](part-119.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 9. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L3233-L3235` → after: `L174-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L174-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L174-L205) · [Before (L3233-L3235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L3233-L3235)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function iV(VV, GV, FV, iV) {
+       let {
+         keepOnReload: lV
+       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       const [fV, KV] = (0, kV.useState)({
+         status: "loading"
+       });
+       (0, kV.useEffect)((() => {
+         if (!FV) return;
+         let GV = !1;
+         return KV((VV => "loaded" === VV.status && !0 === (null === lV || void 0 === lV ? void 0 : lV(VV.data)) ? VV : {
+           status: "loading"
+         })), VV().then((VV => {
+           GV || KV({
+             status: "loaded",
+             data: VV
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L3237-L4178` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L207-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L207-L209) · [Before (L3237-L4178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L3237-L4178)

```diff
- 	// If true, the item will "burst" out of the mob rather than just dropping.
- 	applyBurstImpulseToDrop?: boolean
- }>
- type MobBurstAttackInfo = Readonly<{
- 	burstAttackIntervals: readonly number[]
- }>
- type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
- type MobWarpTargetSpecialAttackInfo = Readonly<{
- 	cooldown: number
- 	range: number
- 	sound: string | null
- 	delay: number
- 	minDestinationRadius: number
- 	maxDestinationRadius: number
- 	swingArm: boolean
- 	particleOpts: TempMobParticleOpts | null
- ... (926 more removed lines; see GitHub link above)
+     function lV(VV, GV, FV, kV) {
+       return iV(VV, GV, FV, kV)[0]
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4180-L4434` → after: `L211-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L211-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L211-L220) · [Before (L4180-L4434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L4180-L4434)

```diff
- type ClientOptions = {
- 		canChange: boolean
- 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
- 		blockReach: number
- 		ezBridging: boolean
- 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezBridgingGrowMs: number
- 		ezTowering: boolean
- 		/** How long an ez towering block grows before it is solid, for players who can't jump up (flying, no jump, or able to fly); everyone else jumps instead. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezToweringGrowMs: number
- 		speedMultiplier: number
- 		crouchingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		walkingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		runningSpeed: number
- ... (239 more removed lines; see GitHub link above)
+     function fV() {
+       for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
+       return GV.some((VV => "error" === VV.status)) ? "error" : GV.some((VV => "loading" === VV.status)) ? "loading" : "ready"
+     }
+   },
+   7972: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => kV
+     });
+     const kV = !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4436` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L222) · [Before (L4436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L4436)

```diff
-   7858: (kk, mk, Gk) => {
+   7954: (VV, GV, FV) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4445` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L232-L233) · [Before (L4445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L4445)

```diff
-       j: () => Hk,
+       i: () => kV,
+       k: () => iV,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4450-L4451` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L237) · [Before (L4450-L4451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L4450-L4451)

```diff
-       s: () => Zk,
-       t: () => jk
+       s: () => XV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4465` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L251) · [Before (L4465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L4465)

```diff
-       return kk.index > 0 && new RegExp(`[${mk}]`).test(kk.input[kk.index - 1])
+       return VV.index > 0 && new RegExp(`[${GV}]`).test(VV.input[VV.index - 1])
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4473` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L259) · [Before (L4473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L4473)

```diff
-           hk = new RegExp(`[^${Gk}](?:${mk.source})`, `${Qk}g`),
+           iV = new RegExp(`[^${FV}](?:${GV.source})`, `${kV}g`),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4479` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L265) · [Before (L4479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L4479)

```diff
-           Hk = new RegExp(`(?:${mk.source})`, `${Qk}y`).exec(kk);
+           KV = new RegExp(`(?:${GV.source})`, `${kV}y`).exec(VV);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4491` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L277) · [Before (L4491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L4491)

```diff
-         const Qk = new RegExp(mk.source, `${mk.flags.replace(/[gy]/g,"")}g`),
+         const kV = new RegExp(GV.source, `${GV.flags.replace(/[gy]/g,"")}g`),
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4518` → after: `L304-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L304-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L304-L333) · [Before (L4518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L4518)

```diff
-       return Gk + (mk.unicode && (null !== (Qk = kk.codePointAt(Gk)) && void 0 !== Qk ? Qk : 0) > 65535 ? 2 : 1)
+       return FV + (GV.unicode && (null !== (kV = VV.codePointAt(FV)) && void 0 !== kV ? kV : 0) > 65535 ? 2 : 1)
+     }
+   },
+   9633: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => fV,
+       e: () => KV,
+       i: () => lV,
+       k: () => iV
+     });
+     var kV = FV(9575);
+ 
+     function iV(VV) {
+       return VV.split(" / ").pop()
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4521` → after: `L336-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L336-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L336-L348) · [Before (L4521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L4521)

```diff
-   54705: kk => {
+   9640: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => dV,
+       f: () => IV,
+       g: () => yV,
+       j: () => KV,
+       l: () => XV
+     });
+     var kV = FV(9577),
+       iV = FV(9633);
+     const lV = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
+       fV = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;
+ 
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4523-L4524` → after: `L350-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L350-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L350-L495) · [Before (L4523-L4524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L4523-L4524)

```diff
-       var mk = new Error("Cannot find module '" + kk + "'");
-       throw mk.code = "MODULE_NOT_FOUND", mk
+       return (0, kV.z)(VV).some((VV => lV.test(VV)))
+     }
+ 
+     function yV(VV, GV, FV) {
+       const kV = new Map(VV.map((VV => [VV.name, VV]))),
+         lV = kV.get((0, iV.k)(GV)),
+         fV = kV.get((0, iV.k)(FV)),
+         yV = new Map,
+         IV = VV.filter((VV => {
+           const GV = yV.get(VV.type),
+             FV = null !== GV && void 0 !== GV ? GV : KV(VV.type);
+           return yV.set(VV.type, FV), FV
+         })).sort(((VV, GV) => {
+           var FV, kV;
+           return (null !== (FV = GV.players) && void 0 !== FV ? FV : -1) - (null !== (kV = VV.players) && void 0 !== kV ? kV : -1) || VV.timeMs - GV.timeMs || VV.name.localeCompare(GV.name)
+         }));
+ ... (130 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4528-L4535` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L498) · [Before (L4528-L4535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/135.js#L4528-L4535)

```diff
-   54657: () => {},
-   54697: () => {},
-   54681: () => {},
-   54713: () => {},
-   54694: () => {},
-   54688: () => {},
-   54676: () => {},
-   54699: () => {}
+   7981: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4-L11) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L4)

```diff
-   10299: (kk, mk, Gk) => {
+   54541: VV => {
+     function GV(VV) {
+       var GV = new Error("Cannot find module '" + VV + "'");
+       throw GV.code = "MODULE_NOT_FOUND", GV
+     }
+     GV.keys = () => [], GV.resolve = GV, GV.id = 54541, VV.exports = GV
+   },
+   54601: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L8-L9` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L14) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L8-L9)

```diff
-       g: () => jk,
-       k: () => ek
+       h: () => iV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L11-L69` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L16-L19) · [Before (L11-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L11-L69)

```diff
-     var Qk = Gk(68),
-       hk = Gk(7872),
-       ck = Gk(1958),
-       xk = Gk(7863),
-       Hk = Gk(10306),
-       Jk = Gk(1355);
-     const dk = "shaderPackListingView",
-       Zk = "shaderPackListingFilterOpen";
- 
-     function jk() {
-       var kk;
-       const [mk, Gk] = (0, Hk.c)(dk, hk.Q[0]);
-       return [null !== (kk = hk.Q.find((kk => kk === mk))) && void 0 !== kk ? kk : hk.Q[0], Gk]
-     }
- 
-     function Mk() {
- ... (43 more removed lines; see GitHub link above)
+     const kV = "Sends one question to the AI",
+       iV = {
+         title: kV,
+         "data-asks-ai": !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L73` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L22) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L73)

```diff
-   7863: (kk, mk, Gk) => {
+   54516: (VV, GV, FV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L75-L100` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L24) · [Before (L75-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L75-L100)

```diff
-       $: () => dk,
-       B: () => Xk,
-       D: () => lk,
-       E: () => vk,
-       G: () => jk,
-       K: () => uk,
-       O: () => Uk,
-       S: () => bk,
-       V: () => Ok,
-       W: () => xk,
-       _: () => Kk,
-       d: () => Jk,
-       db: () => Hk,
-       eb: () => Ek,
-       f: () => pk,
-       h: () => Ik,
- ... (10 more removed lines; see GitHub link above)
+       e: () => kV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L102-L107` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L26-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L26-L35) · [Before (L102-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L102-L107)

```diff
-     var Qk = Gk(7872),
-       hk = Gk(730),
-       ck = Gk(6992);
-     const xk = "/shader-packs",
-       Hk = `${xk}/publish`,
-       Jk = "/docs/shaders";
+     const kV = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L109-L112` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L37-L41) · [Before (L109-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L109-L112)

```diff
-     function dk(kk) {
-       return `${xk}/${encodeURIComponent(kk)}`
-     }
-     let Zk = null;
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L114-L119` → after: `L43-L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L43-L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L43-L1871) · [Before (L114-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L114-L119)

```diff
-     function jk(kk) {
-       Zk = {
-         path: kk,
-         onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
-       }
-     }
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (1813 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L121-L123` → after: `L1873-L2315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1873-L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L1873-L2315) · [Before (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L121-L123)

```diff
-     function Mk() {
-       return Zk
-     }
+ calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: Pos; forceFrac: number; }
+ /**
+  * Add a custom killfeed message to the killfeed
+  * @param killer - The entity ID or a custom name and colour for the killer
+  * @param victim - The entity ID or a custom name and colour for the victim
+  * @param withItem - The item used
+  */
+ addCustomKillfeedMessage(killer: { eId: EntityId } | { name: string; colour: string }, victim: { eId: EntityId } | { name: string; colour: string }, withItem: string): void
+ /**
+  * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
+  *
+  *
+  * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
+  * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
+  *
+  * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
+ ... (427 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L125-L127` → after: `L2317-L2359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2317-L2359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2317-L2359) · [Before (L125-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L125-L127)

```diff
-     function nk() {
-       Zk = null
-     }
+ 	}
+ 	/** Game API */
+ 	declare const api: GameApi;
+ type EntityId = string
+ type Pos = [number, number, number]
+ type LifeformId = EntityId
+ type PlayerId = LifeformId
+ type PlayerDbId = string
+ type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
+ interface PlayerAttemptDamageOtherPlayerOpts {
+ 	eId: PlayerId
+ 	hitEId: PlayerId
+ 	attemptedDmgAmt: number
+ 	withItem: string
+ 	bodyPartHit?: LifeformBodyPart
+ 	attackDir?: number[]
+ ... (27 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L129-L140` → after: `L2361-L2364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2361-L2364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2361-L2364) · [Before (L129-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L129-L140)

```diff
-     function ek(kk) {
-       return kk.playerHasRank("developer") || kk.playerHasRank("admin")
-     }
-     const Xk = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
-       Uk = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sky: "shaderPackListing:filterSky",
-         sunShadows: "shaderPackListing:filterShadows",
-         strict: "shaderPackListing:filterAllGames"
-       };
+ 	// Armour
+ 	| "Protection"
+ 	| "Health"
+ 	| "Health Regen"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L142-L144` → after: `L2366-L2368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2366-L2368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2366-L2368) · [Before (L142-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L142-L144)

```diff
-     function gk(kk, mk) {
-       return kk.withFeatures.includes(mk) ? "with" : kk.withoutFeatures.includes(mk) ? "without" : null
-     }
+ 	// Special Armour
+ 	| "Stomp Damage"
+ 	| "Knockback Resist"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L146-L148` → after: `L2370-L2373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2370-L2373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2370-L2373) · [Before (L146-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L146-L148)

```diff
-     function lk(kk) {
-       return null === kk ? "with" : "with" === kk ? "without" : null
-     }
+ 	// Bows & Crossbows
+ 	| "Arrow Speed"
+ 	| "Arrow Damage"
+ 	| "Quick Charge"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L150-L152` → after: `L2375-L2383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2375-L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2375-L2383) · [Before (L150-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L150-L152)

```diff
-     function pk(kk) {
-       return "with" === kk ? "only" : null === kk ? "include" : void 0
-     }
+ 	// Tools
+ 	| "Break Speed"
+ 	| "Momentum"
+ 	| "Mining Yield"
+ 	| "Farming Yield"
+ 	| "Mining Aura"
+ 	| "Digging Aura"
+ 	| "Lumber Aura"
+ 	| "Farming Aura"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L154-L168` → after: `L2385-L2387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2385-L2387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2385-L2387) · [Before (L154-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L154-L168)

```diff
-     function qk(kk, mk) {
-       const Gk = gk(kk, mk),
-         Qk = kk => kk.filter((kk => kk !== mk));
-       return {
-         withFeatures: null === Gk ? [...kk.withFeatures, mk] : Qk(kk.withFeatures),
-         withoutFeatures: "with" === Gk ? [...kk.withoutFeatures, mk] : Qk(kk.withoutFeatures)
-       }
-     }
-     const Ck = "section",
-       Rk = "sort",
-       Pk = "filters",
-       Lk = "q",
-       ik = "banned",
-       Ik = "popular",
-       Tk = "strict";
+ 	// Sticks
+ 	| "Horizontal Knockback"
+ 	| "Vertical Knockback"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L170-L184` → after: `L2389-L2683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2389-L2683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2389-L2683) · [Before (L170-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L170-L184)

```diff
-     function vk(kk) {
-       var mk, Gk, hk;
-       const xk = kk.get(Ck),
-         Hk = (null !== (mk = kk.get(Pk)) && void 0 !== mk ? mk : Tk).split(","),
-         Jk = kk.get(ik);
-       return {
-         section: "favourites" === xk || "mine" === xk ? xk : "explore",
-         sort: null !== (Gk = Qk.H.find((mk => mk === kk.get(Rk)))) && void 0 !== Gk ? Gk : Ik,
-         withFeatures: Xk.filter((kk => Hk.includes(kk) && !Hk.includes(`-${kk}`))),
-         withoutFeatures: Xk.filter((kk => Hk.includes(`-${kk}`))),
-         searchQuery: (null === (hk = kk.get(Lk)) || void 0 === hk ? void 0 : hk.slice(0, Qk.T)) || null,
-         pageNumber: (0, ck.c)(kk.get(ck.b)),
-         banned: "only" === Jk ? "with" : "include" === Jk ? null : "without"
-       }
-     }
+ 	// Hang Gliders
+ 	| "Firecracker Cooldown"
+ 	| "Firecracker Boost"
+ 	| "Gliding Speed"
+ type EnchantmentTier = (_TypeOf["enchantmentTiers"])[number]
+ type CustomTextStyling = (string | EntityName | TranslatedText | StyledIcon | StyledText | ProgressBar | StyledKeyBinding)[]
+ type TranslatedText = {
+ 	translationKey: string
+ 	params?: Record<string, string | number | boolean | EntityName>
+ }
+ type EntityName = {
+ 	entityName: string
+ 	ranks?: Readonly<Rank[]>
+ 	style?: {
+ 		color?: string
+ 		colour?: string
+ ... (279 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L186-L190` → after: `L2685-L3091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2685-L3091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2685-L3091) · [Before (L186-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L186-L190)

```diff
-     function Sk(kk, mk) {
-       var Gk;
-       const Qk = wk(mk);
-       (0, ck.f)(kk, Ck, "explore" === mk.section ? null : mk.section), (0, ck.f)(kk, Rk, mk.sort === Ik ? null : mk.sort), (0, ck.f)(kk, Pk, Qk === Tk ? null : Qk), (0, ck.f)(kk, Lk, mk.searchQuery), (0, ck.f)(kk, ik, null !== (Gk = pk(mk.banned)) && void 0 !== Gk ? Gk : null), ( … [truncated]
-     }
+ 	// Not defined on client, must be defined on server
+ 	boughtCallback?: (
+ 		playerId: PlayerId,
+ 		cost: number,
+ 		currency: string,
+ 		categoryKey: ShopCategoryKey,
+ 		itemKey: ShopItemKey,
+ 		userInput: string,
+ 		amount: number | undefined,
+ 	) => void
+ 	sell?: boolean // Optional, defaults to false. If true, the sign of "cost" is flipped. So a "cost" of -25 would give the player 25 currency AND be displayed as "25" (instead of -25)
+ 	sortPriority?: number // Descending, bigger number means closer to the top
+ 	hidden?: boolean
+ 	smp?: SmpShopItemMeta // Set by the SMP marketplace plugin only, for its own shop screens
+ 	loadout?: LoadoutShopItemMeta // Set by Cube Warfare only, for its loadout screen
+ 	bedwars?: BedwarsShopItemMeta // Set by classic and Lucky Bedwars only, for their shop skin
+ ... (391 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L192-L203` → after: `L3093-L3094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3093-L3094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3093-L3094) · [Before (L192-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L192-L203)

```diff
-     function uk(kk) {
-       const mk = new URLSearchParams;
-       return Sk(mk, {
-         section: "explore",
-         sort: Ik,
-         withFeatures: "strict" === kk ? [kk] : [kk, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${xk}?${mk.toString()}`
-     }
+ 	msPerRound?: number // computed from fireRate
+ 	msPerRoundTouchScreen?: number // computed from fireRateWithHeldTouch
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L205-L207` → after: `L3096-L3097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3096-L3097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3096-L3097) · [Before (L205-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L205-L207)

```diff
-     function Dk(kk) {
-       return wk(kk) === Tk
-     }
+ 	altYVelocityInaccuracy?: number
+ 	altInaccuracyFromJump?: number
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L209-L211` → after: `L3099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3099) · [Before (L209-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L209-L211)

```diff
-     function ak(kk) {
-       return null !== kk.searchQuery || "with" === kk.banned || wk(kk) !== Tk
-     }
+ 	hasVerticalInaccuracy?: boolean
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L213-L230` → after: `L3101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3101) · [Before (L213-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L213-L230)

```diff
-     function wk(kk) {
-       return Xk.flatMap((mk => {
-         const Gk = gk(kk, mk);
-         return "with" === Gk ? [mk] : "without" === Gk ? [`-${mk}`] : []
-       })).join(",")
-     }
-     const Ek = {
-         popular: "shaderPackListing:sortPopular",
-         updated: "shaderPackListing:sortUpdated",
-         newest: "shaderPackListing:sortNewest"
-       },
-       Yk = {
-         forest: "shaderPackListing:viewForest",
-         desert: "shaderPackListing:viewDesert",
-         water: "shaderPackListing:viewWater",
-         night: "shaderPackListing:viewNight",
- ... (2 more removed lines; see GitHub link above)
+ 	keepScopeOnShot?: boolean
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L232-L234` → after: `L3103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3103) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L232-L234)

```diff
-     function Ok(kk) {
-       return Math.round(100 * Math.max(0, 1 - 1 / kk))
-     }
+ 	aimZoomFactor?: number
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L236-L272` → after: `L3105-L3114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3105-L3114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3105-L3114) · [Before (L236-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L236-L272)

```diff
-     function Kk(kk, mk, Gk, hk) {
-       const ck = [];
-       kk.isBanned && ck.push({
-         tone: "warning",
-         text: hk("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: xk
-       } = kk;
-       if (null === kk.brokenError || xk && !xk.error || ck.push({
-           tone: "warning",
-           text: hk("shaderPackListing:ownerBroken"),
-           detail: kk.brokenError
-         }), null !== xk && void 0 !== xk && xk.error) ck.push({
-         tone: "warning",
- ... (21 more removed lines; see GitHub link above)
+ 	// Kickback
+ 	kickbackDecreaseRate: number
+ 	minKickback?: number
+ 	maxKickback?: number
+ 	kickbackRate?: number
+ }
+ type NonOverridableStats =
+ 	// Precomputed values
+ 	| "msPerRound"
+ 	| "msPerRoundTouchScreen"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L274-L276` → after: `L3116-L3238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3116-L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3116-L3238) · [Before (L274-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L274-L276)

```diff
-     function bk(kk) {
-       return Math.max(1, Math.round(kk / 1024))
-     }
+ 	// These two don't even work lol
+ 	// TODO: Fix them
+ 	| "tagSpeedMult"
+ 	| "subsequentTagSpeedReductionScalar"
+ type GunCategory = (_TypeOf["gunCategories"])[number]
+ type WeaponComboInfo = Readonly<{
+ 	comboWindowMs: number
+ 	comboMultipliers: readonly number[]
+ 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
+ }>
+ type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
+ type CustomItemStat = (_TypeOf["customItemStats"])[number]
+ type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
+ type RecipesForItem = RecursiveReadonly<
+ 	{
+ 		requires: { items: ItemName[]; amt: number }[]
+ ... (107 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L278-L287` → after: `L3240-L3242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3240-L3242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3240-L3242) · [Before (L278-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L278-L287)

```diff
-     function tk(kk, mk, Gk) {
-       return kk instanceof hk.b && kk.errorMessageForUser ? kk.errorMessageForUser : mk(Gk)
-     }
-   },
-   10306: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => ck
-     });
-     var Qk = Gk(68),
-       hk = Gk(39);
+ 	// If a mob drops an item, then we choose a random amount within these bounds.
+ 	dropMinAmount?: number
+ 	dropMaxAmount?: number
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L289-L295` → after: `L3244-L4448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3244-L4448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3244-L4448) · [Before (L289-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L289-L295)

```diff
-     function ck(kk, mk) {
-       var Gk;
-       const [ck, xk] = (0, Qk.useState)(null !== (Gk = hk.j.getItem(kk)) && void 0 !== Gk ? Gk : mk);
-       return [ck, mk => {
-         hk.j.setItem(kk, mk), xk(mk)
-       }]
-     }
+ 	// If true, the item will "burst" out of the mob rather than just dropping.
+ 	applyBurstImpulseToDrop?: boolean
+ }>
+ type MobBurstAttackInfo = Readonly<{
+ 	burstAttackIntervals: readonly number[]
+ }>
+ type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
+ type MobWarpTargetSpecialAttackInfo = Readonly<{
+ 	cooldown: number
+ 	range: number
+ 	sound: string | null
+ 	delay: number
+ 	minDestinationRadius: number
+ 	maxDestinationRadius: number
+ 	swingArm: boolean
+ 	particleOpts: TempMobParticleOpts | null
+ ... (1189 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L297` → after: `L4450-L4455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4450-L4455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4450-L4455) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L297)

```diff
-   7872: (kk, mk, Gk) => {
+   7954: (VV, GV, FV) => {
+     function kV(VV) {
+       return {
+         notAfter: VV
+       }
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L299-L314` → after: `L4457-L4463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4457-L4463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4457-L4463) · [Before (L299-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L299-L314)

```diff
-       A: () => hk,
-       E: () => Rk,
-       H: () => ck,
-       K: () => Hk,
-       O: () => xk,
-       Q: () => Qk,
-       S: () => Mk,
-       T: () => Zk,
-       X: () => Ck,
-       Y: () => jk,
-       _: () => dk,
-       e: () => Xk,
-       f: () => gk,
-       h: () => Uk,
-       l: () => nk,
-       o: () => qk,
+       c: () => yV,
+       d: () => IV,
+       g: () => KV,
+       i: () => kV,
+       k: () => iV,
+       m: () => lV,
+       q: () => fV,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L316-L317` → after: `L4465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4465) · [Before (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L316-L317)

```diff
-       s: () => Pk,
-       w: () => Jk
+       s: () => XV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L319-L337` → after: `L4467-L4468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4467-L4468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4467-L4468) · [Before (L319-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L319-L337)

```diff
-     const Qk = ["forest", "desert", "water", "night", "cave"];
-     const hk = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       ck = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     const iV = kV("\\w$."),
+       lV = kV("\\w.,");
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L339-L340` → after: `L4470-L4471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4470-L4471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4470-L4471) · [Before (L339-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L339-L340)

```diff
-     function dk(kk, mk) {
-       return kk.slice(0, mk).replace(/[\uD800-\uDBFF]$/, "")
+     function fV(VV) {
+       return GV => yV(GV, VV)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L347-L349` → after: `L4475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4475) · [Before (L347-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L347-L349)

```diff
-       const mk = kk,
-         Gk = null === mk || void 0 === mk ? void 0 : mk.files;
-       return "number" === typeof(null === mk || void 0 === mk ? void 0 : mk.apiVersion) && "string" === typeof mk.name && (null === mk.author || "string" === typeof mk.author) && (void 0 === mk.keepCircleShadows || "boolean" === typeof mk.keepCircleShadows) && "object" === typeof … [truncated]
+       return GV => !VV.test(GV.input.slice(0, GV.index))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L353-L359` → after: `L4479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4479) · [Before (L353-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L353-L359)

```diff
-       return {
-         apiVersion: mk.apiVersion,
-         name: kk.name,
-         author: kk.ownerName,
-         description: kk.description || null,
-         keepCircleShadows: !0 === mk.keepCircleShadows
-       }
+       return VV.index > 0 && new RegExp(`[${GV}]`).test(VV.input[VV.index - 1])
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L364-L365` → after: `L4482-L4513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4482-L4513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4482-L4513) · [Before (L364-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L364-L365)

```diff
-     function gk(kk) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
+     function IV(VV, GV, FV) {
+       return function(VV) {
+         return void 0 !== VV && "function" !== typeof VV
+       }(FV) ? function(VV, GV, FV) {
+         const kV = GV.flags.replace(/[gy]/g, ""),
+           iV = new RegExp(`[^${FV}](?:${GV.source})`, `${kV}g`),
+           lV = [],
+           fV = FV => {
+             const kV = FV.index + FV[0].length;
+             return ("" === FV[0] ? MV(VV, GV, kV) : kV) - 1
+           },
+           KV = new RegExp(`(?:${GV.source})`, `${kV}y`).exec(VV);
+         if (KV) {
+           if (lV.push(KV), !GV.global) return lV;
+           iV.lastIndex = fV(KV)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L370-L372` → after: `L4516-L4520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4516-L4520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4516-L4520) · [Before (L370-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L370-L372)

```diff
-     function qk(kk) {
-       var mk;
-       return kk === lk || null !== (mk = null === kk || void 0 === kk ? void 0 : kk.startsWith(pk)) && void 0 !== mk && mk
+     function dV(VV, GV, FV, kV) {
+       let iV = "",
+         lV = 0;
+       for (const fV of IV(VV, GV, FV)) iV += VV.slice(lV, fV.index) + kV(fV), lV = fV.index + fV[0].length;
+       return iV + VV.slice(lV)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L375-L376` → after: `L4523-L4527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4523-L4527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4523-L4527) · [Before (L375-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L375-L376)

```diff
-     function Ck(kk, mk) {
-       return `shaderPacks/${kk}/${mk}.json`
+     function XV(VV, GV, FV) {
+       const kV = [];
+       let iV = 0;
+       for (const lV of IV(VV, GV, FV)) kV.push(VV.slice(iV, lV.index)), iV = lV.index + lV[0].length;
+       return [...kV, VV.slice(iV)]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L379-L380` → after: `L4530-L4532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4530-L4532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4530-L4532) · [Before (L379-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L379-L380)

```diff
-     function Rk(kk, mk, Gk, Qk) {
-       return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
+     function MV(VV, GV, FV) {
+       var kV;
+       return FV + (GV.unicode && (null !== (kV = VV.codePointAt(FV)) && void 0 !== kV ? kV : 0) > 65535 ? 2 : 1)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L382-L384` → after: `L4534-L4538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4534-L4538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4534-L4538) · [Before (L382-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L382-L384)

```diff
- 
-     function Pk(kk, mk, Gk, Qk) {
-       return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
+   },
+   54588: VV => {
+     function GV(VV) {
+       var GV = new Error("Cannot find module '" + VV + "'");
+       throw GV.code = "MODULE_NOT_FOUND", GV
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L386` → after: `L4540-L4549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4540-L4549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4540-L4549) · [Before (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/136.js#L386)

```diff
-   }
+     GV.keys = () => [], GV.resolve = GV, GV.id = 54588, VV.exports = GV
+   },
+   54533: () => {},
+   54578: () => {},
+   54554: () => {},
+   54596: () => {},
+   54569: () => {},
+   54561: () => {},
+   54551: () => {},
+   54584: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137, 201];
+ export const ids = [137];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L9) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L6)

```diff
-   44565: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       ShaderPackCategory: () => jm
+   10331: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => MV,
+       e: () => LV,
+       i: () => XV,
+       m: () => jV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L8-L38` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L11-L18) · [Before (L8-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L8-L38)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1913),
-       ck = Gk(1424),
-       xk = Gk(110),
-       Hk = Gk(10349),
-       Jk = Gk(990),
-       dk = Gk(5865),
-       Zk = Gk(10383),
-       jk = Gk(10378),
-       Mk = Gk(10389),
-       nk = Gk(10381),
-       ek = Gk(5844),
-       Xk = Gk(5869),
-       Uk = Gk(7863),
-       gk = Gk(10393),
-       lk = Gk(10414),
- ... (15 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(7961),
+       lV = FV(2019),
+       fV = FV(7957),
+       KV = FV(10336),
+       yV = FV(1472);
+     const IV = "shaderPackListingView",
+       dV = "shaderPackListingFilterOpen";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L40-L46` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L20-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L20-L23) · [Before (L40-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L40-L46)

```diff
-     function Ik(kk, mk) {
-       return kk ? "checking" : !1 === mk ? "noWebGpu" : "unchecked"
-     }
- 
-     function Tk(kk, mk) {
-       const Gk = (0, Zk.storedPackOutcome)(kk, mk);
-       return "none" !== Gk.kind || "noCompiler" === Gk.reason || "presetOff" === Gk.reason && null !== kk && null !== mk && (0, Zk.shaderPackNeedsCheck)(kk, mk)
+     function XV() {
+       var VV;
+       const [GV, FV] = (0, KV.c)(IV, iV.O[0]);
+       return [null !== (VV = iV.O.find((VV => VV === GV))) && void 0 !== VV ? VV : iV.O[0], FV]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L72-L107` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L26-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L26-L29) · [Before (L72-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L72-L107)

```diff
-     function uk(kk) {
-       let {
-         value: mk,
-         onChange: Gk,
-         busy: Qk,
-         presetsDisabled: hk,
-         lowOffered: ck = !1,
-         onlyNone: xk,
-         ownPackName: Hk,
-         t: Jk
-       } = kk;
-       const dk = Pk.map((kk => {
-         const mk = Sk[kk];
-         return {
-           value: kk,
-           label: (0, vk.jsxs)(vk.Fragment, {
- ... (20 more removed lines; see GitHub link above)
+     function MV() {
+       (0, kV.useEffect)((() => () => {
+         window.location.pathname.startsWith(fV.N) || (0, fV.k)()
+       }), [])
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L121-L124` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L33) · [Before (L121-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L121-L124)

```diff
-       const {
-         gameState: kk
-       } = (0, Ek.o)(["gameState"]);
-       return "landingPage" === kk || "studio" === kk ? "inPlace" : xk.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+       return (0, KV.c)(dV, !1)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L129-L157` → after: `L38-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L38-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L38-L46) · [Before (L129-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L129-L157)

```diff
-         pathname: kk,
-         search: mk
-       } = (0, ak.n)();
-       return function() {
-         let {
-           returnPath: Gk = `${kk}${mk}`,
-           leavesGame: Qk = !1
-         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         (0, Uk.G)(Gk, !Qk && (0, bk.h)(Kk.f.stack())), (0, Ok.h)()
-       }
-     }
- 
-     function Vk(kk) {
-       const mk = Wk(),
-         Gk = (0, wk.useNavigatePreserveSearch)(),
-         hk = (0, Qk.useRef)(!1);
- ... (13 more removed lines; see GitHub link above)
+         userContext: VV,
+         isUserContextUpdating: GV
+       } = (0, yV.e)(), [FV, iV] = (0, kV.useState)(null), fV = (0, kV.useRef)(new Set);
+ 
+       function KV(VV, GV) {
+         iV((FV => {
+           const kV = new Set(FV);
+           return GV ? kV.add(VV) : kV.delete(VV), kV
+         }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L360-L410` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L49) · [Before (L360-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L360-L410)

```diff
-         function mk() {
-           Gk(kk())
-         }
-         return mk(), (0, Xk.subscribeShaderPackPresetV2)(mk)
-       }), [kk]), mk
-     }
- 
-     function Zm(kk) {
-       return null !== kk && void 0 === kk.preset ? kk : null
-     }
- 
-     function jm(kk) {
-       var mk;
-       let {
-         setApplySettingsCallback: Gk
-       } = kk;
- ... (35 more removed lines; see GitHub link above)
+         if (GV) return;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L412-L432` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L51-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L51-L54) · [Before (L412-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L412-L432)

```diff
-         return async function() {
-           const mk = (0, xk.hasUsableWebGpuAdapter)(),
-             [Gk, Qk] = await Promise.all([(0, Mk.g)(), (0, Zk.loadOwnShaderPack)()]);
-           if (kk) return;
-           Rk(Gk), wk(Qk), Fk(!0), Ak(!1);
-           const hk = null !== Gk ? (0, Hk.loadPageShaderPackCompiler)() : null,
-             ck = await mk;
-           if (kk) return;
-           Kk(ck), ck || (0, Hm.e)().then((mk => {
-             kk || Bk(mk)
-           }));
-           const Jk = await hk;
-           if (kk) return;
-           if (Yk(Jk), null === Gk || null === Jk) return;
-           const dk = await (0, nk.withCurrentPreset)(Gk, Jk),
-             ek = ck && !(0, cm.d)() && (0, Zk.shaderPackNeedsCheck)(dk, Jk) ? await (0, jk.g)(dk, Jk) : dk;
- ... (5 more removed lines; see GitHub link above)
+         return lV.e.getFavouriteShaderPacks(VV).then((VV => {
+           FV || iV(new Set(VV))
+         })).catch((VV => {
+           console.error("Failed to get favourite shader packs", VV), FV || iV(new Set)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L436-L721` → after: `L58-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L58-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L58-L68) · [Before (L436-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L436-L721)

```diff
-       }), []);
-       const Xm = null !== rk && void 0 !== rk ? rk : Wk ? null : Lk(Ck, Pk),
-         Um = Zm(Ck),
-         gm = null !== Um && void 0 !== Um ? Um : ak,
-         lm = {
-           checking: yk,
-           webGpuUsable: Ok,
-           changePending: (0, dk.b)(),
-           compiler: Ek,
-           t: pk
-         };
-       return (0, vk.jsxs)("div", {
-         className: "ShaderPackCategory SettingsMenuRightInner",
-         children: [(0, vk.jsx)("div", {
-           className: "ShaderPackIntro",
-           children: pk("shaderPack:intro")
- ... (270 more removed lines; see GitHub link above)
+       }), [VV, GV]), {
+         isFavourite: VV => null === FV ? null : FV.has(VV),
+         toggle: function(GV) {
+           if (null === FV || fV.current.has(GV)) return;
+           fV.current.add(GV);
+           const kV = !FV.has(GV);
+           KV(GV, kV), (kV ? lV.e.favouriteShaderPack(VV, GV) : lV.e.unfavouriteShaderPack(VV, GV)).catch((VV => {
+             console.error("Failed to change a favourite shader pack", VV), KV(GV, !kV)
+           })).finally((() => {
+             fV.current.delete(GV)
+           }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L726-L777` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L73) · [Before (L726-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L726-L777)

```diff
-   10393: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Mk
-     });
-     var Qk = Gk(68),
-       hk = Gk(7872),
-       ck = Gk(1424),
-       xk = Gk(7863),
-       Hk = Gk(1322);
-     const Jk = "\ue000",
-       dk = "\ue001",
-       Zk = new RegExp(`([${Jk}${dk}])`);
- 
-     function jk(kk) {
-       let {
-         href: mk,
- ... (36 more removed lines; see GitHub link above)
+   7957: (VV, GV, FV) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L783` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L78-L79) · [Before (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L783)

```diff
-       G: () => jk,
+       H: () => eV,
+       I: () => ZV,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L785-L786` → after: `L81-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L81-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L81-L84) · [Before (L785-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L785-L786)

```diff
-       O: () => Uk,
-       S: () => bk,
+       N: () => fV,
+       Q: () => rV,
+       T: () => IV,
+       U: () => KV,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L789` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L87) · [Before (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L789)

```diff
-       _: () => Kk,
+       Z: () => oV,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L791-L792` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L89) · [Before (L791-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L791-L792)

```diff
-       db: () => Hk,
-       eb: () => Ek,
+       e: () => wV,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L794-L799` → after: `L91-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L91-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L91-L94) · [Before (L794-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L794-L799)

```diff
-       h: () => Ik,
-       hb: () => Yk,
-       i: () => gk,
-       ib: () => qk,
-       jb: () => Sk,
-       l: () => nk,
+       j: () => gV,
+       k: () => LV,
+       n: () => MV,
+       o: () => DV,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L802-L804` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L98-L100) · [Before (L802-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L802-L804)

```diff
-       u: () => ek,
-       w: () => ak,
-       x: () => tk
+       v: () => RV,
+       y: () => YV,
+       z: () => aV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L806-L808` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L102-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L102-L104) · [Before (L806-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L806-L808)

```diff
-     var Qk = Gk(7872),
-       hk = Gk(730),
-       ck = Gk(6992);
+     var kV = FV(7961),
+       iV = FV(453),
+       lV = FV(7061);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L810` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L106) · [Before (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L810)

```diff
-       Hk = `${xk}/publish`,
+       KV = `${fV}/publish`,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L814` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L110) · [Before (L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L814)

```diff
-       return `${xk}/${encodeURIComponent(kk)}`
+       return `${fV}/${encodeURIComponent(VV)}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L877` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L173) · [Before (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L877)

```diff
-         Hk = (null !== (mk = kk.get(Pk)) && void 0 !== mk ? mk : Tk).split(","),
+         KV = (null !== (GV = VV.get(qV)) && void 0 !== GV ? GV : pV).split(","),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L880-L883` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L176-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L176-L179) · [Before (L880-L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L880-L883)

```diff
-         section: "favourites" === xk || "mine" === xk ? xk : "explore",
-         sort: null !== (Gk = Qk.H.find((mk => mk === kk.get(Rk)))) && void 0 !== Gk ? Gk : Ik,
-         withFeatures: Xk.filter((kk => Hk.includes(kk) && !Hk.includes(`-${kk}`))),
-         withoutFeatures: Xk.filter((kk => Hk.includes(`-${kk}`))),
+         section: "favourites" === fV || "mine" === fV ? fV : "explore",
+         sort: null !== (FV = kV.H.find((GV => GV === VV.get(tV)))) && void 0 !== FV ? FV : cV,
+         withFeatures: RV.filter((VV => KV.includes(VV) && !KV.includes(`-${VV}`))),
+         withoutFeatures: RV.filter((VV => KV.includes(`-${VV}`))),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L885` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L181) · [Before (L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L885)

```diff
-         pageNumber: (0, ck.c)(kk.get(ck.b)),
+         pageNumber: (0, lV.e)(VV.get(lV.d)),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L893` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L189) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L893)

```diff
-       (0, ck.f)(kk, Ck, "explore" === mk.section ? null : mk.section), (0, ck.f)(kk, Rk, mk.sort === Ik ? null : mk.sort), (0, ck.f)(kk, Pk, Qk === Tk ? null : Qk), (0, ck.f)(kk, Lk, mk.searchQuery), (0, ck.f)(kk, ik, null !== (Gk = pk(mk.banned)) && void 0 !== Gk ? Gk : null), ( … [truncated]
+       (0, lV.h)(VV, OV, "explore" === GV.section ? null : GV.section), (0, lV.h)(VV, tV, GV.sort === cV ? null : GV.sort), (0, lV.h)(VV, qV, kV === pV ? null : kV), (0, lV.h)(VV, AV, GV.searchQuery), (0, lV.h)(VV, TV, null !== (FV = wV(GV.banned)) && void 0 !== FV ? FV : null), ( … [truncated]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L906` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L202) · [Before (L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L906)

```diff
-       }), `${xk}?${mk.toString()}`
+       }), `${fV}?${GV.toString()}`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L920` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L216) · [Before (L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L920)

```diff
-         return "with" === Gk ? [mk] : "without" === Gk ? [`-${mk}`] : []
+         return "with" === FV ? [GV] : "without" === FV ? [`-${GV}`] : []
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L957` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L253) · [Before (L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L957)

```diff
-         detail: (0, Qk.o)(xk.error) ? null : xk.error
+         detail: (0, kV.q)(fV.error) ? null : fV.error
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L983-L1008` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L279) · [Before (L983-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L983-L1008)

```diff
-       return kk instanceof hk.b && kk.errorMessageForUser ? kk.errorMessageForUser : mk(Gk)
-     }
-   },
-   10371: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => xk,
-       shaderPackTextures: () => Hk
-     });
-     var Qk = Gk(8058);
-     let hk = null,
-       ck = null;
- 
-     function xk() {
-       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: mk,
- ... (10 more removed lines; see GitHub link above)
+       return VV instanceof iV.e && VV.errorMessageForUser ? VV.errorMessageForUser : GV(FV)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1011` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L282) · [Before (L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1011)

```diff
-   10378: (kk, mk, Gk) => {
+   10336: (VV, GV, FV) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1013-L1015` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L284) · [Before (L1013-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1013-L1015)

```diff
-       c: () => Zk,
-       g: () => nk,
-       i: () => jk
+       c: () => lV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1017-L1023` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L286-L287) · [Before (L1017-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1017-L1023)

```diff
-     var Qk = Gk(5878),
-       hk = Gk(10381),
-       ck = Gk(10383),
-       xk = Gk(10371),
-       Hk = Gk(787);
-     const Jk = 100,
-       dk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var kV = FV(76),
+       iV = FV(36);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1025` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L289) · [Before (L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1025)

```diff
-     function Zk(kk) {
+     function lV(VV, GV) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1027-L1116` → after: `L291-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L291-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L291-L294) · [Before (L1027-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1027-L1116)

```diff
-       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
-         Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
-       return Qk ? {
-         forWarnings: Qk,
-         errors: Gk,
-         warnings: []
-       } : {
-         forWarnings: Qk,
-         errors: kk.errors,
-         warnings: Gk
-       }
-     }
- 
-     function jk(kk, mk, Gk) {
-       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
-       return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
- ... (74 more removed lines; see GitHub link above)
+       const [lV, fV] = (0, kV.useState)(null !== (FV = iV.j.getItem(VV)) && void 0 !== FV ? FV : GV);
+       return [lV, GV => {
+         iV.j.setItem(VV, GV), fV(GV)
+       }]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1119` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L297) · [Before (L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1119)

```diff
-   7872: (kk, mk, Gk) => {
+   7961: (VV, GV, FV) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1129` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L307-L308) · [Before (L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1129)

```diff
-       X: () => Ck,
+       U: () => OV,
+       V: () => XV,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1133-L1134` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L311) · [Before (L1133-L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1133-L1134)

```diff
-       f: () => gk,
-       h: () => Uk,
+       i: () => gV,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1136` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L313-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L313-L314) · [Before (L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1136)

```diff
-       o: () => qk,
+       n: () => LV,
+       q: () => oV,
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1138-L1139` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L316-L317) · [Before (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1138-L1139)

```diff
-       s: () => Pk,
-       w: () => Jk
+       v: () => qV,
+       y: () => yV
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1187` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L365) · [Before (L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1187)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1198` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L376) · [Before (L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1198)

```diff
-       return `shaderPacks/${kk}/${mk}.json`
+       return `shaderPacks/${VV}/${GV}.json`
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1202` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L380) · [Before (L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1202)

```diff
-       return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
+       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1206` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L384) · [Before (L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/137.js#L1206)

```diff
-       return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
+       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [138];
+ export const ids = [138, 202];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L4-L7)

```diff
-   43920: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => nk,
-       installListedShaderPack: () => Mk
+   44575: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       ShaderPackCategory: () => dG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9-L27` → after: `L8-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L8-L68) · [Before (L9-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L9-L27)

```diff
-     var Qk = Gk(7872),
-       hk = Gk(8058),
-       ck = Gk(1439),
-       xk = Gk(10349),
-       Hk = Gk(8050),
-       Jk = Gk(5865),
-       dk = Gk(5869),
-       Zk = Gk(10383),
-       jk = Gk(10378);
-     async function Mk(kk) {
-       const mk = await (0, xk.loadPageShaderPackCompiler)();
-       if (null === mk) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const Gk = await nk(kk, mk);
- ... (3 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(116),
+       KV = FV(10375),
+       yV = FV(1035),
+       IV = FV(5846),
+       dV = FV(10411),
+       XV = FV(10405),
+       MV = FV(10419),
+       LV = FV(10409),
+       jV = FV(5822),
+       RV = FV(5860),
+       eV = FV(7957),
+       gV = FV(10423),
+       YV = FV(10440),
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L30-L31` → after: `L109-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L109-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L109-L132) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L30-L31)

```diff
-     async function nk(kk, mk) {
-       const Gk = await async function(kk) {
+     var DV = FV(10369),
+       CV = FV(2054),
+       UV = FV(2043),
+       JV = FV(21),
+       EV = FV(2645),
+       uV = FV(2208),
+       rV = FV(1422),
+       ZV = FV(1428),
+       WV = FV(130),
+       vV = FV(10231);
+ 
+     function SV() {
+       const {
+         gameState: VV
+       } = (0, JV.l)(["gameState"]);
+       return "landingPage" === VV || "studio" === VV ? "inPlace" : fV.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L33-L35` → after: `L134-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L134-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L134-L402) · [Before (L33-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L33-L35)

```diff
-           packId: mk,
-           sourceHash: Gk
-         } = kk;
+           returnPath: FV = `${VV}${GV}`,
+           leavesGame: kV = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         (0, eV.D)(FV, !kV && (0, ZV.n)(rV.f.stack())), (0, uV.g)()
+       }
+     }
+ 
+     function HV(VV) {
+       const GV = PV(),
+         FV = (0, UV.useNavigatePreserveSearch)(),
+         iV = (0, kV.useRef)(!1);
+       return kV => {
+         if ("newTab" !== VV) return "inPlace" === VV ? (GV(), void FV(kV)) : void(iV.current || (iV.current = !0, async function() {
+           const VV = "shaderPackListing:leaveGameToBrowse";
+           return EV.gameBridge.latest("connectedGame").replay ? (0, vV.e)(VV) : (0, vV.i)(VV)
+         }().then((VV => {
+ ... (253 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L37-L44` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L404) · [Before (L37-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L37-L44)

```diff
-           const kk = await fetch(`${ck.clientSideServerUrls.s3Url}/${(0,Qk.X)(mk,Gk)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!kk.ok) return console.error(`Failed to download shader pack ${mk} (${kk.status})`), null;
-           const hk = await kk.json();
-           return "object" !== typeof hk || null === hk ? (console.error(`Shader pack ${mk}'s source isn't an object`), null) : hk
+           await GV()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L46` → after: `L406-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L406-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L406-L408) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L46)

```diff
-           return console.error(`Failed to download shader pack ${mk}`, hk), null
+           console.error("Failed to change the shader pack", FV), dG(wV("shaderPack:unexpectedError"))
+         } finally {
+           xV(!1), hV(null)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L48-L55` → after: `L410-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L410-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L410-L576) · [Before (L48-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L48-L55)

```diff
-       }(kk);
-       if (null === Gk) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: xk,
-         keepCircleShadows: Jk
+       }(0, kV.useEffect)((() => {
+         let VV = !1;
+         return async function() {
+           const GV = (0, fV.hasUsableWebGpuAdapter)(),
+             [FV, kV] = await Promise.all([(0, MV.i)(), (0, dV.loadOwnShaderPack)()]);
+           if (VV) return;
+           tV(FV), UV(kV), NV(!0), xV(!1);
+           const iV = null !== FV ? (0, KV.loadPageShaderPackCompiler)() : null,
+             lV = await GV;
+           if (VV) return;
+           rV(lV), lV || (0, fG.e)().then((GV => {
+             VV || vV(GV)
+           }));
+           const yV = await iV;
+           if (VV) return;
+           if (EV(yV), null === FV || null === yV) return;
+ ... (151 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L57-L74` → after: `L578-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L578-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L578-L670) · [Before (L57-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L57-L74)

```diff
-       if (!(0, Hk.i)(xk)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const dk = (0, hk.v)(Gk.files);
-       if ("string" === typeof dk) return console.error(`A listed shader pack breaks the pack rules: ${dk}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const Mk = await (0, jk.i)(mk, dk);
-       if (!1 === (null === Mk || void 0 === Mk ? void 0 : Mk.ok)) return {
-         kind: "failed",
-         reason: "errors"
-       };
-       const nk = {
-         manifest: (0, Qk.r)(kk, {
- ... (2 more removed lines; see GitHub link above)
+       return (0, lV.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [GV.map(((VV, GV) => {
+           const FV = (0, iV.d)(VV),
+             KV = function(VV, GV) {
+               const FV = (0, iV.c)(null !== VV && void 0 !== VV ? VV : []);
+               if (0 === FV.length) return null;
+               return FV.map((VV => VV.map((VV => GV(fV[VV]))).join(", "))).join("; ")
+             }(VV.variants, kV);
+           return (0, lV.jsxs)("li", {
+             children: [FV && (0, lV.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: FV
+             }), VV.message, KV && (0, lV.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: kV("shaderPack:onlyIn", {
+ ... (77 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L76` → after: `L672-L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L672-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L672-L843) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L76)

```diff
-         files: dk
+         children: [(0, jV.jsx)("input", {
+           ...MV({
+             webkitdirectory: "true"
+           })
+         }), (0, jV.jsxs)("div", {
+           className: "ShaderPackDropZoneBody",
+           children: [GV && (0, jV.jsx)(KV.c, {}), !GV && (0, jV.jsxs)(jV.Fragment, {
+             children: [(0, jV.jsx)("div", {
+               className: "ShaderPackDropZoneIcon",
+               children: (0, jV.jsx)(yV.e, {
+                 name: "up-from-bracket"
+               })
+             }), (0, jV.jsx)("div", {
+               className: "ShaderPackDropZoneInstructions",
+               children: dV((0, LV.c)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             }), (0, jV.jsx)(LV.b, {
+ ... (156 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L79-L82` → after: `L880-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L880-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L880-L968) · [Before (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L79-L82)

```diff
-         kind: "loaded",
-         stored: (0, Zk.toStoredShaderPack)(nk, Mk, {
-           packId: kk.packId,
-           sourceHash: kk.sourceHash
+         section: "favourites" === fV || "mine" === fV ? fV : "explore",
+         sort: null !== (FV = kV.H.find((GV => GV === VV.get(tV)))) && void 0 !== FV ? FV : cV,
+         withFeatures: RV.filter((VV => KV.includes(VV) && !KV.includes(`-${VV}`))),
+         withoutFeatures: RV.filter((VV => KV.includes(`-${VV}`))),
+         searchQuery: (null === (iV = VV.get(AV)) || void 0 === iV ? void 0 : iV.slice(0, kV.T)) || null,
+         pageNumber: (0, lV.e)(VV.get(lV.d)),
+         banned: "only" === yV ? "with" : "include" === yV ? null : "without"
+       }
+     }
+ 
+     function BV(VV, GV) {
+       var FV;
+       const kV = UV(GV);
+       (0, lV.h)(VV, OV, "explore" === GV.section ? null : GV.section), (0, lV.h)(VV, tV, GV.sort === cV ? null : GV.sort), (0, lV.h)(VV, qV, kV === pV ? null : kV), (0, lV.h)(VV, AV, GV.searchQuery), (0, lV.h)(VV, TV, null !== (FV = wV(GV.banned)) && void 0 !== FV ? FV : null), ( … [truncated]
+     }
+ 
+ ... (73 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L87` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L986) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L87)

```diff
-   54542: (kk, mk, Gk) => {
+   10393: (VV, GV, FV) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L89` → after: `L988-L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L988-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L988-L989) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L89)

```diff
-       followListingUpdates: () => ek
+       e: () => fV,
+       shaderPackTextures: () => KV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L91-L182` → after: `L991-L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L991-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L991-L1008) · [Before (L91-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L91-L182)

```diff
-     var Qk = Gk(151),
-       hk = Gk(19),
-       ck = Gk(1958),
-       xk = Gk(1362),
-       Hk = Gk(10349),
-       Jk = Gk(8050),
-       dk = Gk(5865),
-       Zk = Gk(43920),
-       jk = Gk(10383),
-       Mk = Gk(10389);
-     const nk = ["apiVersion", "invalid", "errors"];
-     async function ek(kk, mk) {
-       const Gk = await xk.userContextManager.getCurrentUserContext(),
-         ek = await ck.b.getShaderPackVersions(Gk, [mk.packId]),
-         Xk = function(kk, mk, Gk) {
-           var Qk;
- ... (76 more removed lines; see GitHub link above)
+     var kV = FV(8124);
+     let iV = null,
+       lV = null;
+ 
+     function fV() {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: GV,
+           textureNameToIndex: FV,
+           textureAnimationData: lV
+         } = VV;
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
+       })), lV
+     }
+ 
+     function KV() {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L185` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1011) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L185)

```diff
-   10378: (kk, mk, Gk) => {
+   10405: (VV, GV, FV) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L187-L189` → after: `L1013-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1013-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1013-L1015) · [Before (L187-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L187-L189)

```diff
-       c: () => Zk,
-       g: () => nk,
-       i: () => jk
+       b: () => dV,
+       e: () => LV,
+       h: () => XV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L191-L195` → after: `L1017-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1017-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1017-L1021) · [Before (L191-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L191-L195)

```diff
-     var Qk = Gk(5878),
-       hk = Gk(10381),
-       ck = Gk(10383),
-       xk = Gk(10371),
-       Hk = Gk(787);
+     var kV = FV(5868),
+       iV = FV(10409),
+       lV = FV(10411),
+       fV = FV(10393),
+       KV = FV(817);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L201` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1027) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L201)

```diff
-       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
+       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L215-L216` → after: `L1041-L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1041-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1041-L1042) · [Before (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L215-L216)

```diff
-       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
-       return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
+       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
+       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L222` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1048) · [Before (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L222)

```diff
-         return (0, Hk.c)(kk, "validate the shader pack")
+         return (0, KV.b)(VV, "validate the shader pack")
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L225` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1051) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L225)

```diff
-       if (void 0 !== Gk && (0, Qk.o)(Gk)) return ek(kk, [], mk);
+       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L258` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1084) · [Before (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L258)

```diff
-         return Jk ? null : ek(kk, kk.lN(Gk.flat()), mk)
+         return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L267` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1093) · [Before (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L267)

```diff
-       let Jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mk.JN((0, ck.storedShaderPackFiles)(kk), (0, xk.shaderPackTextures)());
+       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L269` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1095) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L269)

```diff
-       const dk = await Mk(mk, Jk(), (0, hk.shippedPresetOf)(kk), (0, Hk.v)());
+       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L274` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1100) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L274)

```diff
-           validation: Zk ? dk : {
+           validation: dV ? IV : {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L293` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1119) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L293)

```diff
-   7872: (kk, mk, Gk) => {
+   7961: (VV, GV, FV) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L303` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1129-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1129-L1130) · [Before (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L303)

```diff
-       X: () => Ck,
+       U: () => OV,
+       V: () => XV,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L307-L308` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1133) · [Before (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L307-L308)

```diff
-       f: () => gk,
-       h: () => Uk,
+       i: () => gV,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L310` → after: `L1135-L1136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1135-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1135-L1136) · [Before (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L310)

```diff
-       o: () => qk,
+       n: () => LV,
+       q: () => oV,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L312-L313` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1138-L1139) · [Before (L312-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L312-L313)

```diff
-       s: () => Pk,
-       w: () => Jk
+       v: () => qV,
+       y: () => yV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L361` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1187) · [Before (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L361)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L372` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1198) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L372)

```diff
-       return `shaderPacks/${kk}/${mk}.json`
+       return `shaderPacks/${VV}/${GV}.json`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L376` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1202) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L376)

```diff
-       return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
+       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L380` → after: `L1206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR1206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L1206) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/138.js#L380)

```diff
-       return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
+       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L4)

```diff
-   54538: (kk, mk, Gk) => {
+   43874: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L6)

```diff
-       startHarnessShaderPack: () => jk
+       d: () => LV,
+       installListedShaderPack: () => MV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L8-L15` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L9-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L9-L29) · [Before (L8-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L8-L15)

```diff
-     var Qk = Gk(7872),
-       hk = Gk(8058),
-       ck = Gk(5892),
-       xk = Gk(10349),
-       Hk = Gk(8050),
-       Jk = Gk(42072),
-       dk = Gk(10371),
-       Zk = Gk(10378);
+     var kV = FV(7961),
+       iV = FV(8124),
+       lV = FV(1572),
+       fV = FV(10375),
+       KV = FV(8120),
+       yV = FV(5846),
+       IV = FV(5860),
+       dV = FV(10411),
+       XV = FV(10405);
+     async function MV(VV) {
+       const GV = await (0, fV.loadPageShaderPackCompiler)();
+       if (null === GV) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const FV = await LV(VV, GV);
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L18-L63` → after: `L54-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L54-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L54-L179) · [Before (L18-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L18-L63)

```diff
-         stored: Gk,
-         info: jk
-       } = await async function(kk, mk) {
-         const Gk = await async function(kk) {
-           const mk = await fetch(kk);
-           if (!mk.ok) throw new Error(`Couldn't fetch the shader pack at ${kk}: HTTP ${mk.status}`);
-           const Gk = await mk.json();
-           if (!(0, Qk.l)(Gk)) throw new Error(`The shader pack at ${kk} isn't a shader pack listing source`);
-           return Gk
-         }(kk);
-         if (!(0, Hk.i)(Gk.apiVersion)) throw new Error(`The pack is for shader pack API version ${Gk.apiVersion}; this build runs version ${Hk.c}`);
-         const Jk = {
-             manifest: {
-               apiVersion: Gk.apiVersion,
-               name: Gk.name,
-               author: Gk.author,
- ... (30 more removed lines; see GitHub link above)
+         apiVersion: fV,
+         keepCircleShadows: yV
+       } = FV;
+       if (!(0, KV.h)(fV)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const IV = (0, iV.u)(FV.files);
+       if ("string" === typeof IV) return console.error(`A listed shader pack breaks the pack rules: ${IV}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const MV = await (0, XV.h)(GV, IV);
+       if (!1 === (null === MV || void 0 === MV ? void 0 : MV.ok)) return {
+         kind: "failed",
+         reason: "errors"
+ ... (110 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L65-L87` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L181-L182) · [Before (L65-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L65-L87)

```diff
-         return {
-           stored: {
-             ...Jk,
-             validation: ek
-           },
-           info: jk
-         }
-       }(kk, mk), [Mk] = jk.errors;
-       if (Mk) {
-         const kk = null === Mk.file ? "" : `${Mk.file}:${Mk.line}: `,
-           mk = jk.errors.length > 1 ? ` (${jk.errors.length-1} more)` : "";
-         return {
-           info: jk,
-           problem: `The shader pack doesn't compile: ${kk}${Mk.message}${mk}`
-         }
-       }
- ... (7 more removed lines; see GitHub link above)
+       }(VV, GV, RV, gV);
+       return void 0 === YV || (await (0, XV.replaceShaderPack)(VV, YV, gV) ? (null !== YV && YV.files === VV.files || (0, IV.f)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, MV.i)( … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L90` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L185) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L90)

```diff
-   10378: (kk, mk, Gk) => {
+   10405: (VV, GV, FV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L92-L94` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L187-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L187-L189) · [Before (L92-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L92-L94)

```diff
-       c: () => Zk,
-       g: () => nk,
-       i: () => jk
+       b: () => dV,
+       e: () => LV,
+       h: () => XV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L96-L100` → after: `L191-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L191-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L191-L195) · [Before (L96-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L96-L100)

```diff
-     var Qk = Gk(5878),
-       hk = Gk(10381),
-       ck = Gk(10383),
-       xk = Gk(10371),
-       Hk = Gk(787);
+     var kV = FV(5868),
+       iV = FV(10409),
+       lV = FV(10411),
+       fV = FV(10393),
+       KV = FV(817);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L106` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L201) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L106)

```diff
-       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
+       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L120-L121` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L215-L216) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L120-L121)

```diff
-       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
-       return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
+       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
+       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L127` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L222) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L127)

```diff
-         return (0, Hk.c)(kk, "validate the shader pack")
+         return (0, KV.b)(VV, "validate the shader pack")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L130` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L225) · [Before (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L130)

```diff
-       if (void 0 !== Gk && (0, Qk.o)(Gk)) return ek(kk, [], mk);
+       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L163` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L258) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L163)

```diff
-         return Jk ? null : ek(kk, kk.lN(Gk.flat()), mk)
+         return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L172` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L267) · [Before (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L172)

```diff
-       let Jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mk.JN((0, ck.storedShaderPackFiles)(kk), (0, xk.shaderPackTextures)());
+       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L174` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L269) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L174)

```diff
-       const dk = await Mk(mk, Jk(), (0, hk.shippedPresetOf)(kk), (0, Hk.v)());
+       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L179` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L274) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L179)

```diff
-           validation: Zk ? dk : {
+           validation: dV ? IV : {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L198` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L293) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L198)

```diff
-   7872: (kk, mk, Gk) => {
+   7961: (VV, GV, FV) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L208` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L303-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L303-L304) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L208)

```diff
-       X: () => Ck,
+       U: () => OV,
+       V: () => XV,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L212-L213` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L307) · [Before (L212-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L212-L213)

```diff
-       f: () => gk,
-       h: () => Uk,
+       i: () => gV,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L215` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L309-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L309-L310) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L215)

```diff
-       o: () => qk,
+       n: () => LV,
+       q: () => oV,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L217-L218` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L312-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L312-L313) · [Before (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L217-L218)

```diff
-       s: () => Pk,
-       w: () => Jk
+       v: () => qV,
+       y: () => yV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L266` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L361) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L266)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L277` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L372) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L277)

```diff
-       return `shaderPacks/${kk}/${mk}.json`
+       return `shaderPacks/${VV}/${GV}.json`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L281` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L376) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L281)

```diff
-       return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
+       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L285` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/139.js#L380) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/139.js#L285)

```diff
-       return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
+       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L4-L90) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/140.js#L4)

```diff
-   7884: (kk, mk, Gk) => {
+   54408: (VV, GV, FV) => {
+     FV.d(GV, {
+       startHarnessShaderPack: () => XV
+     });
+     var kV = FV(7961),
+       iV = FV(8124),
+       lV = FV(5888),
+       fV = FV(10375),
+       KV = FV(8120),
+       yV = FV(42096),
+       IV = FV(10393),
+       dV = FV(10405);
+     async function XV(VV, GV) {
+       const {
+         stored: FV,
+         info: XV
+ ... (71 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L8-L10` → after: `L94-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L94-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L94-L213) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/140.js#L8-L10)

```diff
-       h: () => Xk,
-       j: () => Zk,
-       k: () => gk,
+       h: () => XV
+     });
+     var kV = FV(5868),
+       iV = FV(10409),
+       lV = FV(10411),
+       fV = FV(10393),
+       KV = FV(817);
+     const yV = 100,
+       IV = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function dV(VV) {
+       var GV;
+       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
+         kV = VV.errors.length > 0 && 0 === VV.moreErrors && VV.errors.every((VV => null !== VV.file && IV.some((GV => VV.message.includes(GV))) && FV.some((GV => GV.file === VV.file && GV.line === VV.line))));
+       return kV ? {
+         forWarnings: kV,
+ ... (104 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L12` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L215) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/140.js#L12)

```diff
-       o: () => Uk,
+       q: () => oV,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L14` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L217-L218) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/140.js#L14)

```diff
-       v: () => Mk
+       v: () => qV,
+       y: () => yV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L16-L20` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L220) · [Before (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/140.js#L16-L20)

```diff
-     var Qk = Gk(68),
-       hk = Gk(7888),
-       ck = Gk(1958),
-       xk = Gk(4786),
-       Hk = Gk(1355);
+     const kV = ["forest", "desert", "water", "night", "cave"];
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L22` → after: `L222-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L222-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L222-L233) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/140.js#L22)

```diff
-         kind: "loading"
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L24-L79` → after: `L235-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L235-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L235-L269) · [Before (L24-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/140.js#L24-L79)

```diff
-       dk = "own";
-     const Zk = new class {
-       constructor() {
-         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
-       }
-       getState() {
-         return this.states
-       }
-       subscribe(kk) {
-         return this.listeners.add(kk), () => {
-           this.listeners.delete(kk)
-         }
-       }
-       load(kk, mk, Gk) {
-         kk !== this.userContext && (this.userContext = kk, this.states = new Map, this.fetching.clear(), this.generations.clear());
-         const Qk = this.states.get(mk);
- ... (40 more removed lines; see GitHub link above)
+       lV = ["popular", "updated", "newest"],
+       fV = 3,
+       KV = 32,
+       yV = 300;
+ 
+     function IV(VV, GV) {
+       return VV.slice(0, GV).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const dV = 64,
+       XV = 512,
+       MV = 18e5;
+ 
+     function LV(VV) {
+       const GV = VV,
+         FV = null === GV || void 0 === GV ? void 0 : GV.files;
+       return "number" === typeof(null === GV || void 0 === GV ? void 0 : GV.apiVersion) && "string" === typeof GV.name && (null === GV.author || "string" === typeof GV.author) && (void 0 === GV.keepCircleShadows || "boolean" === typeof GV.keepCircleShadows) && "object" === typeof … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L83-L92` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L273) · [Before (L83-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/140.js#L83-L92)

```diff
-       let {
-         refresh: Gk = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: hk,
-         isUserContextUpdating: ck
-       } = (0, Hk.b)(), jk = null !== kk && void 0 !== kk ? kk : dk, Mk = (0, xk.e)(Zk);
-       return (0, Qk.useEffect)((() => {
-         ck || Zk.load(hk, jk, Gk)
-       }), [hk, ck, jk, Gk]), null !== (mk = Mk.get(jk)) && void 0 !== mk ? mk : Jk
+       return VV === YV || null !== (GV = null === VV || void 0 === VV ? void 0 : VV.startsWith(wV)) && void 0 !== GV && GV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L96-L327` → after: `L277-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L277-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/140.js#L277-L286) · [Before (L96-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/140.js#L96-L327)

```diff
-       const Gk = jk();
-       return mk || !kk ? mk : "loaded" === Gk.kind ? null !== Gk.status.tab : null
-     }
-     const nk = hk.e ? {
-       icon: "file-lines",
-       labelKey: "creatorMonetise:accept",
-       lineKey: "creatorMonetise:acceptLine"
-     } : {
-       icon: "sparkle",
-       labelKey: "creatorMonetise:enableButton",
-       lineKey: "creatorMonetise:enableLine"
-     };
-     const ek = new class {
-         constructor() {
-           this.prefetched = null
-         }
- ... (216 more removed lines; see GitHub link above)
+       return `shaderPacks/${VV}/${GV}.json`
+     }
+ 
+     function tV(VV, GV, FV, kV) {
+       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
+     }
+ 
+     function qV(VV, GV, FV, kV) {
+       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/141.js#L4)

```diff
-   7909: (kk, mk, Gk) => {
+   7969: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L6` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L6-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L6-L14) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/141.js#L6)

```diff
-       d: () => Mk
+       b: () => YV,
+       d: () => jV,
+       f: () => RV,
+       h: () => dV,
+       l: () => gV,
+       o: () => LV,
+       r: () => eV,
+       v: () => XV,
+       y: () => MV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L8-L16` → after: `L16-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L16-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L16-L79) · [Before (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/141.js#L8-L16)

```diff
-     var Qk = Gk(1291),
-       hk = Gk.n(Qk),
-       ck = Gk(1807),
-       xk = Gk(1922),
-       Hk = Gk(5240),
-       Jk = Gk(822),
-       dk = Gk(5189),
-       Zk = Gk(6507),
-       jk = Gk(1322);
+     var kV = FV(76),
+       iV = FV(7972),
+       lV = FV(2019),
+       fV = FV(4854),
+       KV = FV(1472);
+     const yV = {
+         kind: "loading"
+       },
+       IV = "own";
+     const dV = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
+       }
+       getState() {
+         return this.states
+       }
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L20-L43` → after: `L84-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L84-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L84-L162) · [Before (L20-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/141.js#L20-L43)

```diff
-         game: mk
-       } = kk;
-       const Gk = (0, Jk.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         Qk = (0, dk.c)(mk, Gk),
-         Mk = (0, Hk.e)(Qk),
-         nk = void 0 !== Mk.blurhash;
-       return (0, jk.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
-           loaderType: "Secondary"
-         }), !Mk.failed && (null !== Mk.src || nk) && (0, jk.jsx)("div", {
-           className: hk()("SchematicImage", Zk.f, {
-             SchematicImageFadeIn: Mk.fadeIn && !nk
-           }),
-           style: (0, Zk.d)(Mk),
-           children: (0, jk.jsx)(Zk.b, {
- ... (8 more removed lines; see GitHub link above)
+         refresh: FV = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: iV,
+         isUserContextUpdating: lV
+       } = (0, KV.e)(), XV = null !== VV && void 0 !== VV ? VV : IV, MV = (0, fV.d)(dV);
+       return (0, kV.useEffect)((() => {
+         lV || dV.load(iV, XV, FV)
+       }), [iV, lV, XV, FV]), null !== (GV = MV.get(XV)) && void 0 !== GV ? GV : yV
+     }
+ 
+     function MV(VV, GV) {
+       const FV = XV();
+       return GV || !VV ? GV : "loaded" === FV.kind ? null !== FV.status.tab : null
+     }
+     const LV = iV.e ? {
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L47` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L166) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/141.js#L47)

```diff
-   7895: (kk, mk, Gk) => {
+   7967: (VV, GV, FV) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L51-L53` → after: `L170-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L170-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L170-L209) · [Before (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/141.js#L51-L53)

```diff
-     Gk(7901);
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(2054),
+       iV = FV(76),
+       lV = FV(1565),
+       fV = FV(1472),
+       KV = FV(1463),
+       yV = FV(2910),
+       IV = FV(2043),
+       dV = FV(1988),
+       XV = FV(1455),
+       MV = FV(1422),
+       LV = FV(1979),
+       jV = FV(5393),
+       RV = FV(2069),
+       eV = FV(1897),
+       gV = FV(1444);
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L55-L72` → after: `L211-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L211-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L211-L252) · [Before (L55-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/141.js#L55-L72)

```diff
-       xk = Gk(439),
-       Hk = Gk(1266),
-       Jk = Gk(434),
-       dk = Gk(1424),
-       Zk = Gk(1355),
-       jk = Gk(1958),
-       Mk = Gk(7909),
-       nk = Gk(1913),
-       ek = Gk(7918),
-       Xk = Gk(1922),
-       Uk = Gk(1976),
-       gk = Gk(3064),
-       lk = Gk(1807),
-       pk = Gk(1263),
-       qk = Gk(4475),
-       Ck = Gk(7921),
- ... (2 more removed lines; see GitHub link above)
+       OV = FV(7969);
+ 
+     function tV(VV) {
+       var GV;
+       let {
+         active: FV,
+         isPortrait: kV
+       } = VV;
+       const {
+         t: iV
+       } = (0, lV.D)(), fV = (0, OV.v)(), KV = "loaded" === fV.kind ? fV.status : null, yV = null !== (GV = null === KV || void 0 === KV ? void 0 : KV.tab) && void 0 !== GV ? GV : null;
+       if (null === yV && !0 !== (null === KV || void 0 === KV ? void 0 : KV.viewerIsDeveloper)) return null;
+       const IV = "monetiseOnboarding" === yV;
+       return (0, gV.jsxs)(YV, {
+         tab: "monetise",
+         icon: "sparkle",
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L77-L114` → after: `L257-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L257-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L257-L306) · [Before (L77-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/141.js#L77-L114)

```diff
-       } = (0, dk.F)(), mk = (0, Uk.useNavigatePreserveSearch)(), Gk = (0, qk.q)(), hk = (0, Qk.useMemo)((() => [...pk.d].sort(((mk, Qk) => {
-         var hk, ck;
-         const xk = (null !== (hk = (0, qk.c)(Qk, Gk)) && void 0 !== hk ? hk : 0) - (null !== (ck = (0, qk.c)(mk, Gk)) && void 0 !== ck ? ck : 0);
-         return 0 !== xk ? xk : (0, Rk.n)(mk, kk).localeCompare((0, Rk.n)(Qk, kk))
-       }))), [Gk, kk]);
-       return (0, Pk.jsxs)(Pk.Fragment, {
-         children: [(0, Pk.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, Pk.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: kk("studio:firstPartyGames")
-           })
-         }), (0, Pk.jsx)(ek.c, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
- ... (22 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), GV = (0, IV.useNavigatePreserveSearch)(), FV = (0, kV.o)(), {
+         isUserContextUpdating: eV
+       } = (0, fV.e)(), wV = (0, yV.h)("studio"), oV = (0, KV.y)(), OV = (AV = FV.pathname).startsWith(RV.t) ? null : AV.startsWith(RV.u.docs) ? "docs" : AV.startsWith(RV.u.leaderboard) ? "leaderboard" : AV.startsWith(RV.u.monetise) ? "monetise" : "myGames";
+       var AV;
+       const TV = function(VV) {
+         return VV.startsWith(RV.t) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: RV.u.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+         }
+       }(FV.pathname);
+       return (0, iV.useEffect)((() => {
+ ... (34 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L116-L117` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L308-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L308-L318) · [Before (L116-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/141.js#L116-L117)

```diff
-             })
-           }
+             })]
+           }), (0, gV.jsxs)("main", {
+             className: "StudioBottom",
+             children: [eV && (0, gV.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, gV.jsx)(dV.c, {})
+             }), !eV && (0, gV.jsx)("div", {
+               className: "StudioContent",
+               children: (0, gV.jsx)(kV.f, {})
+             })]
+           })]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L235` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L323) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/141.js#L235)

```diff
-   7921: (kk, mk, Gk) => {
+   7972: (VV, GV, FV) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L240-L333` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L327-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/141.js#L327-L328) · [Before (L240-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/141.js#L240-L333)

```diff
-     var Qk = Gk(434),
-       hk = Gk(1424),
-       ck = Gk(1770),
-       xk = Gk(2005),
-       Hk = Gk(1322);
- 
-     function Jk(kk) {
-       let {
-         ccu: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, hk.F)(), xk = Gk("studio:liveCcu", {
-         players: (0, Qk.x)(mk)
-       });
-       return (0, Hk.jsx)(ck.h, {
- ... (78 more removed lines; see GitHub link above)
+     const kV = !0
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L4)

```diff
-   7909: (kk, mk, Gk) => {
+   7988: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L8)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L10-L16) · [Before (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L10-L16)

```diff
-       ck = Gk(1807),
-       xk = Gk(1922),
-       Hk = Gk(5240),
-       Jk = Gk(822),
-       dk = Gk(5189),
-       Zk = Gk(6507),
-       jk = Gk(1322);
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L23-L24) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L23-L24)

```diff
-         Qk = (0, dk.c)(mk, Gk),
-         Mk = (0, Hk.e)(Qk),
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L28)

```diff
-         children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L31)

```diff
-           className: hk()("SchematicImage", Zk.f, {
+           className: iV()("SchematicImage", dV.h, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L34-L35) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L34-L35)

```diff
-           style: (0, Zk.d)(Mk),
-           children: (0, jk.jsx)(Zk.b, {
+           style: (0, dV.g)(MV),
+           children: (0, XV.jsx)(dV.d, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L40) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L40)

```diff
-           children: (0, jk.jsx)(ck.c, {
+           children: (0, XV.jsx)(lV.e, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L47)

```diff
-   9668: (kk, mk, Gk) => {
+   7979: (VV, GV, FV) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L51-L53) · [Before (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L51-L53)

```diff
-     Gk(7901);
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     FV(7981);
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L55-L145` → after: `L55-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L55-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L55-L72) · [Before (L55-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L55-L145)

```diff
-       xk = Gk(439),
-       Hk = Gk(9661),
-       Jk = Gk(1266),
-       dk = Gk(434),
-       Zk = Gk(1263),
-       jk = Gk(1424),
-       Mk = Gk(1958),
-       nk = Gk(6523),
-       ek = Gk(1355),
-       Xk = Gk(7909),
-       Uk = Gk(4925),
-       gk = Gk(4931),
-       lk = Gk(1913),
-       pk = Gk(6999),
-       qk = Gk(7918),
-       Ck = Gk(1922),
- ... (75 more removed lines; see GitHub link above)
+       fV = FV(481),
+       KV = FV(1387),
+       yV = FV(786),
+       IV = FV(1565),
+       dV = FV(1472),
+       XV = FV(2019),
+       MV = FV(7988),
+       LV = FV(1979),
+       jV = FV(7990),
+       RV = FV(1988),
+       eV = FV(2043),
+       gV = FV(3101),
+       YV = FV(1897),
+       wV = FV(1378),
+       oV = FV(4512),
+       OV = FV(7996),
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L151-L257` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L77-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L77-L82) · [Before (L151-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L151-L257)

```diff
-       } = (0, jk.F)(), hk = (0, Rk.useNavigatePreserveSearch)(), {
-         userContext: ck,
-         isUserContextUpdating: Tk
-       } = (0, ek.b)(), Yk = (0, Lk.q)(), [tk, Bk] = (0, Pk.m)(), Nk = (Wk = tk.get(ak), uk.some((kk => kk.scope === Wk)) ? Wk : Ek);
-       var Wk;
-       const Vk = function(kk) {
-           return xk.fb.includes(kk) ? kk : null
-         }(tk.get(wk)),
-         zk = (0, Pk.c)(tk.get(Pk.b)),
-         [Ak, yk] = (0, Qk.useState)(null),
-         [Fk, fk] = (0, Qk.useState)(!1);
- 
-       function rk(kk) {
-         Bk((mk => {
-           (0, Pk.f)(mk, ak, kk.scope === Ek ? null : kk.scope), (0, Pk.f)(mk, wk, kk.category), (0, Pk.j)(mk, kk.page)
-         }))
- ... (91 more removed lines; see GitHub link above)
+       } = (0, IV.D)(), GV = (0, eV.useNavigatePreserveSearch)(), FV = (0, oV.i)(), iV = (0, kV.useMemo)((() => [...wV.c].sort(((GV, kV) => {
+         var iV, lV;
+         const fV = (null !== (iV = (0, oV.d)(kV, FV)) && void 0 !== iV ? iV : 0) - (null !== (lV = (0, oV.d)(GV, FV)) && void 0 !== lV ? lV : 0);
+         return 0 !== fV ? fV : (0, tV.n)(GV, VV).localeCompare((0, tV.n)(kV, VV))
+       }))), [FV, VV]);
+       return (0, qV.jsxs)(qV.Fragment, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L262-L359` → after: `L87-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L87-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L87-L104) · [Before (L262-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L262-L359)

```diff
-             children: Gk("studio:leaderboard")
-           })
-         }), (0, Sk.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!mm && (0, Sk.jsx)("div", {
-             children: Gk("studio:leaderboardBanner")
-           }), mm && (0, Sk.jsx)("div", {
-             children: Gk("studio:leaderboardDormantBanner")
-           }), (0, Sk.jsx)("div", {
-             children: Gk("studio:leaderboardMetricsBanner", {
-               days: xk.nb
-             })
-           })]
-         }), sk && (0, Sk.jsx)("div", {
-           className: "StudioLeaderboardScopes",
-           children: uk.map((kk => (0, Sk.jsx)(lk.ab, {
- ... (82 more removed lines; see GitHub link above)
+             children: VV("studio:firstPartyGames")
+           })
+         }), (0, qV.jsx)(jV.b, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: VV("general:game")
+           }, {
+             key: "ccu",
+             header: VV("studio:metricCcu")
+           }],
+           rows: iV,
+           getRowKey: VV => VV,
+           renderRow: kV => {
+             var iV;
+             return (0, qV.jsxs)("tr", {
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L361-L362` → after: `L106-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L106-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L106-L112) · [Before (L361-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L361-L362)

```diff
-               children: [(0, Sk.jsx)(Ok, {
-                 position: kk.position
+               children: [(0, qV.jsx)("td", {
+                 children: (0, qV.jsx)(OV.c, {
+                   thumbnail: (0, qV.jsx)(OV.b, {
+                     game: kV
+                   }),
+                   name: (0, tV.n)(kV, VV)
+                 })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L364-L384` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L114) · [Before (L364-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L364-L384)

```diff
-                 children: (0, Sk.jsx)(Ik.e, {
-                   thumbnail: kk.thumbnail,
-                   name: kk.name,
-                   ccu: mm ? null : kk.ccu
-                 })
-               }), (0, Sk.jsxs)("td", {
-                 className: "StudioLeaderboardOwner",
-                 children: [null === kk.owner && "-", null !== kk.owner && (0, Sk.jsx)(Uk.f, {
-                   playerSocialPreview: kk.owner,
-                   showLocation: !1
-                 })]
-               }), null === Vk && (0, Sk.jsx)("td", {
-                 children: (0, xk.xb)(kk.category)
-               }), sk && (0, Sk.jsx)(bk, {
-                 discoverability: kk.discoverability
-               }), (0, Sk.jsx)(Kk, {
- ... (5 more removed lines; see GitHub link above)
+                 children: (0, yV.I)(null !== (iV = (0, oV.d)(kV, FV)) && void 0 !== iV ? iV : 0)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L403` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L235) · [Before (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L403)

```diff
-   7921: (kk, mk, Gk) => {
+   7996: (VV, GV, FV) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L406` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L238) · [Before (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L406)

```diff
-       e: () => dk
+       c: () => IV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L408-L412` → after: `L240-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L240-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L240-L244) · [Before (L408-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L408-L412)

```diff
-     var Qk = Gk(434),
-       hk = Gk(1424),
-       ck = Gk(1770),
-       xk = Gk(2005),
-       Hk = Gk(1322);
+     var kV = FV(786),
+       iV = FV(1565),
+       lV = FV(1878),
+       fV = FV(2069),
+       KV = FV(1444);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L420-L421` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L252-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L252-L253) · [Before (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L420-L421)

```diff
-       } = (0, hk.F)(), xk = Gk("studio:liveCcu", {
-         players: (0, Qk.x)(mk)
+       } = (0, iV.D)(), fV = FV("studio:liveCcu", {
+         players: (0, kV.I)(GV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L423` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L255) · [Before (L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L423)

```diff
-       return (0, Hk.jsx)(ck.h, {
+       return (0, KV.jsx)(lV.i, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L430` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L262) · [Before (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L430)

```diff
-           children: (0, Qk.x)(mk)
+           children: (0, kV.I)(GV)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L461` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L293) · [Before (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L461)

```diff
-         src: (0, xk.k)(mk),
+         src: (0, fV.j)(GV),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L466` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L298) · [Before (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L466)

```diff
-   9672: (kk, mk, Gk) => {
+   7990: (VV, GV, FV) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L468-L470` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L300) · [Before (L468-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L468-L470)

```diff
-       d: () => jk,
-       f: () => Zk,
-       g: () => dk
+       b: () => KV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L472-L547` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L302-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L302-L303) · [Before (L472-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L472-L547)

```diff
-     var Qk = Gk(9661),
-       hk = Gk(434),
-       ck = Gk(1424),
-       xk = Gk(4204),
-       Hk = Gk(1770),
-       Jk = Gk(1322);
- 
-     function dk(kk) {
-       const mk = (0, Qk.b)(kk);
-       return 0 === mk ? (0, hk.x)(Math.round(kk)) : kk.toLocaleString(void 0, {
-         minimumFractionDigits: mk,
-         maximumFractionDigits: mk
-       })
-     }
-     const Zk = [{
-       id: "superGems",
- ... (60 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L549` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L305) · [Before (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L549)

```diff
-       xk = Gk(1322);
+       fV = FV(1444);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L577-L608` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/142.js#L333) · [Before (L577-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/142.js#L577-L608)

```diff
-   9661: (kk, mk, Gk) => {
-     function Qk(kk) {
-       return Math.round(10 * kk) >= 1e3 ? 0 : Math.round(100 * kk) < 100 ? 2 : 1
-     }
- 
-     function hk(kk) {
-       const {
-         earningsPerPlayer_total: mk,
-         earningsPerPlayer_superGems: Gk,
-         earningsPerPlayer_memberCores: Qk
-       } = kk;
-       return void 0 === mk || void 0 === Gk || void 0 === Qk ? null : {
-         total: mk,
-         superGems: Gk,
-         memberCores: Qk
-       }
- ... (16 more removed lines; see GitHub link above)
+   7981: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L95` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L4) · [Before (L4-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L4-L95)

```diff
-   42350: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Uk,
-       g: () => lk,
-       i: () => nk,
-       j: () => qk,
-       l: () => Mk,
-       o: () => pk,
-       q: () => gk
-     });
-     var Qk = Gk(39111),
-       hk = Gk(4287),
-       ck = Gk(4290),
-       xk = Gk(12767),
-       Hk = Gk(1905),
-       Jk = Gk(6615),
- ... (76 more removed lines; see GitHub link above)
+   7988: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L99` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L8) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L99)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L101-L107` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L10-L16) · [Before (L101-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L101-L107)

```diff
-       ck = Gk(1807),
-       xk = Gk(1922),
-       Hk = Gk(5240),
-       Jk = Gk(822),
-       dk = Gk(5189),
-       Zk = Gk(6507),
-       jk = Gk(1322);
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L114-L115` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L23-L24) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L114-L115)

```diff
-         Qk = (0, dk.c)(mk, Gk),
-         Mk = (0, Hk.e)(Qk),
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L119` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L28) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L119)

```diff
-         children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L122` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L31) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L122)

```diff
-           className: hk()("SchematicImage", Zk.f, {
+           className: iV()("SchematicImage", dV.h, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L125-L126` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L34-L35) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L125-L126)

```diff
-           style: (0, Zk.d)(Mk),
-           children: (0, jk.jsx)(Zk.b, {
+           style: (0, dV.g)(MV),
+           children: (0, XV.jsx)(dV.d, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L131` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L40) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L131)

```diff
-           children: (0, jk.jsx)(ck.c, {
+           children: (0, XV.jsx)(lV.e, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L138` → after: `L47-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L47-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L47-L403) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L138)

```diff
-   39111: (kk, mk, Gk) => {
+   9711: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => WV
+     });
+     FV(7981);
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(481),
+       KV = FV(9704),
+       yV = FV(1387),
+       IV = FV(786),
+       dV = FV(1378),
+       XV = FV(1565),
+       MV = FV(2019),
+       LV = FV(6581),
+ ... (341 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L140-L158` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L405) · [Before (L140-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L140-L158)

```diff
-       d: () => ck
-     });
-     var Qk = Gk(6957),
-       hk = Gk(6946);
- 
-     function ck(kk) {
-       let {
-         children: mk,
-         showing: Gk,
-         globallyUniqueKey: ck,
-         alwaysMountChildren: xk = !1,
-         doGameplayStartStopOnShow: Hk = !0,
-         keepsMovement: Jk = !1
-       } = kk;
-       return (0, hk.e)(!0, Gk, ck, Jk), (0, Qk.b)(Hk, Gk), Gk || xk ? mk : null
-     }
- ... (3 more removed lines; see GitHub link above)
+       b: () => dV,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L161-L162` → after: `L408-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L408-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L408-L547) · [Before (L161-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L161-L162)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(786),
+       iV = FV(1565),
+       lV = FV(1878),
+       fV = FV(2069),
+       KV = FV(1444);
+ 
+     function yV(VV) {
+       let {
+         ccu: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, iV.D)(), fV = FV("studio:liveCcu", {
+         players: (0, kV.I)(GV)
+       });
+       return (0, KV.jsx)(lV.i, {
+ ... (124 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L164` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L549) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L164)

```diff
-       xk = Gk(1322);
+       fV = FV(1444);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L192` → after: `L577-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L577-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L577-L593) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L192)

```diff
-   13034: (kk, mk, Gk) => {
+   9704: (VV, GV, FV) => {
+     function kV(VV) {
+       return Math.round(10 * VV) >= 1e3 ? 0 : Math.round(100 * VV) < 100 ? 2 : 1
+     }
+ 
+     function iV(VV) {
+       const {
+         earningsPerPlayer_total: GV,
+         earningsPerPlayer_superGems: FV,
+         earningsPerPlayer_memberCores: kV
+       } = VV;
+       return void 0 === GV || void 0 === FV || void 0 === kV ? null : {
+         total: GV,
+         superGems: FV,
+         memberCores: kV
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L194-L465` → after: `L595-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L595-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/143.js#L595-L607) · [Before (L194-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/143.js#L194-L465)

```diff
-       A: () => Mk,
-       C: () => Xk,
-       E: () => Pk,
-       I: () => Lk,
-       K: () => ik,
-       N: () => Uk,
-       O: () => Sk,
-       S: () => ek,
-       e: () => Rk,
-       f: () => Ck,
-       j: () => nk,
-       l: () => pk,
-       o: () => qk,
-       s: () => Zk,
-       t: () => Jk,
-       v: () => dk,
- ... (256 more removed lines; see GitHub link above)
+       b: () => kV,
+       c: () => iV
+     })
+   },
+   7981: () => {},
+   9538: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   9547: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+   },
+   9550: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L6)

```diff
-   38742: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       CreateCustomLobby: () => Dk
+   7988: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => MV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L8) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L8-L12)

```diff
-     var Qk = Gk(1500),
-       hk = (Gk(38751), Gk(7066)),
-       ck = Gk(68),
-       xk = Gk(2214),
-       Hk = Gk(1291),
+     var kV = FV(1414),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L14-L35` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L10-L16) · [Before (L14-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L14-L35)

```diff
-       dk = Gk(5296),
-       Zk = Gk(1362),
-       jk = Gk(1439),
-       Mk = Gk(3070),
-       nk = Gk(1913),
-       ek = Gk(38753),
-       Xk = Gk(1424),
-       Uk = Gk(128),
-       gk = Gk(1976),
-       lk = Gk(19),
-       pk = Gk(1919),
-       qk = Gk(745),
-       Ck = Gk(7941),
-       Rk = Gk(131),
-       Pk = Gk(767),
-       Lk = Gk(434),
- ... (6 more removed lines; see GitHub link above)
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L40-L42` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L20) · [Before (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L40-L42)

```diff
-         gameNameWithVariation: ak,
-         close: wk,
-         initialDefaultGamemode: Ek
+         game: GV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L44-L191` → after: `L22-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L22-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L22-L34) · [Before (L44-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L44-L191)

```diff
-       const {
-         t: Yk
-       } = (0, Xk.F)(), Ok = (0, gk.useNavigatePreserveSearch)(), [Kk, bk] = (0, ck.useState)("Enter"), [tk, Bk] = (0, ck.useState)(""), Nk = ck.useRef(null), Wk = null === (mk = Rk.e[ak]) || void 0 === mk ? void 0 : mk.showWorldsInsteadOfCustomLobbies, Vk = Wk ? 1 : null === (Gk  … [truncated]
-       Ek || (Ek = "classic_creative" === ak || "classic_creativeFlat" === ak ? "creative" : "classic" === ak ? "peaceful" : "survival");
-       const yk = {
-         baseOptions: {
-           gameNameWithVariation: Wk ? "classic" : ak,
-           name: "",
-           visibility: "unlisted"
-         },
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
- ... (132 more removed lines; see GitHub link above)
+       const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
+         LV = void 0 !== MV.blurhash;
+       return (0, XV.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
+           loaderType: "Secondary"
+         }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
+           className: iV()("SchematicImage", dV.h, {
+             SchematicImageFadeIn: MV.fadeIn && !LV
+           }),
+           style: (0, dV.g)(MV),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L193-L199` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L36) · [Before (L193-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L193-L199)

```diff
-             domRef: Nk,
-             onValueChange: (kk, mk) => {
-               const Gk = (0, Lk.W)(kk);
-               km("name", Gk), Nk.current.value = Gk
-             },
-             maxLength: Lk.w,
-             defaultValue: Fk.baseOptions.name
+             image: MV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L201-L448` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L38-L41) · [Before (L201-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L201-L448)

```diff
-         });
-       return (0, uk.jsxs)("div", {
-         className: Jk()("CreateCustomLobby", {
-           CreateCustomLobbySuccess: "Success" === Kk,
-           AdvancedMode: zk
-         }),
-         children: [(0, uk.jsx)(Sk.d, {
-           children: Yk(Wk ? "homePage:createWorld" : "homePage:createCustomLobby")
-         }), "Success" === Kk && (0, uk.jsxs)("div", {
-           className: "CreateCustomLobbySuccessOverlay",
-           children: [(0, uk.jsxs)("div", {
-             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
-             children: [(0, uk.jsx)(Ik.c, {
-               name: "check"
-             }), (0, uk.jsx)(pk.c, {})]
-           }), (0, uk.jsx)("div", {
- ... (232 more removed lines; see GitHub link above)
+         }), MV.failed && (0, XV.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, XV.jsx)(lV.e, {
+             name: "face-dizzy"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L491` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L47) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L491)

```diff
-   38766: (kk, mk, Gk) => {
+   39262: (VV, GV, FV) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L495` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L51-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L51-L52) · [Before (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L495)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1649),
+       iV = FV(1414),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L497-L499` → after: `L54-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L54-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L54-L69) · [Before (L497-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L497-L499)

```diff
-       ck = Gk(68),
-       xk = Gk(7014),
-       Hk = Gk(1322);
+       fV = FV(1996),
+       KV = FV(1992),
+       yV = FV(2841),
+       IV = FV(2605),
+       dV = FV(1444);
+ 
+     function XV(VV) {
+       return Array.isArray(VV) ? VV.map((VV => "object" === typeof VV && "style" in VV && VV.style ? {
+         ...VV,
+         style: {
+           ...VV.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : VV)) : VV
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L503-L504` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L74-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L74-L79) · [Before (L503-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L503-L504)

```diff
-         locked: mk,
-         children: Gk
+         title: iV,
+         buttonText: MV,
+         onClick: LV,
+         analyticsClick: jV,
+         touchPressOn: RV,
+         compact: eV = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L506-L512` → after: `L81-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L81-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L81-L84) · [Before (L506-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L506-L512)

```diff
-       const Qk = (0, ck.useRef)(null),
-         Jk = (0, xk.d)(Qk, "y");
-       return (0, Hk.jsx)("div", {
-         ref: Qk,
-         className: hk()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: Jk.before,
-           CreateCustomLobbyBodyMoreBelow: Jk.after
+       return (0, dV.jsxs)(kV.e, {
+         level: 2,
+         className: lV()("ShopHyperOffer", {
+           Compact: eV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L514-L515` → after: `L86-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L86-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L86-L103) · [Before (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L514-L515)

```diff
-         "data-pad-ignore": mk || void 0,
-         children: Gk
+         "data-pad-focusable": !0,
+         ...(0, fV.getAnalyticsClickAttributes)(jV),
+         ...RV ? (0, KV.i)(LV, RV) : {
+           onClick: LV
+         },
+         children: [(0, dV.jsx)(yV.c, {
+           className: "ShopHyperOfferLogo"
+         }), (0, dV.jsx)("div", {
+           className: "ShopHyperOfferTitle",
+           children: (0, dV.jsx)(IV.c, {
+             text: null !== (GV = XV(iV)) && void 0 !== GV ? GV : ""
+           })
+         }), !eV && void 0 !== MV && (0, dV.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, dV.jsx)(IV.c, {
+             text: null !== (FV = XV(MV)) && void 0 !== FV ? FV : ""
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L519` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L107) · [Before (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L519)

```diff
-   38753: (kk, mk, Gk) => {
+   7990: (VV, GV, FV) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L521-L522` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L109) · [Before (L521-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L521-L522)

```diff
-       c: () => Mk,
-       e: () => ek
+       b: () => KV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L524-L532` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L111-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L111-L114) · [Before (L524-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L524-L532)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1757),
-       ck = Gk(1424),
-       xk = Gk(1922),
-       Hk = Gk(6471),
-       Jk = Gk(7932),
-       dk = Gk(1500),
-       Zk = Gk(1533),
-       jk = Gk(1322);
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(1444);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L536-L540` → after: `L118-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L118-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L118-L123) · [Before (L536-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L536-L540)

```diff
-         loading: mk,
-         schematics: Gk,
-         onSchematicPicked: Qk,
-         selectedSchematicIdList: hk = [],
-         disableAutoExport: Jk
+         columns: GV,
+         rows: FV,
+         getRowKey: iV,
+         renderRow: KV,
+         className: yV,
+         style: IV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L542-L567` → after: `L125-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L125-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L125-L138) · [Before (L542-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L542-L567)

```diff
-       const {
-         t: dk
-       } = (0, ck.F)();
-       return (0, jk.jsxs)("div", {
-         className: "SchematicList",
-         children: [mk && (0, jk.jsx)(xk.b, {}), !mk && 0 === Gk.length && (0, jk.jsx)("div", {
-           className: "NoSchematicsText",
-           children: dk("worldBuilder:noSavedSchematic")
-         }), !mk && Gk.map((kk => (0, jk.jsx)(Hk.c, {
-           source: {
-             type: "schematic",
-             schematic: kk
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
- ... (10 more removed lines; see GitHub link above)
+       return (0, fV.jsxs)("table", {
+         className: lV()("Table", yV),
+         style: IV,
+         children: [(0, fV.jsx)("thead", {
+           children: (0, fV.jsx)("tr", {
+             children: GV.map((VV => (0, fV.jsx)("th", {
+               children: VV.header
+             }, VV.key)))
+           })
+         }), (0, fV.jsx)("tbody", {
+           children: FV.map(((VV, GV) => (0, fV.jsx)(kV.Fragment, {
+             children: KV(VV, GV)
+           }, iV(VV))))
+         })]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L572-L615` → after: `L166-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L166-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L166-L174) · [Before (L572-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L572-L615)

```diff
-       let {
-         ownedSchematics: mk,
-         currentWorldSchematicId: Gk,
-         onClose: hk
-       } = kk;
-       const {
-         t: xk
-       } = (0, ck.F)(), [Hk, nk] = (0, Qk.useState)(null);
-       return (0, jk.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === Hk && (0, jk.jsxs)(jk.Fragment, {
-           children: [(0, jk.jsx)(Zk.d, {
-             role: "heading",
-             "aria-level": 1,
-             children: xk("worldBuilder:schematicList")
-           }), (0, jk.jsxs)("div", {
- ... (28 more removed lines; see GitHub link above)
+       return fV = VV, yV(), () => {
+         fV === VV && (fV = null, yV())
+       }
+     }
+     const dV = "clientGameHeldItemLabelChanged";
+     let XV = null;
+ 
+     function MV() {
+       return (0, iV.d)() ? null : XV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L619-L633` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L178-L180) · [Before (L619-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L619-L633)

```diff
-       let {
-         ownedSchematics: mk,
-         currentWorldSchematicId: Gk,
-         onClose: Qk
-       } = kk;
-       hk.NotificationProvider.showCustomPopup({
-         body: kk => (0, jk.jsx)(nk, {
-           ownedSchematics: mk,
-           currentWorldSchematicId: Gk,
-           onClose: kk
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: Qk,
-         unlockPointerKey: "schematicListPopup"
-       })
+       return XV = VV, kV.i.wX(dV), () => {
+         XV === VV && (XV = null, kV.i.wX(dV))
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L636` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L183) · [Before (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L636)

```diff
-   7909: (kk, mk, Gk) => {
+   65276: (VV, GV, FV) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L638` → after: `L185-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L185-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L185-L215) · [Before (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L638)

```diff
-       d: () => Mk
+       e: () => lV,
+       h: () => fV
+     });
+     var kV = FV(27),
+       iV = FV(1911);
+     class lV {
+       constructor(VV, GV) {
+         this.sliceEvent = VV, this.slices = GV, this.seq = 0
+       }
+       get(VV) {
+         return this.slices[VV]
+       }
+       set(VV, GV) {
+         this.slices[VV] = GV, kV.i.wX(this.sliceEvent(VV), GV, !0)
+       }
+       entry(VV) {
+ ... (15 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L640` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L217) · [Before (L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L640)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L642-L648` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L219-L220) · [Before (L642-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L642-L648)

```diff
-       ck = Gk(1807),
-       xk = Gk(1922),
-       Hk = Gk(5240),
-       Jk = Gk(822),
-       dk = Gk(5189),
-       Zk = Gk(6507),
-       jk = Gk(1322);
+       lV = FV(42367),
+       fV = FV(1444);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L652` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L224-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L224-L226) · [Before (L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L652)

```diff
-         game: mk
+         place: GV,
+         hidden: FV = !1,
+         children: kV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L654-L673` → after: `L228-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L228-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L228-L238) · [Before (L654-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L654-L673)

```diff
-       const Gk = (0, Jk.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         Qk = (0, dk.c)(mk, Gk),
-         Mk = (0, Hk.e)(Qk),
-         nk = void 0 !== Mk.blurhash;
-       return (0, jk.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
-           loaderType: "Secondary"
-         }), !Mk.failed && (null !== Mk.src || nk) && (0, jk.jsx)("div", {
-           className: hk()("SchematicImage", Zk.f, {
-             SchematicImageFadeIn: Mk.fadeIn && !nk
-           }),
-           style: (0, Zk.d)(Mk),
-           children: (0, jk.jsx)(Zk.b, {
-             image: Mk
-           })
- ... (4 more removed lines; see GitHub link above)
+       return "OverHotbar" !== GV ? (0, fV.jsx)("div", {
+         className: iV()("ClientGameCentreSlot", GV, {
+           Hidden: FV
+         }),
+         children: kV
+       }) : (0, fV.jsx)(lV.f, {
+         children: (0, fV.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, fV.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+             children: kV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L675` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L240) · [Before (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L675)

```diff
-         })]
+         })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L679` → after: `L244-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L244-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L244-L326) · [Before (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L679)

```diff
-   8039: (kk, mk, Gk) => {
+   65261: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => fV,
+       i: () => yV
+     });
+     var kV = FV(65264),
+       iV = FV(45286),
+       lV = FV(27);
+     const fV = "clientGame:mapVote";
+     class KV {
+       constructor(VV, GV) {
+         this.wX = VV, this.api = GV, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = VV => {
+           this.unsent = !0, this.set({
+ ... (67 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L683-L684` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L330-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L330-L331) · [Before (L683-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L683-L684)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L686-L695` → after: `L333-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L333-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L333-L363) · [Before (L686-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L686-L695)

```diff
-       xk = Gk(7991),
-       Hk = Gk(1922),
-       Jk = Gk(1424),
-       dk = Gk(6147),
-       Zk = Gk(6296),
-       jk = Gk(1807),
-       Mk = Gk(6154),
-       nk = Gk(8048),
-       ek = Gk(8064),
-       Xk = Gk(1322);
+       fV = FV(65264),
+       KV = FV(42367),
+       yV = FV(1897),
+       IV = FV(39262),
+       dV = FV(2718),
+       XV = FV(2705),
+       MV = FV(7988),
+       LV = FV(1649),
+       jV = FV(4254),
+       RV = FV(2612),
+       eV = FV(7008),
+       gV = FV(5400),
+       YV = FV(1966),
+       wV = FV(1690),
+       oV = FV(1695),
+       OV = FV(21),
+ ... (15 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L698-L704` → after: `L366-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L366-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L366-L388) · [Before (L698-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L698-L704)

```diff
-       let {
-         folderName: mk,
-         onTexturePackUpdated: hk,
-         disabled: Uk = !1,
-         maxFileSizeMb: gk,
-         packOwner: lk
-       } = kk;
+       var GV;
+       let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BV;
+       return null !== (GV = (0, aV.d)(FV, VV)) && void 0 !== GV ? GV : null
+     }
+     var DV = FV(45286),
+       CV = FV(2316),
+       UV = FV(4784);
+     var JV = FV(4260),
+       EV = FV(2645),
+       uV = FV(1795),
+       rV = FV(1628),
+       ZV = FV(4713),
+       WV = FV(1444);
+     const vV = 1e4,
+       SV = 6e4;
+     let PV = null;
+ ... (7 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L707-L742` → after: `L391-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L391-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L391-L403) · [Before (L707-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L707-L742)

```diff
-       } = (0, Jk.F)(), [qk, Ck] = (0, Qk.useState)(!1), [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(null), Ik = (0, Qk.useRef)(null);
-       async function Tk(kk) {
-         Ck(!0);
-         try {
-           const mk = await (0, dk.o)(kk);
-           if ("customGame" === lk && (0, Zk.h)(mk)) return void Pk(pk(Zk.b));
-           if (void 0 !== gk) {
-             const kk = JSON.stringify(mk).length / 1048576;
-             if (kk > gk) return void Pk(pk("customTexturePack:packTooBig", {
-               size: kk.toFixed(1),
-               max: gk
-             }))
-           }
-           Pk(null), ik(null), hk(mk), Ik.current = mk,
-             function(kk, mk) {
-               const Qk = kk.modelOverrides;
- ... (20 more removed lines; see GitHub link above)
+       } = (0, AV.D)(), [KV, yV] = (0, kV.useState)(!1), [IV, dV] = (0, kV.useState)(!1), XV = iV && "open" === (null === VV || void 0 === VV ? void 0 : VV[0]) ? VV[1] : null, MV = iV && "pending" === (null === VV || void 0 === VV ? void 0 : VV[0]);
+       (0, kV.useEffect)((() => {
+         if (!iV) return;
+         GV.showAddMap(!0);
+         const VV = setInterval((() => {
+           GV.showAddMap(!0)
+         }), vV);
+         return () => {
+           clearInterval(VV), GV.showAddMap(!1)
+         }
+       }), [iV, GV]), (0, kV.useEffect)((() => {
+         if (!IV) return;
+         const VV = setTimeout((() => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L747-L757` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L467-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L467-L468) · [Before (L747-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L747-L757)

```diff
-         getRootProps: vk,
-         getInputProps: Sk,
-         isDragActive: uk,
-         open: Dk
-       } = (0, xk.d)({
-         onDrop: Tk,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: Uk
-       });
+         t: kV
+       } = (0, AV.D)();
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L759-L772` → after: `L470-L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L470-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L470-L475) · [Before (L759-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L759-L772)

```diff
-         className: "CustomTexturePackContainer",
-         children: [(0, Xk.jsxs)("div", {
-           className: "CustomTextureWarning",
-           children: [pk("settingsMenu:customTextureWarning"), ".", (0, Xk.jsx)("br", {}), pk("settingsMenu:viewDocumentation"), ":", " ", (0, Xk.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), Rk && (0, Xk.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [pk("general:error"), ": ", Rk]
-         }), Lk && (0, Xk.jsx)("div", {
-           className: "CustomTextureError",
+         className: "MapAddConfirmCard",
+         children: [(0, WV.jsx)("img", {
+           alt: "",
+           src: FV
+         }), (0, WV.jsx)("div", {
+           className: "MapAddConfirmName",
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L774-L814` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L477-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L477-L479) · [Before (L774-L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L774-L814)

```diff
-         }), (0, Xk.jsxs)("div", {
-           ...vk({
-             className: ck()("CustomTextureFolderUpload", {
-               ActiveDrag: uk,
-               Disabled: Uk
-             })
-           }),
-           children: [(0, Xk.jsx)("input", {
-             ...Sk({
-               webkitdirectory: "true"
-             })
-           }), qk && (0, Xk.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, Xk.jsx)(Hk.b, {})
-           }), !qk && !uk && mk && (0, Xk.jsxs)(Xk.Fragment, {
-             children: [(0, Xk.jsx)("div", {
- ... (25 more removed lines; see GitHub link above)
+         }), (0, WV.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: kV("mapPick:confirmText")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L831-L832` → after: `L484-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L484-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L484-L491) · [Before (L831-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L831-L832)

```diff
-     function dk() {
-       return !(0, xk.isMobile)()
+     function sV(VV) {
+       let {
+         price: GV
+       } = VV;
+       return (0, WV.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, WV.jsx)(JV.l, {}), GV]
+       })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L837-L839` → after: `L496-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L496-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L496-L498) · [Before (L837-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L837-L839)

```diff
-         disabled: mk,
-         openFolderPicker: Gk,
-         onFiles: xk
+         adding: GV,
+         price: FV,
+         onOpen: kV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L843-L865` → after: `L502-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L502-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L502-L511) · [Before (L843-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L843-L865)

```diff
-       } = (0, ck.F)(), jk = (0, Qk.useRef)(null);
-       return (0, Jk.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, Jk.jsx)("input", {
-           ref: jk,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(kk) {
-             const mk = Array.from(kk.target.files);
-             kk.target.value = "", xk(mk)
-           }
-         }), dk() && (0, Jk.jsx)(hk.d, {
-           disabled: mk,
-           onClick: Gk,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, AV.D)();
+       return (0, WV.jsxs)("button", {
+         type: "button",
+         className: "MapAddHeaderButton",
+         disabled: GV,
+         ...(0, TV.i)(kV, "pointerup"),
+         children: [(0, WV.jsx)(yV.e, {
+           name: "plus"
+         }), iV(GV ? "mapPick:adding" : "mapPick:addMapShort"), !GV && (0, WV.jsx)(sV, {
+           price: FV
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L888-L934` → after: `L516-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L516-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L516-L539) · [Before (L888-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L888-L934)

```diff
-     function Xk() {
-       var kk;
-       const [, mk] = (0, ck.useReducer)((kk => kk + 1), 0);
- 
-       function Gk(kk) {
-         Zk.b.setFromJson(kk, "player");
-         const Gk = Zk.b.saveTexturePack(),
-           Qk = Zk.b.toJson();
-         Gk.then((kk => {
-           kk && (0, nk.d)(Qk)
-         })), mk()
-       }
-       async function xk(kk) {
-         if (Zk.b.getId() !== kk.metaData.id) {
-           if (Zk.b.getId() === hk.o.CUSTOM && Zk.b.getFromFolderName()) {
-             const kk = jk.NotificationProvider.showPromptPopup({
- ... (31 more removed lines; see GitHub link above)
+     function zV(VV) {
+       let {
+         maps: GV,
+         imageDir: FV,
+         onPick: kV,
+         onBack: iV
+       } = VV;
+       const {
+         t: lV
+       } = (0, AV.D)();
+       return (0, WV.jsxs)("div", {
+         className: "MapAddPicker",
+         children: [(0, WV.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, WV.jsx)("span", {
+             className: "MapVoteTitle",
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L936` → after: `L541-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L541-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L541-L553) · [Before (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L936)

```diff
-         })
+         }), (0, WV.jsx)("div", {
+           className: "MapAddPickerMaps",
+           children: GV.map((VV => {
+             const [GV, iV, lV] = VV;
+             return (0, WV.jsx)(bV, {
+               name: iV,
+               src: `/textures/games/${FV}/${lV}`,
+               onPick: () => {
+                 kV(VV)
+               }
+             }, GV)
+           }))
+         })]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L942-L945` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L559-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L559-L561) · [Before (L942-L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L942-L945)

```diff
-         id: mk,
-         isSelected: Gk,
-         setSelected: xk,
-         disabled: Zk = !1
+         name: GV,
+         src: FV,
+         onPick: iV
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L947-L979` → after: `L563-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L563-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L563-L581) · [Before (L947-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L947-L979)

```diff
-       const [jk, Mk] = (0, ck.useState)(!0), [nk, Xk] = (0, ck.useState)(""), [Uk, gk] = (0, ck.useState)(""), [lk, pk] = (0, ck.useState)(""), qk = (0, ck.useRef)({});
-       return (0, ck.useEffect)((() => {
-         (0, Qk.l)(mk).then((kk => {
-           var mk;
-           kk && (qk.current = kk, Mk(!1), Xk(qk.current.metaData.name), gk(qk.current.metaData.author), pk(null !== (mk = qk.current.metaData.previewImage) && void 0 !== mk ? mk : ""))
-         })).catch((kk => {
-           console.warn(`Failed to fetch texture pack ${mk}`, kk)
-         }))
-       }), [mk]), (0, ek.jsxs)(Jk.c, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": Zk || void 0,
-         className: Hk()("TexturePack", {
-           Selected: Gk,
-           Custom: mk === hk.o.CUSTOM,
-           Disabled: Zk
- ... (17 more removed lines; see GitHub link above)
+       const [lV, fV] = (0, kV.useState)(!1);
+       return (0, WV.jsxs)(LV.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, TV.i)(iV, "pointerup"),
+         children: [(0, WV.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !lV && (0, WV.jsx)("img", {
+             alt: "",
+             src: FV,
+             onError: () => {
+               fV(!0)
+             }
+ ... (3 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1018-L1028` → after: `L588-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L588-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L588-L605) · [Before (L1018-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1018-L1028)

```diff
-       const mk = hk.map((mk => new Set(kk.map(mk)))),
-         Gk = mk.reduce(((kk, mk) => kk * mk.size), 1),
-         Qk = mk.every(((kk, mk) => 1 === kk.size || kk.size === dk[mk]));
-       if (Gk === kk.length && Qk) return [hk.filter(((kk, Gk) => 1 === mk[Gk].size)).map((mk => mk(kk[0])))];
-       let ck = null;
-       for (let xk = 0; xk < hk.length; xk++) {
-         if (1 === mk[xk].size) continue;
-         const Gk = jk(kk, hk[xk]).flatMap(Zk);
-         (null === ck || Gk.length < ck.length) && (ck = Gk)
-       }
-       return ck
+       var GV;
+       let {
+         addedBy: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, AV.D)(), iV = null === (GV = (0, qV.i)("players").byId[FV]) || void 0 === GV ? void 0 : GV.name, lV = iV ? kV("mapPick:addedBy", {
+         player: (0, rV.g)(iV, EV.gameBridge.latest("hiddenPlayerNames"))
+       }) : kV("mapPick:addedTag");
+       return (0, WV.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, WV.jsx)(yV.e, {
+           name: "plus"
+         }), (0, WV.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: lV
+ ... (2 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1031-L1038` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L611-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L611-L613) · [Before (L1031-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1031-L1038)

```diff
-     function jk(kk, mk) {
-       const Gk = new Map;
-       for (const hk of kk) {
-         var Qk;
-         const kk = mk(hk);
-         Gk.set(kk, [...null !== (Qk = Gk.get(kk)) && void 0 !== Qk ? Qk : [], hk])
-       }
-       return [...Gk.values()]
+     function FG() {
+       const VV = (0, wV.q)();
+       return 1 === VV.length && VV[0] === VG && ((0, wV.u)(VG), !0)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1056-L1059` → after: `L619-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L619-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L619-L625) · [Before (L1056-L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1056-L1059)

```diff
-         value: mk,
-         onChange: Gk,
-         showAll: hk,
-         disabled: Zk = !1
+         maps: wV,
+         myVoteWeight: qV,
+         votes: aV,
+         imageDir: BV,
+         mutationLabel: mV,
+         className: DV,
+         mapAdd: UV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1063-L1066` → after: `L629-L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L629-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L629-L707) · [Before (L1063-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1063-L1066)

```diff
-       } = (0, Jk.F)();
-       return (0, dk.jsxs)("div", {
-         className: ck()("BloxdForm GamemodeForm", {
-           BasicOptions: !hk
+       } = (0, AV.D)(), EV = qV > 1, rV = (0, dV.f)(), ZV = !EV && rV, [vV, xV] = (0, kV.useState)(null), sV = (0, YV.f)(cV.e, aV.getView()), {
+         isTouchScreen: bV,
+         loadingOverlayVisible: hV
+       } = (0, OV.l)(["isTouchScreen", "loadingOverlayVisible"]), GG = (0, tV.k)().length > 0, kG = (0, QV.e)(vV, bV), lG = function() {
+         const VV = !1,
+           [GV, FV] = (0, kV.useState)(!0 === PV);
+         return (0, kV.useEffect)((() => {
+           let VV = !0;
+           return (0, uV.o)(pV.O, {
+             maxAgeMs: SV
+           }).catch((() => null)).then((GV => {
+             PV = null !== GV && void 0 !== GV ? GV : PV, VV && FV(!0 === PV)
+           })), () => {
+             VV = !1
+           }
+         }), [VV]), GV
+ ... (63 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1068-L1082` → after: `L709-L765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L709-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L709-L765) · [Before (L1068-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1068-L1082)

```diff
-         children: [(0, dk.jsx)("div", {
-           className: "SectionTitle",
-           children: jk("classic:defaultGamemode")
-         }), (0, dk.jsx)(Qk.c, {
-           level: 2,
-           className: "SectionBody",
-           children: xk.y.map((kk => hk || (0, xk.o)(kk) ? (0, dk.jsx)("button", {
-             type: "button",
-             className: ck()("WorldGamemode", {
-               Selected: mk === kk
-             }),
-             disabled: Zk,
-             onClick: () => {
-               Gk(kk)
-             },
+         style: null === kG ? void 0 : {
+           top: kG.top,
+           height: kG.bottom - kG.top
+         },
+         children: (0, WV.jsxs)(LV.e, {
+           level: 3,
+           surface: "hud",
+           ref: xV,
+           className: lV()("MapVoteStrip", DV, {
+             Touch: bV
+           }),
+           children: [(0, WV.jsxs)("div", {
+             className: "MapVoteHeader",
+             children: [(0, WV.jsx)("span", {
+               className: "MapVoteTitle",
+               children: JV("clientGameLobby:voteTitle")
+ ... (41 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1084` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L767) · [Before (L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1084)

```diff
-               "--background-image": `url(${Hk.z[kk]})`
+               "--map-cards": wV.length
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1086-L1088` → after: `L769-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L769-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L769-L782) · [Before (L1086-L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1086-L1088)

```diff
-             children: Hk.y[kk]
-           }, kk) : null))
-         })]
+             children: wV.map(((VV, GV) => (0, WV.jsx)(iG, {
+               map: VV,
+               chance: (0, fV.k)(wV, GV),
+               mine: LG === VV[0],
+               onVote: VV => {
+                 aV.vote(VV), FG()
+               },
+               showHeads: !bV,
+               imageDir: BV,
+               mutationLabel: mV(VV[3]),
+               addShown: lG
+             }, VV[0])))
+           })]
+         })
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1094-L1099` → after: `L788-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L788-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L788-L795) · [Before (L1094-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1094-L1099)

```diff
-         mapTypes: mk,
-         value: Gk,
-         onChange: hk,
-         showAll: Zk,
-         disabled: jk = !1,
-         children: Mk
+         map: GV,
+         chance: FV,
+         mine: iV,
+         onVote: fV,
+         showHeads: KV,
+         imageDir: IV,
+         mutationLabel: dV,
+         addShown: XV
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1103-L1106` → after: `L799-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L799-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L799-L806) · [Before (L1103-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1103-L1106)

```diff
-       } = (0, Jk.F)();
-       return (0, dk.jsxs)("div", {
-         className: ck()("BloxdForm MapTypeForm", {
-           BasicOptions: !Zk
+       } = (0, AV.D)(), [RV, eV, gV, , YV, , , wV, oV, OV] = GV, [tV, qV] = (0, kV.useState)(!1);
+       return (0, WV.jsxs)(LV.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: lV()("MapVoteCard", {
+           Mine: iV
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1108-L1122` → after: `L808-L854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L808-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L808-L854) · [Before (L1108-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1108-L1122)

```diff
-         children: [(0, dk.jsx)("div", {
-           className: "SectionTitle",
-           children: nk("customLobby:mapType")
-         }), (0, dk.jsx)(Qk.c, {
-           level: 2,
-           className: "SectionBody",
-           children: mk.map((kk => Zk || (0, xk.q)(kk) ? (0, dk.jsx)("button", {
-             type: "button",
-             className: ck()("MapType", {
-               Selected: Gk === kk
-             }),
-             disabled: jk,
-             onClick: () => {
-               hk(kk)
-             },
+         "aria-pressed": iV,
+         ...(0, TV.i)((() => {
+           iV || fV(RV)
+         }), "pointerup"),
+         children: [(0, WV.jsxs)("div", {
+           className: "MapVoteCardImage",
+           children: [null !== oV && (0, WV.jsx)(MV.d, {
+             game: {
+               schematicId: oV
+             }
+           }), null === oV && !tV && (0, WV.jsx)("img", {
+             alt: "",
+             src: `/textures/games/${IV}/${gV}`,
+             onError: () => {
+               qV(!0)
+             }
+ ... (31 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1124-L1128` → after: `L856-L886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L856-L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L856-L886) · [Before (L1124-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1124-L1128)

```diff
-               "--background-image": `url(${Hk.o[kk]})`
-             },
-             children: Hk.k[kk]
-           }, kk) : null))
-         }), Mk]
+               width: `${FV}%`
+             }
+           })
+         }), (0, WV.jsxs)("div", {
+           className: "MapVoteCardFooter",
+           children: [KV && (0, WV.jsx)(lG, {
+             voters: wV
+           }), (0, WV.jsx)("span", {
+             className: "MapVoteCardChance",
+             children: jV("clientGameLobby:chance", {
+               percent: FV
+             })
+           })]
+         })]
+       })
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1132` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L890) · [Before (L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1132)

```diff
-   8050: (kk, mk, Gk) => {
+   65269: (VV, GV, FV) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1134-L1136` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L892-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L892-L894) · [Before (L1134-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1134-L1136)

```diff
-       c: () => Qk.h,
-       f: () => hk,
-       i: () => Qk.o
+       i: () => LV,
+       b: () => RV,
+       e: () => jV
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1138-L1147` → after: `L896-L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L896-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L896-L905) · [Before (L1138-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1138-L1147)

```diff
-     var Qk = Gk(8058);
-     const hk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((mk => ({
-       strict: kk,
-       program: mk
-     })))))
-   },
-   8079: (kk, mk, Gk) => {
-     function Qk(kk, mk) {
-       return xk(kk, mk)
-     }
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(1897),
+       fV = FV(1649),
+       KV = FV(1979),
+       yV = FV(7017),
+       IV = FV(7990),
+       dV = FV(4327),
+       XV = FV(65271),
+       MV = FV(1444);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1149-L1150` → after: `L907-L952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L907-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L907-L952) · [Before (L1149-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1149-L1150)

```diff
-     function hk(kk, mk) {
-       return xk(ck(kk), ck(mk))
+     function LV(VV) {
+       let {
+         titleId: GV,
+         title: FV,
+         meta: kV,
+         leading: IV,
+         className: XV,
+         children: LV,
+         footer: jV
+       } = VV;
+       return (0, MV.jsx)(yV.d, {
+         close: dV.o,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, MV.jsxs)(fV.e, {
+           as: "section",
+ ... (30 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1154-L1164` → after: `L956-L984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L956-L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L956-L984) · [Before (L1154-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1154-L1164)

```diff
-       var mk, Gk, Qk, hk, ck;
-       return {
-         textureOverrides: null !== (mk = kk.textureOverrides) && void 0 !== mk ? mk : {},
-         modelOverrides: null !== (Gk = kk.modelOverrides) && void 0 !== Gk ? Gk : {},
-         skyBoxes: null !== (Qk = kk.skyBoxes) && void 0 !== Qk ? Qk : {},
-         customCss: null !== (hk = kk.customCss) && void 0 !== hk ? hk : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (ck = kk.animations) && void 0 !== ck ? ck : {}
-       }
+       let {
+         columns: GV,
+         teamStyle: FV,
+         rows: kV,
+         getRowKey: lV,
+         renderRow: KV,
+         className: yV,
+         card: dV = !1
+       } = VV;
+       const XV = (0, MV.jsx)(IV.b, {
+         className: iV()("MatchBoardTable", {
+           Team: void 0 !== FV
+         }),
+         columns: GV,
+         rows: kV,
+         getRowKey: lV,
+ ... (13 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1167-L1173` → after: `L987-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L987-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L987-L1020) · [Before (L1167-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1167-L1173)

```diff
-     function xk(kk, mk) {
-       if (kk === mk) return !0;
-       if ("object" !== typeof kk || "object" !== typeof mk || null === kk || null === mk || Array.isArray(kk) !== Array.isArray(mk)) return !1;
-       const Gk = kk,
-         Qk = mk,
-         hk = Object.keys(Gk);
-       return hk.length === Object.keys(Qk).length && hk.every((kk => Object.prototype.hasOwnProperty.call(Qk, kk) && xk(Gk[kk], Qk[kk])))
+     function RV(VV) {
+       let {
+         playerId: GV,
+         name: FV,
+         mine: kV,
+         dead: lV,
+         values: fV,
+         lead: KV,
+         note: yV,
+         style: IV
+       } = VV;
+       return (0, MV.jsxs)("tr", {
+         className: iV()({
+           Mine: kV,
+           Dead: lV
+         }),
+ ... (18 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1180` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1023) · [Before (L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1180)

```diff
-   8072: (kk, mk, Gk) => {
+   65348: (VV, GV, FV) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1182-L1183` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1025) · [Before (L1182-L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1182-L1183)

```diff
-       d: () => xk,
-       h: () => Hk
+       d: () => IV
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1185-L1187` → after: `L1027-L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1027-L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1027-L1032) · [Before (L1185-L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1185-L1187)

```diff
-     var Qk = Gk(3021),
-       hk = Gk(8079);
-     let ck = null;
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(1897),
+       fV = FV(1444);
+     const KV = 19,
+       yV = 2 * Math.PI * KV;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1190-L1192` → after: `L1035-L1065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1035-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1035-L1065) · [Before (L1190-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1190-L1192)

```diff
-       ck = {
-         pack: kk.metaData.id === Qk.c ? null : kk
-       }
+       let {
+         secondsLeft: GV,
+         totalSeconds: FV,
+         done: kV,
+         className: IV
+       } = VV;
+       const dV = FV > 0 ? Math.min(1, GV / FV) : 0;
+       return (0, fV.jsxs)("div", {
+         className: iV()("MatchCountdownRing", IV),
+         children: [(0, fV.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, fV.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+             r: KV
+ ... (15 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1196` → after: `L1079-L1117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1079-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1079-L1117) · [Before (L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1196)

```diff
-       return !(null === ck || !(0, hk.f)(ck.pack, kk)) && (ck = null, !0)
+       let {
+         killerId: GV,
+         eyebrow: FV,
+         title: yV,
+         detail: IV,
+         state: dV
+       } = VV;
+       return (0, KV.jsxs)(iV.e, {
+         level: 3,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== GV && (0, KV.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, KV.jsx)(fV.b, {
+             playerId: GV
+           })
+ ... (23 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1199-L1202` → after: `L1120-L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1120-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1120-L1125) · [Before (L1199-L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1199-L1202)

```diff
-   8002: (kk, mk, Gk) => {
-     var Qk = Gk(8008);
- 
-     function hk() {}
+   65331: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => lV
+     });
+     var kV = FV(76),
+       iV = FV(4327);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1204-L1209` → after: `L1127-L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1127-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1127-L1132) · [Before (L1204-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1204-L1209)

```diff
-     function ck() {}
-     ck.resetWarningCache = hk, kk.exports = function() {
-       function kk(kk, mk, Gk, hk, ck, xk) {
-         if (xk !== Qk) {
-           var Hk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Hk.name = "Invariant Violation", Hk
+     function lV(VV) {
+       (0, kV.useEffect)((() => {
+         if (!VV) return;
+         const GV = (0, iV.I)(iV.C);
+         return () => {
+           GV(), (0, iV.m)()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1211-L1240` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1134) · [Before (L1211-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1211-L1240)

```diff
-       }
- 
-       function mk() {
-         return kk
-       }
-       kk.isRequired = kk;
-       var Gk = {
-         array: kk,
-         bigint: kk,
-         bool: kk,
-         func: kk,
-         number: kk,
-         object: kk,
-         string: kk,
-         symbol: kk,
-         any: kk,
- ... (14 more removed lines; see GitHub link above)
+       }), [VV])
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1243-L1250` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1137) · [Before (L1243-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1243-L1250)

```diff
-   7997: (kk, mk, Gk) => {
-     kk.exports = Gk(8002)()
-   },
-   8008: kk => {
-     kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   38751: () => {},
-   8058: (kk, mk, Gk) => {
+   65323: (VV, GV, FV) => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1252-L1261` → after: `L1139-L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1139-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1139-L1140) · [Before (L1252-L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1252-L1261)

```diff
-       b: () => Hk,
-       f: () => xk,
-       h: () => Qk,
-       i: () => Xk,
-       m: () => jk,
-       o: () => hk,
-       s: () => ck,
-       v: () => dk,
-       x: () => Zk,
-       z: () => Mk
+       e: () => lV,
+       i: () => fV
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1263` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1142-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1142-L1143) · [Before (L1263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1263)

```diff
-     const Qk = 5;
+     var kV = FV(76);
+     const iV = 3e3;
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1265-L1301` → after: `L1145-L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1145-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1145-L1146) · [Before (L1265-L1301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1265-L1301)

```diff
-     function hk(kk) {
-       return kk === Qk
-     }
- 
-     function ck(kk) {
-       return [...kk.features]
-     }
-     const xk = 262144,
-       Hk = 256,
-       Jk = 256;
- 
-     function dk(kk) {
-       if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
-       const mk = [];
-       for (const [Gk, Qk] of Object.entries(kk)) {
-         if ("string" !== typeof Qk) return `${Gk} isn't text.`;
- ... (21 more removed lines; see GitHub link above)
+     function lV(VV, GV) {
+       return VV >= GV - iV
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1304-L1307` → after: `L1149-L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1149-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1149-L1158) · [Before (L1304-L1307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1304-L1307)

```diff
-     function Zk(kk) {
-       const mk = {};
-       for (const Gk of kk) mk[Gk.path] = Gk.source;
-       return mk
+     function fV(VV, GV) {
+       var FV;
+       const iV = (0, kV.useRef)(performance.now()),
+         fV = (0, kV.useRef)(GV);
+       !GV && fV.current && (iV.current = performance.now()), fV.current = GV;
+       const KV = (0, kV.useRef)(null);
+       return VV && lV(VV.at, iV.current) && (KV.current = {
+         diedAt: iV.current,
+         wire: VV.wire
+       }), (null === (FV = KV.current) || void 0 === FV ? void 0 : FV.diedAt) === iV.current ? KV.current.wire : null
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1311` → after: `L1173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1173) · [Before (L1311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1311)

```diff
-       return kk < mk ? -1 : kk > mk ? 1 : 0
+       (0, kV.d)(null === GV ? null : VV, GV, iV)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1315-L1318` → after: `L1183-L1189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1183-L1189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1183-L1189) · [Before (L1315-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1315-L1318)

```diff
-       const mk = new TextEncoder;
-       let Gk = 0;
-       for (const {
-           source: Qk
+       const [GV, FV] = (0, kV.useReducer)((VV => VV + 1), 0);
+       (0, kV.useEffect)((() => {
+         const GV = VV - performance.now();
+         if (0 === VV || GV <= 0) return;
+         const kV = window.setTimeout(FV, Math.ceil(GV));
+         return () => {
+           window.clearTimeout(kV)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1320-L1328` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1191) · [Before (L1320-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1320-L1328)

```diff
-         of kk) Gk += mk.encode(Qk).byteLength;
-       return Gk
-     }
- 
-     function nk(kk) {
-       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
-       if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
-       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
-       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
+       }), [VV, GV])
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1330` → after: `L1193-L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1193-L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1193-L1202) · [Before (L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1330)

```diff
-     const ek = /^(.*)\[rot\[([1-4])$/;
+   },
+   65264: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => KV,
+       e: () => lV,
+       i: () => fV,
+       j: () => kV,
+       k: () => iV
+     });
+     const kV = "lobbyMapVote";
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1333-L1429` → after: `L1205-L1206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1205-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/144.js#L1205-L1206) · [Before (L1333-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/144.js#L1333-L1429)

```diff
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const Qk = new Map;
-       mk.forEach(((kk, mk) => {
-         let {
-           numAnimStates: Gk,
-           animStartIdx: hk
-         } = kk;
-         for (let ck = 1; ck < Gk; ck++) Qk.set(hk + ck - 1, mk)
-       }));
-       const hk = Object.entries(kk),
-         ck = new Map;
-       for (const [Xk, Uk] of hk) {
-         const kk = ek.exec(Xk);
-         "1" === kk?.[2] && ck.set(kk[1], Uk + 1)
-       }
-       const xk = kk => {
- ... (81 more removed lines; see GitHub link above)
+       const FV = VV.reduce(((VV, GV) => VV + GV[5]), 0);
+       return 0 === FV ? 0 === VV.length ? 0 : Math.round(100 / VV.length) : Math.round(VV[GV][5] / FV * 100)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/145.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/145.js` (87 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L4` → after: `L4-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L4-L491) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L4)

```diff
-   38753: (kk, mk, Gk) => {
+   38862: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       CreateCustomLobby: () => DV
+     });
+     var kV = FV(1649),
+       iV = (FV(38864), FV(7126)),
+       lV = FV(76),
+       fV = FV(2351),
+       KV = FV(1414),
+       yV = FV.n(KV),
+       IV = FV(5288),
+       dV = FV(1475),
+       XV = FV(1572),
+       MV = FV(3108),
+       LV = FV(1979),
+       jV = FV(38867),
+ ... (472 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L9-L17` → after: `L495-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L495-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L495-L532) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L9-L17)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1757),
-       ck = Gk(1424),
-       xk = Gk(1922),
-       Hk = Gk(6471),
-       Jk = Gk(7932),
-       dk = Gk(1500),
-       Zk = Gk(1533),
-       jk = Gk(1322);
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(7080),
+       KV = FV(1444);
+ 
+     function yV(VV) {
+       let {
+         locked: GV,
+         children: FV
+       } = VV;
+       const kV = (0, lV.useRef)(null),
+         yV = (0, fV.g)(kV, "y");
+       return (0, KV.jsx)("div", {
+         ref: kV,
+         className: iV()("CreateCustomLobbyBody", {
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L29` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L544) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L29)

```diff
-       } = (0, ck.F)();
+       } = (0, lV.D)();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L32` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L547) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L32)

```diff
-         children: [mk && (0, jk.jsx)(xk.b, {}), !mk && 0 === Gk.length && (0, jk.jsx)("div", {
+         children: [GV && (0, XV.jsx)(fV.c, {}), !GV && 0 === FV.length && (0, XV.jsx)("div", {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L35` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L550) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L35)

```diff
-         }), !mk && Gk.map((kk => (0, jk.jsx)(Hk.c, {
+         }), !GV && FV.map((VV => (0, XV.jsx)(KV.f, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L64` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L579) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L64)

```diff
-       } = (0, ck.F)(), [Hk, nk] = (0, Qk.useState)(null);
+       } = (0, lV.D)(), [KV, LV] = (0, kV.useState)(null);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L77` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L592) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L77)

```diff
-             }), (0, jk.jsx)(dk.c, {
+             }), (0, XV.jsx)(IV.e, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L90` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L605) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L90)

```diff
-         }), null !== Hk && (0, jk.jsx)(Jk.j, {
+         }), null !== KV && (0, XV.jsx)(yV.h, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L121` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L636) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L121)

```diff
-   7909: (kk, mk, Gk) => {
+   7988: (VV, GV, FV) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L125` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L640) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L125)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L127-L133` → after: `L642-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L642-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L642-L648) · [Before (L127-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L127-L133)

```diff
-       ck = Gk(1807),
-       xk = Gk(1922),
-       Hk = Gk(5240),
-       Jk = Gk(822),
-       dk = Gk(5189),
-       Zk = Gk(6507),
-       jk = Gk(1322);
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L140-L141` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L655-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L655-L656) · [Before (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L140-L141)

```diff
-         Qk = (0, dk.c)(mk, Gk),
-         Mk = (0, Hk.e)(Qk),
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L145` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L660) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L145)

```diff
-         children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L148` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L663) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L148)

```diff
-           className: hk()("SchematicImage", Zk.f, {
+           className: iV()("SchematicImage", dV.h, {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L151-L152` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L666-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L666-L667) · [Before (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L151-L152)

```diff
-           style: (0, Zk.d)(Mk),
-           children: (0, jk.jsx)(Zk.b, {
+           style: (0, dV.g)(MV),
+           children: (0, XV.jsx)(dV.d, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L157` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L672) · [Before (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L157)

```diff
-           children: (0, jk.jsx)(ck.c, {
+           children: (0, XV.jsx)(lV.e, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L164` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L679) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L164)

```diff
-   8039: (kk, mk, Gk) => {
+   8111: (VV, GV, FV) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L166` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L681) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L166)

```diff
-       d: () => Uk
+       c: () => eV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L168-L169` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L683-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L683-L684) · [Before (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L168-L169)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L171-L180` → after: `L686-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L686-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L686-L695) · [Before (L171-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L171-L180)

```diff
-       xk = Gk(7991),
-       Hk = Gk(1922),
-       Jk = Gk(1424),
-       dk = Gk(6147),
-       Zk = Gk(6296),
-       jk = Gk(1807),
-       Mk = Gk(6154),
-       nk = Gk(8048),
-       ek = Gk(8064),
-       Xk = Gk(1322);
+       fV = FV(8070),
+       KV = FV(1988),
+       yV = FV(1565),
+       IV = FV(6152),
+       dV = FV(6328),
+       XV = FV(1897),
+       MV = FV(6159),
+       LV = FV(8115),
+       jV = FV(8133),
+       RV = FV(1444);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L192` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L707) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L192)

```diff
-       } = (0, Jk.F)(), [qk, Ck] = (0, Qk.useState)(!1), [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(null), Ik = (0, Qk.useRef)(null);
+       } = (0, yV.D)(), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)([]), cV = (0, kV.useRef)(null);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L194` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L709) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L194)

```diff
-         Ck(!0);
+         OV(!0), TV([]), cV.current = null;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L196-L197` → after: `L711-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L711-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L711-L715) · [Before (L196-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L196-L197)

```diff
-           const mk = await (0, dk.o)(kk);
-           if ("customGame" === lk && (0, Zk.h)(mk)) return void Pk(pk(Zk.b));
+           const {
+             texturePackJson: GV,
+             warnings: kV
+           } = await (0, IV.l)(VV);
+           if ("customGame" === YV && (0, dV.l)(GV)) return void qV(wV(dV.c));
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L205` → after: `L723-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L723-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L723-L731) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L205)

```diff
-           Pk(null), ik(null), hk(mk), Ik.current = mk,
+           qV(null);
+           const lV = kV.map((VV => {
+             let {
+               translationKey: GV,
+               params: FV
+             } = VV;
+             return (0, LV.f)(wV, GV, FV)
+           }));
+           TV(lV), iV(GV), cV.current = GV,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L208` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L734) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L208)

```diff
-               Qk && Gk.e(298).then((() => Gk(39384))).then((Gk => {
+               kV && FV.e(297).then((() => FV(39537))).then((FV => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L214-L215` → after: `L740-L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L740-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L740-L742) · [Before (L214-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L214-L215)

```diff
-                 const Hk = hk(kk.metaData);
-                 mk(xk(Hk, ck(Hk, Qk, !1)))
+                 const KV = iV(VV.metaData),
+                   yV = fV(KV, lV(KV, kV, !1));
+                 yV && GV(yV)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L220` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L747) · [Before (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L220)

```diff
-               Ik.current === mk && ik(kk)
+               cV.current === GV && TV([...lV, VV])
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L223-L225` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L750-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L750-L752) · [Before (L223-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L223-L225)

```diff
-           if (mk instanceof Mk.d) {
-             const kk = "customTexturePack:invalidPack" !== mk.translationKey || (0, ek.d)() ? mk.translationKey : "customTexturePack:invalidPackZip";
-             Pk((0, nk.i)(pk, kk, mk.params))
+           if (GV instanceof MV.b) {
+             const VV = "customTexturePack:invalidPack" !== GV.translationKey || (0, jV.c)() ? GV.translationKey : "customTexturePack:invalidPackZip";
+             qV((0, LV.f)(wV, VV, GV.params))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L236` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L763) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L236)

```diff
-       } = (0, xk.d)({
+       } = (0, fV.c)({
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L256-L258` → after: `L783-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L783-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L783-L789) · [Before (L256-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L256-L258)

```diff
-         }), Lk && (0, Xk.jsx)("div", {
-           className: "CustomTextureError",
-           children: Lk
+         }), AV.length > 0 && (0, RV.jsxs)("div", {
+           className: "CustomTexturePackWarnings",
+           children: [(0, RV.jsx)("div", {
+             children: wV("customTexturePack:loadedWithSkips")
+           }), AV.map((VV => (0, RV.jsx)("div", {
+             children: VV
+           }, VV)))]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L272` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L803) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L272)

```diff
-             children: (0, Xk.jsx)(Hk.b, {})
+             children: (0, RV.jsx)(KV.c, {})
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L276` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L807) · [Before (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L276)

```diff
-               children: (0, Xk.jsx)(jk.c, {
+               children: (0, RV.jsx)(XV.e, {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L286` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L817) · [Before (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L286)

```diff
-               children: (0, Xk.jsx)(jk.c, {
+               children: (0, RV.jsx)(XV.e, {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L291` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L822) · [Before (L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L291)

```diff
-               children: pk((0, ek.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+               children: wV((0, jV.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L304` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L835) · [Before (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L304)

```diff
-   8064: (kk, mk, Gk) => {
+   8133: (VV, GV, FV) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L307` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L838) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L307)

```diff
-       d: () => dk
+       c: () => IV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L309-L314` → after: `L840-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L840-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L840-L845) · [Before (L309-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L309-L314)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1913),
-       ck = Gk(1424),
-       xk = Gk(110),
-       Hk = Gk(6081),
-       Jk = Gk(1322);
+     var kV = FV(76),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(116),
+       KV = FV(6088),
+       yV = FV(1444);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L328` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L859) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L328)

```diff
-       } = (0, ck.F)(), jk = (0, Qk.useRef)(null);
+       } = (0, lV.D)(), XV = (0, kV.useRef)(null);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L348` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L879) · [Before (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L348)

```diff
-             (0, Hk.f)(jk.current)
+             (0, KV.d)(XV.current)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L355` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L886) · [Before (L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L355)

```diff
-   8032: (kk, mk, Gk) => {
+   8107: (VV, GV, FV) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L357-L358` → after: `L888-L889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L888-L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L888-L889) · [Before (L357-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L357-L358)

```diff
-       d: () => Xk,
-       g: () => Uk
+       b: () => RV,
+       d: () => eV
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L360-L363` → after: `L891-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L891-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L891-L894) · [Before (L360-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L360-L363)

```diff
-     var Qk = Gk(6147),
-       hk = Gk(3021),
-       ck = Gk(68),
-       xk = Gk(1291),
+     var kV = FV(6152),
+       iV = FV(3054),
+       lV = FV(76),
+       fV = FV(1414),
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L365-L366` → after: `L896-L897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L896-L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L896-L897) · [Before (L365-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L365-L366)

```diff
-       Jk = Gk(1500),
-       dk = Gk(1922),
+       yV = FV(1649),
+       IV = FV(1988),
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L368-L371` → after: `L899-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L899-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L899-L902) · [Before (L368-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L368-L371)

```diff
-       jk = Gk(1757),
-       Mk = Gk(8039),
-       nk = Gk(8072),
-       ek = Gk(1322);
+       XV = FV(1863),
+       MV = FV(8111),
+       LV = FV(8140),
+       jV = FV(1444);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L378-L380` → after: `L909-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L909-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L909-L911) · [Before (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L378-L380)

```diff
-         Zk.b.setFromJson(kk, "player");
-         const Gk = Zk.b.saveTexturePack(),
-           Qk = Zk.b.toJson();
+         dV.e.setFromJson(VV, "player");
+         const FV = dV.e.saveTexturePack(),
+           kV = dV.e.toJson();
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L386-L387` → after: `L917-L918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L917-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L917-L918) · [Before (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L386-L387)

```diff
-         if (Zk.b.getId() !== kk.metaData.id) {
-           if (Zk.b.getId() === hk.o.CUSTOM && Zk.b.getFromFolderName()) {
+         if (dV.e.getId() !== VV.metaData.id) {
+           if (dV.e.getId() === iV.r.CUSTOM && dV.e.getFromFolderName()) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L403` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L934) · [Before (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L403)

```diff
-         Jk = [Hk, ...Object.values(hk.o).filter((kk => kk !== Hk))];
+         yV = [KV, ...Object.values(iV.r).filter((VV => VV !== KV))];
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L411` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L942) · [Before (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L411)

```diff
-               isSelected: kk === Zk.b.getId(),
+               isSelected: VV === dV.e.getId(),
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L414-L415` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L945-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L945-L946) · [Before (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L414-L415)

```diff
-           }), Zk.b.getId() === hk.o.CUSTOM && (0, ek.jsx)(Mk.d, {
-             folderName: null !== (kk = Zk.b.getFromFolderName()) && void 0 !== kk ? kk : null,
+           }), dV.e.getId() === iV.r.CUSTOM && (0, jV.jsx)(MV.c, {
+             folderName: null !== (VV = dV.e.getFromFolderName()) && void 0 !== VV ? VV : null,
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L434` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L965) · [Before (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L434)

```diff
-         (0, Qk.l)(mk).then((kk => {
+         (0, kV.j)(GV).then((VV => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L436` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L967) · [Before (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L436)

```diff
-           kk && (qk.current = kk, Mk(!1), Xk(qk.current.metaData.name), gk(qk.current.metaData.author), pk(null !== (mk = qk.current.metaData.previewImage) && void 0 !== mk ? mk : ""))
+           VV && (oV.current = VV, MV(!1), RV(oV.current.metaData.name), gV(oV.current.metaData.author), wV(null !== (GV = oV.current.metaData.previewImage) && void 0 !== GV ? GV : ""))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L438` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L969) · [Before (L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L438)

```diff
-           console.warn(`Failed to fetch texture pack ${mk}`, kk)
+           console.warn(`Failed to fetch texture pack ${GV}`, VV)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L440` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/145.js#L971) · [Before (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/145.js#L440)

```diff
-       }), [mk]), (0, ek.jsxs)(Jk.c, {
+       }), [GV]), (0, jV.jsxs)(yV.e, {
```
