# Changed — Bundle Modifications Report (Part 128 / 129)

- **Updated at**: `2026-12-27T20:02 JST`
- **Part**: `128 / 129` (**360** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 127](part-127.md) · [Part 129 →](part-129.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (2338 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1773. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28090` → after: `L27611-L27619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27611-L27619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27611-L27619) · [Before (L28090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28090)

```diff
-                   case Gi.d.ANONYMOUS:
+                   case nQ.LOGIN:
+                     return this.getOrCreateUserContext(rZ.e.ANONYMOUS, fZ);
+                   case nQ.LINK:
+                     return this.getLinkTargetContext()
+                 }
+               };
+               return await (async () => {
+                 switch (ZZ) {
+                   case rZ.e.ANONYMOUS:
```

#### 1774. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28095-L28097` → after: `L27624-L27626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27624-L27626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27624-L27626) · [Before (L28095-L28097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28095-L28097)

```diff
-                   case Gi.d.GOOGLE:
-                   case Gi.d.APPLE:
-                   case Gi.d.MICROSOFT: {
+                   case rZ.e.GOOGLE:
+                   case rZ.e.APPLE:
+                   case rZ.e.MICROSOFT: {
```

#### 1775. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28118` → after: `L27647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27647) · [Before (L28118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28118)

```diff
-                           return ei ? "auth/popup-closed-by-user" === Ui.code || "auth/cancelled-popup-request" === Ui.code ? (mi = !1, Ri = Ui.code, li = "sign_in_closed") : (Ri = (0, Nu.m)(Ui.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === Ui.code ? li … [truncated]
+                           return aZ ? "auth/popup-closed-by-user" === QZ.code || "auth/cancelled-popup-request" === QZ.code ? (pZ = !1, sZ = QZ.code, yZ = "sign_in_closed") : (sZ = (0, Uf.k)(QZ.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === QZ.code ? yZ … [truncated]
```

#### 1776. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28135` → after: `L27664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27664) · [Before (L28135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28135)

```diff
-                   case Gi.d.DISCORD: {
+                   case rZ.e.DISCORD: {
```

#### 1777. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28138` → after: `L27667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27667) · [Before (L28138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28138)

```diff
-                       const ei = eU(ii, Ui).then((async Ui => {
+                       const aZ = (0, Bf.d)(ZZ, QZ).then((async QZ => {
```

#### 1778. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28145` → after: `L27674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27674) · [Before (L28145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28145)

```diff
-                       return UU(ei), await ei
+                       return (0, ZQ.i)(aZ), await aZ
```

#### 1779. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28154` → after: `L27683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27683) · [Before (L28154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28154)

```diff
-                           if ((0, Bu.c)(ii)) throw new Ue(Gi.d.DISCORD, Gi.h, {
+                           if ((0, jf.e)(ZZ)) throw new Za(rZ.e.DISCORD, rZ.i, {
```

#### 1780. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28171-L28172` → after: `L27700-L27701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27700-L27701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27700-L27701) · [Before (L28171-L28172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28171-L28172)

```diff
-                           ui = (0, Bu.c)(mi);
-                         throw new Ue(Gi.d.DISCORD, ui ? Gi.h : null !== (Wi = null === mi || void 0 === mi ? void 0 : mi.error) && void 0 !== Wi ? Wi : null === mi || void 0 === mi ? void 0 : mi.message, {
+                           fZ = (0, jf.e)(pZ);
+                         throw new Za(rZ.e.DISCORD, fZ ? rZ.i : null !== (GZ = null === pZ || void 0 === pZ ? void 0 : pZ.error) && void 0 !== GZ ? GZ : null === pZ || void 0 === pZ ? void 0 : pZ.message, {
```

#### 1781. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28185` → after: `L27714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27714) · [Before (L28185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28185)

```diff
-                   case Gi.d.CRAZY_GAMES: {
+                   case rZ.e.CRAZY_GAMES: {
```

#### 1782. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28189-L28194` → after: `L27718-L27723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27718-L27723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27718-L27723) · [Before (L28189-L28194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28189-L28194)

```diff
-                     if (null === Ui) throw (0, Cu.n)(null !== (mi = Ki.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== mi ? mi : "unknown", !ii);
-                     const [Ri, li] = await Promise.all([Ie(Ui, (() => {
-                       this.hadCrazyGamesUser = !0
-                     })), Wi()]), Ii = await async function(ii, ui) {
-                       if (!ii) throw new Ue(Gi.d.CRAZY_GAMES, "No CrazyGames token");
-                       return await Se(Gi.d.CRAZY_GAMES, "/index/crazy-games/context", {
+                     if (null === QZ) throw (0, fQ.t)(null !== (pZ = PZ.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== pZ ? pZ : "unknown", !ZZ);
+                     const [sZ, yZ] = await Promise.all([Na(QZ), GZ()]);
+                     this.hadCrazyGamesToken = !0;
+                     const NZ = await async function(ZZ, fZ) {
+                       if (!ZZ) throw new Za(rZ.e.CRAZY_GAMES, "No CrazyGames token");
+                       return await Ia(rZ.e.CRAZY_GAMES, "/index/crazy-games/context", {
```

#### 1783. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28197` → after: `L27726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27726) · [Before (L28197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28197)

```diff
-                     }(Ri, li), vi = Ii.includes(Gi.d.ANONYMOUS), Si = li.availableUserContextTypes.includes(Gi.d.CRAZY_GAMES), Pi = ei ? null === (0, Bi.e)() : await Bi.h;
+                     }(sZ, yZ), gZ = NZ.includes(rZ.e.ANONYMOUS), IZ = yZ.availableUserContextTypes.includes(rZ.e.CRAZY_GAMES), CZ = !gZ && IZ, KZ = aZ ? null === (0, lZ.c)() : await lZ.i;
```

#### 1784. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28199` → after: `L27728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27728) · [Before (L28199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28199)

```diff
-                     if (Pi ? (console.log("CrazyGames user type: first time"), Di = !0) : vi || Si ? (console.log("CrazyGames user type: automatic tie required"), Di = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), Di = await Ui.doesUserWant … [truncated]
+                     if (KZ ? (console.log("CrazyGames user type: first time"), vZ = !0) : gZ || IZ ? (console.log("CrazyGames user type: automatic tie required"), vZ = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), vZ = await QZ.doesUserWant … [truncated]
```

#### 1785. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28202-L28212` → after: `L27731-L27749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27731-L27749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27731-L27749) · [Before (L28202-L28212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28202-L28212)

```diff
-                     const Zi = Pi && !vi;
-                     return await async function(ii, ui, Ui, ei) {
-                       if (!ii) throw new Ue(Gi.d.CRAZY_GAMES, "No CrazyGames token");
-                       return await Pe(Gi.d.CRAZY_GAMES, "/index/crazy-games/login", {
-                         crazyGamesToken: ii,
-                         preferCrazyGamesName: Ui,
-                         onlyLink: ei === tU.LINK
-                       }, ui, ei)
-                     }(Ri, li, Zi, ui)
-                   }
-                   case Gi.d.MSN: {
+                     const uZ = KZ && !gZ,
+                       qZ = await async function(ZZ, fZ, QZ, aZ) {
+                         if (!ZZ) throw new Za(rZ.e.CRAZY_GAMES, "No CrazyGames token");
+                         return await Ca(rZ.e.CRAZY_GAMES, "/index/crazy-games/login", {
+                           crazyGamesToken: ZZ,
+                           preferCrazyGamesName: QZ,
+                           onlyLink: aZ === nQ.LINK
+                         }, fZ, aZ)
+                       }(sZ, yZ, uZ, fZ);
+                     return CZ && this.getCurrentUserContext().then((() => {
+                       (0, qQ.reportAnalyticsClick)({
+                         id: "auth.login_done",
+                         value: hQ
+                       })
+                     })).catch((ZZ => {
+                       console.error("Failed to report a CrazyGames login's new account:", ZZ)
+ ... (3 more added lines; see GitHub link above)
```

#### 1786. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28216-L28217` → after: `L27753-L27754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27753-L27754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27753-L27754) · [Before (L28216-L28217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28216-L28217)

```diff
-                     }, mi = (await Se(Gi.d.MSN, "/index/msn/context", Ri, ei)).includes(Gi.d.ANONYMOUS);
-                     return await Pe(Gi.d.MSN, "/index/msn/login", {
+                     }, pZ = (await Ia(rZ.e.MSN, "/index/msn/context", sZ, aZ)).includes(rZ.e.ANONYMOUS);
+                     return await Ca(rZ.e.MSN, "/index/msn/login", {
```

#### 1787. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28219` → after: `L27756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27756) · [Before (L28219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28219)

```diff
-                       preferMsnName: await Bi.h && !mi,
+                       preferMsnName: await lZ.i && !pZ,
```

#### 1788. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28224` → after: `L27761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27761) · [Before (L28224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28224)

```diff
-                     throw new Error(`Unknown user context type: ${ii}`)
+                     throw new Error(`Unknown user context type: ${ZZ}`)
```

#### 1789. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28226-L28229` → after: `L27763-L27764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27763-L27764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27763-L27764) · [Before (L28226-L28229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28226-L28229)

```diff
-               })().finally((() => {
-                 mi && (this.isMakingCrazyGamesContext = !1)
-               })).then((ui => (this.userContexts.set(ii, ui), ji.i.setItem("recentlyPlayedGames", ui.getRecentlyPlayedGames()), this.onFirstUserContext(ui), ui))).catch((ui => {
-                 throw this.userContexts.delete(ii), new Error(`Failed to create ${ii} user context: ${ui.message}`, {
+               })().then((fZ => (this.userContexts.set(ZZ, fZ), eZ.j.setItem("recentlyPlayedGames", fZ.getRecentlyPlayedGames()), this.onFirstUserContext(fZ), fZ))).catch((fZ => {
+                 throw this.userContexts.delete(ZZ), new Error(`Failed to create ${ZZ} user context: ${fZ.message}`, {
```

#### 1790. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28237` → after: `L27772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27772) · [Before (L28237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28237)

```diff
-             return FU ??= new QU((ii => xU.runLoginJob(ii)), Du.appBridge, Ju.c, (0, WU.b)(WU.p)), FU
+             return kQ ??= new KQ((ZZ => VQ.runLoginJob(ZZ)), If.appBridge, xf.b, (0, QQ.d)(QQ.l)), kQ
```

#### 1791. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28242-L28243` → after: `L27777-L27778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27777-L27778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27777-L27778) · [Before (L28242-L28243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28242-L28243)

```diff
-             const ii = Yi.h.subscribe("userContextUpdated", (ui => {
-               null !== ui.type && (Yi.h.unsubscribe(ii), console.log(`Boot login: ${ui.type}, set ${Math.round(performance.now())} ms after page start`))
+             const ZZ = hZ.l.subscribe("userContextUpdated", (fZ => {
+               null !== fZ.type && (hZ.l.unsubscribe(ZZ), console.log(`Boot login: ${fZ.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1792. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28248-L28249` → after: `L27784-L27785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27784-L27785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27784-L27785) · [Before (L28248-L28249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28248-L28249)

```diff
-               if (null !== Uu || ii || (0, wi.isMobileApp)() || (0, bi.isDiscordClient)() || !(0, Ei.j)()) return;
-               const ui = (0, Bi.f)((0, Bi.k)());
+               if (null !== Zf || ZZ || (0, mZ.isMobileApp)() || (0, TZ.isDiscordClient)() || !(0, EZ.m)()) return;
+               const fZ = (0, lZ.g)((0, lZ.m)());
```

#### 1793. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28255` → after: `L27791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27791) · [Before (L28255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28255)

```diff
-                   token: fi.h.whenTurnstileLoaded().then((() => (0, Ei.u)() ? fi.h.getTurnstileToken(ui, "boot", Ui.signal, Ni.e) : fi.h.getTurnstileToken(ui, "boot", Ui.signal))).then((ii => (ei.issuedAt = Date.now(), ii))),
+                   token: tZ.i.whenTurnstileLoaded().then((() => (0, EZ.v)() ? tZ.i.getTurnstileToken(fZ, "boot", QZ.signal, iZ.d) : tZ.i.getTurnstileToken(fZ, "boot", QZ.signal))).then((ZZ => (aZ.issuedAt = Date.now(), ZZ))),
```

#### 1794. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28260-L28261` → after: `L27796-L27797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27796-L27797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27796-L27797) · [Before (L28260-L28261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28260-L28261)

```diff
-                 ei.timedOut = (0, fi.e)(ii)
-               })), (0, uu.k)("a"), Uu = ei
+                 aZ.timedOut = (0, tZ.c)(ZZ)
+               })), (0, BZ.h)("a"), Zf = aZ
```

#### 1795. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28267-L28271` → after: `L27803-L27808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27803-L27808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27803-L27808) · [Before (L28267-L28271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28267-L28271)

```diff
-             const Wi = [],
-               mi = await Ki.bloxdSdkManager.firebase();
-             null !== (null !== (ii = await (null === mi || void 0 === mi ? void 0 : mi.getCurrentUser(Gi.d.GOOGLE))) && void 0 !== ii ? ii : null) && Wi.push(Gi.d.GOOGLE);
-             null !== (null !== (ui = await (null === mi || void 0 === mi ? void 0 : mi.getCurrentUser(Gi.d.APPLE))) && void 0 !== ui ? ui : null) && Wi.push(Gi.d.APPLE);
-             null !== (null !== (Ui = await (null === mi || void 0 === mi ? void 0 : mi.getCurrentUser(Gi.d.MICROSOFT))) && void 0 !== Ui ? Ui : null) && Wi.push(Gi.d.MICROSOFT);
+             const GZ = [];
+             let pZ = null;
+             const yZ = await PZ.bloxdSdkManager.firebase();
+             null !== (null !== (ZZ = await (null === yZ || void 0 === yZ ? void 0 : yZ.getCurrentUser(rZ.e.GOOGLE))) && void 0 !== ZZ ? ZZ : null) && GZ.push(rZ.e.GOOGLE);
+             null !== (null !== (fZ = await (null === yZ || void 0 === yZ ? void 0 : yZ.getCurrentUser(rZ.e.APPLE))) && void 0 !== fZ ? fZ : null) && GZ.push(rZ.e.APPLE);
+             null !== (null !== (QZ = await (null === yZ || void 0 === yZ ? void 0 : yZ.getCurrentUser(rZ.e.MICROSOFT))) && void 0 !== QZ ? QZ : null) && GZ.push(rZ.e.MICROSOFT);
```

#### 1796. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28273-L28274` → after: `L27810-L27815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27810-L27815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27810-L27815) · [Before (L28273-L28274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28273-L28274)

```diff
-             null !== li && OU(li, xU);
-             null !== (null !== (ei = await (null === li || void 0 === li ? void 0 : li.getCurrentUser().catch((ii => (console.error("Failed to get the current CrazyGames user:", ii), null))))) && void 0 !== ei ? ei : null) && Wi.push(Gi.d.CRAZY_GAMES);
+             if (null !== NZ) oQ(NZ, VQ);
+             else if ("crazygames" === TZ.siteUsed) {
+               var gZ;
+               pZ = (0, fQ.t)(null !== (gZ = PZ.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== gZ ? gZ : "unknown", !1)
+             }
+             null !== (null !== (aZ = await (null === NZ || void 0 === NZ ? void 0 : NZ.getCurrentUser().catch((ZZ => (console.error("Failed to get the current CrazyGames user:", ZZ), pZ = (0, fQ.m)("user", ZZ), null))))) && void 0 !== aZ ? aZ : null) && GZ.push(rZ.e.CRAZY_GAMES);
```

#### 1797. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28276-L28288` → after: `L27817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27817) · [Before (L28276-L28288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28276-L28288)

```diff
-             if (null !== Ii) ! function(ii) {
-                 uU("discord_sdk_ready", performance.now(), null !== ii.getCurrentChannelAndGuild().guildId ? "discord_server" : "discord_dm")
-               }(Ii), Wi.push(Gi.d.DISCORD),
-               function(ii) {
-                 let ui = null;
-                 Yi.h.subscribe("userContextUpdated", (Ui => {
-                   null !== Ui.type && Ui.type !== ui && (ui = Ui.type, ii.getCurrentDiscordContext().then((ii => {
-                     null !== ii && Yi.h.dS("discordContextUpdated", ii)
-                   })).catch((ii => {
-                     console.error("Failed to read the Discord Activity's channel:", ii)
-                   })))
-                 }))
-               }(Ii);
+             if (null !== IZ)(0, ZQ.l)(IZ), GZ.push(rZ.e.DISCORD), (0, Bf.j)(IZ);
```

#### 1798. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28290` → after: `L27819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27819) · [Before (L28290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28290)

```diff
-               (await Ki.bloxdSdkManager.discord()).hasCurrentUser() && Wi.push(Gi.d.DISCORD)
+               (await PZ.bloxdSdkManager.discord()).hasCurrentUser() && GZ.push(rZ.e.DISCORD)
```

#### 1799. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28293-L28294` → after: `L27822-L27823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27822-L27823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27822-L27823) · [Before (L28293-L28294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28293-L28294)

```diff
-             null !== (null !== (Ri = await (null === vi || void 0 === vi ? void 0 : vi.getSignedInUser())) && void 0 !== Ri ? Ri : null) && Wi.push(Gi.d.MSN);
-             AU && (0 === Wi.length && await Du.appBridge.ready, yu.c.markHomepageLoadEnd());
+             null !== (null !== (sZ = await (null === CZ || void 0 === CZ ? void 0 : CZ.getSignedInUser())) && void 0 !== sZ ? sZ : null) && GZ.push(rZ.e.MSN);
+             YQ && (0 === GZ.length && await If.appBridge.ready, kf.b.markHomepageLoadEnd());
```

#### 1800. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28300` → after: `L27829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27829) · [Before (L28300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28300)

```diff
-               console.error(`Failed to set initial user context to ${Gi}:`, Si)
+               console.error(`Failed to set initial user context to ${vZ}:`, KZ), vZ === rZ.e.CRAZY_GAMES && (pZ = KZ)
```

#### 1801. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28306` → after: `L27840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27840) · [Before (L28306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28306)

```diff
-           const bU = Yi.h.HZ("bloxdRequiresUpdate", (() => {
+           const FQ = hZ.l.wq("bloxdRequiresUpdate", (() => {
```

#### 1802. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28314` → after: `L27848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27848) · [Before (L28314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28314)

```diff
-               Yi.h.HZ("updateBloxd", (() => {
+               hZ.l.wq("updateBloxd", (() => {
```

#### 1803. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28322` → after: `L27856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27856) · [Before (L28322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28322)

```diff
-               [mi.U]: bi.subsiteUsed
+               [pZ.bb]: TZ.subsiteUsed
```

#### 1804. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28331` → after: `L27865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27865) · [Before (L28331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28331)

```diff
-             const Wi = await (0, Bi.r)(),
+             const GZ = await (0, lZ.w)(),
```

#### 1805. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28335` → after: `L27869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27869) · [Before (L28335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28335)

```diff
-                 return (0, ji.q)(ui) ? ui : mi[ii.replaceAll("_", "").replace("Secure-", "")]
+                 return (0, eZ.w)(fZ) ? fZ : pZ[ZZ.replaceAll("_", "").replace("Secure-", "")]
```

#### 1806. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28346` → after: `L27880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27880) · [Before (L28346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28346)

```diff
-             vi["3PSIDMCSP"] === mi["3PSIDMCSP"] && (vi["3PSIDMCSP"] = (0, ei.d)((0, ci.f)(li.b))), (0, Bi.v)(vi["3PSIDMC"], {
+             gZ["3PSIDMCSP"] === pZ["3PSIDMCSP"] && (gZ["3PSIDMCSP"] = (0, aZ.d)((0, UZ.g)(yZ.d))), (0, lZ.C)(gZ["3PSIDMC"], {
```

#### 1807. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28348-L28349` → after: `L27882-L27883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27882-L27883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27882-L27883) · [Before (L28348-L28349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28348-L28349)

```diff
-             }), ui || yu.c.markHomepageLoadEnd(), MU && (await wU, MU = !1), Yi.h.unsubscribe(bU);
-             const Pi = await Iu((() => Ci.post(vi["3PSIDMC"], ((ii, Ui) => (vi["3PSIDMC"] = ii, Ye(`${Fi.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === BU ? {} : {
+             }), fZ || kf.b.markHomepageLoadEnd(), OQ && (await RQ, OQ = !1), hZ.l.unsubscribe(FQ);
+             const CZ = await yf((() => wZ.post(gZ["3PSIDMC"], ((ZZ, QZ) => (gZ["3PSIDMC"] = ZZ, ha(`${VZ.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === mQ ? {} : {
```

#### 1808. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28355` → after: `L27889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27889) · [Before (L28355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28355)

```diff
-                 vi["3PSIDMC"] = (0, Bi.x)()
+                 gZ["3PSIDMC"] = (0, lZ.E)()
```

#### 1809. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28379` → after: `L27913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27913) · [Before (L28379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28379)

```diff
-             return vi["3PSIDMCPP"] = zi, (0, iu.c)(!0 === Hi), new HU(Gi.d.ANONYMOUS, null, Di, Zi, Xi, vi, null, Qi, ii, di, null !== Oi && void 0 !== Oi ? Oi : [], null !== ti && void 0 !== ti ? ti : null, null !== gi && void 0 !== gi ? gi : null, null !== ri && void 0 !== ri ? … [truncated]
+             return gZ["3PSIDMCPP"] = zZ, (0, jZ.e)(!0 === dZ), new XQ(rZ.e.ANONYMOUS, null, KZ, vZ, uZ, gZ, null, qZ, ZZ, oZ, null !== JZ && void 0 !== JZ ? JZ : [], null !== cZ && void 0 !== cZ ? cZ : null, null !== WZ && void 0 !== WZ ? WZ : null, null !== SZ && void 0 !== SZ ? … [truncated]
```

#### 1810. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28390` → after: `L27924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27924) · [Before (L28390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28390)

```diff
-           class Ue extends Cu.f {
+           class Za extends fQ.d {
```

#### 1811. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28396` → after: `L27930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27930) · [Before (L28396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28396)

```diff
-               super(`Failed to log in with ${ii}: ${ui}`, null !== (Ui = ei.failure) && void 0 !== Ui ? Ui : "failed", ui, ei.providerCode), this.told = Ri
+               super(`Failed to log in with ${ZZ}: ${fZ}`, null !== (QZ = aZ.failure) && void 0 !== QZ ? QZ : "failed", fZ, aZ.providerCode), this.told = sZ
```

#### 1812. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28402-L28403` → after: `L27936-L27937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27936-L27937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27936-L27937) · [Before (L28402-L28403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28402-L28403)

```diff
-             if (ei === tU.LINK && Ui.type === Gi.d.ANONYMOUS && "linkedElsewhere" === (null === (Ri = (0, wu.u)(ui)) || void 0 === Ri ? void 0 : Ri.errorCode)) throw new Ue(ii, "its login is on another account", {
-               forceSignOut: !(0, Ii.b)(ii),
+             if (aZ === nQ.LINK && QZ.type === rZ.e.ANONYMOUS && "linkedElsewhere" === (null === (sZ = (0, wf.m)(fZ)) || void 0 === sZ ? void 0 : sZ.errorCode)) throw new Za(ZZ, "its login is on another account", {
+               forceSignOut: !(0, NZ.e)(ZZ),
```

#### 1813. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28413` → after: `L27947-L27948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27947-L27948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27947-L27948) · [Before (L28413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28413)

```diff
-             const Ui = Gi.k[ii];
+             let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "auth:loginFailed";
+             const aZ = rZ.l[ZZ];
```

#### 1814. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28415` → after: `L27950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27950) · [Before (L28415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28415)

```diff
-               title: "auth:loginFailed",
+               title: QZ,
```

#### 1815. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28430` → after: `L27965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27965) · [Before (L28430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28430)

```diff
-             const Wi = (0, Ii.b)(ii);
+             const GZ = (0, NZ.e)(ZZ);
```

#### 1816. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28432` → after: `L27967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27967) · [Before (L28432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28432)

```diff
-             const li = await Iu((() => Ye(`${Fi.clientSideServerUrls.indexUrl}${oU[ii]}`, (async () => ({
+             const yZ = await yf((() => ha(`${VZ.clientSideServerUrls.indexUrl}${UQ[ZZ]}`, (async () => ({
```

#### 1817. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28434` → after: `L27969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27969) · [Before (L28434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28434)

```diff
-                 throw mi = new(ki().AbortError)(ii instanceof Error ? ii : String(ii)), mi
+                 throw pZ = new(LZ().AbortError)(ZZ instanceof Error ? ZZ : String(ZZ)), pZ
```

#### 1818. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28441` → after: `L27976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27976) · [Before (L28441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28441)

```diff
-                 if (ii === Gi.d.GAME_CENTER && (0, wu.q)(ui)) throw ui
+                 if (ZZ === rZ.e.GAME_CENTER && (0, wf.k)(fZ)) throw fZ
```

#### 1819. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28444` → after: `L27979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27979) · [Before (L28444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28444)

```diff
-               if (ii !== Gi.d.GAME_CENTER) throw cU[ii](), new Cu.b(ii)
+               if (ZZ !== rZ.e.GAME_CENTER) throw PQ[ZZ](), new fQ.c(ZZ)
```

#### 1820. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28447-L28449` → after: `L27982-L27984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27982-L27984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27982-L27984) · [Before (L28447-L28449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28447-L28449)

```diff
-               if (ee(ii, ui, Ui, ei), Wi || ui === (null === (Ri = mi) || void 0 === Ri ? void 0 : Ri.originalError) || ui instanceof Cu.f) throw ui;
-               return console.error(`Bad response from the server when trying to login with ${ii} Firebase:`, ui), {
-                 error: (0, wu.r)(ui, `An error occurred on ${ii} login! Please report on discord what steps you took to get this error message.`)
+               if (fa(ZZ, fZ, QZ, aZ), GZ || fZ === (null === (sZ = pZ) || void 0 === sZ ? void 0 : sZ.originalError) || fZ instanceof fQ.d) throw fZ;
+               return console.error(`Bad response from the server when trying to login with ${ZZ} Firebase:`, fZ), {
+                 error: (0, wf.l)(fZ, (0, fQ.N)(`on ${ZZ} login`))
```

#### 1821. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28452` → after: `L27987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L27987) · [Before (L28452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28452)

```diff
-             if (li.error && Wi) throw new wu.h(`The index server refused the ${ii} credential: ${li.error}`);
+             if (yZ.error && GZ) throw new wf.e(`The index server refused the ${ZZ} credential: ${yZ.error}`);
```

#### 1822. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28482` → after: `L28017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28017) · [Before (L28482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28482)

```diff
-             console.log(`Successfully logged in with ${ii}:`, ui.accountId);
+             console.log(`Successfully logged in with ${ZZ}:`, fZ.accountId);
```

#### 1823. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28484-L28486` → after: `L28019-L28021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28019-L28021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28019-L28021) · [Before (L28484-L28486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28484-L28486)

```diff
-             return gi["3PSIDMCPP"] = Ii, (0, zU.c)(vi, !0 === Yi), new HU(ii, {
-               authProvider: Gi.k[ii]
-             }, Wi, mi, Pi, gi, vi, li, !0, Di, null !== Xi && void 0 !== Xi ? Xi : [], null !== Qi && void 0 !== Qi ? Qi : null, null !== si && void 0 !== si ? si : null, null !== Oi && void 0 !== Oi ? Oi : [], null !== ti && void 0 !== ti ? ti : 0, null !== Ti && void 0 !== Ti ? … [truncated]
+             return WZ["3PSIDMCPP"] = NZ, (0, vQ.d)(gZ, !0 === hZ), new XQ(ZZ, {
+               authProvider: rZ.l[ZZ]
+             }, GZ, pZ, CZ, WZ, gZ, yZ, !0, KZ, null !== uZ && void 0 !== uZ ? uZ : [], null !== qZ && void 0 !== qZ ? qZ : null, null !== nZ && void 0 !== nZ ? nZ : null, null !== JZ && void 0 !== JZ ? JZ : [], null !== cZ && void 0 !== cZ ? cZ : 0, null !== bZ && void 0 !== bZ ? … [truncated]
```

#### 1824. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28489` → after: `L28024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28024) · [Before (L28489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28489)

```diff
-             if (!ii) throw new Ue(Gi.d.DISCORD, "No Discord token");
+             if (!ZZ) throw new Za(rZ.e.DISCORD, "No Discord token");
```

#### 1825. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28514` → after: `L28049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28049) · [Before (L28514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28514)

```diff
-             } = await Iu((() => Ye(`${Fi.clientSideServerUrls.indexUrl}/index/discord/login`, {
+             } = await yf((() => ha(`${VZ.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1826. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28523-L28524` → after: `L28058-L28059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28058-L28059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28058-L28059) · [Before (L28523-L28524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28523-L28524)

```diff
-               ee(Gi.d.DISCORD, ii, ui, ei), console.error("Bad response from the server when trying to login with Discord:", ii), li = ii instanceof mi.d && 401 === ii.httpCode;
-               const Ri = null === (Ui = (0, wu.u)(ii)) || void 0 === Ui ? void 0 : Ui.errorCode;
+               fa(rZ.e.DISCORD, ZZ, fZ, aZ), console.error("Bad response from the server when trying to login with Discord:", ZZ), yZ = ZZ instanceof pZ.e && 401 === ZZ.httpCode;
+               const sZ = null === (QZ = (0, wf.m)(ZZ)) || void 0 === QZ ? void 0 : QZ.errorCode;
```

#### 1827. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28528` → after: `L28063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28063) · [Before (L28528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28528)

```diff
-                 error: (0, wu.r)(ii, (0, bi.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
+                 error: (0, wf.l)(ZZ, (0, TZ.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
```

#### 1828. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28531` → after: `L28066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28066) · [Before (L28531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28531)

```diff
-             if (Yi) throw new Ue(Gi.d.DISCORD, Yi, {
+             if (hZ) throw new Za(rZ.e.DISCORD, hZ, {
```

#### 1829. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28536-L28538` → after: `L28071-L28073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28071-L28073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28071-L28073) · [Before (L28536-L28538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28536-L28538)

```diff
-             return (0, bi.isDiscordClient)() && (await RU(ii, Xi), Zu.c.holdWebGpuForAccountLoss(ni)), console.log("Successfully logged in with Discord!"), Wi["3PSIDMCPP"] = Qi, (0, zU.c)(zi, !0 === qi), new HU(Gi.d.DISCORD, {
-               authProvider: Gi.k.DISCORD
-             }, vi, Pi, Di, Wi, zi, Zi, !(0, bi.isDiscordClient)(), di, null !== Oi && void 0 !== Oi ? Oi : [], null !== ti && void 0 !== ti ? ti : null, null !== ri && void 0 !== ri ? ri : null, null !== ki && void 0 !== ki ? ki : [], null !== ji && void 0 !== ji ? ji : 0, null ! … [truncated]
+             return (0, TZ.isDiscordClient)() && (await (0, Bf.h)(ZZ, uZ), Cf.e.holdWebGpuForAccountLoss(MZ)), console.log("Successfully logged in with Discord!"), GZ["3PSIDMCPP"] = qZ, (0, vQ.d)(zZ, !0 === AZ), new XQ(rZ.e.DISCORD, {
+               authProvider: rZ.l.DISCORD
+             }, gZ, CZ, KZ, GZ, zZ, vZ, !(0, TZ.isDiscordClient)(), oZ, null !== JZ && void 0 !== JZ ? JZ : [], null !== cZ && void 0 !== cZ ? cZ : null, null !== SZ && void 0 !== SZ ? SZ : null, null !== LZ && void 0 !== LZ ? LZ : [], null !== eZ && void 0 !== eZ ? eZ : 0, null ! … [truncated]
```

#### 1830. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28540-L28549` → after: `L28075-L28081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28075-L28081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28075-L28081) · [Before (L28540-L28549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28540-L28549)

```diff
-           async function Ie(ii, ui) {
-             const Ui = (ii, ui) => {
-                 var Ui;
-                 return new Cu.f(String(null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.message) && void 0 !== Ui ? Ui : ui), "failed", void 0, (0, Cu.k)(ii, ui), {
-                   cause: ui
-                 })
-               },
-               ei = null !== await ii.getCurrentUser().catch((ii => {
-                 throw Ui("user", ii)
-               })) ? "token" : await async function(ii) {
+           const ya = 250,
+             ra = 1e3;
+           async function Na(ZZ) {
+             const fZ = await ZZ.getCurrentUser().catch((ZZ => {
+                 throw (0, fQ.m)("user", ZZ)
+               })),
+               QZ = null !== fZ ? "token" : await async function(ZZ) {
```

#### 1831. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28553-L28555` → after: `L28085-L28087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28085-L28087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28085-L28087) · [Before (L28553-L28555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28553-L28555)

```diff
-                   if ((0, Cu.s)(ui)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
-                   const ii = (0, Cu.L)(ui);
-                   throw new Ue(Gi.d.CRAZY_GAMES, null !== ii ? ui.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
+                   if ((0, fQ.x)(fZ)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
+                   const ZZ = (0, fQ.K)(fZ);
+                   throw new Za(rZ.e.CRAZY_GAMES, null !== ZZ ? fZ.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
```

#### 1832. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28558-L28559` → after: `L28090-L28091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28090-L28091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28090-L28091) · [Before (L28558-L28559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28558-L28559)

```diff
-                     failure: null !== ii && void 0 !== ii ? ii : "failed",
-                     providerCode: (0, Cu.k)("prompt", ui)
+                     failure: null !== ZZ && void 0 !== ZZ ? ZZ : "failed",
+                     providerCode: (0, fQ.q)("prompt", fZ)
```

#### 1833. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28562-L28568` → after: `L28094-L28102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28094-L28102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28094-L28102) · [Before (L28562-L28568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28562-L28568)

```diff
-               }(ii);
-             "token" === ei && ui();
-             const Ri = await ii.getCurrentUserToken().catch((ii => {
-               throw Ui(ei, ii)
-             }));
-             if (!Ri) throw new Ue(Gi.d.CRAZY_GAMES, "No CrazyGames token", {
-               providerCode: (0, Cu.k)(ei, {
+               }(ZZ), aZ = null !== fZ ? async function(ZZ) {
+                 const fZ = ZZ.getCurrentUserToken(),
+                   QZ = await fZ.catch((ZZ => (console.warn("CrazyGames gave no token:", ZZ), null)));
+                 return QZ || (console.warn("Asking for the CrazyGames token once more"), await (0, DZ.N)(ya), await (0, tf.i)(ZZ.getCurrentUserToken(), ra, "No answer to the second request for the CrazyGames token").catch((ZZ => (console.warn("CrazyGames gave no token again:", ZZ … [truncated]
+               }(ZZ): ZZ.getCurrentUserToken(), sZ = await aZ.catch((ZZ => {
+                 throw (0, fQ.m)(QZ, ZZ)
+               }));
+             if (!sZ) throw new Za(rZ.e.CRAZY_GAMES, "No CrazyGames token", {
+               providerCode: (0, fQ.q)(QZ, {
```

#### 1834. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28572` → after: `L28106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28106) · [Before (L28572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28572)

```diff
-             return "already" === ei && ui(), Ri
+             return sZ
```

#### 1835. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28579` → after: `L28113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28113) · [Before (L28579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28579)

```diff
-             if (!ii) throw new Ue(Gi.d.MSN, "Not signed in to MSN Play");
+             if (!ZZ) throw new Za(rZ.e.MSN, "Not signed in to MSN Play");
```

#### 1836. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28585` → after: `L28119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28119) · [Before (L28585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28585)

```diff
-               throw new Ue(Gi.d.MSN, ii ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (ei = null === Ri || void 0 === Ri ? void 0 : Ri.message) && void 0 !== ei ? ei : Ri), {
+               throw new Za(rZ.e.MSN, ZZ ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (aZ = null === sZ || void 0 === sZ ? void 0 : sZ.message) && void 0 !== aZ ? aZ : sZ), {
```

#### 1837. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28592` → after: `L28126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28126) · [Before (L28592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28592)

```diff
-             const Ri = Gi.k[ii],
+             const sZ = rZ.l[ZZ],
```

#### 1838. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28597` → after: `L28131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28131) · [Before (L28597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28597)

```diff
-               } = await Ye(`${Fi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
+               } = await ha(`${VZ.clientSideServerUrls.indexUrl}${fZ}`, QZ, {
```

#### 1839. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28599-L28600` → after: `L28133-L28134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28133-L28134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28133-L28134) · [Before (L28599-L28600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28599-L28600)

```diff
-               }, Wi).catch((ii => (console.error(`Bad response from the server when trying to get ${Ri} context:`, ii), {
-                 error: `An error occurred when logging in with ${Ri}! Please report on discord what steps you took to get this error message.`
+               }, GZ).catch((ZZ => (console.error(`Bad response from the server when trying to get ${sZ} context:`, ZZ), {
+                 error: (0, fQ.N)(`when logging in with ${sZ}`)
```

#### 1840. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28609` → after: `L28143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28143) · [Before (L28609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28609)

```diff
-             const Wi = Gi.k[ii],
+             const GZ = rZ.l[ZZ],
```

#### 1841. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28631` → after: `L28165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28165) · [Before (L28631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28631)

```diff
-               } = await Iu((() => Ye(`${Fi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
+               } = await yf((() => ha(`${VZ.clientSideServerUrls.indexUrl}${fZ}`, QZ, {
```

#### 1842. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28633-L28634` → after: `L28167-L28168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28167-L28168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28167-L28168) · [Before (L28633-L28634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28633-L28634)

```diff
-               }, mi, pU()))).catch((ui => (ee(ii, ui, ei, Ri), console.error(`Bad response from the server when trying to login with ${Wi}:`, ui), {
-                 error: (0, wu.r)(ui, `An error occurred when logging in with ${Wi}! Please report on discord what steps you took to get this error message.`)
+               }, pZ, lQ()))).catch((fZ => (fa(ZZ, fZ, aZ, sZ), console.error(`Bad response from the server when trying to login with ${GZ}:`, fZ), {
+                 error: (0, wf.l)(fZ, (0, fQ.N)(`when logging in with ${GZ}`))
```

#### 1843. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28641` → after: `L28175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28175) · [Before (L28641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28641)

```diff
-             return console.log(`Successfully logged in with ${Wi}!`), void 0 !== ri && Zu.c.holdWebGpuForAccountLoss(ri), mi["3PSIDMCPP"] = Di, (0, zU.c)(Zi, !0 === Oi), new HU(ii, {
+             return console.log(`Successfully logged in with ${GZ}!`), void 0 !== SZ && Cf.e.holdWebGpuForAccountLoss(SZ), pZ["3PSIDMCPP"] = KZ, (0, vQ.d)(vZ, !0 === JZ), new XQ(ZZ, {
```

#### 1844. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28643` → after: `L28177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28177) · [Before (L28643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28643)

```diff
-             }, li, Ii, vi, mi, Zi, Pi, !0, Qi, null !== Yi && void 0 !== Yi ? Yi : [], null !== di && void 0 !== di ? di : null, null !== Ti && void 0 !== Ti ? Ti : null, null !== qi && void 0 !== qi ? qi : [], null !== gi && void 0 !== gi ? gi : 0, null !== ki && void 0 !== ki ? … [truncated]
+             }, yZ, NZ, gZ, pZ, vZ, CZ, !0, qZ, null !== hZ && void 0 !== hZ ? hZ : [], null !== oZ && void 0 !== oZ ? oZ : null, null !== bZ && void 0 !== bZ ? bZ : null, null !== AZ && void 0 !== AZ ? AZ : [], null !== WZ && void 0 !== WZ ? WZ : 0, null !== LZ && void 0 !== LZ ? … [truncated]
```

#### 1845. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28647` → after: `L28181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28181) · [Before (L28647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28647)

```diff
-             return xU.setCurrentUserContext(Gi.d.ANONYMOUS, ii, tU.LOGIN).catch(Xe)
+             return VQ.setCurrentUserContext(rZ.e.ANONYMOUS, ZZ, nQ.LOGIN).catch(ua)
```

#### 1846. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28655` → after: `L28189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28189) · [Before (L28655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28655)

```diff
-               if (!ui || !(0, Ii.b)(ei)) try {
+               if (!fZ || !(0, NZ.e)(aZ)) try {
```

#### 1847. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28663` → after: `L28197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28197) · [Before (L28663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28663)

```diff
-             console.error("Failed to set current user context to anonymous:", ii.message), Ai.c.isReloading || Yi.h.dS("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
+             console.error("Failed to set current user context to anonymous:", ZZ.message), OZ.e.isReloading || hZ.l.jI("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
```

#### 1848. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28678` → after: `L28212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28212) · [Before (L28678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28678)

```diff
-               Pi = new mu.e,
+               CZ = new sf.c,
```

#### 1849. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28683` → after: `L28217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28217) · [Before (L28683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28683)

```diff
-                     Ui = (0, fu.g)(li);
+                     QZ = (0, Pf.e)(yZ);
```

#### 1850. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28692` → after: `L28226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28226) · [Before (L28692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28692)

```diff
-                 if (Ri === Qe.json) Di = async () => (0, Ru.e)(ii, await Ii(), Gi, ei);
+                 if (sZ === qa.json) KZ = async () => (0, Qf.g)(ZZ, await NZ(), rZ, aZ);
```

#### 1851. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28696-L28697` → after: `L28230-L28231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28230-L28231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28230-L28231) · [Before (L28696-L28697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28696-L28697)

```diff
-                   } = await Ui.e(212).then((() => Ui(10727))), ei = ui(await Ii()).toString("base64");
-                   Di = () => (0, Ru.b)(ii, ei, Gi)
+                   } = await QZ.e(213).then((() => QZ(10964))), aZ = fZ(await NZ()).toString("base64");
+                   KZ = () => (0, Qf.c)(ZZ, aZ, rZ)
```

#### 1852. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28707-L28709` → after: `L28241-L28243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28241-L28243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28241-L28243) · [Before (L28707-L28709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28707-L28709)

```diff
-                     Ai.c.schedule();
-                     const ii = (0, Mi.C)(ai.d.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new mi.d(Zi.status, ii, ii, null)
+                     OZ.e.schedule();
+                     const ZZ = (0, FZ.C)(YZ.f.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new pZ.e(vZ.status, ZZ, ZZ, null)
```

#### 1853. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28714` → after: `L28248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28248) · [Before (L28714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28714)

```diff
-                     return new mi.d(Zi.status, Zi.status.toString(), null !== (Xi = ii.errorMessageForUser) && void 0 !== Xi ? Xi : null, null !== (Qi = ii.errorMessageTranslationParams) && void 0 !== Qi ? Qi : null, ii)
+                     return new pZ.e(vZ.status, vZ.status.toString(), null !== (uZ = ZZ.errorMessageForUser) && void 0 !== uZ ? uZ : null, null !== (qZ = ZZ.errorMessageTranslationParams) && void 0 !== qZ ? qZ : null, ZZ)
```

#### 1854. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28717` → after: `L28251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28251) · [Before (L28717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28717)

```diff
-                 throw new mi.d(Zi.status, `${Zi.status} ${new URL(ii,location.href).pathname}`, null, null, null, (0, mu.f)(Zi))
+                 throw new pZ.e(vZ.status, `${vZ.status} ${new URL(ZZ,location.href).pathname}`, null, null, null, (0, sf.g)(vZ))
```

#### 1855. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28719` → after: `L28253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28253) · [Before (L28719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28719)

```diff
-             if (Di instanceof mi.d) throw Di;
+             if (KZ instanceof pZ.e) throw KZ;
```

#### 1856. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28737` → after: `L28271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28271) · [Before (L28737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28737)

```diff
-         }, , , ii => {
+         }, , , , , , , , ZZ => {
```

#### 1857. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28763` → after: `L28297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28297) · [Before (L28763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28763)

```diff
-         }, , , ii => {
+         }, , , , , , ZZ => {
```

#### 1858. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28776` → after: `L28310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28310) · [Before (L28776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28776)

```diff
-               Gi = Ui ? Ui + ui : ui;
+               rZ = QZ ? QZ + fZ : fZ;
```

#### 1859. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28781` → after: `L28315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28315) · [Before (L28781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28781)

```diff
-             0 === --ii._eventsCount ? ii._events = new ei : delete ii._events[ui]
+             0 === --ZZ._eventsCount ? ZZ._events = new aZ : delete ZZ._events[fZ]
```

#### 1860. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28793` → after: `L28327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28327) · [Before (L28793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28793)

```diff
-             var ui = Ui ? Ui + ii : ii,
+             var fZ = QZ ? QZ + ZZ : ZZ,
```

#### 1861. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28800` → after: `L28334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28334) · [Before (L28800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28800)

```diff
-             var ui = Ui ? Ui + ii : ii,
+             var fZ = QZ ? QZ + ZZ : ZZ,
```

#### 1862. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28804` → after: `L28338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28338) · [Before (L28804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28804)

```diff
-             var li = Ui ? Ui + ii : ii;
+             var yZ = QZ ? QZ + ZZ : ZZ;
```

#### 1863. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28852` → after: `L28386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28386) · [Before (L28852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28852)

```diff
-             var Wi = Ui ? Ui + ii : ii;
+             var GZ = QZ ? QZ + ZZ : ZZ;
```

#### 1864. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28859` → after: `L28393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28393) · [Before (L28859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28859)

```diff
-               Ii.length ? this._events[Wi] = 1 === Ii.length ? Ii[0] : Ii : mi(this, Wi)
+               NZ.length ? this._events[GZ] = 1 === NZ.length ? NZ[0] : NZ : pZ(this, GZ)
```

#### 1865. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28862` → after: `L28396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28396) · [Before (L28862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28862)

```diff
-           }, li.prototype.vP = function(ii) {
+           }, yZ.prototype.UC = function(ZZ) {
```

#### 1866. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28864` → after: `L28398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28398) · [Before (L28864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28864)

```diff
-             return ii ? (ui = Ui ? Ui + ii : ii, this._events[ui] && mi(this, ui)) : (this._events = new ei, this._eventsCount = 0), this
+             return ZZ ? (fZ = QZ ? QZ + ZZ : ZZ, this._events[fZ] && pZ(this, fZ)) : (this._events = new aZ, this._eventsCount = 0), this
```

#### 1867. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28866-L28867` → after: `L28400-L28401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28400-L28401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28400-L28401) · [Before (L28866-L28867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28866-L28867)

```diff
-         }, , (ii, ui, Ui) => {
-           const ei = Ui(1410),
+         }, , , , , , , (ZZ, fZ, QZ) => {
+           const aZ = QZ(1456),
```

#### 1868. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28887` → after: `L28421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28421) · [Before (L28887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28887)

```diff
-                 if (!(Ii instanceof Error)) return void mi(new TypeError(`Non-error was thrown: "${Ii}". You should only throw errors.`));
+                 if (!(NZ instanceof Error)) return void pZ(new TypeError(`Non-error was thrown: "${NZ}". You should only throw errors.`));
```

#### 1869. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28907-L28908` → after: `L28441-L28442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28441-L28442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28441-L28442) · [Before (L28907-L28908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28907-L28908)

```diff
-         }, , , (ii, ui, Ui) => {
-           ii.exports = Ui(1415)
+         }, , , , , , , (ZZ, fZ, QZ) => {
+           ZZ.exports = QZ(1461)
```

#### 1870. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28910` → after: `L28444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28444) · [Before (L28910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28910)

```diff
-           var ei = Ui(1423);
+           var aZ = QZ(1464);
```

#### 1871. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28955` → after: `L28489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28489) · [Before (L28955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L28955)

```diff
-         }, , , , , , , , ii => {
+         }, , , ZZ => {
```

#### 1872. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29005` → after: `L28539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28539) · [Before (L29005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29005)

```diff
-         }, , , , , , (ii, ui, Ui) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 1873. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29009` → after: `L28543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28543) · [Before (L29009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29009)

```diff
-           var ei = Ui(45);
+           var aZ = QZ(34);
```

#### 1874. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29022` → after: `L28556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28556) · [Before (L29022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29022)

```diff
-                 mi - li >= 1e3 && (li = mi, Gi = 0), (Gi < 2 || 32 * (Wi === Ui.length && (ui(Ui), Wi = 0), Ui[Wi++] / 2 ** 32) * (Gi / 2) ** 2 < 1) && ((0, ei.o)() && (Ri = "2 "), Gi += ii() - mi)
+                 pZ - yZ >= 1e3 && (yZ = pZ, rZ = 0), (rZ < 2 || 32 * (GZ === QZ.length && (fZ(QZ), GZ = 0), QZ[GZ++] / 2 ** 32) * (rZ / 2) ** 2 < 1) && ((0, aZ.t)() && (sZ = "2 "), rZ += ZZ() - pZ)
```

#### 1875. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29027` → after: `L28561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28561) · [Before (L29027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29027)

```diff
-         }, , , , , , , , , (ii, ui, Ui) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 1876. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29029` → after: `L28563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28563) · [Before (L29029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29029)

```diff
-             d: () => Yi
+             b: () => hZ
```

#### 1877. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29031-L29034` → after: `L28565-L28568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28565-L28568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28565-L28568) · [Before (L29031-L29034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29031-L29034)

```diff
-           var ei = Ui(121),
-             Ri = Ui(1442),
-             Wi = Ui(1445),
-             mi = Ui(1449);
+           var aZ = QZ(116),
+             sZ = QZ(1482),
+             GZ = QZ(1488),
+             pZ = QZ(1493);
```

#### 1878. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29056` → after: `L28590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28590) · [Before (L29056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29056)

```diff
-                   of ii.reverse()) Ui.insertBefore(ui, null !== ei && ei.parentNode === Ui ? ei : null);
+                   of ZZ.reverse()) QZ.insertBefore(fZ, null !== aZ && aZ.parentNode === QZ ? aZ : null);
```

#### 1879. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29067` → after: `L28601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28601) · [Before (L29067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29067)

```diff
-             const Ui = null !== (ii = (new Error).stack) && void 0 !== ii ? ii : "";
+             const QZ = null !== (ZZ = (new Error).stack) && void 0 !== ZZ ? ZZ : "";
```

#### 1880. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29143` → after: `L28677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28677) · [Before (L29143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29143)

```diff
-                   }), 0)))), Qi.call(this, ii, null !== (Ri = Wi) && void 0 !== Ri ? Ri : ui, Ui)
+                   }), 0)))), qZ.call(this, ZZ, null !== (sZ = GZ) && void 0 !== sZ ? sZ : fZ, QZ)
```

#### 1881. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29148` → after: `L28682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28682) · [Before (L29148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29148)

```diff
-                   }(ii, ui)) && void 0 !== ei ? ei : ui, Ui)
+                   }(ZZ, fZ)) && void 0 !== aZ ? aZ : fZ, QZ)
```

#### 1882. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29219` → after: `L28753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28753) · [Before (L29219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29219)

```diff
-                 window.onRecaptchaLoaded = ii, (0, Ri.b)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${Pi}`, {}, !1).catch((ii => {
+                 window.onRecaptchaLoaded = ZZ, (0, sZ.b)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${CZ}`, {}, !1).catch((ZZ => {
```

#### 1883. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29232` → after: `L28766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28766) · [Before (L29232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29232)

```diff
-                 Ri(new Error(`Recaptcha didn't ${Ui} within ${ui} ms`))
+                 sZ(new Error(`Recaptcha didn't ${QZ} within ${fZ} ms`))
```

#### 1884. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29247-L29249` → after: `L28781-L28783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28781-L28783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28781-L28783) · [Before (L29247-L29249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29247-L29249)

```diff
-                     const ei = null !== ii && ii > 0 ? ii : ui ? 16e3 : null;
-                     return null === ei ? Ui : Math.max(Ui, Math.ceil(37e7 / (.25 * ei)))
-                   }((0, Wi.d)(), (0, mi.c)(), 15e3), "load"), await Di.whenReady(1e4), await Qi(window.grecaptcha.execute(Pi, {
+                     const aZ = null !== ZZ && ZZ > 0 ? ZZ : fZ ? 16e3 : null;
+                     return null === aZ ? QZ : Math.max(QZ, Math.ceil(37e7 / (.25 * aZ)))
+                   }((0, GZ.c)(), (0, pZ.d)(), 15e3), "load"), await KZ.whenReady(1e4), await qZ(window.grecaptcha.execute(CZ, {
```

#### 1885. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29260` → after: `L28794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28794) · [Before (L29260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29260)

```diff
-             Yi = ei.featureFlags.useRecaptcha ? zi : {
+             hZ = aZ.featureFlags.useRecaptcha ? zZ : {
```

#### 1886. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29265` → after: `L28799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28799) · [Before (L29265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29265)

```diff
-         }, , , , (ii, ui, Ui) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 1887. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29269-L29270` → after: `L28803-L28804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28803-L28804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28803-L28804) · [Before (L29269-L29270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29269-L29270)

```diff
-           var ei = Ui(31),
-             Ri = Ui(22);
+           var aZ = QZ(23),
+             sZ = QZ(20);
```

#### 1888. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29279` → after: `L28813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28813) · [Before (L29279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29279)

```diff
-                   mi(new Error(`Failed to load script ${ii}`, {
+                   pZ(new Error(`Failed to load script ${ZZ}`, {
```

#### 1889. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29286` → after: `L28820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28820) · [Before (L29286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29286)

```diff
-               !Ui || Ri.c.get("requiredLibrariesLoaded") ? li() : ei.h.subscribe("requiredLibrariesLoaded", (() => {
+               !QZ || sZ.e.get("requiredLibrariesLoaded") ? yZ() : aZ.l.subscribe("requiredLibrariesLoaded", (() => {
```

#### 1890. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29291` → after: `L28825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28825) · [Before (L29291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29291)

```diff
-         }, , , (ii, ui, Ui) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 1891. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29293-L29294` → after: `L28827-L28828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28827-L28828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28827-L28828) · [Before (L29293-L29294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29293-L29294)

```diff
-             d: () => Ri,
-             h: () => Wi
+             c: () => sZ,
+             e: () => GZ
```

#### 1892. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29296` → after: `L28830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28830) · [Before (L29296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29296)

```diff
-           var ei = Ui(1449);
+           var aZ = QZ(1493);
```

#### 1893. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29300` → after: `L28834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28834) · [Before (L29300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29300)

```diff
-               return (0, ei.k)(performance.getEntriesByType("resource"))
+               return (0, aZ.l)(performance.getEntriesByType("resource"))
```

#### 1894. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29307` → after: `L28841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28841) · [Before (L29307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29307)

```diff
-             return (0, ei.d)(Ri(), navigator.connection)
+             return (0, aZ.g)(sZ(), navigator.connection)
```

#### 1895. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29309` → after: `L28843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28843) · [Before (L29309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29309)

```diff
-         }, , , , (ii, ui, Ui) => {
+         }, , , , , (ZZ, fZ, QZ) => {
```

#### 1896. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29314-L29315` → after: `L28848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28848) · [Before (L29314-L29315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29314-L29315)

```diff
-             i: () => Pi,
-             k: () => vi,
+             j: () => CZ,
```

#### 1897. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29317` → after: `L28850-L28851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28850-L28851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28850-L28851) · [Before (L29317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29317)

```diff
-             n: () => Wi
+             n: () => pZ,
+             q: () => GZ
```

#### 1898. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29382-L29384` → after: `L28916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28916) · [Before (L29382-L29384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29382-L29384)

```diff
-             i: () => li,
-             j: () => di,
-             l: () => Yi,
+             k: () => yZ,
```

#### 1899. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29386-L29387` → after: `L28918-L28921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28918-L28921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28918-L28921) · [Before (L29386-L29387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29386-L29387)

```diff
-             q: () => Si,
-             u: () => zi
+             o: () => hZ,
+             p: () => uZ,
+             r: () => IZ,
+             v: () => zZ
```

#### 1900. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29389-L29391` → after: `L28923-L28925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28923-L28925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28923-L28925) · [Before (L29389-L29391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29389-L29391)

```diff
-           var ei = Ui(1182),
-             Ri = Ui(45),
-             Wi = Ui(121);
+           var aZ = QZ(1203),
+             sZ = QZ(34),
+             GZ = QZ(116);
```

#### 1901. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29404` → after: `L28938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28938) · [Before (L29404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29404)

```diff
-             return `_${btoa(ii)}`
+             return `_${btoa(ZZ)}`
```

#### 1902. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29408` → after: `L28942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28942) · [Before (L29408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29408)

```diff
-             return `${Ii}${btoa(ii)}${vi(ui)}`
+             return `${NZ}${btoa(ZZ)}${gZ(fZ)}`
```

#### 1903. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29413` → after: `L28947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28947) · [Before (L29413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29413)

```diff
-             const ui = vi(ei.d.ANONYMOUS);
+             const fZ = gZ(aZ.e.ANONYMOUS);
```

#### 1904. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29420` → after: `L28954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28954) · [Before (L29420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29420)

```diff
-             Ri.i.setItem(Di, (Date.now() + Zi).toString())
+             sZ.j.setItem(KZ, (Date.now() + vZ).toString())
```

#### 1905. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29426` → after: `L28960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28960) · [Before (L29426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29426)

```diff
-               ui = Number(Ri.i.getItem(Qi));
+               fZ = Number(sZ.j.getItem(qZ));
```

#### 1906. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29431` → after: `L28965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28965) · [Before (L29431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29431)

```diff
-             Ri.i.setItem(Qi, Date.now().toString())
+             sZ.j.setItem(qZ, Date.now().toString())
```

#### 1907. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29436` → after: `L28970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28970) · [Before (L29436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29436)

```diff
-             const ii = Ri.i.getItem(Di);
+             const ZZ = sZ.j.getItem(KZ);
```

#### 1908. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29443` → after: `L28977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28977) · [Before (L29443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29443)

```diff
-         }, , , , , , , , (ii, ui, Ui) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 1909. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29445-L29447` → after: `L28979-L28981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28979-L28981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28979-L28981) · [Before (L29445-L29447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29445-L29447)

```diff
-             d: () => Ru,
-             e: () => Ki,
-             h: () => Ji,
+             b: () => Qf,
+             c: () => PZ,
+             i: () => RZ,
```

#### 1910. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29450-L29460` → after: `L28984-L28995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28984-L28995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28984-L28995) · [Before (L29450-L29460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29450-L29460)

```diff
-           var ei = Ui(80),
-             Ri = Ui(121),
-             Wi = Ui(1470),
-             mi = Ui(1737),
-             li = Ui(1746),
-             Gi = Ui(1725),
-             Ii = Ui(1554),
-             vi = Ui(1590),
-             Si = Ui(1598),
-             Pi = Ui(1442),
-             Di = Ui(1612),
+           var aZ = QZ(74),
+             sZ = QZ(116),
+             GZ = QZ(1509),
+             pZ = QZ(1732),
+             yZ = QZ(1736),
+             rZ = QZ(1717),
+             NZ = QZ(1577),
+             gZ = QZ(1599),
+             IZ = QZ(1608),
+             CZ = QZ(1482),
+             KZ = QZ(1621),
+             vZ = QZ(1685),
```

#### 1911. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29462-L29465` → after: `L28997-L29000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28997-L29000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L28997-L29000) · [Before (L29462-L29465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29462-L29465)

```diff
-             Xi = Ui(1696),
-             Qi = Ui(1699),
-             zi = Ui(1458),
-             Yi = Ui(1705),
+             qZ = QZ(1690),
+             zZ = QZ(1502),
+             hZ = QZ(1693),
+             oZ = QZ(1698),
```

#### 1912. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29467-L29469` → after: `L29002-L29003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29002-L29003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29002-L29003) · [Before (L29467-L29469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29467-L29469)

```diff
-             si = Ui(1718),
-             Oi = Ui(1686),
-             ti = Ui(1734);
+             JZ = QZ(1683),
+             cZ = QZ(1725);
```

#### 1913. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29486` → after: `L29020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29020) · [Before (L29486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29486)

```diff
-                 const Ri = null !== (ui = null === (Ui = ii.attribution) || void 0 === Ui || null === (ei = Ui[0]) || void 0 === ei ? void 0 : ei.containerSrc) && void 0 !== ui ? ui : "";
+                 const sZ = null !== (fZ = null === (QZ = ZZ.attribution) || void 0 === QZ || null === (aZ = QZ[0]) || void 0 === aZ ? void 0 : aZ.containerSrc) && void 0 !== fZ ? fZ : "";
```

#### 1914. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29509` → after: `L29043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29043) · [Before (L29509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29509)

```diff
-           var ki = Ui(1366);
+           var LZ = QZ(1395);
```

#### 1915. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29526` → after: `L29060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29060) · [Before (L29526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29526)

```diff
-           const Vi = new mi.b;
+           const XZ = new pZ.d;
```

#### 1916. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29574` → after: `L29108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29108) · [Before (L29574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29574)

```diff
-             return (0, di.l)(li.rb).then((ei => {
+             return (0, oZ.q)(yZ.sb).then((aZ => {
```

#### 1917. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29583` → after: `L29117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29117) · [Before (L29583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29583)

```diff
-             }), Di.rY), () => {
+             }), KZ.fW), () => {
```

#### 1918. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29615` → after: `L29149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29149) · [Before (L29615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29615)

```diff
-                     console.error(ii), (0, Di.rY)(ii), Ui && ei && (0, zi.m)(), Ri(ii)
+                     console.error(ZZ), (0, KZ.fW)(ZZ), QZ && aZ && (0, zZ.p)(), sZ(ZZ)
```

#### 1919. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29622` → after: `L29156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29156) · [Before (L29622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29622)

```diff
-                     console.error(ui), (0, Di.rY)(ui), (0, Zi.l)(ii), Wi(ui)
+                     console.error(fZ), (0, KZ.fW)(fZ), (0, vZ.j)(ZZ), GZ(fZ)
```

#### 1920. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29632` → after: `L29166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29166) · [Before (L29632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29632)

```diff
-                 whenTurnstileLoaded: () => ui ? Ri : (ei = !0, Wi),
+                 whenTurnstileLoaded: () => fZ ? sZ : (aZ = !0, GZ),
```

#### 1921. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29635` → after: `L29169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29169) · [Before (L29635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29635)

```diff
-                   const mi = new ni(Ri, Wi, ii, ui, null !== ei && void 0 !== ei ? ei : null);
+                   const pZ = new MZ(sZ, GZ, ZZ, fZ, null !== aZ && void 0 !== aZ ? aZ : null);
```

#### 1922. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29655` → after: `L29189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29189) · [Before (L29655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29655)

```diff
-             Hi ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === Li ? ui = "silent" : "shown" !== Li ? ii ? ui = Ni ? "shown" : "silent" : "hidden" === Li && (0, Qi.f)() && (ui = "silent") : !ii && Fi && (ui = "silent") : ui = "hidden", ui !== Li && … [truncated]
+             dZ ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === xZ ? fZ = "silent" : "shown" !== xZ ? ZZ ? fZ = iZ ? "shown" : "silent" : "hidden" === xZ && (0, qZ.h)() && (fZ = "silent") : !ZZ && VZ && (fZ = "silent") : fZ = "hidden", fZ !== xZ && … [truncated]
```

#### 1923. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29667` → after: `L29201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29201) · [Before (L29667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29667)

```diff
-                   }(ii, (0, Qi.f)());
+                   }(ZZ, (0, qZ.h)());
```

#### 1924. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29669` → after: `L29203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29203) · [Before (L29669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29669)

```diff
-                   "silent" === ii ? ui.setAttribute("inert", "") : ui.removeAttribute("inert"), "shown" === ii && (0, Zi.h)()
+                   "silent" === ZZ ? fZ.setAttribute("inert", "") : fZ.removeAttribute("inert"), "shown" === ZZ && (0, vZ.g)()
```

#### 1925. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29671` → after: `L29205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29205) · [Before (L29671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29671)

```diff
-                 "shown" === ii ? (0, Si.C)(ji) : (0, Si.y)(ji)
+                 "shown" === ZZ ? (0, IZ.u)(eZ) : (0, IZ.r)(eZ)
```

#### 1926. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29675` → after: `L29209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29209) · [Before (L29675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29675)

```diff
-                 ii && (ii.style.visibility = "silent" === Li && (0, Qi.f)() && !Ni ? "visible" : "")
+                 ZZ && (ZZ.style.visibility = "silent" === xZ && (0, qZ.h)() && !iZ ? "visible" : "")
```

#### 1927. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29694` → after: `L29228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29228) · [Before (L29694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29694)

```diff
-               } = (0, Wi.H)(), ui = async () => {
+               } = (0, GZ.J)(), fZ = async () => {
```

#### 1928. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29702` → after: `L29236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29236) · [Before (L29702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29702)

```diff
-                   sitekey: null !== (ii = null === (ui = (0, si.c)()) || void 0 === ui ? void 0 : ui.siteKey) && void 0 !== ii ? ii : Gi.f,
+                   sitekey: null !== (ZZ = null === (fZ = (0, nZ.c)()) || void 0 === fZ ? void 0 : fZ.siteKey) && void 0 !== ZZ ? ZZ : rZ.f,
```

#### 1929. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29708` → after: `L29242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29242) · [Before (L29708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29708)

```diff
-                   ...(0, Qi.f)() ? {
+                   ...(0, qZ.h)() ? {
```

#### 1930. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29715` → after: `L29249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29249) · [Before (L29715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29715)

```diff
-                     (0, Zi.e)(), ei === uu && (Ni = !0, Ci())
+                     (0, vZ.d)(), aZ === BZ && (iZ = !0, wZ())
```

#### 1931. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29718` → after: `L29252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29252) · [Before (L29718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29718)

```diff
-                     (0, Zi.p)(ii), Ui.reject(new Yi.g(String(ii), Math.round(performance.now() - Ri)))
+                     (0, vZ.n)(ZZ), QZ.reject(new hZ.h(String(ZZ), Math.round(performance.now() - sZ)))
```

#### 1932. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29721` → after: `L29255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29255) · [Before (L29721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29721)

```diff
-                 (0, Qi.b)();
+                 (0, qZ.d)();
```

#### 1933. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29734` → after: `L29268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29268) · [Before (L29734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29734)

```diff
-                     Ri = ti.e ? ri("long-animation-frame", Ui) : null,
+                     sZ = cZ.d ? SZ("long-animation-frame", QZ) : null,
```

#### 1934. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29747` → after: `L29281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29281) · [Before (L29747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29747)

```diff
-                         frames: null !== (Gi = null === (Si = ui) || void 0 === Si ? void 0 : Si.read()) && void 0 !== Gi ? Gi : null
+                         frames: null !== (rZ = null === (IZ = fZ) || void 0 === IZ ? void 0 : IZ.read()) && void 0 !== rZ ? rZ : null
```

#### 1935. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29754` → after: `L29288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29288) · [Before (L29754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29754)

```diff
-                   Ri = performance.now(), iu = window.turnstile.render(`#${Bi}`, Wi), (0, Zi.r)(Ui.trigger), null !== Ui.deadlineMs && (li = setTimeout((() => {
+                   sZ = performance.now(), jZ = window.turnstile.render(`#${lZ}`, GZ), (0, vZ.t)(QZ.trigger), null !== QZ.deadlineMs && (yZ = setTimeout((() => {
```

#### 1936. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29758` → after: `L29292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29292) · [Before (L29758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29758)

```diff
-                   (0, Di.rY)(Ii), Ui.reject(Ii instanceof Error ? Ii : new Error(String(Ii)))
+                   (0, KZ.fW)(NZ), QZ.reject(NZ instanceof Error ? NZ : new Error(String(NZ)))
```

#### 1937. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29777` → after: `L29311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29311) · [Before (L29777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29777)

```diff
-                 children: (0, ki.jsxs)(Ii.e, {
+                 children: (0, LZ.jsxs)(NZ.c, {
```

#### 1938. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29781` → after: `L29315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29315) · [Before (L29781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29781)

```diff
-                   children: [(0, ki.jsx)(vi.c, {
+                   children: [(0, LZ.jsx)(gZ.d, {
```

#### 1939. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29793` → after: `L29327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29327) · [Before (L29793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29793)

```diff
-         }, , , , (ii, ui, Ui) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 1940. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29798-L29804` → after: `L29331-L29338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29331-L29338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29331-L29338) · [Before (L29798-L29804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29798-L29804)

```diff
-             m: () => Xi,
-             q: () => zi,
-             s: () => si,
-             t: () => Zi.m,
-             F: () => Qi,
-             w: () => gi,
-             y: () => qi,
+             j: () => oZ,
+             n: () => uZ,
+             o: () => zZ,
+             r: () => nZ,
+             v: () => vZ.k,
+             G: () => qZ,
+             z: () => WZ,
+             A: () => AZ,
```

#### 1941. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29806` → after: `L29340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29340) · [Before (L29806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29806)

```diff
-             H: () => ci
+             J: () => UZ
```

#### 1942. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29808-L29811` → after: `L29342-L29345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29342-L29345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29342-L29345) · [Before (L29808-L29811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29808-L29811)

```diff
-           var ei = Ui(80),
-             Ri = Ui(96);
-           const Wi = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
-           var mi = Ui(1476);
+           var aZ = QZ(74),
+             sZ = QZ(92);
+           const GZ = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
+           var pZ = QZ(1512);
```

#### 1943. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29814-L29819` → after: `L29348-L29353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29348-L29353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29348-L29353) · [Before (L29814-L29819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29814-L29819)

```diff
-           var Ii = Ui(1478),
-             vi = Ui(1521),
-             Si = Ui(458),
-             Pi = Ui(476),
-             Di = Ui(171),
-             Zi = Ui(1537);
+           var NZ = QZ(1514),
+             gZ = QZ(1559),
+             IZ = QZ(472),
+             CZ = QZ(481),
+             KZ = QZ(167),
+             vZ = QZ(1571);
```

#### 1944. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29821` → after: `L29355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29355) · [Before (L29821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29821)

```diff
-             [vi.b.ARABIC]: {
+             [gZ.c.ARABIC]: {
```

#### 1945. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29823` → after: `L29357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29357) · [Before (L29823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29823)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/ar.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/ar.json`
```

#### 1946. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29825` → after: `L29359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29359) · [Before (L29825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29825)

```diff
-             [vi.b.GERMAN]: {
+             [gZ.c.GERMAN]: {
```

#### 1947. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29827` → after: `L29361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29361) · [Before (L29827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29827)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/de.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/de.json`
```

#### 1948. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29829` → after: `L29363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29363) · [Before (L29829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29829)

```diff
-             [vi.b.ENGLISH]: {
+             [gZ.c.ENGLISH]: {
```

#### 1949. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29836` → after: `L29370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29370) · [Before (L29836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29836)

```diff
-             [vi.b.SPANISH]: {
+             [gZ.c.SPANISH]: {
```

#### 1950. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29838` → after: `L29372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29372) · [Before (L29838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29838)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/es.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/es.json`
```

#### 1951. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29840` → after: `L29374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29374) · [Before (L29840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29840)

```diff
-             [vi.b.FRENCH]: {
+             [gZ.c.FRENCH]: {
```

#### 1952. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29842` → after: `L29376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29376) · [Before (L29842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29842)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/fr.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/fr.json`
```

#### 1953. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29844` → after: `L29378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29378) · [Before (L29844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29844)

```diff
-             [vi.b.HINDI]: {
+             [gZ.c.HINDI]: {
```

#### 1954. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29846` → after: `L29380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29380) · [Before (L29846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29846)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/hi.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/hi.json`
```

#### 1955. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29848` → after: `L29382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29382) · [Before (L29848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29848)

```diff
-             [vi.b.INDONESIAN]: {
+             [gZ.c.INDONESIAN]: {
```

#### 1956. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29850` → after: `L29384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29384) · [Before (L29850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29850)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/id.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/id.json`
```

#### 1957. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29852` → after: `L29386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29386) · [Before (L29852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29852)

```diff
-             [vi.b.ITALIAN]: {
+             [gZ.c.ITALIAN]: {
```

#### 1958. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29854` → after: `L29388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29388) · [Before (L29854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29854)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/it.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/it.json`
```

#### 1959. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29856` → after: `L29390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29390) · [Before (L29856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29856)

```diff
-             [vi.b.JAPANESE]: {
+             [gZ.c.JAPANESE]: {
```

#### 1960. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29858` → after: `L29392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29392) · [Before (L29858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29858)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/ja.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/ja.json`
```

#### 1961. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29860` → after: `L29394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29394) · [Before (L29860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29860)

```diff
-             [vi.b.DUTCH]: {
+             [gZ.c.DUTCH]: {
```

#### 1962. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29862` → after: `L29396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29396) · [Before (L29862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29862)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/nl.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/nl.json`
```

#### 1963. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29864` → after: `L29398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29398) · [Before (L29864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29864)

```diff
-             [vi.b.PORTUGUESE]: {
+             [gZ.c.PORTUGUESE]: {
```

#### 1964. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29866` → after: `L29400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29400) · [Before (L29866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29866)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/pt.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/pt.json`
```

#### 1965. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29868` → after: `L29402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29402) · [Before (L29868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29868)

```diff
-             [vi.b.PORTUGUESE_BRAZILIAN]: {
+             [gZ.c.PORTUGUESE_BRAZILIAN]: {
```

#### 1966. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29870` → after: `L29404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29404) · [Before (L29870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29870)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/pt-br.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/pt-br.json`
```

#### 1967. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29872` → after: `L29406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29406) · [Before (L29872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29872)

```diff
-             [vi.b.RUSSIAN]: {
+             [gZ.c.RUSSIAN]: {
```

#### 1968. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29874` → after: `L29408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29408) · [Before (L29874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29874)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/ru.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/ru.json`
```

#### 1969. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29876` → after: `L29410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29410) · [Before (L29876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29876)

```diff
-             [vi.b.TAMIL]: {
+             [gZ.c.TAMIL]: {
```

#### 1970. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29878` → after: `L29412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29412) · [Before (L29878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29878)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/ta.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/ta.json`
```

#### 1971. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29880` → after: `L29414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29414) · [Before (L29880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29880)

```diff
-             [vi.b.TURKISH]: {
+             [gZ.c.TURKISH]: {
```

#### 1972. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29882` → after: `L29416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29416) · [Before (L29882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29882)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/tr.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/tr.json`
```

#### 1973. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29884` → after: `L29418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29418) · [Before (L29884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29884)

```diff
-             [vi.b.VIETNAMESE]: {
+             [gZ.c.VIETNAMESE]: {
```

#### 1974. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29886` → after: `L29420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29420) · [Before (L29886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29886)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/vi.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/vi.json`
```

#### 1975. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29888` → after: `L29422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29422) · [Before (L29888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29888)

```diff
-             [vi.b.CHINESE_SIMPLIFIED]: {
+             [gZ.c.CHINESE_SIMPLIFIED]: {
```

#### 1976. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29890` → after: `L29424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29424) · [Before (L29890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29890)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
```

#### 1977. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29892` → after: `L29426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29426) · [Before (L29892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29892)

```diff
-             [vi.b.CHINESE_TRADITIONAL]: {
+             [gZ.c.CHINESE_TRADITIONAL]: {
```

#### 1978. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29894` → after: `L29428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29428) · [Before (L29894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29894)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
```

#### 1979. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29896` → after: `L29430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29430) · [Before (L29896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29896)

```diff
-             [vi.b.POLISH]: {
+             [gZ.c.POLISH]: {
```

#### 1980. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29898` → after: `L29432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29432) · [Before (L29898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29898)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/pl.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/pl.json`
```

#### 1981. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29900` → after: `L29434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29434) · [Before (L29900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29900)

```diff
-             [vi.b.UKRAINIAN]: {
+             [gZ.c.UKRAINIAN]: {
```

#### 1982. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29902` → after: `L29436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29436) · [Before (L29902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29902)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/uk.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/uk.json`
```

#### 1983. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29925` → after: `L29459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29459) · [Before (L29925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29925)

```diff
-             return di(ii, ui) ? ii : vi.b.ENGLISH
+             return oZ(ZZ, fZ) ? ZZ : gZ.c.ENGLISH
```

#### 1984. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29931` → after: `L29465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29465) · [Before (L29931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29931)

```diff
-               Wi = `${Ri} ${JSON.stringify(ei)}`;
+               GZ = `${sZ} ${JSON.stringify(aZ)}`;
```

#### 1985. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29937` → after: `L29471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29471) · [Before (L29937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29937)

```diff
-             Object.assign(Xi[vi.b.ENGLISH].translations, ii)
+             Object.assign(uZ[gZ.c.ENGLISH].translations, ZZ)
```

#### 1986. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29953-L29954` → after: `L29487-L29488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29487-L29488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29487-L29488) · [Before (L29953-L29954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29953-L29954)

```diff
-             const Ui = ii.map((ii => "string" === typeof ii ? ii : `[[${ii.icon}]]`)).join("");
-             return ui ? Ui : (0, Pi.Yb)(Ui)
+             const QZ = ZZ.map((ZZ => "string" === typeof ZZ ? ZZ : `[[${ZZ.icon}]]`)).join("");
+             return fZ ? QZ : (0, CZ.Ob)(QZ)
```

#### 1987. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29976` → after: `L29510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29510) · [Before (L29976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29976)

```diff
-                 const Ri = Xi[vi.b.ENGLISH];
+                 const sZ = uZ[gZ.c.ENGLISH];
```

#### 1988. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29989` → after: `L29523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29523) · [Before (L29989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29989)

```diff
-             if (!mi) return console.error(`Missing translation key: ${ui}`), [ui];
+             if (!pZ) return console.error(`Missing translation key: ${fZ}`), [fZ];
```

#### 1989. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29993-L29994` → after: `L29527-L29528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29527-L29528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29527-L29528) · [Before (L29993-L29994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29993-L29994)

```diff
-               Si = Ui => (0, Di.bb)(si(ii, ui), Number(Ui));
-             return (0, Pi.Qc)(Wi).map((ii => "string" === typeof ii ? (ii => {
+               IZ = QZ => (0, KZ.cb)(nZ(ZZ, fZ), Number(QZ));
+             return (0, CZ.Bc)(GZ).map((ZZ => "string" === typeof ZZ ? (ZZ => {
```

#### 1990. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29999` → after: `L29533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29533) · [Before (L29999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L29999)

```diff
-                   mi = String(null !== (Wi = null === Ui || void 0 === Ui ? void 0 : Ui[ii]) && void 0 !== Wi ? Wi : ""),
+                   pZ = String(null !== (GZ = null === QZ || void 0 === QZ ? void 0 : QZ[ZZ]) && void 0 !== GZ ? GZ : ""),
```

#### 1991. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30001` → after: `L29535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29535) · [Before (L30001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30001)

```diff
-                 let vi, Pi = null === li ? mi : Si(li[1]);
+                 let gZ, CZ = null === yZ ? pZ : IZ(yZ[1]);
```

#### 1992. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30007` → after: `L29541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29541) · [Before (L30007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30007)

```diff
-                   Pi = Pi.replace(`$t(${ii})`, ui)
+                   CZ = CZ.replace(`$t(${ZZ})`, fZ)
```

#### 1993. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30009` → after: `L29543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29543) · [Before (L30009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30009)

```diff
-                 ei = ei.replace(`{{${ii}}}`, (() => Pi))
+                 aZ = aZ.replace(`{{${ZZ}}}`, (() => CZ))
```

#### 1994. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30017` → after: `L29551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29551) · [Before (L30017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30017)

```diff
-             return (0, Si.C)(ii.translations) && (0, Si.C)(ii.translationFetchInFlightPromise) ? (ii.translationFetchInFlightPromise = fetch(ii.translationsUrl).then((async ui => ui.ok ? ui.json() : (console.error(`Error fetching translations from ${ii.translationsUrl}`), {}))).c … [truncated]
+             return (0, IZ.I)(ZZ.translations) && (0, IZ.I)(ZZ.translationFetchInFlightPromise) ? (ZZ.translationFetchInFlightPromise = fetch(ZZ.translationsUrl).then((async fZ => fZ.ok ? fZ.json() : (console.error(`Error fetching translations from ${ZZ.translationsUrl}`), {}))).c … [truncated]
```

#### 1995. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30019` → after: `L29553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29553) · [Before (L30019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30019)

```diff
-             })), ii.translationFetchInFlightPromise) : null !== (ui = ii.translationFetchInFlightPromise) && void 0 !== ui ? ui : Promise.resolve()
+             })), ZZ.translationFetchInFlightPromise) : null !== (fZ = ZZ.translationFetchInFlightPromise) && void 0 !== fZ ? fZ : Promise.resolve()
```

#### 1996. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30034-L30035` → after: `L29568-L29569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29568-L29569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29568-L29569) · [Before (L30034-L30035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30034-L30035)

```diff
-             const ii = vi.d.get().getCurrentLanguageCode();
-             return Hi(Xi[ii].translations ? ii : vi.b.ENGLISH)
+             const ZZ = gZ.f.get().getCurrentLanguageCode();
+             return dZ(uZ[ZZ].translations ? ZZ : gZ.c.ENGLISH)
```

#### 1997. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30049` → after: `L29583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29583) · [Before (L30049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30049)

```diff
-               vi.d.get().getCurrentLanguageCode() === ii && yi(ii)
+               gZ.f.get().getCurrentLanguageCode() === ZZ && HZ(ZZ)
```

#### 1998. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30055` → after: `L29589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29589) · [Before (L30055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30055)

```diff
-             (0, ei.useEffect)((() => (null === Ei && (Ei = Ni().code, (0, vi.g)(Ki), Ki(vi.d.get().getCurrentLanguageCode())), fi.add(ui), ui(Ni()), () => {
+             (0, aZ.useEffect)((() => (null === EZ && (EZ = iZ().code, (0, gZ.h)(PZ), PZ(gZ.f.get().getCurrentLanguageCode())), tZ.add(fZ), fZ(iZ()), () => {
```

#### 1999. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30064-L30065` → after: `L29598-L29599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29598-L29599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29598-L29599) · [Before (L30064-L30065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30064-L30065)

```diff
-         }, , , , , , ii => {
-           ii.exports = JSON.parse('{"inGameLogin":{"linked":"Logged in with {{authProvider}}","linkFailed":"Couldn\'t log in with {{authProvider}}. Try again.","portalLinkedElsewhere":"This {{authProvider}} account has its own Bloxd account. Leave this game to use it."},"saveProm … [truncated]
+         }, , , ZZ => {
+           ZZ.exports = JSON.parse('{"inGameLogin":{"linked":"Logged in with {{authProvider}}","linkFailed":"Couldn\'t log in with {{authProvider}}. Try again.","portalLinkedElsewhere":"This {{authProvider}} account has its own Bloxd account. Leave this game to use it."},"saveProm … [truncated]
```

#### 2000. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30070-L30080` → after: `L29604-L29614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29604-L29614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29604-L29614) · [Before (L30070-L30080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30070-L30080)

```diff
-           var ei = Ui(1515),
-             Ri = Ui(147),
-             Wi = Ui(1488),
-             mi = Ui(871),
-             li = Ui(1500),
-             Gi = Ui(829),
-             Ii = Ui(1482),
-             vi = Ui(764),
-             Si = Ui(45),
-             Pi = Ui(1495);
-           const Di = "staticServerIndex";
+           var aZ = QZ(1552),
+             sZ = QZ(151),
+             GZ = QZ(1523),
+             pZ = QZ(867),
+             yZ = QZ(1540),
+             rZ = QZ(826),
+             NZ = QZ(1521),
+             gZ = QZ(746),
+             IZ = QZ(34),
+             CZ = QZ(1532);
+           const KZ = "staticServerIndex";
```

#### 2001. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30086` → after: `L29620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29620) · [Before (L30086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30086)

```diff
-               "number" === typeof ei && Number.isInteger(ei) && ei >= 1 && ei <= ii ? this.index = ei : (null !== ei && console.warn(`Stored static server ${String(ei)} is not one of 1-${ii}; picking again`), this.index = 1 + Math.floor(Ui() * ii), ui.setItem(Di, this.index))
+               "number" === typeof aZ && Number.isInteger(aZ) && aZ >= 1 && aZ <= ZZ ? this.index = aZ : (null !== aZ && console.warn(`Stored static server ${String(aZ)} is not one of 1-${ZZ}; picking again`), this.index = 1 + Math.floor(QZ() * ZZ), fZ.setItem(KZ, this.index))
```

#### 2002. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30097` → after: `L29631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29631) · [Before (L30097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30097)

```diff
-               null !== ei ? console.warn(`Static server ${this.index} failed its check twice (${ei}); static server ${Ui} from the next page load`) : this.storage.setItem(Di, this.index)
+               null !== aZ ? console.warn(`Static server ${this.index} failed its check twice (${aZ}); static server ${QZ} from the next page load`) : this.storage.setItem(KZ, this.index)
```

#### 2003. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30101` → after: `L29635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29635) · [Before (L30101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30101)

```diff
-             const ui = await (0, Pi.l)(`${ii}/version`, {
+             const fZ = await (0, CZ.q)(`${ZZ}/version`, {
```

#### 2004. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30104` → after: `L29638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29638) · [Before (L30104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30104)

```diff
-             return null === ui ? "no answer" : ui >= 200 && ui < 300 ? null : `HTTP ${ui}`
+             return null === fZ ? "no answer" : fZ >= 200 && fZ < 300 ? null : `HTTP ${fZ}`
```

#### 2005. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30106` → after: `L29640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29640) · [Before (L30106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30106)

```diff
-           var Qi = Ui(952);
+           var qZ = QZ(944);
```

#### 2006. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30109-L30111` → after: `L29643-L29645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29643-L29645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29643-L29645) · [Before (L30109-L30111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30109-L30111)

```diff
-               this.indexUrl = Ii.c.urls.index, this.staticUrl = (() => {
-                 if ((0, Ri.n)()) return "/no-cdn-static";
-                 const ii = new Zi((0, Ri.h)() ? 1 : 8, Si.i);
+               this.indexUrl = NZ.e.urls.index, this.staticUrl = (() => {
+                 if ((0, sZ.m)()) return "/no-cdn-static";
+                 const ZZ = new vZ((0, sZ.g)() ? 1 : 8, IZ.j);
```

#### 2007. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30113-L30114` → after: `L29647-L29648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29647-L29648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29647-L29648) · [Before (L30113-L30114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30113-L30114)

```diff
-                 let ui = `https://static${ii.index}.bloxd.io`;
-                 return (0, Gi.isThroughDiscordProxy)() ? ui = `https://${Ii.c.discordDomain}/bloxd-static/${ii.index}` : (0, Ri.h)() && (ui = `https://static${ii.index}.preprod.bloxd.io`), (0, Qi.f)((() => {
+                 let fZ = `https://static${ZZ.index}.bloxd.io`;
+                 return (0, rZ.isThroughDiscordProxy)() ? fZ = `https://${NZ.e.discordDomain}/bloxd-static/${ZZ.index}` : (0, sZ.g)() && (fZ = `https://static${ZZ.index}.preprod.bloxd.io`), (0, qZ.i)((() => {
```

#### 2008. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30117` → after: `L29651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29651) · [Before (L30117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30117)

```diff
-               })(), this.s3Url = Ii.c.urls.s3, this.texturePackUrl = (0, Gi.isThroughDiscordProxy)() ? `https://${Ii.c.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, Ri.n)() ? "ws://" : "wss://"
+               })(), this.s3Url = NZ.e.urls.s3, this.texturePackUrl = (0, rZ.isThroughDiscordProxy)() ? `https://${NZ.e.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, sZ.m)() ? "ws://" : "wss://"
```

#### 2009. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30120` → after: `L29654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29654) · [Before (L30120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30120)

```diff
-               return (0, Gi.isThroughDiscordProxy)() ? `https://${Ii.c.discordDomain}/social/${ii}` : (0, li.Z)(ii)
+               return (0, rZ.isThroughDiscordProxy)() ? `https://${NZ.e.discordDomain}/social/${ZZ}` : (0, yZ.V)(ZZ)
```

#### 2010. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30124-L30125` → after: `L29658-L29659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29658-L29659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29658-L29659) · [Before (L30124-L30125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30124-L30125)

```diff
-               const Ui = (0, Wi.e)("game", !0);
-               if (null !== Ui) return ei.c.value(Ui);
+               const QZ = (0, GZ.f)("game", !0);
+               if (null !== QZ) return aZ.d.value(QZ);
```

#### 2011. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30128-L30129` → after: `L29662-L29663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29662-L29663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29662-L29663) · [Before (L30128-L30129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30128-L30129)

```diff
-                   if ((0, Ri.n)()) return "game";
-                   const ui = (0, vi.Z)(ii);
+                   if ((0, sZ.m)()) return "game";
+                   const fZ = (0, gZ._)(ZZ);
```

#### 2012. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30135` → after: `L29669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29669) · [Before (L30135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30135)

```diff
-                   return `game/${ei}/${Ui}`
+                   return `game/${aZ}/${QZ}`
```

#### 2013. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30137-L30140` → after: `L29671-L29674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29671-L29674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29671-L29674) · [Before (L30137-L30140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30137-L30140)

```diff
-                 if (null === Ui) return console.error("Invalid gameServerUrl for Discord client:", ii), ei.c.error("Badly formatted IP. Please report this error on Discord.");
-                 ui = `wss://${Ii.c.discordDomain}/${Ui}`
-               } else ui = `${zi.wsUrlPrefix}${(0,mi.v)(ii)}`;
-               return ei.c.value(ui)
+                 if (null === QZ) return console.error("Invalid gameServerUrl for Discord client:", ZZ), aZ.d.error("Badly formatted IP. Please report this error on Discord.");
+                 fZ = `wss://${NZ.e.discordDomain}/${QZ}`
+               } else fZ = `${zZ.wsUrlPrefix}${(0,pZ.m)(ZZ)}`;
+               return aZ.d.value(fZ)
```

#### 2014. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30146` → after: `L29680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29680) · [Before (L30146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30146)

```diff
-         }, , , , (ii, ui, Ui) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 2015. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30148` → after: `L29682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29682) · [Before (L30148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30148)

```diff
-             c: () => Si
+             e: () => IZ
```

#### 2016. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30150-L30155` → after: `L29684-L29689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29684-L29689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29684-L29689) · [Before (L30150-L30155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30150-L30155)

```diff
-           var ei = Ui(476),
-             Ri = Ui(914),
-             Wi = Ui(752),
-             mi = Ui(871),
-             li = Ui(1488),
-             Gi = Ui(147);
+           var aZ = QZ(481),
+             sZ = QZ(913),
+             GZ = QZ(736),
+             pZ = QZ(867),
+             yZ = QZ(1523),
+             rZ = QZ(151);
```

#### 2017. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30157` → after: `L29691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29691) · [Before (L30157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30157)

```diff
-           var vi = Ui(829);
+           var gZ = QZ(826);
```

#### 2018. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30160` → after: `L29694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29694) · [Before (L30160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30160)

```diff
-               this.yS = ii, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.vC = ZZ, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 2019. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30169` → after: `L29703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29703) · [Before (L30169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30169)

```diff
-               return Ii ? ei.b.LOCAL : this.yS.isPreprod ? ei.b.PREPROD : ei.b.PRODUCTION
+               return NZ ? aZ.e.LOCAL : this.vC.isPreprod ? aZ.e.PREPROD : aZ.e.PRODUCTION
```

#### 2020. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30173-L30176` → after: `L29707-L29710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29707-L29710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29707-L29710) · [Before (L30173-L30176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30173-L30176)

```diff
-               if (null !== (ii = this.yS.client) && void 0 !== ii && ii.throughDiscordProxy) return `https://${this.discordDomain}/index`;
-               if (Gi.d) return "https://bloxd.io";
-               const ui = (0, li.e)("index");
-               return null !== ui ? ui : (0, Gi.n)() ? `http://${(0,mi.r)()}:${Gi.l.indexServerPort}` : this.yS.urls.productionIndexUrl()
+               if (null !== (ZZ = this.vC.client) && void 0 !== ZZ && ZZ.throughDiscordProxy) return `https://${this.discordDomain}/index`;
+               if (rZ.e) return "https://bloxd.io";
+               const fZ = (0, yZ.f)("index");
+               return null !== fZ ? fZ : (0, rZ.m)() ? `http://${(0,pZ.k)()}:${rZ.j.indexServerPort}` : this.vC.urls.productionIndexUrl()
```

#### 2021. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30180` → after: `L29714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29714) · [Before (L30180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30180)

```diff
-               return null !== (ui = this.yS.client) && void 0 !== ui && ui.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (Ii || null !== (0, li.b)()) && Wi.d.useLocalDatabase ? `${ii}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (fZ = this.vC.client) && void 0 !== fZ && fZ.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (NZ || null !== (0, yZ.d)()) && GZ.c.useLocalDatabase ? `${ZZ}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 2022. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30196-L30197` → after: `L29730-L29731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29730-L29731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29730-L29731) · [Before (L30196-L30197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30196-L30197)

```diff
-                   console.warn(`The ${ii} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${ii} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${ZZ} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${ZZ} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 2023. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30200` → after: `L29734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29734) · [Before (L30200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30200)

```diff
-               return this.yS.isPreprod ? Ri.e.discordPreprodId : Ri.e.discordProductionId
+               return this.vC.isPreprod ? sZ.h.discordPreprodId : sZ.h.discordProductionId
```

#### 2024. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30206` → after: `L29740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29740) · [Before (L30206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30206)

```diff
-             isPreprod: (0, Gi.h)(),
+             isPreprod: (0, rZ.g)(),
```

#### 2025. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30214` → after: `L29748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29748) · [Before (L30214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30214)

```diff
-         }, , , , , , (ii, ui, Ui) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 2026. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30216-L30217` → after: `L29750-L29751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29750-L29751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29750-L29751) · [Before (L30216-L30217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30216-L30217)

```diff
-             b: () => Ri,
-             e: () => Wi
+             d: () => sZ,
+             f: () => GZ
```

#### 2027. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30237` → after: `L29771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29771) · [Before (L30237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30237)

```diff
-             return `${ui?Ui.replace(/^http/,"ws"):Ui}${ei}/${ii}`
+             return `${fZ?QZ.replace(/^http/,"ws"):QZ}${aZ}/${ZZ}`
```

#### 2028. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30239` → after: `L29773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29773) · [Before (L30239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30239)

```diff
-         }, , , , , , , (ii, ui, Ui) => {
+         }, , , , , , , , , (ZZ, fZ, QZ) => {
```

#### 2029. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30241-L30242` → after: `L29775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29775) · [Before (L30241-L30242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30241-L30242)

```diff
-             d: () => vi,
-             f: () => Wi,
+             e: () => gZ,
```

#### 2030. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30248-L30249` → after: `L29780-L29783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29780-L29783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29780-L29783) · [Before (L30248-L30249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30248-L30249)

```diff
-             n: () => mi,
-             o: () => li
+             q: () => IZ,
+             s: () => CZ,
+             u: () => pZ,
+             v: () => yZ
```

#### 2031. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30259` → after: `L29793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29793) · [Before (L30259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30259)

```diff
-             const Ui = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.reason) && void 0 !== ui ? ui : ii && ei.get(ii);
+             const QZ = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.reason) && void 0 !== fZ ? fZ : ZZ && aZ.get(ZZ);
```

#### 2032. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30350` → after: `L29884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29884) · [Before (L30350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30350)

```diff
-         }, , , , , (ii, ui, Ui) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 2033. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30352-L30353` → after: `L29886-L29887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29886-L29887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29886-L29887) · [Before (L30352-L30353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30352-L30353)

```diff
-             c: () => Oi,
-             e: () => gi,
+             b: () => JZ,
+             d: () => WZ,
```

#### 2034. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30355` → after: `L29889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29889) · [Before (L30355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30355)

```diff
-             j: () => Xi,
+             i: () => uZ,
```

#### 2035. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30357` → after: `L29891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29891) · [Before (L30357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30357)

```diff
-             m: () => Ni,
+             n: () => iZ,
```

#### 2036. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30359` → after: `L29893-L29895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29893-L29895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29893-L29895) · [Before (L30359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30359)

```diff
-             t: () => Ki,
+             r: () => PZ,
+             s: () => OZ,
+             w: () => FZ,
```

#### 2037. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30362` → after: `L29898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29898) · [Before (L30362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30362)

```diff
-             C: () => ai,
+             D: () => RZ,
```

#### 2038. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30364-L30371` → after: `L29900-L29906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29900-L29906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29900-L29906) · [Before (L30364-L30371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30364-L30371)

```diff
-             G: () => Ji,
-             K: () => oi,
-             O: () => ti,
-             Q: () => bi,
-             S: () => Hi,
-             U: () => ki,
-             X: () => ni,
-             Z: () => qi,
+             F: () => cZ,
+             I: () => TZ,
+             M: () => dZ,
+             N: () => LZ,
+             R: () => MZ,
+             V: () => AZ,
+             Y: () => SZ,
```

#### 2039. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30374-L30377` → after: `L29909-L29911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29909-L29911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29909-L29911) · [Before (L30374-L30377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30374-L30377)

```diff
-             eb: () => Vi,
-             fb: () => ji,
-             hb: () => fi,
-             kb: () => wi
+             gb: () => eZ,
+             ib: () => tZ,
+             jb: () => mZ
```

#### 2040. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30379-L30381` → after: `L29913-L29915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29913-L29915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29913-L29915) · [Before (L30379-L30381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30379-L30381)

```diff
-           var ei = Ui(1508),
-             Ri = Ui(147),
-             Wi = Ui(458);
+           var aZ = QZ(1546),
+             sZ = QZ(151),
+             GZ = QZ(472);
```

#### 2041. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30399` → after: `L29933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29933) · [Before (L30399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30399)

```diff
-               return void 0 === ui ? ii : `[${ii}${ui}]`
+               return void 0 === fZ ? ZZ : `[${ZZ}${fZ}]`
```

#### 2042. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30403` → after: `L29937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29937) · [Before (L30403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30403)

```diff
-             vi = new RegExp(`^[0-9A-Z]?(?:${Gi(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
+             gZ = new RegExp(`^[0-9A-Z]?(?:${rZ(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
```

#### 2043. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30408-L30410` → after: `L29942-L29944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29942-L29944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29942-L29944) · [Before (L30408-L30410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30408-L30410)

```diff
-           var Pi = Ui(871),
-             Di = Ui(1488),
-             Zi = Ui(413);
+           var CZ = QZ(867),
+             KZ = QZ(1523),
+             vZ = QZ(437);
```

#### 2044. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30414` → after: `L29948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29948) · [Before (L30414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30414)

```diff
-             return !(0, Wi.C)(ii) && Date.now() - ii < Xi
+             return !(0, GZ.I)(ZZ) && Date.now() - ZZ < uZ
```

#### 2045. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30416` → after: `L29950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29950) · [Before (L30416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30416)

```diff
-           const zi = Object.values(Ri.l.socialServerPorts);
+           const zZ = Object.values(sZ.j.socialServerPorts);
```

#### 2046. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30423` → after: `L29957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29957) · [Before (L30423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30423)

```diff
-             return (0, Zi.d)(ii) ? si : di
+             return (0, vZ.b)(ZZ) ? nZ : oZ
```

#### 2047. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30431-L30432` → after: `L29965-L29966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29965-L29966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29965-L29966) · [Before (L30431-L30432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30431-L30432)

```diff
-             const ui = Object.keys(Ri.l.socialServerPorts).map((ii => Number(ii)));
-             return ui[(0, ei.c)(ii, 0, ui.length)]
+             const fZ = Object.keys(sZ.j.socialServerPorts).map((ZZ => Number(ZZ)));
+             return fZ[(0, aZ.e)(ZZ, 0, fZ.length)]
```

#### 2048. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30436-L30437` → after: `L29970-L29971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29970-L29971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29970-L29971) · [Before (L30436-L30437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30436-L30437)

```diff
-             const ui = (0, Di.e)(`social${ii}`);
-             return null !== ui ? ui : (0, Ri.n)() ? `http://${(0,Pi.r)()}:${Ri.l.socialServerPorts[ii]}` : (0, Ri.h)() ? `https://social${ii}.preprod.bloxd.io` : `https://social${ii}.bloxd.io`
+             const fZ = (0, KZ.f)(`social${ZZ}`);
+             return null !== fZ ? fZ : (0, sZ.m)() ? `http://${(0,CZ.k)()}:${sZ.j.socialServerPorts[ZZ]}` : (0, sZ.g)() ? `https://social${ZZ}.preprod.bloxd.io` : `https://social${ZZ}.bloxd.io`
```

#### 2049. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30441` → after: `L29975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L29975) · [Before (L30441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30441)

```diff
-             return `social_updates_${ii}`
+             return `social_updates_${ZZ}`
```

#### 2050. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30469` → after: `L30003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30003) · [Before (L30469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30469)

```diff
-             Fi = new RegExp(`[?&]${ci}=([0-9a-zA-Z]+)`);
+             VZ = new RegExp(`[?&]${UZ}=([0-9a-zA-Z]+)`);
```

#### 2051. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30473` → after: `L30007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30007) · [Before (L30473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30473)

```diff
-             return ui.length >= yi && ui.length <= Ki ? ui : null
+             return fZ.length >= HZ && fZ.length <= PZ ? fZ : null
```

#### 2052. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30478` → after: `L30012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30012) · [Before (L30478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30478)

```diff
-             return xi(null !== (ui = null === (Ui = Fi.exec(ii)) || void 0 === Ui ? void 0 : Ui[1]) && void 0 !== ui ? ui : ii)
+             return DZ(null !== (fZ = null === (QZ = VZ.exec(ZZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : ZZ)
```

#### 2053. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30497` → after: `L30031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30031) · [Before (L30497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30497)

```diff
-             if ((0, Wi.C)(ii)) return ui.push("Party Code is empty"), ui;
+             if ((0, GZ.I)(ZZ)) return fZ.push("Party Code is empty"), fZ;
```

#### 2054. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30500` → after: `L30034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30034) · [Before (L30500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30500)

```diff
-             return Object.keys(Ri.l.socialServerPorts).includes(String(Ui)) || ui.push("First digit of Party Code must be valid Social Server index"), 0 === ui.length && Si(ii) && ui.push(bi), ui
+             return Object.keys(sZ.j.socialServerPorts).includes(String(QZ)) || fZ.push("First digit of Party Code must be valid Social Server index"), 0 === fZ.length && IZ(ZZ) && fZ.push(TZ), fZ
```

#### 2055. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30505-L30506` → after: `L30039-L30040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30039-L30040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30039-L30040) · [Before (L30505-L30506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30505-L30506)

```diff
-             const Ui = Object.keys(Ri.l.socialServerPorts),
-               Wi = (0, ei.c)(ii, 0, Object.keys(Ri.l.socialServerPorts).length),
+             const QZ = Object.keys(sZ.j.socialServerPorts),
+               GZ = (0, aZ.e)(ZZ, 0, Object.keys(sZ.j.socialServerPorts).length),
```

#### 2056. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30509` → after: `L30043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30043) · [Before (L30509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30509)

```diff
-               Gi = (0, ei.c)(ii, 0, li);
+               rZ = (0, aZ.e)(ZZ, 0, yZ);
```

#### 2057. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30511` → after: `L30045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30045) · [Before (L30511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30511)

```diff
-               const ii = `${mi}${((Gi+ei)%li).toString(36).toUpperCase()}`;
+               const ZZ = `${pZ}${((rZ+aZ)%yZ).toString(36).toUpperCase()}`;
```

#### 2058. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30514` → after: `L30048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30048) · [Before (L30514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30514)

```diff
-             throw new Error(`Every Party Code with prefix ${mi} is profane`)
+             throw new Error(`Every Party Code with prefix ${pZ} is profane`)
```

#### 2059. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30516` → after: `L30050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30050) · [Before (L30516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30516)

```diff
-         }, , , , , , , , (ii, ui, Ui) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 2060. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30526` → after: `L30060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30060) · [Before (L30526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30526)

```diff
-             c: () => ei
+             e: () => aZ
```

#### 2061. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30528` → after: `L30062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30062) · [Before (L30528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30528)

```diff
-         }, , , , , , , (ii, ui, Ui) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 2062. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30530` → after: `L30064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30064) · [Before (L30530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30530)

```diff
-             c: () => Ri
+             d: () => sZ
```

#### 2063. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30603` → after: `L30137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30137) · [Before (L30603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30603)

```diff
-         }, , , , , , (ii, ui, Ui) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 2064. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30605-L30607` → after: `L30139-L30141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30139-L30141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30139-L30141) · [Before (L30605-L30607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30605-L30607)

```diff
-             b: () => Gi,
-             d: () => Pi,
-             g: () => Di
+             c: () => rZ,
+             f: () => CZ,
+             h: () => KZ
```

#### 2065. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30609` → after: `L30143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30143) · [Before (L30609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30609)

```diff
-           var ei = Ui(36),
+           var aZ = QZ(30),
```

#### 2066. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30611-L30613` → after: `L30145-L30147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30145-L30147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30145-L30147) · [Before (L30611-L30613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30611-L30613)

```diff
-             Wi = Ui(45),
-             mi = Ui(458),
-             li = Ui(1529);
+             GZ = QZ(34),
+             pZ = QZ(472),
+             yZ = QZ(1565);
```

#### 2067. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30625-L30626` → after: `L30159-L30160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30159-L30160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30159-L30160) · [Before (L30625-L30626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30625-L30626)

```diff
-                 Ui = Wi.i.getItem(vi);
-               if ((0, mi.C)(Ui) || ui.push(Ui), "undefined" !== typeof navigator) {
+                 QZ = GZ.j.getItem(gZ);
+               if ((0, pZ.I)(QZ) || fZ.push(QZ), "undefined" !== typeof navigator) {
```

#### 2068. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30632` → after: `L30166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30166) · [Before (L30632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30632)

```diff
-               const ei = null !== (ii = this.getBestLanguageCodeFromCandidates(ui)) && void 0 !== ii ? ii : Gi.ENGLISH;
+               const aZ = null !== (ZZ = this.getBestLanguageCodeFromCandidates(fZ)) && void 0 !== ZZ ? ZZ : rZ.ENGLISH;
```

#### 2069. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30640` → after: `L30174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30174) · [Before (L30640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30640)

```diff
-               null !== ui ? this.setCurrentLanguageCode(ui) : console.error(`Failed set language: could not infer language from "${ii}"`)
+               null !== fZ ? this.setCurrentLanguageCode(fZ) : console.error(`Failed set language: could not infer language from "${ZZ}"`)
```

#### 2070. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30643` → after: `L30177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30177) · [Before (L30643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30643)

```diff
-               ii !== this.currentLanguageCode && (this.currentLanguageCode = ii, Wi.i.setItem(vi, ii), "undefined" !== typeof document && (document.documentElement.lang = ii), Ii.emit("languageCodeUpdated", ii))
+               ZZ !== this.currentLanguageCode && (this.currentLanguageCode = ZZ, GZ.j.setItem(gZ, ZZ), "undefined" !== typeof document && (document.documentElement.lang = ZZ), NZ.emit("languageCodeUpdated", ZZ))
```

#### 2071. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30670` → after: `L30204-L30223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30204-L30223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30204-L30223) · [Before (L30670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30670)

```diff
-           const Ti = [2, 0, 1, 105, "c", "a", 9, "g", "e", 76, "d", 8, 255, "length", 228, 25, 3, 223, 58, "undefined", 63, 6, "fromCodePoint", 7, 12, "push", "b", null, 164, 53, 180, 91, 145, 8191, 88, 13, 14, 4, 40, 52, 47, 136, 181, 115, 101, 135, 5, "f", 60, 56, 153, 237];
+           const bZ = [0, 1, 8, 255, "length", "undefined", "a", void 0, 234, "d", 53, 2, 63, 6, "fromCodePoint", 7, 12, "push", "b", 3, 33554432, 67108864, 4, 223, 13, 142, 58, "g", 91, 37, 8191, 88, 14, 75, 95, 239, 94, 151, 5, "f", 16, 152, "c", "h", 512, 72, 9, "e", 104, 15, 1 … [truncated]
+ 
+           function AZ(...ZZ) {
+             return ZZ[bZ[4]] = bZ[1], typeof vZ[ZZ[bZ[0]]] === bZ[5] ? vZ[ZZ[bZ[0]]] = function(ZZ) {
+               var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
+               for (eZ(fZ = "" + (ZZ || ""), QZ = fZ.length, aZ = [], sZ = bZ[0], GZ = bZ[0], pZ = -bZ[1]), yZ = bZ[0]; yZ < QZ; yZ++) {
+                 var rZ = '|*^Xx:lToK`kr{gp>c+LV}NA<!$_7SW2wG=z[8PvOZ.Ba;RY~CH5U(j41?%fbIu&y)t0#JdDmE3hQ],/ei6Fq9@n"sM'.indexOf(fZ[yZ]);
+                 if (rZ !== -bZ[1])
+                   if (pZ < bZ[0]) pZ = rZ;
+                   else {
+                     eZ(pZ += rZ * bZ[28], sZ |= pZ << GZ, GZ += (pZ & bZ[30]) > bZ[31] ? bZ[24] : bZ[32]);
+                     do {
+                       eZ(aZ.push(sZ & bZ[3]), sZ >>= bZ[2], GZ -= bZ[2])
+                     } while (GZ > bZ[15]);
+                     pZ = -bZ[1]
+                   }
+ ... (4 more added lines; see GitHub link above)
```

#### 2072. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30673` → after: `L30226-L30230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30226-L30230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30226-L30230) · [Before (L30673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30673)

```diff
-             return ii[Ti[13]] = Ti[2], typeof zi !== Ti[19] && zi ? (new zi).decode(new Yi(ii[Ti[1]])) : typeof di !== Ti[19] && di ? di.from(ii[Ti[1]]).toString("utf-8") : ti(ii[Ti[1]])
+             return ZZ[bZ[4]] = bZ[1], typeof zZ !== bZ[5] && zZ ? (new zZ).decode(new hZ(ZZ[bZ[0]])) : typeof oZ !== bZ[5] && oZ ? oZ.from(ZZ[bZ[0]]).toString("utf-8") : cZ(ZZ[bZ[0]])
+           }
+ 
+           function SZ(...ZZ) {
+             if (ZZ[bZ[4]] = bZ[19], ZZ[bZ[0]] === AZ(93) + bZ[43]) return ZZ[bZ[1]] + ZZ[bZ[11]]
```

#### 2073. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30677-L30678` → after: `L30234-L30235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30234-L30235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30234-L30235) · [Before (L30677-L30678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30677-L30678)

```diff
-           ri(Zi = {}, Xi = ["LDsFSEt2z]:$q6w1aH5Ix4q`i,8_f", "tK>JbA@Jq$uiIIL+E/x_YB7?6Zg", "rd$qxWw&]Z.BrIf.uKPE{p+eH^", "d^:*>0{", "VKMBjgsmZj_:L643}+xqDWp(klE2$*", "TCwE&lSe", "TjDibXmPdKP)S4CX{+7Moig~_", ";Q&LspWS[nk5MtCXc{", "tqNHQ5Z:Mmc,qI*.D:+w!p{", "NKQR1uP~bjQ:Ut9#)Y*~jt … [truncated]
-             ri(ii[Ti[13]] = Ti[1], ii[-Ti[17]] = [function() {
+           eZ(vZ = {}, uZ = ["$RTWA9TZupp)DdE!BrTK!QcZRtjQ4d)8bj}`m/!ia10zA$}ZE#2l", "/uZj7,}{xjrm1p:L5$Fo", "HVfo{[s/+bF!AH>$!S^_iFp{epN%XP)8<*", '~2"l{~*z^jT#fd;Lf=sj/uYTn{"&L$`V)OsjF,$Ww&WUYP,$;5^', "B=2Q&%!YO%Jt=:wWHj?jT@5AafQ+^iD8x?B]A?3rU?G", '(~#4"f3@5L+/,!uc', "!BRUr4Aix", … [truncated]
+             var ZZ, fZ, QZ, aZ = [function() {
```

#### 2074. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30686` → after: `L30243-L30244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30243-L30244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30243-L30244) · [Before (L30686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30686)

```diff
-             }], ii[Ti[14]] = void 0, ii[Ti[15]] = []);
+             }];
+             eZ(ZZ = void 0, fZ = []);
```

#### 2075. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30688` → after: `L30246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30246) · [Before (L30688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30688)

```diff
-               ri(ii[Ti[14]] = Object, ii[Ti[15]][Ti[25]]("".__proto__.constructor.name))
+               eZ(ZZ = Object, fZ[bZ[17]]("".__proto__.constructor.name))
```

#### 2076. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30690-L30693` → after: `L30248-L30252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30248-L30252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30248-L30252) · [Before (L30690-L30693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30690-L30693)

```diff
-             ii: for (ii[Ti[16]] = Ti[1]; ii[Ti[16]] < ii[-Ti[17]][Ti[13]]; ii[Ti[16]]++) try {
-               for (ii[Ti[14]] = ii[-Ti[17]][ii[Ti[16]]](), ii[-Ti[18]] = Ti[1]; ii[-Ti[18]] < ii[Ti[15]][Ti[13]]; ii[-Ti[18]]++)
-                 if (typeof ii[Ti[14]][ii[Ti[15]][ii[-Ti[18]]]] === Ti[19]) continue ii;
-               return ii[Ti[14]]
+             ZZ: for (QZ = bZ[0]; QZ < aZ[bZ[4]]; QZ++) try {
+               var sZ;
+               for (ZZ = aZ[QZ](), sZ = bZ[0]; sZ < fZ[bZ[4]]; sZ++)
+                 if (typeof ZZ[fZ[sZ]] === bZ[5]) continue ZZ;
+               return ZZ
```

#### 2077. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30695-L30701` → after: `L30254-L30259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30254-L30259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30254-L30259) · [Before (L30695-L30701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30695-L30701)

```diff
-             return ii[Ti[14]] || this
-           }() || {}, zi = Qi.TextDecoder, Yi = Qi.Uint8Array, di = Qi.sS, si = Qi.String || String, Oi = Qi.Array || Array, ti = function(...ii) {
-             return ri(ii[Ti[13]] = Ti[1], ii[Ti[5]] = new Oi(128), ii[Ti[26]] = si[Ti[22]] || si.fromCharCode, ii[Ti[0]] = []),
-               function(ui) {
-                 var Ui, ei, Ri, Wi;
-                 for (ri(ei = void 0, Ri = ui[Ti[13]], ii[Ti[0]][Ti[13]] = Ti[1]), Wi = Ti[1]; Wi < Ri;) ri(ei = ui[Wi++], ei <= 127 ? Ui = ei : ei <= Ti[17] ? Ui = (31 & ei) << Ti[21] | ui[Wi++] & Ti[20] : ei <= 239 ? Ui = (15 & ei) << Ti[24] | (ui[Wi++] & Ti[20]) << Ti[21] | ui[ … [truncated]
-                 return ii[Ti[0]].join("")
+             return ZZ || this
+           }() || {}, zZ = qZ.TextDecoder, hZ = qZ.Uint8Array, oZ = qZ.BI, nZ = qZ.String || String, JZ = qZ.Array || Array, cZ = function(...ZZ) {
+             return eZ(ZZ[bZ[4]] = bZ[0], ZZ[bZ[6]] = new JZ(bZ[57]), ZZ[bZ[18]] = nZ[bZ[14]] || nZ.fromCharCode, ZZ[bZ[8]] = []),
+               function(...fZ) {
+                 for (eZ(fZ[bZ[4]] = bZ[1], fZ[bZ[6]] = bZ[7], fZ[bZ[11]] = bZ[7], fZ[-bZ[10]] = fZ[bZ[0]][bZ[4]], ZZ[bZ[8]][bZ[4]] = bZ[0]), fZ[bZ[9]] = bZ[0]; fZ[bZ[9]] < fZ[-bZ[10]];) eZ(fZ[bZ[11]] = fZ[bZ[0]][fZ[bZ[9]]++], fZ[bZ[11]] <= bZ[55] ? fZ[bZ[6]] = fZ[bZ[11]] : fZ[bZ[ … [truncated]
+                 return ZZ[bZ[8]].join("")
```

#### 2078. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30703` → after: `L30261-L30279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30261-L30279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30261-L30279) · [Before (L30703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30703)

```diff
-           }());
+           }()), AZ(bZ[36]) + "y" in LZ && function(...ZZ) {
+             function fZ(ZZ) {
+               return ZZ[bZ[1]] * bZ[21] + (ZZ[bZ[0]] < bZ[0] ? bZ[20] | ZZ[bZ[0]] : ZZ[bZ[0]])
+             }
+ 
+             function QZ(ZZ) {
+               switch (((ZZ & bZ[20]) !== bZ[0]) * bZ[1] + (ZZ < bZ[0]) * bZ[11]) {
+                 case bZ[0]:
+                   return [ZZ % bZ[20], Math.trunc(ZZ / bZ[21])];
+                 case bZ[1]:
+                   return [ZZ % bZ[20] - bZ[20], Math.trunc(ZZ / bZ[21]) + bZ[1]];
+                 case bZ[11]:
+                   return [((ZZ + bZ[20]) % bZ[20] + bZ[20]) % bZ[20], Math.round(ZZ / bZ[21])];
+                 case bZ[19]:
+                   return [ZZ % bZ[20], Math.trunc(ZZ / bZ[21])]
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 2079. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30706-L30708` → after: `L30282-L30284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30282-L30284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30282-L30284) · [Before (L30706-L30708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30706-L30708)

```diff
-               for (ri(ii[Ti[13]] = Ti[2], ii[Ti[2]] = 'Q4xIWD"c$pB#C?aoy5s6:=NdK&ljz2V@`!]n^Fiq>~0POG+tATm/vSuJfM8{Xb31|;),R.rwE9Y%e<_(ZU7kgH}*[Lh', ii[Ti[29]] = "" + (ii[Ti[1]] || ""), ii[Ti[16]] = ii[Ti[29]].length, ii[Ti[37]] = [], ii[Ti[8]] = Ti[1], ii[Ti[32]] = Ti[1], ii[Ti[ … [truncated]
-                 if (ii[Ti[6]] = ii[Ti[2]].indexOf(ii[Ti[29]][ii[-Ti[30]]]), ii[Ti[6]] !== -Ti[2])
-                   if (ii[Ti[7]] < Ti[1]) ii[Ti[7]] = ii[Ti[6]];
+               for (eZ(ZZ[bZ[4]] = bZ[1], ZZ[bZ[6]] = '7lLcQUsSDAaCI+ZExM$W#*g=Rw&%1[Tn!B3N@~9?|Hv]i0j<GX:4OrF^{q("2m8p/`f,zh_6YV.}Puoy;5tJ)b>kKed', ZZ[bZ[18]] = "" + (ZZ[bZ[0]] || ""), ZZ[bZ[19]] = ZZ[bZ[18]].length, ZZ[bZ[33]] = [], ZZ[bZ[24]] = bZ[0], ZZ[-bZ[29]] = bZ[0], ZZ[bZ … [truncated]
+                 if (ZZ[bZ[26]] = ZZ[bZ[6]].indexOf(ZZ[bZ[18]][ZZ[-bZ[25]]]), ZZ[bZ[26]] !== -bZ[1])
+                   if (ZZ[bZ[27]] < bZ[0]) ZZ[bZ[27]] = ZZ[bZ[26]];
```

#### 2080. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30710` → after: `L30286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30286) · [Before (L30710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30710)

```diff
-                     ri(ii[Ti[7]] += ii[Ti[6]] * Ti[31], ii[Ti[8]] |= ii[Ti[7]] << ii[Ti[32]], ii[Ti[32]] += (ii[Ti[7]] & Ti[33]) > Ti[34] ? Ti[35] : Ti[36]);
+                     eZ(ZZ[bZ[27]] += ZZ[bZ[26]] * bZ[28], ZZ[bZ[24]] |= ZZ[bZ[27]] << ZZ[-bZ[29]], ZZ[-bZ[29]] += (ZZ[bZ[27]] & bZ[30]) > bZ[31] ? bZ[24] : bZ[32]);
```

#### 2081. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30712-L30715` → after: `L30288-L30291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30288-L30291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30288-L30291) · [Before (L30712-L30715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30712-L30715)

```diff
-                       ri(ii[Ti[37]].push(ii[Ti[8]] & Ti[12]), ii[Ti[8]] >>= Ti[11], ii[Ti[32]] -= Ti[11])
-                     } while (ii[Ti[32]] > Ti[23]);
-                     ii[Ti[7]] = -Ti[2]
-                   } return ii[Ti[7]] > -Ti[2] && ii[Ti[37]].push((ii[Ti[8]] | ii[Ti[7]] << ii[Ti[32]]) & Ti[12]), qi(ii[Ti[37]])
+                       eZ(ZZ[bZ[33]].push(ZZ[bZ[24]] & bZ[3]), ZZ[bZ[24]] >>= bZ[2], ZZ[-bZ[29]] -= bZ[2])
+                     } while (ZZ[-bZ[29]] > bZ[15]);
+                     ZZ[bZ[27]] = -bZ[1]
+                   } return ZZ[bZ[27]] > -bZ[1] && ZZ[bZ[33]].push((ZZ[bZ[24]] | ZZ[bZ[27]] << ZZ[-bZ[29]]) & bZ[3]), WZ(ZZ[bZ[33]])
```

#### 2082. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30719-L30729` → after: `L30295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30295) · [Before (L30719-L30729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30719-L30729)

```diff
-               return typeof Zi[ii] === Ti[19] ? Zi[ii] = ki(Xi[ii]) : Zi[ii]
-             }
- 
-             function ni(...ii) {
-               ri(ii[Ti[13]] = Ti[1], ii[Ti[5]] = function(...ii) {
-                 for (ri(ii[Ti[13]] = Ti[2], ii[Ti[2]] = Ti[1], ii[Ti[31]] = {}, ii[Ti[40]] = Ti[1], ii[Ti[41]] = Ti[1], ii[-Ti[42]] = Ti[1], ii[-Ti[39]] = ii[Ti[1]].length), ii[Ti[38]] = Ti[1]; ii[Ti[38]] < ii[-Ti[39]]; ii[Ti[38]]++) {
-                   for (ri(ii[Ti[31]] = {}, ii[Ti[40]] = Ti[1], ii[Ti[41]] = Ti[2]), ii[Ti[11]] = ii[Ti[38]] + Ti[2]; ii[Ti[11]] < ii[-Ti[39]]; ii[Ti[11]]++) ii[Ti[1]][ii[Ti[38]]].x !== ii[Ti[1]][ii[Ti[11]]].x || ii[Ti[1]][ii[Ti[38]]].y !== ii[Ti[1]][ii[Ti[11]]].y ? (ii[Ti[1]][ii[ … [truncated]
-                   ri(ii[Ti[40]] += ii[Ti[41]], ii[Ti[2]] = Math.max(ii[Ti[2]], ii[Ti[40]]))
-                 }
-                 return ii[Ti[2]]
-               }, console.log(ii[Ti[5]]))
+               return typeof vZ[ZZ] === bZ[5] ? vZ[ZZ] = MZ(uZ[ZZ]) : vZ[ZZ]
```

#### 2083. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30731-L30734` → after: `L30297-L30299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30297-L30299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30297-L30299) · [Before (L30731-L30734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30731-L30734)

```diff
-             ji(114) in gi && ni();
-             const Vi = window[ji(Ti[43])];
-             window[ji(Ti[43])] = function() {
-               if ((0, Wi.o)()) {
+             const dZ = window[XZ(bZ[34])];
+             window[XZ(bZ[34])] = function() {
+               if ((0, GZ.t)()) {
```

#### 2084. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30736-L30746` → after: `L30301-L30302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30301-L30302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30301-L30302) · [Before (L30736-L30746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30736-L30746)

```diff
-                   for (ri(ii[Ti[13]] = Ti[2], ii[Ti[5]] = '<2`zu.;8~0:"3O#4&rLpeCB=kvib*!mq)1FYJcD|[{w>H/VT_?N,jy+s]%QolZPdnIt6UGghEMaf7$5xASR^9(W}KX@', ii[Ti[44]] = "" + (ii[Ti[1]] || ""), ii[Ti[4]] = ii[Ti[44]].length, ii[Ti[10]] = [], ii[Ti[46]] = Ti[1], ii[Ti[47]] = Ti[1], ii … [truncated]
-                     if (ii[-Ti[23]] = ii[Ti[5]].indexOf(ii[Ti[44]][ii[-Ti[45]]]), ii[-Ti[23]] !== -Ti[2])
-                       if (ii[Ti[7]] < Ti[1]) ii[Ti[7]] = ii[-Ti[23]];
-                       else {
-                         ri(ii[Ti[7]] += ii[-Ti[23]] * Ti[31], ii[Ti[46]] |= ii[Ti[7]] << ii[Ti[47]], ii[Ti[47]] += (ii[Ti[7]] & Ti[33]) > Ti[34] ? Ti[35] : Ti[36]);
-                         do {
-                           ri(ii[Ti[10]].push(ii[Ti[46]] & Ti[12]), ii[Ti[46]] >>= Ti[11], ii[Ti[47]] -= Ti[11])
-                         } while (ii[Ti[47]] > Ti[23]);
-                         ii[Ti[7]] = -Ti[2]
-                       } return ii[Ti[7]] > -Ti[2] && ii[Ti[10]].push((ii[Ti[46]] | ii[Ti[7]] << ii[Ti[47]]) & Ti[12]), qi(ii[Ti[10]])
-                 }
+                   eZ(ZZ[bZ[4]] = bZ[0], ZZ[bZ[42]] = function() {
+                     var ZZ, fZ, QZ = bZ[0];
```

#### 2085. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30748-L30750` → after: `L30304-L30318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30304-L30318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30304-L30318) · [Before (L30748-L30750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30748-L30750)

```diff
-                 function ui(...ui) {
-                   return ui[Ti[13]] = Ti[2], typeof Zi[ui[Ti[1]]] === Ti[19] ? Zi[ui[Ti[1]]] = ii(Xi[ui[Ti[1]]]) : Zi[ui[Ti[1]]]
-                 }
+                     function aZ(...fZ) {
+                       return fZ[bZ[4]] = bZ[11],
+                         function(...fZ) {
+                           function QZ(...ZZ) {
+                             for (eZ(ZZ[bZ[4]] = bZ[1], ZZ[bZ[1]] = 'Fu1;*{^&QCL4)PfxTk9>2!8rB<#,0]b6.p(W|R3jNc`HSE~G@vt$I/a+y=oYwKs%gV?lUdeXh[:"qD7AJMOz}nZi_m5', ZZ[bZ[11]] = "" + (ZZ[bZ[0]] || ""), ZZ[bZ[42]] = ZZ[bZ[11]].length, ZZ[bZ[9]] = [], ZZ[bZ[47]] = bZ[0], ZZ[bZ[52]] =  … [truncated]
+                               if (ZZ[-bZ[50]] = ZZ[bZ[1]].indexOf(ZZ[bZ[11]][ZZ[bZ[43]]]), ZZ[-bZ[50]] !== -bZ[1])
+                                 if (ZZ[bZ[51]] < bZ[0]) ZZ[bZ[51]] = ZZ[-bZ[50]];
+                                 else {
+                                   eZ(ZZ[bZ[51]] += ZZ[-bZ[50]] * bZ[28], ZZ[bZ[47]] |= ZZ[bZ[51]] << ZZ[bZ[52]], ZZ[bZ[52]] += (ZZ[bZ[51]] & bZ[30]) > bZ[31] ? bZ[24] : bZ[32]);
+                                   do {
+                                     eZ(ZZ[bZ[9]].push(ZZ[bZ[47]] & bZ[3]), ZZ[bZ[47]] >>= bZ[2], ZZ[bZ[52]] -= bZ[2])
+                                   } while (ZZ[bZ[52]] > bZ[15]);
+                                   ZZ[bZ[51]] = -bZ[1]
+                                 } return ZZ[bZ[51]] > -bZ[1] && ZZ[bZ[9]].push((ZZ[bZ[47]] | ZZ[bZ[51]] << ZZ[bZ[52]]) & bZ[3]), WZ(ZZ[bZ[9]])
+                           }
```

#### 2086. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30752-L30758` → after: `L30320-L30327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30320-L30327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30320-L30327) · [Before (L30752-L30758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30752-L30758)

```diff
-                 function Ui(...ii) {
-                   ri(ii[Ti[13]] = Ti[1], ii[-Ti[51]] = function(...ui) {
-                     return ri(ui[Ti[13]] = Ti[0], ui[Ti[48]] = [], ui[Ti[49]] = ui[Ti[1]].length, ui[Ti[1]].sort(((ii, ui) => ii - ui)), ii[Ti[4]](ui[Ti[48]], [], Ti[1], ui[Ti[49]], ui[Ti[1]], ui[Ti[2]])), ui[Ti[48]]
-                   }, ii[Ti[4]] = function(...ui) {
-                     if (ri(ui[Ti[13]] = Ti[21], ui[-Ti[50]] = Ti[27]), !(ui[Ti[46]] < Ti[1])) {
-                       if (ui[Ti[46]] === Ti[1]) return ui[Ti[1]].push(ui[Ti[2]]);
-                       for (ui[Ti[26]] = ui[Ti[0]]; ui[Ti[26]] < ui[Ti[16]] && !(ui[Ti[37]][ui[Ti[26]]] > ui[Ti[46]]); ui[Ti[26]]++) ui[Ti[26]] > ui[Ti[0]] && ui[Ti[37]][ui[Ti[26]]] === ui[Ti[37]][ui[Ti[26]] - Ti[2]] || ri(ui[-Ti[50]] = Array.from(ui[Ti[2]]), ui[-Ti[50]].push(ui[T … [truncated]
+                           function aZ(ZZ) {
+                             return typeof vZ[ZZ] === bZ[5] ? vZ[ZZ] = QZ(uZ[ZZ]) : vZ[ZZ]
+                           }
+                           fZ[bZ[4]] = bZ[1];
+                           for (eZ(fZ[bZ[6]] = aZ(109) + aZ(110) + aZ(111) + "/", fZ[bZ[18]] = "", fZ[bZ[19]] = fZ[bZ[0]].length), fZ[bZ[9]] = bZ[0]; fZ[bZ[9]] < fZ[bZ[19]]; fZ[bZ[9]] += bZ[19])
+                             for (fZ[bZ[47]] = fZ[bZ[0]].charCodeAt(fZ[bZ[9]]) << bZ[40] | (fZ[bZ[9]] + bZ[1] < fZ[bZ[19]] ? fZ[bZ[0]].charCodeAt(fZ[bZ[9]] + bZ[1]) << bZ[2] : bZ[0]) | (fZ[bZ[9]] + bZ[11] < fZ[bZ[19]] ? fZ[bZ[0]].charCodeAt(fZ[bZ[9]] + bZ[11]) : bZ[0]), fZ[-bZ[53] … [truncated]
+                           return fZ[bZ[18]]
+                         }(GZ(yZ(fZ[bZ[0]]), yZ(fZ[bZ[1]])))
```

#### 2087. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30760` → after: `L30329-L30460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30329-L30460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30329-L30460) · [Before (L30760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30760)

```diff
-                   }, console.log(ii[-Ti[51]]))
+ 
+                     function sZ(ZZ, fZ, QZ) {
+                       return function(ZZ, fZ) {
+                         var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ = fZ.length;
+                         for (QZ = Array(), aZ = Array(Math.ceil(ZZ.length / bZ[11])), pZ = bZ[0]; pZ < aZ.length; pZ++) aZ[pZ] = ZZ.charCodeAt(pZ * bZ[11]) << bZ[2] | ZZ.charCodeAt(pZ * bZ[11] + bZ[1]);
+                         for (; aZ.length > bZ[0];) {
+                           for (eZ(NZ = Array(), rZ = bZ[0]), pZ = bZ[0]; pZ < aZ.length; pZ++) eZ(rZ = (rZ << bZ[40]) + aZ[pZ], yZ = Math.floor(rZ / gZ), rZ -= yZ * gZ), (NZ.length > bZ[0] || yZ > bZ[0]) && (NZ[NZ.length] = yZ);
+                           eZ(QZ[QZ.length] = rZ, aZ = NZ)
+                         }
+                         for (sZ = "", pZ = QZ.length - bZ[1]; pZ >= bZ[0]; pZ--) sZ += fZ.charAt(QZ[pZ]);
+                         for (GZ = Math.ceil(ZZ.length * bZ[2] / (Math.log(fZ.length) / Math.log(bZ[11]))), pZ = sZ.length; pZ < GZ; pZ++) sZ = fZ[bZ[0]] + sZ;
+                         return sZ
+                       }(GZ(yZ(ZZ), yZ(fZ)), QZ)
+                     }
+ 
+                     function GZ(...ZZ) {
+ ... (116 more added lines; see GitHub link above)
```

#### 2088. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30762` → after: `L30462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30462) · [Before (L30762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30762)

```diff
-                 ui(116) in gi && Ui(), (0, li.j)()
+                 XZ(96) in LZ && ZZ(), (0, yZ[bZ[43]])()
```

#### 2089. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30771` → after: `L30471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30471) · [Before (L30771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30771)

```diff
-         }, , , , , , , , (ii, ui, Ui) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 2090. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30774` → after: `L30474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30474) · [Before (L30774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30774)

```diff
-             c: () => Wi,
+             d: () => GZ,
```

#### 2091. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30776` → after: `L30476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30476) · [Before (L30776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30776)

```diff
-             j: () => Ri
+             h: () => sZ
```

#### 2092. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30779` → after: `L30479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30479) · [Before (L30779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30779)

```diff
-             const Pi = ["b", 0, 1, "h", 3, 52, "i", 7, "e", 6, "d", 8, 255, "length", 246, "a", "undefined", void 0, 2, 63, "fromCodePoint", 12, "push", 93, 123, 186, "c", 74, 111, "g", 91, 10, 174, 8191, 88, 13, 14, 4, 190, 9, "f", 170, 142, 30, 236, 53, 49, 59, 18, 222, 24, 5,  … [truncated]
+             const CZ = ["b", 0, 1, 111, 73, "a", 9, "g", 97, 72, 4, 8, 255, "length", 2, 94, "undefined", void 0, "d", 3, 226, 63, 6, "fromCodePoint", 7, 12, "push", 67, 121, 234, 91, "e", "f", 8191, 88, 13, 14, 187, 47, 90, 185, 219, !1, 209, !0, 239, "h", 146, 5, 21, 151, 60, " … [truncated]
```

#### 2093. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30783-L30784` → after: `L30483-L30484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30483-L30484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30483-L30484) · [Before (L30783-L30784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30783-L30784)

```diff
-                 for (di(ii[Pi[13]] = Pi[2], ii[-Pi[5]] = '35[*#$(9"u8z_]2y&^.:,>@oQq4LA!w{%;jrZb?/enSp<YJx~N`Dafk0R1|WctsVIT=}+Bh7KOC)GMviPXgFUdEHm6l', ii[Pi[0]] = "" + (ii[Pi[1]] || ""), ii[Pi[4]] = ii[Pi[0]].length, ii[Pi[10]] = [], ii[Pi[8]] = Pi[1], ii[Pi[9]] = Pi[1], ii[Pi[7 … [truncated]
-                   if (ii[Pi[6]] = ii[-Pi[5]].indexOf(ii[Pi[0]][ii[Pi[3]]]), ii[Pi[6]] !== -Pi[2])
+                 for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[5]] = 'xNXeDLPbqVgs1GMA.aW6{hw7kY[Or_C<8IQ]F9B}|T?Z,`jv"pJtl!U&@u4~%3R^+*;noK:c>5/2$0yi(=EfSdzH)#m', ZZ[CZ[0]] = "" + (ZZ[CZ[1]] || ""), ZZ[CZ[4]] = ZZ[CZ[0]].length, ZZ[CZ[10]] = [], ZZ[-CZ[8]] = CZ[1], ZZ[CZ[9]] = CZ[1], ZZ[CZ[7 … [truncated]
+                   if (ZZ[CZ[6]] = ZZ[CZ[5]].indexOf(ZZ[CZ[0]][ZZ[-CZ[3]]]), ZZ[CZ[6]] !== -CZ[2])
```

#### 2094. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30787` → after: `L30487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30487) · [Before (L30787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30787)

```diff
-                       di(ii[Pi[7]] += ii[Pi[6]] * Pi[30], ii[Pi[8]] |= ii[Pi[7]] << ii[Pi[9]], ii[Pi[9]] += (ii[Pi[7]] & Pi[33]) > Pi[34] ? Pi[35] : Pi[36]);
+                       hZ(ZZ[CZ[7]] += ZZ[CZ[6]] * CZ[30], ZZ[-CZ[8]] |= ZZ[CZ[7]] << ZZ[CZ[9]], ZZ[CZ[9]] += (ZZ[CZ[7]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
```

#### 2095. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30789-L30790` → after: `L30489-L30490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30489-L30490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30489-L30490) · [Before (L30789-L30790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30789-L30790)

```diff
-                         di(ii[Pi[10]].push(ii[Pi[8]] & Pi[12]), ii[Pi[8]] >>= Pi[11], ii[Pi[9]] -= Pi[11])
-                       } while (ii[Pi[9]] > Pi[7]);
+                         hZ(ZZ[CZ[10]].push(ZZ[-CZ[8]] & CZ[12]), ZZ[-CZ[8]] >>= CZ[11], ZZ[CZ[9]] -= CZ[11])
+                       } while (ZZ[CZ[9]] > CZ[24]);
```

#### 2096. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30792` → after: `L30492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30492) · [Before (L30792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30792)

```diff
-                     } return ii[Pi[7]] > -Pi[2] && ii[Pi[10]].push((ii[Pi[8]] | ii[Pi[7]] << ii[Pi[9]]) & Pi[12]), Zi(ii[Pi[10]])
+                     } return ZZ[CZ[7]] > -CZ[2] && ZZ[CZ[10]].push((ZZ[-CZ[8]] | ZZ[CZ[7]] << ZZ[CZ[9]]) & CZ[12]), vZ(ZZ[CZ[10]])
```

#### 2097. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30801-L30814` → after: `L30497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30497) · [Before (L30801-L30814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30801-L30814)

```diff
-               if (Ui[Pi[13]] = Pi[4], Ui[Pi[1]] === function(...Ui) {
-                   return Ui[Pi[13]] = Pi[2], typeof ii[Ui[Pi[1]]] === Pi[16] ? ii[Ui[Pi[1]]] = function(...ii) {
-                     for (di(ii[Pi[13]] = Pi[2], ii[-Pi[27]] = '`91uO:s.ER<h^kG4NX0T="g,3zJ}{?8cAKpdmUL6v!aDwQ;#Ix~j*&%i@SM2(YB>rly$e)Z5qP_ft+oCH7FWVb]n[/|', ii[Pi[25]] = "" + (ii[Pi[1]] || ""), ii[Pi[26]] = ii[Pi[25]].length, ii[Pi[37]] = [], ii[-Pi[31]] = Pi[1], ii[Pi[32]] = Pi[ … [truncated]
-                       if (ii[Pi[28]] = ii[-Pi[27]].indexOf(ii[Pi[25]][ii[Pi[3]]]), ii[Pi[28]] !== -Pi[2])
-                         if (ii[Pi[29]] < Pi[1]) ii[Pi[29]] = ii[Pi[28]];
-                         else {
-                           di(ii[Pi[29]] += ii[Pi[28]] * Pi[30], ii[-Pi[31]] |= ii[Pi[29]] << ii[Pi[32]], ii[Pi[32]] += (ii[Pi[29]] & Pi[33]) > Pi[34] ? Pi[35] : Pi[36]);
-                           do {
-                             di(ii[Pi[37]].push(ii[-Pi[31]] & Pi[12]), ii[-Pi[31]] >>= Pi[11], ii[Pi[32]] -= Pi[11])
-                           } while (ii[Pi[32]] > Pi[7]);
-                           ii[Pi[29]] = -Pi[2]
-                         } return ii[Pi[29]] > -Pi[2] && ii[Pi[37]].push((ii[-Pi[31]] | ii[Pi[29]] << ii[Pi[32]]) & Pi[12]), Zi(ii[Pi[37]])
-                   }(ui[Ui[Pi[1]]]) : ii[Ui[Pi[1]]]
-                 }(86) + Pi[3]) return Ui[Pi[2]] + Ui[Pi[18]]
+               return ZZ[CZ[13]] = CZ[2], typeof pZ !== CZ[16] && pZ ? (new pZ).decode(new yZ(ZZ[CZ[1]])) : typeof rZ !== CZ[16] && rZ ? rZ.from(ZZ[CZ[1]]).toString("utf-8") : IZ(ZZ[CZ[1]])
```

#### 2098. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30818-L30819` → after: `L30501-L30502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30501-L30502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30501-L30502) · [Before (L30818-L30819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30818-L30819)

```diff
-             di(ii = {}, ui = ["|YKDGs3", "*4hAM~b:>kd}C29.?Dn%JMs_QTMC]ZHr,D3k.", "S1EAC1mJx.|Wn#", "&1cCG~kJJ>VA<*", "ZkOD&G{9VV[)H4Ln?Cb9%+swI_p", "~_+!YN3", "V*J9$i3", 'l*`%D)SQsWlZQF>L8.XD2Cp1&yg.wt_4W+HN[c&"2y]+&~$q#+D!pN~eU1=P5', "_VEOUaq:Y2pBL?#wF(%O2XGjGs:0sNXe", "JenkoWM … [truncated]
-               di(ii[Pi[13]] = Pi[1], ii[Pi[15]] = [function() {
+             hZ(ZZ = {}, fZ = ["p`mLK>glZM/(N", "Yc~8(RO]H{XE&B}98VGbp2}G,~G2;GA", "RR^V*S>PpA", 'A8cl+S>WT{=n>>OamR{<]p:lZ{_Q,~@Q/`Rr=&%j%*/nP[hTqj"5XQklT{%(x', "A|Lb~0IvC;+@TD", "`ad<VRl()4}", "Ocl/2Bx", "4c0rXRz4oUvRE=87J`?>>=h].AupJ9wQ|Pt8TvQFPg6g^B:kiMo!s&iNqG9", "WA#UgFuTg*N … [truncated]
+               hZ(ZZ[CZ[13]] = CZ[1], ZZ[CZ[5]] = [function() {
```

#### 2099. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30827` → after: `L30510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30510) · [Before (L30827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30827)

```diff
-               }], ii[Pi[0]] = Pi[17], ii[Pi[14]] = []);
+               }], ZZ[CZ[2]] = CZ[17], ZZ[CZ[14]] = []);
```

#### 2100. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30829` → after: `L30512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30512) · [Before (L30829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30829)

```diff
-                 di(ii[Pi[0]] = Object, ii[Pi[14]][Pi[22]]("".__proto__.constructor.name))
+                 hZ(ZZ[CZ[2]] = Object, ZZ[CZ[14]][CZ[26]]("".__proto__.constructor.name))
```

#### 2101. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30831-L30834` → after: `L30514-L30517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30514-L30517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30514-L30517) · [Before (L30831-L30834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30831-L30834)

```diff
-               ii: for (ii[Pi[4]] = Pi[1]; ii[Pi[4]] < ii[Pi[15]][Pi[13]]; ii[Pi[4]]++) try {
-                 for (ii[Pi[0]] = ii[Pi[15]][ii[Pi[4]]](), ii[Pi[8]] = Pi[1]; ii[Pi[8]] < ii[Pi[14]][Pi[13]]; ii[Pi[8]]++)
-                   if (typeof ii[Pi[0]][ii[Pi[14]][ii[Pi[8]]]] === Pi[16]) continue ii;
-                 return ii[Pi[0]]
+               ZZ: for (ZZ[-CZ[15]] = CZ[1]; ZZ[-CZ[15]] < ZZ[CZ[5]][CZ[13]]; ZZ[-CZ[15]]++) try {
+                 for (ZZ[CZ[2]] = ZZ[CZ[5]][ZZ[-CZ[15]]](), ZZ[CZ[10]] = CZ[1]; ZZ[CZ[10]] < ZZ[CZ[14]][CZ[13]]; ZZ[CZ[10]]++)
+                   if (typeof ZZ[CZ[2]][ZZ[CZ[14]][ZZ[CZ[10]]]] === CZ[16]) continue ZZ;
+                 return ZZ[CZ[2]]
```

#### 2102. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30836-L30838` → after: `L30519-L30521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30519-L30521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30519-L30521) · [Before (L30836-L30838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30836-L30838)

```diff
-               return ii[Pi[0]] || this
-             }() || {}, mi = Ui.TextDecoder, li = Ui.Uint8Array, Gi = Ui.sS, Ii = Ui.String || String, vi = Ui.Array || Array, Si = function(...ii) {
-               return di(ii[Pi[13]] = Pi[1], ii[Pi[23]] = new vi(Pi[80]), ii[-Pi[24]] = Ii[Pi[20]] || Ii.fromCharCode, ii[Pi[18]] = []),
+               return ZZ[CZ[2]] || this
+             }() || {}, pZ = QZ.TextDecoder, yZ = QZ.Uint8Array, rZ = QZ.BI, NZ = QZ.String || String, gZ = QZ.Array || Array, IZ = function(...ZZ) {
+               return hZ(ZZ[CZ[13]] = CZ[1], ZZ[CZ[0]] = new gZ(CZ[79]), ZZ[CZ[2]] = NZ[CZ[23]] || NZ.fromCharCode, ZZ[CZ[18]] = []),
```

#### 2103. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30840` → after: `L30523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30523) · [Before (L30840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30840)

```diff
-                   for (di(ui[Pi[13]] = Pi[2], ui[Pi[2]] = Pi[17], ui[Pi[0]] = Pi[17], ui[Pi[4]] = ui[Pi[1]][Pi[13]], ii[Pi[18]][Pi[13]] = Pi[1]), ui[Pi[10]] = Pi[1]; ui[Pi[10]] < ui[Pi[4]];) di(ui[Pi[0]] = ui[Pi[1]][ui[Pi[10]]++], ui[Pi[0]] <= Pi[78] ? ui[Pi[2]] = ui[Pi[0]] : ui[ … [truncated]
+                   for (hZ(fZ[CZ[13]] = CZ[2], fZ[CZ[20]] = CZ[17], fZ[CZ[0]] = CZ[17], fZ[CZ[19]] = fZ[CZ[1]][CZ[13]], ZZ[CZ[18]][CZ[13]] = CZ[1]), fZ[CZ[10]] = CZ[1]; fZ[CZ[10]] < fZ[CZ[19]];) hZ(fZ[CZ[0]] = fZ[CZ[1]][fZ[CZ[10]]++], fZ[CZ[0]] <= CZ[77] ? fZ[CZ[20]] = fZ[CZ[0]] : … [truncated]
```

#### 2104. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30843` → after: `L30526-L30574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30526-L30574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30526-L30574) · [Before (L30843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30843)

```diff
-             }());
+             }()), KZ(101) + "y" in uZ && function(...ZZ) {
+               ZZ[CZ[13]] = CZ[1];
+               const fZ = require("big-integer");
+               hZ(ZZ[CZ[27]] = class {
+                 static randomPrime(ZZ) {
+                   const QZ = fZ.one.shiftLeft(ZZ - CZ[2]),
+                     aZ = fZ.one.shiftLeft(ZZ).prev();
+                   for (; CZ[44];) {
+                     let ZZ = fZ.randBetween(QZ, aZ);
+                     if (ZZ.isProbablePrime(256)) return ZZ
+                   }
+                 }
+                 static generate(...ZZ) {
+                   ZZ[CZ[13]] = CZ[2];
+                   const QZ = fZ(65537);
+                   let aZ, sZ;
+ ... (33 more added lines; see GitHub link above)
```

#### 2105. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30845-L30861` → after: `L30576-L30590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30576-L30590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30576-L30590) · [Before (L30845-L30861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30845-L30861)

```diff
-             ei = () => zi;
-             const Yi = globalThis[Di(Pi[34])];
-             if (di(Wi = (...Ui) => (Ui[Pi[13]] = Pi[1], function(...Ui) {
-                 return Ui[Pi[13]] = Pi[2], typeof ii[Ui[Pi[1]]] === Pi[16] ? ii[Ui[Pi[1]]] = function(...ii) {
-                   for (di(ii[Pi[13]] = Pi[2], ii[Pi[2]] = '/sE=0HzrV97A>]P~X3(S#}2dtIF"?G8qy)jMi4D$*Bxwmn&vOgo6%{a.NY^kc!`l,J<TR;+KWU5Qh1@Lup:C_Z[fb|e', ii[-Pi[42]] = "" + (ii[Pi[1]] || ""), ii[-Pi[45]] = ii[-Pi[42]].length, ii[Pi[10]] = [], ii[-Pi[43]] = Pi[1], ii[-Pi[47]] = Pi[ … [truncated]
-                     if (ii[-Pi[46]] = ii[Pi[2]].indexOf(ii[-Pi[42]][ii[Pi[44]]]), ii[-Pi[46]] !== -Pi[2])
-                       if (ii[Pi[7]] < Pi[1]) ii[Pi[7]] = ii[-Pi[46]];
-                       else {
-                         di(ii[Pi[7]] += ii[-Pi[46]] * Pi[30], ii[-Pi[43]] |= ii[Pi[7]] << ii[-Pi[47]], ii[-Pi[47]] += (ii[Pi[7]] & Pi[33]) > Pi[34] ? Pi[35] : Pi[36]);
-                         do {
-                           di(ii[Pi[10]].push(ii[-Pi[43]] & Pi[12]), ii[-Pi[43]] >>= Pi[11], ii[-Pi[47]] -= Pi[11])
-                         } while (ii[-Pi[47]] > Pi[7]);
-                         ii[Pi[7]] = -Pi[2]
-                       } return ii[Pi[7]] > -Pi[2] && ii[Pi[10]].push((ii[-Pi[43]] | ii[Pi[7]] << ii[-Pi[47]]) & Pi[12]), Zi(ii[Pi[10]])
-                 }(ui[Ui[Pi[1]]]) : ii[Ui[Pi[1]]]
-               }(89) in Qi && function(...ii) {
- ... (1 more removed lines; see GitHub link above)
+             aZ = (...ZZ) => (ZZ[CZ[13]] = CZ[1], KZ(108), qZ);
+             const zZ = globalThis[KZ(CZ[3])];
+             if (hZ(GZ = (...ZZ) => (ZZ[CZ[13]] = CZ[1], KZ(112) + CZ[5] in uZ && function(...ZZ) {
+                 hZ(ZZ[CZ[13]] = CZ[1], ZZ[-CZ[53]] = function(...fZ) {
+                   return fZ[CZ[13]] = CZ[14], ZZ[CZ[0]]({}, fZ[CZ[1]], fZ[CZ[2]])
+                 }, ZZ[CZ[0]] = function(...fZ) {
+                   if (hZ(fZ[CZ[13]] = CZ[19], fZ[CZ[19]] = {}), fZ[CZ[1]][fZ[CZ[2]] + fZ[CZ[14]]] !== CZ[17]) return fZ[CZ[1]][fZ[CZ[2]] + fZ[CZ[14]]];
+                   if (fZ[CZ[2]] === fZ[CZ[14]]) return CZ[44];
+                   for (fZ[CZ[10]] = CZ[1]; fZ[CZ[10]] < fZ[CZ[2]].length; fZ[CZ[10]]++) fZ[CZ[19]][fZ[CZ[2]][fZ[CZ[10]]]] === CZ[17] && (fZ[CZ[19]][fZ[CZ[2]][fZ[CZ[10]]]] = CZ[1]), fZ[CZ[19]][fZ[CZ[14]][fZ[CZ[10]]]] === CZ[17] && (fZ[CZ[19]][fZ[CZ[14]][fZ[CZ[10]]]] = CZ[1]), hZ(f … [truncated]
+                   for (fZ[CZ[52]] in fZ[CZ[19]])
+                     if (fZ[CZ[19]][fZ[CZ[52]]] !== CZ[1]) return fZ[CZ[1]][fZ[CZ[2]] + fZ[CZ[14]]] = CZ[42], CZ[42];
+                   for (fZ[CZ[18]] = CZ[2]; fZ[CZ[18]] < fZ[CZ[2]].length; fZ[CZ[18]]++)
+                     if (ZZ[CZ[0]](fZ[CZ[1]], fZ[CZ[2]].substr(CZ[1], fZ[CZ[18]]), fZ[CZ[14]].substr(CZ[1], fZ[CZ[18]])) && ZZ[CZ[0]](fZ[CZ[1]], fZ[CZ[2]].substr(fZ[CZ[18]]), fZ[CZ[14]].substr(fZ[CZ[18]])) || ZZ[CZ[0]](fZ[CZ[1]], fZ[CZ[2]].substr(CZ[1], fZ[CZ[18]]), fZ[CZ[14]].sub … [truncated]
+                   return fZ[CZ[1]][fZ[CZ[2]] + fZ[CZ[14]]] = CZ[42], CZ[42]
+                 }, console.log(ZZ[-CZ[53]]))
```

#### 2106. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30863-L30865` → after: `L30592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30592) · [Before (L30863-L30865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30863-L30865)

```diff
-                 if (Di(99) + "1" in Qi && function(...ii) {
-                     ii[Pi[13]] = Pi[1]
-                   }(), zi === Pi[54]) {
+                 if (qZ === CZ[54]) {
```

#### 2107. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30867-L30869` → after: `L30594-L30596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30594-L30596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30594-L30596) · [Before (L30867-L30869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30867-L30869)

```diff
-                     for (di(ii[Pi[13]] = Pi[2], ii[-Pi[55]] = 'i1XLWFnUDaMT0j;%`<zO7?!_CZGh/y{Q~l=>B8r*52KNxe&k$YVdpwv[9A|]oc3qsbmI4:#u.Ht+J)"R6^}PgS@Ef(,', ii[Pi[0]] = "" + (ii[Pi[1]] || ""), ii[Pi[26]] = ii[Pi[0]].length, ii[Pi[10]] = [], ii[-Pi[57]] = Pi[1], ii[Pi[9]] = Pi[1], … [truncated]
-                       if (ii[Pi[6]] = ii[-Pi[55]].indexOf(ii[Pi[0]][ii[Pi[3]]]), ii[Pi[6]] !== -Pi[2])
-                         if (ii[Pi[56]] < Pi[1]) ii[Pi[56]] = ii[Pi[6]];
+                     for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[2]] = '^u93?;v`=z<)01[W{,A#jl&bOH4_]~*yXsfr5!mZ.+}IBJ(URqK"G|7V@o$Qei%6MCwntDdScapYF/8hP:xE2T>LgkN', ZZ[-CZ[55]] = "" + (ZZ[CZ[1]] || ""), ZZ[CZ[52]] = ZZ[-CZ[55]].length, ZZ[CZ[10]] = [], ZZ[CZ[57]] = CZ[1], ZZ[CZ[58]] = CZ[1 … [truncated]
+                       if (ZZ[CZ[56]] = ZZ[CZ[2]].indexOf(ZZ[-CZ[55]][ZZ[CZ[11]]]), ZZ[CZ[56]] !== -CZ[2])
+                         if (ZZ[CZ[24]] < CZ[1]) ZZ[CZ[24]] = ZZ[CZ[56]];
```

#### 2108. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30871` → after: `L30598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30598) · [Before (L30871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30871)

```diff
-                           di(ii[Pi[56]] += ii[Pi[6]] * Pi[30], ii[-Pi[57]] |= ii[Pi[56]] << ii[Pi[9]], ii[Pi[9]] += (ii[Pi[56]] & Pi[33]) > Pi[34] ? Pi[35] : Pi[36]);
+                           hZ(ZZ[CZ[24]] += ZZ[CZ[56]] * CZ[30], ZZ[CZ[57]] |= ZZ[CZ[24]] << ZZ[CZ[58]], ZZ[CZ[58]] += (ZZ[CZ[24]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
```

#### 2109. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30873-L30876` → after: `L30600-L30603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30600-L30603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30600-L30603) · [Before (L30873-L30876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30873-L30876)

```diff
-                             di(ii[Pi[10]].push(ii[-Pi[57]] & Pi[12]), ii[-Pi[57]] >>= Pi[11], ii[Pi[9]] -= Pi[11])
-                           } while (ii[Pi[9]] > Pi[7]);
-                           ii[Pi[56]] = -Pi[2]
-                         } return ii[Pi[56]] > -Pi[2] && ii[Pi[10]].push((ii[-Pi[57]] | ii[Pi[56]] << ii[Pi[9]]) & Pi[12]), Zi(ii[Pi[10]])
+                             hZ(ZZ[CZ[10]].push(ZZ[CZ[57]] & CZ[12]), ZZ[CZ[57]] >>= CZ[11], ZZ[CZ[58]] -= CZ[11])
+                           } while (ZZ[CZ[58]] > CZ[24]);
+                           ZZ[CZ[24]] = -CZ[2]
+                         } return ZZ[CZ[24]] > -CZ[2] && ZZ[CZ[10]].push((ZZ[CZ[57]] | ZZ[CZ[24]] << ZZ[CZ[58]]) & CZ[12]), vZ(ZZ[CZ[10]])
```

#### 2110. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30960-L30962` → after: `L30613-L30615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30613-L30615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30613-L30615) · [Before (L30960-L30962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30960-L30962)

```diff
-                         for (di(ii[Pi[13]] = Pi[2], ii[Pi[69]] = 'GSi~W}z!)E]tpAc2&0FrYg7PZ5NvxqXRU*dms{kb6O`hV^9_fo#ByLa1Dwj=4nK+JTI.H3CQM$l<"8:?@|,;[>%u/e(', ii[Pi[0]] = "" + (ii[Pi[1]] || ""), ii[Pi[26]] = ii[Pi[0]].length, ii[Pi[10]] = [], ii[Pi[51]] = Pi[1], ii[Pi[9]] = Pi[1 … [truncated]
-                           if (ii[Pi[6]] = ii[Pi[69]].indexOf(ii[Pi[0]][ii[Pi[68]]]), ii[Pi[6]] !== -Pi[2])
-                             if (ii[Pi[29]] < Pi[1]) ii[Pi[29]] = ii[Pi[6]];
+                         for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[2]] = '_MgCNToYqjhPUeSpIXJGOAQWlVm.Kwa%xdEzD&*n(~r<1{Zs;b/vLt|@iuk5B^>RHf+Fc"y=[8:!]}`0,3$2?)4#679', ZZ[CZ[59]] = "" + (ZZ[CZ[1]] || ""), ZZ[CZ[19]] = ZZ[CZ[59]].length, ZZ[CZ[18]] = [], ZZ[CZ[31]] = CZ[1], ZZ[CZ[22]] = CZ … [truncated]
+                           if (ZZ[-CZ[60]] = ZZ[CZ[2]].indexOf(ZZ[CZ[59]][ZZ[CZ[46]]]), ZZ[-CZ[60]] !== -CZ[2])
+                             if (ZZ[-CZ[61]] < CZ[1]) ZZ[-CZ[61]] = ZZ[-CZ[60]];
```

#### 2111. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30964` → after: `L30617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30617) · [Before (L30964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30964)

```diff
-                               di(ii[Pi[29]] += ii[Pi[6]] * Pi[30], ii[Pi[51]] |= ii[Pi[29]] << ii[Pi[9]], ii[Pi[9]] += (ii[Pi[29]] & Pi[33]) > Pi[34] ? Pi[35] : Pi[36]);
+                               hZ(ZZ[-CZ[61]] += ZZ[-CZ[60]] * CZ[30], ZZ[CZ[31]] |= ZZ[-CZ[61]] << ZZ[CZ[22]], ZZ[CZ[22]] += (ZZ[-CZ[61]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
```

#### 2112. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30966-L30969` → after: `L30619-L30622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30619-L30622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30619-L30622) · [Before (L30966-L30969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30966-L30969)

```diff
-                                 di(ii[Pi[10]].push(ii[Pi[51]] & Pi[12]), ii[Pi[51]] >>= Pi[11], ii[Pi[9]] -= Pi[11])
-                               } while (ii[Pi[9]] > Pi[7]);
-                               ii[Pi[29]] = -Pi[2]
-                             } return ii[Pi[29]] > -Pi[2] && ii[Pi[10]].push((ii[Pi[51]] | ii[Pi[29]] << ii[Pi[9]]) & Pi[12]), Zi(ii[Pi[10]])
+                                 hZ(ZZ[CZ[18]].push(ZZ[CZ[31]] & CZ[12]), ZZ[CZ[31]] >>= CZ[11], ZZ[CZ[22]] -= CZ[11])
+                               } while (ZZ[CZ[22]] > CZ[24]);
+                               ZZ[-CZ[61]] = -CZ[2]
+                             } return ZZ[-CZ[61]] > -CZ[2] && ZZ[CZ[18]].push((ZZ[CZ[31]] | ZZ[-CZ[61]] << ZZ[CZ[22]]) & CZ[12]), vZ(ZZ[CZ[18]])
```

#### 2113. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30984-L30999` → after: `L30627-L30632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30627-L30632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30627-L30632) · [Before (L30984-L30999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L30984-L30999)

```diff
-                       return Ui[Pi[13]] = Pi[2], typeof ii[Ui[Pi[1]]] === Pi[16] ? ii[Ui[Pi[1]]] = function(ii) {
-                         var ui, Ui, ei, Ri, Wi, mi, li;
-                         for (di(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = Pi[1], Wi = Pi[1], mi = -Pi[2]), li = Pi[1]; li < Ui; li++) {
-                           var Gi = '`EebP1n2*SHM?DN#y~pWF[$G|0U/XAd4Cvz)]Ba,+.sV^IRt:3jL67>{9c@5=Okf<oq"lxQ8(w&umYgZJi;h!}r_TK%'.indexOf(ui[li]);
-                           if (Gi !== -Pi[2])
-                             if (mi < Pi[1]) mi = Gi;
-                             else {
-                               di(mi += Gi * Pi[30], Ri |= mi << Wi, Wi += (mi & Pi[33]) > Pi[34] ? Pi[35] : Pi[36]);
-                               do {
-                                 di(ei.push(Ri & Pi[12]), Ri >>= Pi[11], Wi -= Pi[11])
-                               } while (Wi > Pi[7]);
-                               mi = -Pi[2]
-                             }
-                         }
-                         return mi > -Pi[2] && ei.push((Ri | mi << Wi) & Pi[12]), Zi(ei)
-                       }(ui[Ui[Pi[1]]]) : ii[Ui[Pi[1]]]
+                       if (ZZ[CZ[13]] = CZ[2], !ZZ[CZ[1]]) return -CZ[2];
+                       const fZ = sZ(ZZ[CZ[1]].left),
+                         QZ = sZ(ZZ[CZ[1]].right),
+                         aZ = Math.abs(fZ - QZ);
+                       if (fZ === 1 / 0 || QZ === 1 / 0 || aZ > CZ[2]) return 1 / 0;
+                       return Math.max(fZ, QZ) + CZ[2]
```

#### 2114. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31001-L31065` → after: `L30634-L30652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30634-L30652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30634-L30652) · [Before (L31001-L31065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31001-L31065)

```diff
-                     ei[Pi[13]] = Pi[2];
-                     try {
-                       Ui[Pi[0]]
-                     } catch (Ri) {
-                       Ui[Pi[0]] = ""
-                     }
-                     for (di(ei[Pi[2]] = Wi(114) + Wi(115) + Wi(116) + Wi(117), ei[-Pi[74]] = "", ei[Pi[26]] = ei[Pi[1]].length), ei[Pi[37]] = Pi[1]; ei[Pi[37]] < ei[Pi[26]]; ei[Pi[37]] += Pi[4])
-                       for (ei[Pi[8]] = ei[Pi[1]].charCodeAt(ei[Pi[37]]) << Pi[65] | (ei[Pi[37]] + Pi[2] < ei[Pi[26]] ? ei[Pi[1]].charCodeAt(ei[Pi[37]] + Pi[2]) << Pi[11] : Pi[1]) | (ei[Pi[37]] + Pi[18] < ei[Pi[26]] ? ei[Pi[1]].charCodeAt(ei[Pi[37]] + Pi[18]) : Pi[1]), ei[-Pi[23]] … [truncated]
-                     return ei[-Pi[74]]
-                   }
- 
-                   function Gi(...ii) {
-                     var ui, Ui;
-                     for (di(ii[Pi[13]] = Pi[2], ii[Pi[2]] = "", ii[Pi[0]] = -Pi[2]); ++ii[Pi[0]] < ii[Pi[1]].length;) di(ui = ii[Pi[1]].charCodeAt(ii[Pi[0]]), Ui = ii[Pi[0]] + Pi[2] < ii[Pi[1]].length ? ii[Pi[1]].charCodeAt(ii[Pi[0]] + Pi[2]) : Pi[1]), 55296 <= ui && ui <= 56319  … [truncated]
-                     return ii[Pi[2]]
-                   }
- ... (49 more removed lines; see GitHub link above)
+                     QZ[CZ[13]] = CZ[1], window[aZ(114) + aZ(115) + aZ(116) + CZ[87]] = {
+                       buildCharacterMap: function(...ZZ) {
+                         ZZ[CZ[13]] = CZ[2];
+                         const fZ = {};
+                         for (let QZ of ZZ[CZ[1]].replace(/[^w]/g, "").toLowerCase()) fZ[QZ] = fZ[QZ] + CZ[2] || CZ[2];
+                         return fZ
+                       },
+                       isAnagrams: function(...ZZ) {
+                         ZZ[CZ[13]] = CZ[14];
+                         const fZ = buildCharMap(ZZ[CZ[1]]),
+                           QZ = buildCharMap(ZZ[CZ[2]]);
+                         for (let aZ in fZ)
+                           if (fZ[aZ] !== QZ[aZ]) return CZ[42];
+                         return Object.keys(fZ).length !== Object.keys(QZ).length ? CZ[42] : CZ[44]
+                       },
+                       isBalanced: function(...ZZ) {
+ ... (3 more added lines; see GitHub link above)
```

#### 2115. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31070-L31087` → after: `L30671-L30672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30671-L30672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30671-L30672) · [Before (L31070-L31087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31070-L31087)

```diff
-                   function gi(...ii) {
-                     return di(ii[Pi[13]] = Pi[18], ii[Pi[15]] = (ii[Pi[1]] & Pi[88]) + (ii[Pi[2]] & Pi[88]), ii[Pi[4]] = (ii[Pi[1]] >> Pi[65]) + (ii[Pi[2]] >> Pi[65]) + (ii[Pi[15]] >> Pi[65])), ii[Pi[4]] << Pi[65] | ii[Pi[15]] & Pi[88]
-                   }
-                   return di(Ui[Pi[13]] = Pi[1], Ui[-Pi[70]] = Pi[1], Ui[Pi[0]] = ""), Ui[Pi[26]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1 … [truncated]
-                     hex: function(ii) {
-                       return mi(function(ii) {
-                         return vi(qi(Ii(ii), ii.length * Pi[11]))
-                       }(Gi(ii)))
-                     },
-                     b64: ei,
-                     any: Ri,
-                     hex_hmac: function(ii, ui) {
-                       return mi(Wi(Gi(ii), Gi(ui)))
-                     },
-                     b64_hmac: ei,
-                     any_hmac: Ri
- ... (2 more removed lines; see GitHub link above)
+               function nZ(QZ) {
+                 return typeof ZZ[QZ] === CZ[16] ? ZZ[QZ] = oZ(fZ[QZ]) : ZZ[QZ]
```

#### 2116. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31089-L31092` → after: `L30674-L30676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30674-L30676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30674-L30676) · [Before (L31089-L31092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31089-L31092)

```diff
-               Di(101) + "s" in Qi && ti();
-               let Ti = window[Di(118)];
-               Object[Oi(Pi[72]) + Oi(Pi[103]) + Pi[104]](window, Oi(121), {
-                 [Oi(Pi[106])]: () => (function(...Ui) {
+ 
+               function JZ(...QZ) {
+                 function aZ(...QZ) {
```

#### 2117. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31094-L31096` → after: `L30678-L30680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30678-L30680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30678-L30680) · [Before (L31094-L31096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31094-L31096)

```diff
-                     for (di(ii[Pi[13]] = Pi[2], ii[Pi[2]] = 's6X)$AETKm:;Vtdk1wHQ]Uh0`rG[2^fnN~M/L<zpPj9?.Iu>3x!Y+{cl=q5FD*ZJRy8av_7g#}S%,@i&4BWOC(|"boe', ii[Pi[0]] = "" + (ii[Pi[1]] || ""), ii[-Pi[89]] = ii[Pi[0]].length, ii[-Pi[92]] = [], ii[Pi[51]] = Pi[1], ii[Pi[40]] = Pi[1], … [truncated]
-                       if (ii[-Pi[91]] = ii[Pi[2]].indexOf(ii[Pi[0]][ii[Pi[90]]]), ii[-Pi[91]] !== -Pi[2])
-                         if (ii[Pi[7]] < Pi[1]) ii[Pi[7]] = ii[-Pi[91]];
+                     for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[2]] = '^THsomZaXABCgUSIPW.J,]@tzL1pn($~3q*iYl5O6y9R>/<_[%DExkbFM+rjVN`#wef7!v:;2h4QK?=Gcu{})08d|"&', ZZ[CZ[0]] = "" + (ZZ[CZ[1]] || ""), ZZ[CZ[52]] = ZZ[CZ[0]].length, ZZ[CZ[10]] = [], ZZ[CZ[31]] = CZ[1], ZZ[-CZ[65]] = CZ[1],  … [truncated]
+                       if (ZZ[CZ[6]] = ZZ[CZ[2]].indexOf(ZZ[CZ[0]][ZZ[CZ[11]]]), ZZ[CZ[6]] !== -CZ[2])
+                         if (ZZ[CZ[46]] < CZ[1]) ZZ[CZ[46]] = ZZ[CZ[6]];
```

#### 2118. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31098` → after: `L30682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30682) · [Before (L31098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31098)

```diff
-                           di(ii[Pi[7]] += ii[-Pi[91]] * Pi[30], ii[Pi[51]] |= ii[Pi[7]] << ii[Pi[40]], ii[Pi[40]] += (ii[Pi[7]] & Pi[33]) > Pi[34] ? Pi[35] : Pi[36]);
+                           hZ(ZZ[CZ[46]] += ZZ[CZ[6]] * CZ[30], ZZ[CZ[31]] |= ZZ[CZ[46]] << ZZ[-CZ[65]], ZZ[-CZ[65]] += (ZZ[CZ[46]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
```

#### 2119. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31100-L31103` → after: `L30684-L30687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30684-L30687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30684-L30687) · [Before (L31100-L31103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31100-L31103)

```diff
-                             di(ii[-Pi[92]].push(ii[Pi[51]] & Pi[12]), ii[Pi[51]] >>= Pi[11], ii[Pi[40]] -= Pi[11])
-                           } while (ii[Pi[40]] > Pi[7]);
-                           ii[Pi[7]] = -Pi[2]
-                         } return ii[Pi[7]] > -Pi[2] && ii[-Pi[92]].push((ii[Pi[51]] | ii[Pi[7]] << ii[Pi[40]]) & Pi[12]), Zi(ii[-Pi[92]])
+                             hZ(ZZ[CZ[10]].push(ZZ[CZ[31]] & CZ[12]), ZZ[CZ[31]] >>= CZ[11], ZZ[-CZ[65]] -= CZ[11])
+                           } while (ZZ[-CZ[65]] > CZ[24]);
+                           ZZ[CZ[46]] = -CZ[2]
+                         } return ZZ[CZ[46]] > -CZ[2] && ZZ[CZ[10]].push((ZZ[CZ[31]] | ZZ[CZ[46]] << ZZ[-CZ[65]]) & CZ[12]), vZ(ZZ[CZ[10]])
```

#### 2120. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31105-L31132` → after: `L30689-L30715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30689-L30715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30689-L30715) · [Before (L31105-L31132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31105-L31132)

```diff
-                 }(Pi[24]) in Qi && function(...ii) {
-                   di(ii[Pi[13]] = Pi[1], ii[Pi[55]] = function(...ii) {
-                     if (di(ii[Pi[13]] = Pi[2], ii[Pi[15]] = ii[Pi[1]].length), ii[Pi[15]] < Pi[18]) return Pi[1];
-                     if (di(ii[Pi[0]] = Math.max(...ii[Pi[1]]), ii[Pi[26]] = Math.min(...ii[Pi[1]])), ii[Pi[0]] === ii[Pi[26]]) return Pi[1];
-                     for (di(ii[Pi[37]] = Array(ii[Pi[15]] - Pi[2]).fill(Number.MAX_SAFE_INTEGER), ii[-Pi[94]] = Array(ii[Pi[15]] - Pi[2]).fill(Number.MIN_SAFE_INTEGER), ii[Pi[40]] = Math.ceil((ii[Pi[0]] - ii[Pi[26]]) / (ii[Pi[15]] - Pi[2])), ii[Pi[93]] = Pi[1]), ii[Pi[3]] = Pi[1] … [truncated]
-                     for (di(ii[Pi[39]] = Number.MIN_SAFE_INTEGER, ii[Pi[31]] = ii[Pi[26]]), ii[Pi[95]] = Pi[1]; ii[Pi[95]] < ii[Pi[15]] - Pi[2]; ii[Pi[95]]++) ii[Pi[37]][ii[Pi[95]]] === Number.MAX_SAFE_INTEGER && ii[-Pi[94]][ii[Pi[95]]] === Number.MIN_SAFE_INTEGER || di(ii[Pi[39] … [truncated]
-                     return ii[Pi[39]] = Math.max(ii[Pi[39]], ii[Pi[0]] - ii[Pi[31]]), ii[Pi[39]]
-                   }, console.log(ii[Pi[55]]))
-                 }(), Ti),
-                 [Oi(Pi[110])]: Ui => {
-                   if (function(Ui) {
-                       typeof ii[Ui] === Pi[16] ? ii[Ui] = function(...ii) {
-                         for (di(ii[Pi[13]] = Pi[2], ii[Pi[15]] = 'O:0&}u$!+~v`?_6zVtUG(w,XSA=mi;jsBJ]2HYgTR5lIe9ca>CQbdo"7rhDfF^p*kNyxZ%#PM<E.8W[@LKnq1)/{|43', ii[Pi[0]] = "" + (ii[Pi[1]] || ""), ii[Pi[4]] = ii[Pi[0]].length, ii[Pi[10]] = [], ii[Pi[96]] = Pi[1], ii[Pi[40]] = Pi[1 … [truncated]
-                           if (ii[Pi[6]] = ii[Pi[15]].indexOf(ii[Pi[0]][ii[Pi[3]]]), ii[Pi[6]] !== -Pi[2])
-                             if (ii[Pi[7]] < Pi[1]) ii[Pi[7]] = ii[Pi[6]];
-                             else {
- ... (12 more removed lines; see GitHub link above)
+                 }
+                 QZ[CZ[13]] = CZ[1];
+                 const sZ = require("path"),
+                   {
+                     version: GZ
+                   } = require("../../package"),
+                   {
+                     version: pZ
+                   } = require("@redacted/enterprise-plugin/package"),
+                   {
+                     version: yZ
+                   } = require("@redacted/components/package"),
+                   {
+                     sdkVersion: rZ
+                   } = require("@redacted/enterprise-plugin");
+                 require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), sZ.resolve(__dirname, aZ(118) + aZ(119) + "js")
+ ... (11 more added lines; see GitHub link above)
```

#### 2121. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31134` → after: `L30717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30717) · [Before (L31134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31134)

```diff
-                             di(ii[Pi[41]] += ii[Pi[46]] * Pi[30], ii[Pi[8]] |= ii[Pi[41]] << ii[Pi[40]], ii[Pi[40]] += (ii[Pi[41]] & Pi[33]) > Pi[34] ? Pi[35] : Pi[36]);
+                             hZ(ZZ[CZ[24]] += ZZ[CZ[6]] * CZ[30], ZZ[CZ[48]] |= ZZ[CZ[24]] << ZZ[CZ[32]], ZZ[CZ[32]] += (ZZ[CZ[24]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
```

#### 2122. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31136-L31145` → after: `L30719-L30727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30719-L30727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30719-L30727) · [Before (L31136-L31145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31136-L31145)

```diff
-                               di(ii[Pi[100]].push(ii[Pi[8]] & Pi[12]), ii[Pi[8]] >>= Pi[11], ii[Pi[40]] -= Pi[11])
-                             } while (ii[Pi[40]] > Pi[7]);
-                             ii[Pi[41]] = -Pi[2]
-                           } return ii[Pi[41]] > -Pi[2] && ii[Pi[100]].push((ii[Pi[8]] | ii[Pi[41]] << ii[Pi[40]]) & Pi[12]), Zi(ii[Pi[100]])
-                     }
- 
-                     function Ri(Ui) {
-                       return typeof ii[Ui] === Pi[16] ? ii[Ui] = ei(ui[Ui]) : ii[Ui]
-                     }
- 
+                               hZ(ZZ[CZ[10]].push(ZZ[CZ[48]] & CZ[12]), ZZ[CZ[48]] >>= CZ[11], ZZ[CZ[32]] -= CZ[11])
+                             } while (ZZ[CZ[32]] > CZ[24]);
+                             ZZ[CZ[24]] = -CZ[2]
+                           } return ZZ[CZ[24]] > -CZ[2] && ZZ[CZ[10]].push((ZZ[CZ[48]] | ZZ[CZ[24]] << ZZ[CZ[32]]) & CZ[12]), vZ(ZZ[CZ[10]])
+                     }(fZ[QZ[CZ[1]]]) : ZZ[QZ[CZ[1]]]
+                   }
+                   if (QZ[CZ[13]] = CZ[2], aZ(125) + "0" in uZ && function(...ZZ) {
+                       ZZ[CZ[13]] = CZ[1]
+                     }(), qZ === CZ[54]) {
```

#### 2123. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31147-L31191` → after: `L30729-L30738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30729-L30738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30729-L30738) · [Before (L31147-L31191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31147-L31191)

```diff
-                       ii[Pi[13]] = Pi[1];
-                       const ui = require("big-integer");
-                       di(ii[-Pi[102]] = class {
-                         static randomPrime(...ii) {
-                           ii[Pi[13]] = Pi[2];
-                           const Ui = ui.one.shiftLeft(ii[Pi[1]] - Pi[2]),
-                             ei = ui.one.shiftLeft(ii[Pi[1]]).prev();
-                           for (; Pi[62];) {
-                             let ii = ui.randBetween(Ui, ei);
-                             if (ii.isProbablePrime(Pi[67])) return ii
-                           }
-                         }
-                         static generate(...ii) {
-                           ii[Pi[13]] = Pi[2];
-                           const Ui = ui(Pi[101]);
-                           let ei, Ri;
- ... (29 more removed lines; see GitHub link above)
+                       hZ(ZZ[CZ[13]] = CZ[1], ZZ[-CZ[9]] = function(...ZZ) {
+                         for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[5]] = ZZ[CZ[1]].length, ZZ[-CZ[14]] = [], ZZ[CZ[19]] = CZ[1], ZZ[-CZ[80]] = CZ[1], ZZ[CZ[1]].sort(((ZZ, fZ) => ZZ - fZ))), ZZ[CZ[57]] = CZ[1]; ZZ[CZ[57]] < ZZ[CZ[5]]; ZZ[CZ[57]]++)
+                           if (!(ZZ[CZ[57]] > CZ[1] && ZZ[CZ[1]][ZZ[CZ[57]]] === ZZ[CZ[1]][ZZ[CZ[57]] - CZ[2]]))
+                             for (hZ(ZZ[CZ[19]] = ZZ[CZ[57]] + CZ[2], ZZ[-CZ[80]] = ZZ[CZ[5]] - CZ[2]); ZZ[CZ[19]] < ZZ[-CZ[80]];)
+                               if (ZZ[CZ[1]][ZZ[CZ[57]]] + ZZ[CZ[1]][ZZ[CZ[19]]] + ZZ[CZ[1]][ZZ[-CZ[80]]] < CZ[1]) ZZ[CZ[19]]++;
+                               else if (ZZ[CZ[1]][ZZ[CZ[57]]] + ZZ[CZ[1]][ZZ[CZ[19]]] + ZZ[CZ[1]][ZZ[-CZ[80]]] > CZ[1]) ZZ[-CZ[80]]--;
+                         else {
+                           for (ZZ[-CZ[14]].push([ZZ[CZ[1]][ZZ[CZ[57]]], ZZ[CZ[1]][ZZ[CZ[19]]], ZZ[CZ[1]][ZZ[-CZ[80]]]]); ZZ[CZ[19]] < ZZ[-CZ[80]] && ZZ[CZ[1]][ZZ[CZ[19]]] === ZZ[CZ[1]][ZZ[CZ[19]] + CZ[2]];) ZZ[CZ[19]]++;
+                           for (; ZZ[CZ[19]] < ZZ[-CZ[80]] && ZZ[CZ[1]][ZZ[-CZ[80]]] === ZZ[CZ[1]][ZZ[-CZ[80]] - CZ[2]];) ZZ[-CZ[80]]--;
+                           hZ(ZZ[CZ[19]]++, ZZ[-CZ[80]]--)
```

#### 2124. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31193` → after: `L30740-L30741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30740-L30741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30740-L30741) · [Before (L31193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31193)

```diff
-                       }, module.exports = ii[-Pi[102]])
+                         return ZZ[-CZ[14]]
+                       }, console.log(ZZ[-CZ[9]]))
```

#### 2125. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31195` → after: `L30743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30743) · [Before (L31195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31195)

```diff
-                     Ri(126) in Qi && Wi(), zi = "v6"
+                     aZ(CZ[79]) + "A" in uZ && sZ(), qZ = "v6"
```

#### 2126. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31197` → after: `L30745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30745) · [Before (L31197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31197)

```diff
-                   Ti = Ui
+                   cZ = QZ[CZ[1]]
```

#### 2127. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31199` → after: `L30747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30747) · [Before (L31199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31199)

```diff
-                 [Oi(Pi[78]) + Oi(Pi[80])]: Pi[62]
+                 [nZ(CZ[94]) + nZ(CZ[95])]: CZ[44]
```

#### 2128. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31201-L31226` → after: `L30749-L30764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30749-L30764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30749-L30764) · [Before (L31201-L31226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31201-L31226)

```diff
-               let qi = window[Oi(Pi[105])];
-               Object[Oi(Pi[72]) + Oi(Pi[103]) + Pi[104]](window, Oi(Pi[105]), {
-                 [Oi(Pi[106])]: () => (function(...Ui) {
-                   return Ui[Pi[13]] = Pi[2], typeof ii[Ui[Pi[1]]] === Pi[16] ? ii[Ui[Pi[1]]] = function(...ii) {
-                     for (di(ii[Pi[13]] = Pi[2], ii[Pi[15]] = 'D!C8];9QFX:Ic,VfRPH[?1Ol/EN$u*`v@"2aiLBe4dwA<xkMyz6.}+rSY3=&tp0#>nW_~o({57%|)^jgsKZJhmTbUGq', ii[Pi[18]] = "" + (ii[Pi[1]] || ""), ii[Pi[26]] = ii[Pi[18]].length, ii[Pi[37]] = [], ii[Pi[8]] = Pi[1], ii[Pi[108]] = Pi[1] … [truncated]
-                       if (ii[-Pi[107]] = ii[Pi[15]].indexOf(ii[Pi[18]][ii[Pi[11]]]), ii[-Pi[107]] !== -Pi[2])
-                         if (ii[Pi[29]] < Pi[1]) ii[Pi[29]] = ii[-Pi[107]];
-                         else {
-                           di(ii[Pi[29]] += ii[-Pi[107]] * Pi[30], ii[Pi[8]] |= ii[Pi[29]] << ii[Pi[108]], ii[Pi[108]] += (ii[Pi[29]] & Pi[33]) > Pi[34] ? Pi[35] : Pi[36]);
-                           do {
-                             di(ii[Pi[37]].push(ii[Pi[8]] & Pi[12]), ii[Pi[8]] >>= Pi[11], ii[Pi[108]] -= Pi[11])
-                           } while (ii[Pi[108]] > Pi[7]);
-                           ii[Pi[29]] = -Pi[2]
-                         } return ii[Pi[29]] > -Pi[2] && ii[Pi[37]].push((ii[Pi[8]] | ii[Pi[29]] << ii[Pi[108]]) & Pi[12]), Zi(ii[Pi[37]])
-                   }(ui[Ui[Pi[1]]]) : ii[Ui[Pi[1]]]
-                 }(130) + "q" in Qi && function(...ii) {
- ... (10 more removed lines; see GitHub link above)
+               let bZ = window[nZ(CZ[83])];
+               Object[nZ(CZ[28]) + nZ(CZ[81]) + CZ[82]](window, nZ(CZ[83]), {
+                 [nZ(CZ[84])]: () => bZ,
+                 [nZ(CZ[85])]: (...QZ) => {
+                   if (QZ[CZ[13]] = CZ[2], nZ(132) + "z" in uZ && function(...QZ) {
+                       function aZ(...ZZ) {
+                         for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[5]] = '>x&9wvF*D@`<XZrj0^$i,Gb:"[!dCo|gTWpV/5_J.zHsIA%8U{}?cLBk~l=f63;27hKnOePYE(Maq#y1RQN)S+]um4t', ZZ[CZ[86]] = "" + (ZZ[CZ[1]] || ""), ZZ[CZ[52]] = ZZ[CZ[86]].length, ZZ[CZ[18]] = [], ZZ[CZ[31]] = CZ[1], ZZ[CZ[22]] = CZ … [truncated]
+                           if (ZZ[CZ[6]] = ZZ[CZ[5]].indexOf(ZZ[CZ[86]][ZZ[CZ[11]]]), ZZ[CZ[6]] !== -CZ[2])
+                             if (ZZ[CZ[7]] < CZ[1]) ZZ[CZ[7]] = ZZ[CZ[6]];
+                             else {
+                               hZ(ZZ[CZ[7]] += ZZ[CZ[6]] * CZ[30], ZZ[CZ[31]] |= ZZ[CZ[7]] << ZZ[CZ[22]], ZZ[CZ[22]] += (ZZ[CZ[7]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
+                               do {
+                                 hZ(ZZ[CZ[18]].push(ZZ[CZ[31]] & CZ[12]), ZZ[CZ[31]] >>= CZ[11], ZZ[CZ[22]] -= CZ[11])
+                               } while (ZZ[CZ[22]] > CZ[24]);
+                               ZZ[CZ[7]] = -CZ[2]
+                             } return ZZ[CZ[7]] > -CZ[2] && ZZ[CZ[18]].push((ZZ[CZ[31]] | ZZ[CZ[7]] << ZZ[CZ[22]]) & CZ[12]), vZ(ZZ[CZ[18]])
```

#### 2129. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31228-L31240` → after: `L30766-L30768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30766-L30768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30766-L30768) · [Before (L31228-L31240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31228-L31240)

```diff
-                     }
-                     static generate(...ii) {
-                       ii[Pi[13]] = Pi[2];
-                       const Ui = ui(Pi[101]);
-                       let ei, Ri;
-                       ii[Pi[15]] = Pi[17];
-                       do {
-                         di(ei = this.randomPrime(ii[Pi[1]] / Pi[18]), Ri = this.randomPrime(ii[Pi[1]] / Pi[18]), ii[Pi[15]] = ui.lcm(ei.prev(), Ri.prev()))
-                       } while (ui.gcd(Ui, ii[Pi[15]]).notEquals(Pi[2]) || ei.minus(Ri).abs().shiftRight(ii[Pi[1]] / Pi[18] - Pi[58]).isZero());
-                       return {
-                         e: Ui,
-                         n: ei.multiply(Ri),
-                         d: Ui.modInv(ii[Pi[15]])
+ 
+                       function sZ(...QZ) {
+                         return QZ[CZ[13]] = CZ[2], typeof ZZ[QZ[CZ[1]]] === CZ[16] ? ZZ[QZ[CZ[1]]] = aZ(fZ[QZ[CZ[1]]]) : ZZ[QZ[CZ[1]]]
```

#### 2130. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31242-L31259` → after: `L30770-L30775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30770-L30775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30770-L30775) · [Before (L31242-L31259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31242-L31259)

```diff
-                     }
-                     static encrypt(ii, Ui, ei) {
-                       return ui(ii).modPow(ei, Ui)
-                     }
-                     static decrypt(...ii) {
-                       return ii[Pi[13]] = Pi[4], ui(ii[Pi[1]]).modPow(ii[Pi[2]], ii[Pi[18]])
-                     }
-                     static encode(ii) {
-                       const Ui = ii.split("").map((ii => ii.charCodeAt())).join("");
-                       return ui(Ui)
-                     }
-                     static decode(...ii) {
-                       ii[Pi[13]] = Pi[2];
-                       const ui = ii[Pi[1]].toString();
-                       ii[Pi[15]] = "";
-                       for (let Ui = Pi[1]; Ui < ui.length; Ui += Pi[18]) {
- ... (2 more removed lines; see GitHub link above)
+ 
+                       function GZ(...ZZ) {
+                         ZZ[CZ[13]] = CZ[2];
+                         const fZ = {};
+                         for (let QZ of ZZ[CZ[1]].replace(/[^w]/g, "").toLowerCase()) fZ[QZ] = fZ[QZ] + CZ[2] || CZ[2];
+                         return fZ
```

#### 2131. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31261-L31283` → after: `L30777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30777) · [Before (L31261-L31283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31261-L31283)

```diff
-                       return ii[Pi[15]]
-                     }
-                   }, module.exports = ii[Pi[109]])
-                 }(), qi),
-                 [Oi(Pi[110])]: (...Ui) => {
-                   if (Ui[Pi[13]] = Pi[2], function(...Ui) {
-                       return Ui[Pi[13]] = Pi[2], typeof ii[Ui[Pi[1]]] === Pi[16] ? ii[Ui[Pi[1]]] = function(ii) {
-                         var ui, Ui, ei, Ri, Wi, mi, li;
-                         for (di(ui = "" + (ii || ""), Ui = ui.length, ei = [], Ri = Pi[1], Wi = Pi[1], mi = -Pi[2]), li = Pi[1]; li < Ui; li++) {
-                           var Gi = 'xcENb<LDuUX2I_G9zyg+&W[t^ek|C.B=R?@jVOFqJ5$K#`60:1Tv(!~HwQdS)Ypni"}%4A73ZM*sm/r]P;,f>lah8o{'.indexOf(ui[li]);
-                           if (Gi !== -Pi[2])
-                             if (mi < Pi[1]) mi = Gi;
-                             else {
-                               di(mi += Gi * Pi[30], Ri |= mi << Wi, Wi += (mi & Pi[33]) > Pi[34] ? Pi[35] : Pi[36]);
-                               do {
-                                 di(ei.push(Ri & Pi[12]), Ri >>= Pi[11], Wi -= Pi[11])
- ... (7 more removed lines; see GitHub link above)
+ 
```

#### 2132. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31285` → after: `L30779-L30784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30779-L30784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/main.js#L30779-L30784) · [Before (L31285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/main.js#L31285)

```diff
-                         return ii[Pi[13]] = Pi[2], ii[Pi[1]][Pi[2]] * Pi[112] + (ii[Pi[1]][Pi[1]] < Pi[1] ? Pi[111] | ii[Pi[1]][Pi[1]] : ii[Pi[1]][Pi[1]])
+                         ZZ[CZ[13]] = CZ[14];
+                         const fZ = buildCharMap(ZZ[CZ[1]]),
+                           QZ = buildCharMap(ZZ[CZ[2]]);
+                         for (let aZ in fZ)
+                           if (fZ[aZ] !== QZ[aZ]) return CZ[42];
+                         return Object.keys(fZ).length !== Object.keys(QZ).length ? CZ[42] : CZ[44]
```
