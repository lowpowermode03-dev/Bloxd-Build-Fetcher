# Changed — Bundle Modifications Report (Part 122 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `122 / 123` (**373** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 121](part-121.md) · [Part 123 →](part-123.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/main.js` (2272 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1749. `bundles/bloxd.io/main.js` (Changed code · before: `L28263-L28264` → after: `L27777-L27778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27777-L27778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27777-L27778) · [Before (L28263-L28264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28263-L28264)

```diff
-             const tt = Kt.g.subscribe("userContextUpdated", (rt => {
-               null !== rt.type && (Kt.g.unsubscribe(tt), console.log(`Boot login: ${rt.type}, set ${Math.round(performance.now())} ms after page start`))
+             const ZZ = hZ.l.subscribe("userContextUpdated", (fZ => {
+               null !== fZ.type && (hZ.l.unsubscribe(ZZ), console.log(`Boot login: ${fZ.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1750. `bundles/bloxd.io/main.js` (Changed code · before: `L28269` → after: `L27784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27784) · [Before (L28269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28269)

```diff
-               if (null !== rr || tt || (0, vt.isMobileApp)() || (0, et.isDiscordClient)() || !(0, pt.j)()) return;
+               if (null !== Zf || ZZ || (0, mZ.isMobileApp)() || (0, TZ.isDiscordClient)() || !(0, EZ.m)()) return;
```

#### 1751. `bundles/bloxd.io/main.js` (Changed code · before: `L28276` → after: `L27791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27791) · [Before (L28276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28276)

```diff
-                   token: st.k.whenTurnstileLoaded().then((() => (0, pt.w)() ? st.k.getTurnstileToken(rt, "boot", Bt.signal, Ct.b) : st.k.getTurnstileToken(rt, "boot", Bt.signal))).then((tt => (kt.issuedAt = Date.now(), tt))),
+                   token: tZ.i.whenTurnstileLoaded().then((() => (0, EZ.v)() ? tZ.i.getTurnstileToken(fZ, "boot", QZ.signal, iZ.d) : tZ.i.getTurnstileToken(fZ, "boot", QZ.signal))).then((ZZ => (aZ.issuedAt = Date.now(), ZZ))),
```

#### 1752. `bundles/bloxd.io/main.js` (Changed code · before: `L28281-L28282` → after: `L27796-L27797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27796-L27797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27796-L27797) · [Before (L28281-L28282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28281-L28282)

```diff
-                 kt.timedOut = (0, st.d)(tt)
-               })), (0, tr.m)("a"), rr = kt
+                 aZ.timedOut = (0, tZ.c)(ZZ)
+               })), (0, BZ.h)("a"), Zf = aZ
```

#### 1753. `bundles/bloxd.io/main.js` (Changed code · before: `L28288-L28292` → after: `L27803-L27808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27803-L27808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27803-L27808) · [Before (L28288-L28292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28288-L28292)

```diff
-             const Nt = [],
-               gt = await Tt.bloxdSdkManager.firebase();
-             null !== (null !== (tt = await (null === gt || void 0 === gt ? void 0 : gt.getCurrentUser(Yt.c.GOOGLE))) && void 0 !== tt ? tt : null) && Nt.push(Yt.c.GOOGLE);
-             null !== (null !== (rt = await (null === gt || void 0 === gt ? void 0 : gt.getCurrentUser(Yt.c.APPLE))) && void 0 !== rt ? rt : null) && Nt.push(Yt.c.APPLE);
-             null !== (null !== (Bt = await (null === gt || void 0 === gt ? void 0 : gt.getCurrentUser(Yt.c.MICROSOFT))) && void 0 !== Bt ? Bt : null) && Nt.push(Yt.c.MICROSOFT);
+             const GZ = [];
+             let pZ = null;
+             const yZ = await PZ.bloxdSdkManager.firebase();
+             null !== (null !== (ZZ = await (null === yZ || void 0 === yZ ? void 0 : yZ.getCurrentUser(rZ.e.GOOGLE))) && void 0 !== ZZ ? ZZ : null) && GZ.push(rZ.e.GOOGLE);
+             null !== (null !== (fZ = await (null === yZ || void 0 === yZ ? void 0 : yZ.getCurrentUser(rZ.e.APPLE))) && void 0 !== fZ ? fZ : null) && GZ.push(rZ.e.APPLE);
+             null !== (null !== (QZ = await (null === yZ || void 0 === yZ ? void 0 : yZ.getCurrentUser(rZ.e.MICROSOFT))) && void 0 !== QZ ? QZ : null) && GZ.push(rZ.e.MICROSOFT);
```

#### 1754. `bundles/bloxd.io/main.js` (Changed code · before: `L28294-L28295` → after: `L27810-L27815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27810-L27815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27810-L27815) · [Before (L28294-L28295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28294-L28295)

```diff
-             null !== Lt && XB(Lt, AB);
-             null !== (null !== (kt = await (null === Lt || void 0 === Lt ? void 0 : Lt.getCurrentUser().catch((tt => (console.error("Failed to get the current CrazyGames user:", tt), null))))) && void 0 !== kt ? kt : null) && Nt.push(Yt.c.CRAZY_GAMES);
+             if (null !== NZ) oQ(NZ, VQ);
+             else if ("crazygames" === TZ.siteUsed) {
+               var gZ;
+               pZ = (0, fQ.t)(null !== (gZ = PZ.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== gZ ? gZ : "unknown", !1)
+             }
+             null !== (null !== (aZ = await (null === NZ || void 0 === NZ ? void 0 : NZ.getCurrentUser().catch((ZZ => (console.error("Failed to get the current CrazyGames user:", ZZ), pZ = (0, fQ.m)("user", ZZ), null))))) && void 0 !== aZ ? aZ : null) && GZ.push(rZ.e.CRAZY_GAMES);
```

#### 1755. `bundles/bloxd.io/main.js` (Changed code · before: `L28297-L28309` → after: `L27817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27817) · [Before (L28297-L28309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28297-L28309)

```diff
-             if (null !== Dt) ! function(tt) {
-                 tB("discord_sdk_ready", performance.now(), null !== tt.getCurrentChannelAndGuild().guildId ? "discord_server" : "discord_dm")
-               }(Dt), Nt.push(Yt.c.DISCORD),
-               function(tt) {
-                 let rt = null;
-                 Kt.g.subscribe("userContextUpdated", (Bt => {
-                   null !== Bt.type && Bt.type !== rt && (rt = Bt.type, tt.getCurrentDiscordContext().then((tt => {
-                     null !== tt && Kt.g.Fx("discordContextUpdated", tt)
-                   })).catch((tt => {
-                     console.error("Failed to read the Discord Activity's channel:", tt)
-                   })))
-                 }))
-               }(Dt);
+             if (null !== IZ)(0, ZQ.l)(IZ), GZ.push(rZ.e.DISCORD), (0, Bf.j)(IZ);
```

#### 1756. `bundles/bloxd.io/main.js` (Changed code · before: `L28311` → after: `L27819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27819) · [Before (L28311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28311)

```diff
-               (await Tt.bloxdSdkManager.discord()).hasCurrentUser() && Nt.push(Yt.c.DISCORD)
+               (await PZ.bloxdSdkManager.discord()).hasCurrentUser() && GZ.push(rZ.e.DISCORD)
```

#### 1757. `bundles/bloxd.io/main.js` (Changed code · before: `L28314-L28315` → after: `L27822-L27823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27822-L27823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27822-L27823) · [Before (L28314-L28315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28314-L28315)

```diff
-             null !== (null !== (St = await (null === dt || void 0 === dt ? void 0 : dt.getSignedInUser())) && void 0 !== St ? St : null) && Nt.push(Yt.c.MSN);
-             zB && (0 === Nt.length && await nr.appBridge.ready, Cr.c.markHomepageLoadEnd());
+             null !== (null !== (sZ = await (null === CZ || void 0 === CZ ? void 0 : CZ.getSignedInUser())) && void 0 !== sZ ? sZ : null) && GZ.push(rZ.e.MSN);
+             YQ && (0 === GZ.length && await If.appBridge.ready, kf.b.markHomepageLoadEnd());
```

#### 1758. `bundles/bloxd.io/main.js` (Changed code · before: `L28321` → after: `L27829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27829) · [Before (L28321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28321)

```diff
-               console.error(`Failed to set initial user context to ${Yt}:`, xt)
+               console.error(`Failed to set initial user context to ${vZ}:`, KZ), vZ === rZ.e.CRAZY_GAMES && (pZ = KZ)
```

#### 1759. `bundles/bloxd.io/main.js` (Changed code · before: `L28327` → after: `L27840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27840) · [Before (L28327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28327)

```diff
-           const oB = Kt.g.fW("bloxdRequiresUpdate", (() => {
+           const FQ = hZ.l.wq("bloxdRequiresUpdate", (() => {
```

#### 1760. `bundles/bloxd.io/main.js` (Changed code · before: `L28335` → after: `L27848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27848) · [Before (L28335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28335)

```diff
-               Kt.g.fW("updateBloxd", (() => {
+               hZ.l.wq("updateBloxd", (() => {
```

#### 1761. `bundles/bloxd.io/main.js` (Changed code · before: `L28343` → after: `L27856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27856) · [Before (L28343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28343)

```diff
-               [gt.Y]: et.subsiteUsed
+               [pZ.bb]: TZ.subsiteUsed
```

#### 1762. `bundles/bloxd.io/main.js` (Changed code · before: `L28352` → after: `L27865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27865) · [Before (L28352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28352)

```diff
-             const Nt = await (0, It.r)(),
+             const GZ = await (0, lZ.w)(),
```

#### 1763. `bundles/bloxd.io/main.js` (Changed code · before: `L28355-L28356` → after: `L27868-L27869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27868-L27869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27868-L27869) · [Before (L28355-L28356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28355-L28356)

```diff
-                 const rt = bt.b.getItem(tt);
-                 return (0, bt.u)(rt) ? rt : gt[tt.replaceAll("_", "").replace("Secure-", "")]
+                 const fZ = eZ.c.getItem(ZZ);
+                 return (0, eZ.w)(fZ) ? fZ : pZ[ZZ.replaceAll("_", "").replace("Secure-", "")]
```

#### 1764. `bundles/bloxd.io/main.js` (Changed code · before: `L28367` → after: `L27880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27880) · [Before (L28367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28367)

```diff
-             dt["3PSIDMCSP"] === gt["3PSIDMCSP"] && (dt["3PSIDMCSP"] = (0, kt.f)((0, ut.g)(Lt.d))), (0, It.x)(dt["3PSIDMC"], {
+             gZ["3PSIDMCSP"] === pZ["3PSIDMCSP"] && (gZ["3PSIDMCSP"] = (0, aZ.d)((0, UZ.g)(yZ.d))), (0, lZ.C)(gZ["3PSIDMC"], {
```

#### 1765. `bundles/bloxd.io/main.js` (Changed code · before: `L28369-L28370` → after: `L27882-L27883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27882-L27883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27882-L27883) · [Before (L28369-L28370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28369-L28370)

```diff
-             }), rt || Cr.c.markHomepageLoadEnd(), lB && (await HB, lB = !1), Kt.g.unsubscribe(oB);
-             const nt = await Yr((() => Rt.post(dt["3PSIDMC"], ((tt, Bt) => (dt["3PSIDMC"] = tt, fk(`${At.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === vB ? {} : {
+             }), fZ || kf.b.markHomepageLoadEnd(), OQ && (await RQ, OQ = !1), hZ.l.unsubscribe(FQ);
+             const CZ = await yf((() => wZ.post(gZ["3PSIDMC"], ((ZZ, QZ) => (gZ["3PSIDMC"] = ZZ, ha(`${VZ.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === mQ ? {} : {
```

#### 1766. `bundles/bloxd.io/main.js` (Changed code · before: `L28376` → after: `L27889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27889) · [Before (L28376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28376)

```diff
-                 dt["3PSIDMC"] = (0, It.y)()
+                 gZ["3PSIDMC"] = (0, lZ.E)()
```

#### 1767. `bundles/bloxd.io/main.js` (Changed code · before: `L28400` → after: `L27913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27913) · [Before (L28400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28400)

```diff
-             return dt["3PSIDMCPP"] = ft, (0, Et.h)(!0 === Ft), new FB(Yt.c.ANONYMOUS, null, Ut, Mt, it, dt, null, Wt, tt, Zt, null !== Qt && void 0 !== Qt ? Qt : [], null !== wt && void 0 !== wt ? wt : null, null !== jt && void 0 !== jt ? jt : null, null !== Pt && void 0 !== Pt ? … [truncated]
+             return gZ["3PSIDMCPP"] = zZ, (0, jZ.e)(!0 === dZ), new XQ(rZ.e.ANONYMOUS, null, KZ, vZ, uZ, gZ, null, qZ, ZZ, oZ, null !== JZ && void 0 !== JZ ? JZ : [], null !== cZ && void 0 !== cZ ? cZ : null, null !== WZ && void 0 !== WZ ? WZ : null, null !== SZ && void 0 !== SZ ? … [truncated]
```

#### 1768. `bundles/bloxd.io/main.js` (Changed code · before: `L28411` → after: `L27924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27924) · [Before (L28411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28411)

```diff
-           class rk extends Rr.e {
+           class Za extends fQ.d {
```

#### 1769. `bundles/bloxd.io/main.js` (Changed code · before: `L28417` → after: `L27930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27930) · [Before (L28417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28417)

```diff
-               super(`Failed to log in with ${tt}: ${rt}`, null !== (Bt = kt.failure) && void 0 !== Bt ? Bt : "failed", rt, kt.providerCode), this.told = St
+               super(`Failed to log in with ${ZZ}: ${fZ}`, null !== (QZ = aZ.failure) && void 0 !== QZ ? QZ : "failed", fZ, aZ.providerCode), this.told = sZ
```

#### 1770. `bundles/bloxd.io/main.js` (Changed code · before: `L28423-L28424` → after: `L27936-L27937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27936-L27937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27936-L27937) · [Before (L28423-L28424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28423-L28424)

```diff
-             if (kt === QB.LINK && Bt.type === Yt.c.ANONYMOUS && "linkedElsewhere" === (null === (St = (0, Hr.o)(rt)) || void 0 === St ? void 0 : St.errorCode)) throw new rk(tt, "its login is on another account", {
-               forceSignOut: !(0, Dt.d)(tt),
+             if (aZ === nQ.LINK && QZ.type === rZ.e.ANONYMOUS && "linkedElsewhere" === (null === (sZ = (0, wf.m)(fZ)) || void 0 === sZ ? void 0 : sZ.errorCode)) throw new Za(ZZ, "its login is on another account", {
+               forceSignOut: !(0, NZ.e)(ZZ),
```

#### 1771. `bundles/bloxd.io/main.js` (Changed code · before: `L28434` → after: `L27947-L27948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27947-L27948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27947-L27948) · [Before (L28434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28434)

```diff
-             const Bt = Yt.h[tt];
+             let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "auth:loginFailed";
+             const aZ = rZ.l[ZZ];
```

#### 1772. `bundles/bloxd.io/main.js` (Changed code · before: `L28436` → after: `L27950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27950) · [Before (L28436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28436)

```diff
-               title: "auth:loginFailed",
+               title: QZ,
```

#### 1773. `bundles/bloxd.io/main.js` (Changed code · before: `L28451` → after: `L27965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27965) · [Before (L28451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28451)

```diff
-             const Nt = (0, Dt.d)(tt);
+             const GZ = (0, NZ.e)(ZZ);
```

#### 1774. `bundles/bloxd.io/main.js` (Changed code · before: `L28453` → after: `L27967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27967) · [Before (L28453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28453)

```diff
-             const Lt = await Yr((() => fk(`${At.clientSideServerUrls.indexUrl}${uB[tt]}`, (async () => ({
+             const yZ = await yf((() => ha(`${VZ.clientSideServerUrls.indexUrl}${UQ[ZZ]}`, (async () => ({
```

#### 1775. `bundles/bloxd.io/main.js` (Changed code · before: `L28455` → after: `L27969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27969) · [Before (L28455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28455)

```diff
-                 throw gt = new(ct().AbortError)(tt instanceof Error ? tt : String(tt)), gt
+                 throw pZ = new(LZ().AbortError)(ZZ instanceof Error ? ZZ : String(ZZ)), pZ
```

#### 1776. `bundles/bloxd.io/main.js` (Changed code · before: `L28462` → after: `L27976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27976) · [Before (L28462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28462)

```diff
-                 if (tt === Yt.c.GAME_CENTER && (0, Hr.h)(rt)) throw rt
+                 if (ZZ === rZ.e.GAME_CENTER && (0, wf.k)(fZ)) throw fZ
```

#### 1777. `bundles/bloxd.io/main.js` (Changed code · before: `L28465` → after: `L27979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27979) · [Before (L28465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28465)

```diff
-               if (tt !== Yt.c.GAME_CENTER) throw TB[tt](), new Rr.c(tt)
+               if (ZZ !== rZ.e.GAME_CENTER) throw PQ[ZZ](), new fQ.c(ZZ)
```

#### 1778. `bundles/bloxd.io/main.js` (Changed code · before: `L28468-L28470` → after: `L27982-L27984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27982-L27984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27982-L27984) · [Before (L28468-L28470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28468-L28470)

```diff
-               if (Bk(tt, rt, Bt, kt), Nt || rt === (null === (St = gt) || void 0 === St ? void 0 : St.originalError) || rt instanceof Rr.e) throw rt;
-               return console.error(`Bad response from the server when trying to login with ${tt} Firebase:`, rt), {
-                 error: (0, Hr.k)(rt, `An error occurred on ${tt} login! Please report on discord what steps you took to get this error message.`)
+               if (fa(ZZ, fZ, QZ, aZ), GZ || fZ === (null === (sZ = pZ) || void 0 === sZ ? void 0 : sZ.originalError) || fZ instanceof fQ.d) throw fZ;
+               return console.error(`Bad response from the server when trying to login with ${ZZ} Firebase:`, fZ), {
+                 error: (0, wf.l)(fZ, (0, fQ.N)(`on ${ZZ} login`))
```

#### 1779. `bundles/bloxd.io/main.js` (Changed code · before: `L28473` → after: `L27987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L27987) · [Before (L28473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28473)

```diff
-             if (Lt.error && Nt) throw new Hr.c(`The index server refused the ${tt} credential: ${Lt.error}`);
+             if (yZ.error && GZ) throw new wf.e(`The index server refused the ${ZZ} credential: ${yZ.error}`);
```

#### 1780. `bundles/bloxd.io/main.js` (Changed code · before: `L28503` → after: `L28017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28017) · [Before (L28503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28503)

```diff
-             console.log(`Successfully logged in with ${tt}:`, rt.accountId);
+             console.log(`Successfully logged in with ${ZZ}:`, fZ.accountId);
```

#### 1781. `bundles/bloxd.io/main.js` (Changed code · before: `L28505-L28507` → after: `L28019-L28021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28019-L28021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28019-L28021) · [Before (L28505-L28507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28505-L28507)

```diff
-             return jt["3PSIDMCPP"] = Dt, (0, WB.b)(dt, !0 === Kt), new FB(tt, {
-               authProvider: Yt.h[tt]
-             }, Nt, gt, nt, jt, dt, Lt, !0, Ut, null !== it && void 0 !== it ? it : [], null !== Wt && void 0 !== Wt ? Wt : null, null !== Xt && void 0 !== Xt ? Xt : null, null !== Qt && void 0 !== Qt ? Qt : [], null !== wt && void 0 !== wt ? wt : 0, null !== ht && void 0 !== ht ? … [truncated]
+             return WZ["3PSIDMCPP"] = NZ, (0, vQ.d)(gZ, !0 === hZ), new XQ(ZZ, {
+               authProvider: rZ.l[ZZ]
+             }, GZ, pZ, CZ, WZ, gZ, yZ, !0, KZ, null !== uZ && void 0 !== uZ ? uZ : [], null !== qZ && void 0 !== qZ ? qZ : null, null !== nZ && void 0 !== nZ ? nZ : null, null !== JZ && void 0 !== JZ ? JZ : [], null !== cZ && void 0 !== cZ ? cZ : 0, null !== bZ && void 0 !== bZ ? … [truncated]
```

#### 1782. `bundles/bloxd.io/main.js` (Changed code · before: `L28510` → after: `L28024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28024) · [Before (L28510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28510)

```diff
-             if (!tt) throw new rk(Yt.c.DISCORD, "No Discord token");
+             if (!ZZ) throw new Za(rZ.e.DISCORD, "No Discord token");
```

#### 1783. `bundles/bloxd.io/main.js` (Changed code · before: `L28535` → after: `L28049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28049) · [Before (L28535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28535)

```diff
-             } = await Yr((() => fk(`${At.clientSideServerUrls.indexUrl}/index/discord/login`, {
+             } = await yf((() => ha(`${VZ.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1784. `bundles/bloxd.io/main.js` (Changed code · before: `L28544-L28545` → after: `L28058-L28059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28058-L28059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28058-L28059) · [Before (L28544-L28545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28544-L28545)

```diff
-               Bk(Yt.c.DISCORD, tt, rt, kt), console.error("Bad response from the server when trying to login with Discord:", tt), Lt = tt instanceof gt.c && 401 === tt.httpCode;
-               const St = null === (Bt = (0, Hr.o)(tt)) || void 0 === Bt ? void 0 : Bt.errorCode;
+               fa(rZ.e.DISCORD, ZZ, fZ, aZ), console.error("Bad response from the server when trying to login with Discord:", ZZ), yZ = ZZ instanceof pZ.e && 401 === ZZ.httpCode;
+               const sZ = null === (QZ = (0, wf.m)(ZZ)) || void 0 === QZ ? void 0 : QZ.errorCode;
```

#### 1785. `bundles/bloxd.io/main.js` (Changed code · before: `L28549` → after: `L28063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28063) · [Before (L28549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28549)

```diff
-                 error: (0, Hr.k)(tt, (0, et.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
+                 error: (0, wf.l)(ZZ, (0, TZ.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
```

#### 1786. `bundles/bloxd.io/main.js` (Changed code · before: `L28552` → after: `L28066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28066) · [Before (L28552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28552)

```diff
-             if (Kt) throw new rk(Yt.c.DISCORD, Kt, {
+             if (hZ) throw new Za(rZ.e.DISCORD, hZ, {
```

#### 1787. `bundles/bloxd.io/main.js` (Changed code · before: `L28557-L28559` → after: `L28071-L28073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28071-L28073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28071-L28073) · [Before (L28557-L28559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28557-L28559)

```diff
-             return (0, et.isDiscordClient)() && (await kB(tt, it), Ur.e.holdWebGpuForAccountLoss(mt)), console.log("Successfully logged in with Discord!"), Nt["3PSIDMCPP"] = Wt, (0, WB.b)(ft, !0 === Ot), new FB(Yt.c.DISCORD, {
-               authProvider: Yt.h.DISCORD
-             }, dt, nt, Ut, Nt, ft, Mt, !(0, et.isDiscordClient)(), Zt, null !== Qt && void 0 !== Qt ? Qt : [], null !== wt && void 0 !== wt ? wt : null, null !== Pt && void 0 !== Pt ? Pt : null, null !== ct && void 0 !== ct ? ct : [], null !== bt && void 0 !== bt ? bt : 0, null ! … [truncated]
+             return (0, TZ.isDiscordClient)() && (await (0, Bf.h)(ZZ, uZ), Cf.e.holdWebGpuForAccountLoss(MZ)), console.log("Successfully logged in with Discord!"), GZ["3PSIDMCPP"] = qZ, (0, vQ.d)(zZ, !0 === AZ), new XQ(rZ.e.DISCORD, {
+               authProvider: rZ.l.DISCORD
+             }, gZ, CZ, KZ, GZ, zZ, vZ, !(0, TZ.isDiscordClient)(), oZ, null !== JZ && void 0 !== JZ ? JZ : [], null !== cZ && void 0 !== cZ ? cZ : null, null !== SZ && void 0 !== SZ ? SZ : null, null !== LZ && void 0 !== LZ ? LZ : [], null !== eZ && void 0 !== eZ ? eZ : 0, null ! … [truncated]
```

#### 1788. `bundles/bloxd.io/main.js` (Changed code · before: `L28561-L28570` → after: `L28075-L28081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28075-L28081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28075-L28081) · [Before (L28561-L28570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28561-L28570)

```diff
-           async function Yk(tt, rt) {
-             const Bt = (tt, rt) => {
-                 var Bt;
-                 return new Rr.e(String(null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.message) && void 0 !== Bt ? Bt : rt), "failed", void 0, (0, Rr.j)(tt, rt), {
-                   cause: rt
-                 })
-               },
-               kt = null !== await tt.getCurrentUser().catch((tt => {
-                 throw Bt("user", tt)
-               })) ? "token" : await async function(tt) {
+           const ya = 250,
+             ra = 1e3;
+           async function Na(ZZ) {
+             const fZ = await ZZ.getCurrentUser().catch((ZZ => {
+                 throw (0, fQ.m)("user", ZZ)
+               })),
+               QZ = null !== fZ ? "token" : await async function(ZZ) {
```

#### 1789. `bundles/bloxd.io/main.js` (Changed code · before: `L28574-L28576` → after: `L28085-L28087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28085-L28087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28085-L28087) · [Before (L28574-L28576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28574-L28576)

```diff
-                   if ((0, Rr.t)(rt)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
-                   const tt = (0, Rr.N)(rt);
-                   throw new rk(Yt.c.CRAZY_GAMES, null !== tt ? rt.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
+                   if ((0, fQ.x)(fZ)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
+                   const ZZ = (0, fQ.K)(fZ);
+                   throw new Za(rZ.e.CRAZY_GAMES, null !== ZZ ? fZ.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
```

#### 1790. `bundles/bloxd.io/main.js` (Changed code · before: `L28579-L28580` → after: `L28090-L28091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28090-L28091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28090-L28091) · [Before (L28579-L28580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28579-L28580)

```diff
-                     failure: null !== tt && void 0 !== tt ? tt : "failed",
-                     providerCode: (0, Rr.j)("prompt", rt)
+                     failure: null !== ZZ && void 0 !== ZZ ? ZZ : "failed",
+                     providerCode: (0, fQ.q)("prompt", fZ)
```

#### 1791. `bundles/bloxd.io/main.js` (Changed code · before: `L28583-L28590` → after: `L28094-L28103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28094-L28103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28094-L28103) · [Before (L28583-L28590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28583-L28590)

```diff
-               }(tt);
-             "token" === kt && rt();
-             const St = await tt.getCurrentUserToken().catch((tt => {
-               throw Bt(kt, tt)
-             }));
-             if (!St) throw new rk(Yt.c.CRAZY_GAMES, "No CrazyGames token", {
-               providerCode: (0, Rr.j)(kt, {
-                 code: Rr.f
+               }(ZZ), aZ = null !== fZ ? async function(ZZ) {
+                 const fZ = ZZ.getCurrentUserToken(),
+                   QZ = await fZ.catch((ZZ => (console.warn("CrazyGames gave no token:", ZZ), null)));
+                 return QZ || (console.warn("Asking for the CrazyGames token once more"), await (0, DZ.N)(ya), await (0, tf.i)(ZZ.getCurrentUserToken(), ra, "No answer to the second request for the CrazyGames token").catch((ZZ => (console.warn("CrazyGames gave no token again:", ZZ … [truncated]
+               }(ZZ): ZZ.getCurrentUserToken(), sZ = await aZ.catch((ZZ => {
+                 throw (0, fQ.m)(QZ, ZZ)
+               }));
+             if (!sZ) throw new Za(rZ.e.CRAZY_GAMES, "No CrazyGames token", {
+               providerCode: (0, fQ.q)(QZ, {
+                 code: fQ.h
```

#### 1792. `bundles/bloxd.io/main.js` (Changed code · before: `L28593` → after: `L28106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28106) · [Before (L28593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28593)

```diff
-             return "already" === kt && rt(), St
+             return sZ
```

#### 1793. `bundles/bloxd.io/main.js` (Changed code · before: `L28600` → after: `L28113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28113) · [Before (L28600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28600)

```diff
-             if (!tt) throw new rk(Yt.c.MSN, "Not signed in to MSN Play");
+             if (!ZZ) throw new Za(rZ.e.MSN, "Not signed in to MSN Play");
```

#### 1794. `bundles/bloxd.io/main.js` (Changed code · before: `L28606` → after: `L28119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28119) · [Before (L28606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28606)

```diff
-               throw new rk(Yt.c.MSN, tt ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (kt = null === St || void 0 === St ? void 0 : St.message) && void 0 !== kt ? kt : St), {
+               throw new Za(rZ.e.MSN, ZZ ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (aZ = null === sZ || void 0 === sZ ? void 0 : sZ.message) && void 0 !== aZ ? aZ : sZ), {
```

#### 1795. `bundles/bloxd.io/main.js` (Changed code · before: `L28613` → after: `L28126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28126) · [Before (L28613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28613)

```diff
-             const St = Yt.h[tt],
+             const sZ = rZ.l[ZZ],
```

#### 1796. `bundles/bloxd.io/main.js` (Changed code · before: `L28618` → after: `L28131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28131) · [Before (L28618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28618)

```diff
-               } = await fk(`${At.clientSideServerUrls.indexUrl}${rt}`, Bt, {
+               } = await ha(`${VZ.clientSideServerUrls.indexUrl}${fZ}`, QZ, {
```

#### 1797. `bundles/bloxd.io/main.js` (Changed code · before: `L28620-L28621` → after: `L28133-L28134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28133-L28134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28133-L28134) · [Before (L28620-L28621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28620-L28621)

```diff
-               }, Nt).catch((tt => (console.error(`Bad response from the server when trying to get ${St} context:`, tt), {
-                 error: `An error occurred when logging in with ${St}! Please report on discord what steps you took to get this error message.`
+               }, GZ).catch((ZZ => (console.error(`Bad response from the server when trying to get ${sZ} context:`, ZZ), {
+                 error: (0, fQ.N)(`when logging in with ${sZ}`)
```

#### 1798. `bundles/bloxd.io/main.js` (Changed code · before: `L28630` → after: `L28143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28143) · [Before (L28630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28630)

```diff
-             const Nt = Yt.h[tt],
+             const GZ = rZ.l[ZZ],
```

#### 1799. `bundles/bloxd.io/main.js` (Changed code · before: `L28652` → after: `L28165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28165) · [Before (L28652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28652)

```diff
-               } = await Yr((() => fk(`${At.clientSideServerUrls.indexUrl}${rt}`, Bt, {
+               } = await yf((() => ha(`${VZ.clientSideServerUrls.indexUrl}${fZ}`, QZ, {
```

#### 1800. `bundles/bloxd.io/main.js` (Changed code · before: `L28654-L28655` → after: `L28167-L28168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28167-L28168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28167-L28168) · [Before (L28654-L28655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28654-L28655)

```diff
-               }, gt, IB()))).catch((rt => (Bk(tt, rt, kt, St), console.error(`Bad response from the server when trying to login with ${Nt}:`, rt), {
-                 error: (0, Hr.k)(rt, `An error occurred when logging in with ${Nt}! Please report on discord what steps you took to get this error message.`)
+               }, pZ, lQ()))).catch((fZ => (fa(ZZ, fZ, aZ, sZ), console.error(`Bad response from the server when trying to login with ${GZ}:`, fZ), {
+                 error: (0, wf.l)(fZ, (0, fQ.N)(`when logging in with ${GZ}`))
```

#### 1801. `bundles/bloxd.io/main.js` (Changed code · before: `L28662` → after: `L28175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28175) · [Before (L28662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28662)

```diff
-             return console.log(`Successfully logged in with ${Nt}!`), void 0 !== Pt && Ur.e.holdWebGpuForAccountLoss(Pt), gt["3PSIDMCPP"] = Ut, (0, WB.b)(Mt, !0 === Qt), new FB(tt, {
+             return console.log(`Successfully logged in with ${GZ}!`), void 0 !== SZ && Cf.e.holdWebGpuForAccountLoss(SZ), pZ["3PSIDMCPP"] = KZ, (0, vQ.d)(vZ, !0 === JZ), new XQ(ZZ, {
```

#### 1802. `bundles/bloxd.io/main.js` (Changed code · before: `L28664` → after: `L28177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28177) · [Before (L28664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28664)

```diff
-             }, Lt, Dt, dt, gt, Mt, nt, !0, Wt, null !== Kt && void 0 !== Kt ? Kt : [], null !== Zt && void 0 !== Zt ? Zt : null, null !== ht && void 0 !== ht ? ht : null, null !== Ot && void 0 !== Ot ? Ot : [], null !== jt && void 0 !== jt ? jt : 0, null !== ct && void 0 !== ct ? … [truncated]
+             }, yZ, NZ, gZ, pZ, vZ, CZ, !0, qZ, null !== hZ && void 0 !== hZ ? hZ : [], null !== oZ && void 0 !== oZ ? oZ : null, null !== bZ && void 0 !== bZ ? bZ : null, null !== AZ && void 0 !== AZ ? AZ : [], null !== WZ && void 0 !== WZ ? WZ : 0, null !== LZ && void 0 !== LZ ? … [truncated]
```

#### 1803. `bundles/bloxd.io/main.js` (Changed code · before: `L28668` → after: `L28181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28181) · [Before (L28668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28668)

```diff
-             return AB.setCurrentUserContext(Yt.c.ANONYMOUS, tt, QB.LOGIN).catch(Mk)
+             return VQ.setCurrentUserContext(rZ.e.ANONYMOUS, ZZ, nQ.LOGIN).catch(ua)
```

#### 1804. `bundles/bloxd.io/main.js` (Changed code · before: `L28676` → after: `L28189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28189) · [Before (L28676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28676)

```diff
-               if (!rt || !(0, Dt.d)(kt)) try {
+               if (!fZ || !(0, NZ.e)(aZ)) try {
```

#### 1805. `bundles/bloxd.io/main.js` (Changed code · before: `L28684` → after: `L28197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28197) · [Before (L28684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28684)

```diff
-             console.error("Failed to set current user context to anonymous:", tt.message), lt.h.isReloading || Kt.g.Fx("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
+             console.error("Failed to set current user context to anonymous:", ZZ.message), OZ.e.isReloading || hZ.l.jI("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
```

#### 1806. `bundles/bloxd.io/main.js` (Changed code · before: `L28699` → after: `L28212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28212) · [Before (L28699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28699)

```diff
-               nt = new Nr.e,
+               CZ = new sf.c,
```

#### 1807. `bundles/bloxd.io/main.js` (Changed code · before: `L28704` → after: `L28217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28217) · [Before (L28704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28704)

```diff
-                     Bt = (0, ar.f)(Lt);
+                     QZ = (0, Pf.e)(yZ);
```

#### 1808. `bundles/bloxd.io/main.js` (Changed code · before: `L28713` → after: `L28226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28226) · [Before (L28713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28713)

```diff
-                 if (St === ik.json) Ut = async () => (0, kr.f)(tt, await Dt(), Yt, kt);
+                 if (sZ === qa.json) KZ = async () => (0, Qf.g)(ZZ, await NZ(), rZ, aZ);
```

#### 1809. `bundles/bloxd.io/main.js` (Changed code · before: `L28717-L28718` → after: `L28230-L28231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28230-L28231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28230-L28231) · [Before (L28717-L28718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28717-L28718)

```diff
-                   } = await Bt.e(212).then((() => Bt(10708))), kt = rt(await Dt()).toString("base64");
-                   Ut = () => (0, kr.b)(tt, kt, Yt)
+                   } = await QZ.e(213).then((() => QZ(10964))), aZ = fZ(await NZ()).toString("base64");
+                   KZ = () => (0, Qf.c)(ZZ, aZ, rZ)
```

#### 1810. `bundles/bloxd.io/main.js` (Changed code · before: `L28728-L28730` → after: `L28241-L28243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28241-L28243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28241-L28243) · [Before (L28728-L28730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28728-L28730)

```diff
-                     lt.h.schedule();
-                     const tt = (0, ot.w)(zt.d.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new gt.c(Mt.status, tt, tt, null)
+                     OZ.e.schedule();
+                     const ZZ = (0, FZ.C)(YZ.f.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new pZ.e(vZ.status, ZZ, ZZ, null)
```

#### 1811. `bundles/bloxd.io/main.js` (Changed code · before: `L28735` → after: `L28248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28248) · [Before (L28735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28735)

```diff
-                     return new gt.c(Mt.status, Mt.status.toString(), null !== (it = tt.errorMessageForUser) && void 0 !== it ? it : null, null !== (Wt = tt.errorMessageTranslationParams) && void 0 !== Wt ? Wt : null, tt)
+                     return new pZ.e(vZ.status, vZ.status.toString(), null !== (uZ = ZZ.errorMessageForUser) && void 0 !== uZ ? uZ : null, null !== (qZ = ZZ.errorMessageTranslationParams) && void 0 !== qZ ? qZ : null, ZZ)
```

#### 1812. `bundles/bloxd.io/main.js` (Changed code · before: `L28738` → after: `L28251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28251) · [Before (L28738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28738)

```diff
-                 throw new gt.c(Mt.status, `${Mt.status} ${new URL(tt,location.href).pathname}`, null, null, null, (0, Nr.i)(Mt))
+                 throw new pZ.e(vZ.status, `${vZ.status} ${new URL(ZZ,location.href).pathname}`, null, null, null, (0, sf.g)(vZ))
```

#### 1813. `bundles/bloxd.io/main.js` (Changed code · before: `L28740` → after: `L28253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28253) · [Before (L28740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28740)

```diff
-             if (Ut instanceof gt.c) throw Ut;
+             if (KZ instanceof pZ.e) throw KZ;
```

#### 1814. `bundles/bloxd.io/main.js` (Changed code · before: `L28758` → after: `L28271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28271) · [Before (L28758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28758)

```diff
-         }, , , , , , , tt => {
+         }, , , , , , , , ZZ => {
```

#### 1815. `bundles/bloxd.io/main.js` (Changed code · before: `L28797` → after: `L28310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28310) · [Before (L28797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28797)

```diff
-               Yt = Bt ? Bt + rt : rt;
+               rZ = QZ ? QZ + fZ : fZ;
```

#### 1816. `bundles/bloxd.io/main.js` (Changed code · before: `L28802` → after: `L28315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28315) · [Before (L28802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28802)

```diff
-             0 === --tt._eventsCount ? tt._events = new kt : delete tt._events[rt]
+             0 === --ZZ._eventsCount ? ZZ._events = new aZ : delete ZZ._events[fZ]
```

#### 1817. `bundles/bloxd.io/main.js` (Changed code · before: `L28814` → after: `L28327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28327) · [Before (L28814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28814)

```diff
-             var rt = Bt ? Bt + tt : tt,
+             var fZ = QZ ? QZ + ZZ : ZZ,
```

#### 1818. `bundles/bloxd.io/main.js` (Changed code · before: `L28821` → after: `L28334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28334) · [Before (L28821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28821)

```diff
-             var rt = Bt ? Bt + tt : tt,
+             var fZ = QZ ? QZ + ZZ : ZZ,
```

#### 1819. `bundles/bloxd.io/main.js` (Changed code · before: `L28825` → after: `L28338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28338) · [Before (L28825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28825)

```diff
-             var Lt = Bt ? Bt + tt : tt;
+             var yZ = QZ ? QZ + ZZ : ZZ;
```

#### 1820. `bundles/bloxd.io/main.js` (Changed code · before: `L28873` → after: `L28386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28386) · [Before (L28873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28873)

```diff
-             var Nt = Bt ? Bt + tt : tt;
+             var GZ = QZ ? QZ + ZZ : ZZ;
```

#### 1821. `bundles/bloxd.io/main.js` (Changed code · before: `L28880` → after: `L28393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28393) · [Before (L28880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28880)

```diff
-               Dt.length ? this._events[Nt] = 1 === Dt.length ? Dt[0] : Dt : gt(this, Nt)
+               NZ.length ? this._events[GZ] = 1 === NZ.length ? NZ[0] : NZ : pZ(this, GZ)
```

#### 1822. `bundles/bloxd.io/main.js` (Changed code · before: `L28883` → after: `L28396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28396) · [Before (L28883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28883)

```diff
-           }, Lt.prototype.Zn = function(tt) {
+           }, yZ.prototype.UC = function(ZZ) {
```

#### 1823. `bundles/bloxd.io/main.js` (Changed code · before: `L28885` → after: `L28398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28398) · [Before (L28885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28885)

```diff
-             return tt ? (rt = Bt ? Bt + tt : tt, this._events[rt] && gt(this, rt)) : (this._events = new kt, this._eventsCount = 0), this
+             return ZZ ? (fZ = QZ ? QZ + ZZ : ZZ, this._events[fZ] && pZ(this, fZ)) : (this._events = new aZ, this._eventsCount = 0), this
```

#### 1824. `bundles/bloxd.io/main.js` (Changed code · before: `L28887-L28888` → after: `L28400-L28401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28400-L28401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28400-L28401) · [Before (L28887-L28888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28887-L28888)

```diff
-         }, , , , , (tt, rt, Bt) => {
-           const kt = Bt(1399),
+         }, , , , , , , (ZZ, fZ, QZ) => {
+           const aZ = QZ(1456),
```

#### 1825. `bundles/bloxd.io/main.js` (Changed code · before: `L28908` → after: `L28421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28421) · [Before (L28908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28908)

```diff
-                 if (!(Dt instanceof Error)) return void gt(new TypeError(`Non-error was thrown: "${Dt}". You should only throw errors.`));
+                 if (!(NZ instanceof Error)) return void pZ(new TypeError(`Non-error was thrown: "${NZ}". You should only throw errors.`));
```

#### 1826. `bundles/bloxd.io/main.js` (Changed code · before: `L28928-L28931` → after: `L28441-L28444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28441-L28444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28441-L28444) · [Before (L28928-L28931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L28928-L28931)

```diff
-         }, , , , , , (tt, rt, Bt) => {
-           tt.exports = Bt(1407)
-         }, , , , , , , , (tt, rt, Bt) => {
-           var kt = Bt(1410);
+         }, , , , , , , (ZZ, fZ, QZ) => {
+           ZZ.exports = QZ(1461)
+         }, , , , , (ZZ, fZ, QZ) => {
+           var aZ = QZ(1464);
```

#### 1827. `bundles/bloxd.io/main.js` (Changed code · before: `L29026` → after: `L28539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28539) · [Before (L29026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29026)

```diff
-         }, , , , , (tt, rt, Bt) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 1828. `bundles/bloxd.io/main.js` (Changed code · before: `L29030` → after: `L28543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28543) · [Before (L29030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29030)

```diff
-           var kt = Bt(31);
+           var aZ = QZ(34);
```

#### 1829. `bundles/bloxd.io/main.js` (Changed code · before: `L29043` → after: `L28556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28556) · [Before (L29043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29043)

```diff
-                 gt - Lt >= 1e3 && (Lt = gt, Yt = 0), (Yt < 2 || 32 * (Nt === Bt.length && (rt(Bt), Nt = 0), Bt[Nt++] / 2 ** 32) * (Yt / 2) ** 2 < 1) && ((0, kt.r)() && (St = "2 "), Yt += tt() - gt)
+                 pZ - yZ >= 1e3 && (yZ = pZ, rZ = 0), (rZ < 2 || 32 * (GZ === QZ.length && (fZ(QZ), GZ = 0), QZ[GZ++] / 2 ** 32) * (rZ / 2) ** 2 < 1) && ((0, aZ.t)() && (sZ = "2 "), rZ += ZZ() - pZ)
```

#### 1830. `bundles/bloxd.io/main.js` (Changed code · before: `L29048` → after: `L28561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28561) · [Before (L29048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29048)

```diff
-         }, , , , , (tt, rt, Bt) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 1831. `bundles/bloxd.io/main.js` (Changed code · before: `L29052-L29055` → after: `L28565-L28568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28565-L28568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28565-L28568) · [Before (L29052-L29055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29052-L29055)

```diff
-           var kt = Bt(112),
-             St = Bt(1427),
-             Nt = Bt(1434),
-             gt = Bt(1436);
+           var aZ = QZ(116),
+             sZ = QZ(1482),
+             GZ = QZ(1488),
+             pZ = QZ(1493);
```

#### 1832. `bundles/bloxd.io/main.js` (Changed code · before: `L29077` → after: `L28590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28590) · [Before (L29077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29077)

```diff
-                   of tt.reverse()) Bt.insertBefore(rt, null !== kt && kt.parentNode === Bt ? kt : null);
+                   of ZZ.reverse()) QZ.insertBefore(fZ, null !== aZ && aZ.parentNode === QZ ? aZ : null);
```

#### 1833. `bundles/bloxd.io/main.js` (Changed code · before: `L29088` → after: `L28601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28601) · [Before (L29088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29088)

```diff
-             const Bt = null !== (tt = (new Error).stack) && void 0 !== tt ? tt : "";
+             const QZ = null !== (ZZ = (new Error).stack) && void 0 !== ZZ ? ZZ : "";
```

#### 1834. `bundles/bloxd.io/main.js` (Changed code · before: `L29164` → after: `L28677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28677) · [Before (L29164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29164)

```diff
-                   }), 0)))), Wt.call(this, tt, null !== (St = Nt) && void 0 !== St ? St : rt, Bt)
+                   }), 0)))), qZ.call(this, ZZ, null !== (sZ = GZ) && void 0 !== sZ ? sZ : fZ, QZ)
```

#### 1835. `bundles/bloxd.io/main.js` (Changed code · before: `L29169` → after: `L28682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28682) · [Before (L29169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29169)

```diff
-                   }(tt, rt)) && void 0 !== kt ? kt : rt, Bt)
+                   }(ZZ, fZ)) && void 0 !== aZ ? aZ : fZ, QZ)
```

#### 1836. `bundles/bloxd.io/main.js` (Changed code · before: `L29240` → after: `L28753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28753) · [Before (L29240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29240)

```diff
-                 window.onRecaptchaLoaded = tt, (0, St.d)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${nt}`, {}, !1).catch((tt => {
+                 window.onRecaptchaLoaded = ZZ, (0, sZ.b)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${CZ}`, {}, !1).catch((ZZ => {
```

#### 1837. `bundles/bloxd.io/main.js` (Changed code · before: `L29253` → after: `L28766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28766) · [Before (L29253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29253)

```diff
-                 St(new Error(`Recaptcha didn't ${Bt} within ${rt} ms`))
+                 sZ(new Error(`Recaptcha didn't ${QZ} within ${fZ} ms`))
```

#### 1838. `bundles/bloxd.io/main.js` (Changed code · before: `L29268-L29270` → after: `L28781-L28783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28781-L28783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28781-L28783) · [Before (L29268-L29270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29268-L29270)

```diff
-                     const kt = null !== tt && tt > 0 ? tt : rt ? 16e3 : null;
-                     return null === kt ? Bt : Math.max(Bt, Math.ceil(37e7 / (.25 * kt)))
-                   }((0, Nt.e)(), (0, gt.c)(), 15e3), "load"), await Ut.whenReady(1e4), await Wt(window.grecaptcha.execute(nt, {
+                     const aZ = null !== ZZ && ZZ > 0 ? ZZ : fZ ? 16e3 : null;
+                     return null === aZ ? QZ : Math.max(QZ, Math.ceil(37e7 / (.25 * aZ)))
+                   }((0, GZ.c)(), (0, pZ.d)(), 15e3), "load"), await KZ.whenReady(1e4), await qZ(window.grecaptcha.execute(CZ, {
```

#### 1839. `bundles/bloxd.io/main.js` (Changed code · before: `L29281` → after: `L28794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28794) · [Before (L29281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29281)

```diff
-             Kt = kt.featureFlags.useRecaptcha ? ft : {
+             hZ = aZ.featureFlags.useRecaptcha ? zZ : {
```

#### 1840. `bundles/bloxd.io/main.js` (Changed code · before: `L29286` → after: `L28799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28799) · [Before (L29286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29286)

```diff
-         }, , , , , , , (tt, rt, Bt) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 1841. `bundles/bloxd.io/main.js` (Changed code · before: `L29288` → after: `L28801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28801) · [Before (L29288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29288)

```diff
-             d: () => Nt
+             b: () => GZ
```

#### 1842. `bundles/bloxd.io/main.js` (Changed code · before: `L29290-L29291` → after: `L28803-L28804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28803-L28804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28803-L28804) · [Before (L29290-L29291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29290-L29291)

```diff
-           var kt = Bt(19),
-             St = Bt(13);
+           var aZ = QZ(23),
+             sZ = QZ(20);
```

#### 1843. `bundles/bloxd.io/main.js` (Changed code · before: `L29300` → after: `L28813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28813) · [Before (L29300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29300)

```diff
-                   gt(new Error(`Failed to load script ${tt}`, {
+                   pZ(new Error(`Failed to load script ${ZZ}`, {
```

#### 1844. `bundles/bloxd.io/main.js` (Changed code · before: `L29307` → after: `L28820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28820) · [Before (L29307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29307)

```diff
-               !Bt || St.e.get("requiredLibrariesLoaded") ? Lt() : kt.g.subscribe("requiredLibrariesLoaded", (() => {
+               !QZ || sZ.e.get("requiredLibrariesLoaded") ? yZ() : aZ.l.subscribe("requiredLibrariesLoaded", (() => {
```

#### 1845. `bundles/bloxd.io/main.js` (Changed code · before: `L29312` → after: `L28825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28825) · [Before (L29312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29312)

```diff
-         }, , , , , , , (tt, rt, Bt) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 1846. `bundles/bloxd.io/main.js` (Changed code · before: `L29314-L29315` → after: `L28827-L28828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28827-L28828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28827-L28828) · [Before (L29314-L29315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29314-L29315)

```diff
-             e: () => St,
-             i: () => Nt
+             c: () => sZ,
+             e: () => GZ
```

#### 1847. `bundles/bloxd.io/main.js` (Changed code · before: `L29317` → after: `L28830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28830) · [Before (L29317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29317)

```diff
-           var kt = Bt(1436);
+           var aZ = QZ(1493);
```

#### 1848. `bundles/bloxd.io/main.js` (Changed code · before: `L29321` → after: `L28834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28834) · [Before (L29321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29321)

```diff
-               return (0, kt.h)(performance.getEntriesByType("resource"))
+               return (0, aZ.l)(performance.getEntriesByType("resource"))
```

#### 1849. `bundles/bloxd.io/main.js` (Changed code · before: `L29328` → after: `L28841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28841) · [Before (L29328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29328)

```diff
-             return (0, kt.e)(St(), navigator.connection)
+             return (0, aZ.g)(sZ(), navigator.connection)
```

#### 1850. `bundles/bloxd.io/main.js` (Changed code · before: `L29330` → after: `L28843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28843) · [Before (L29330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29330)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , , , (ZZ, fZ, QZ) => {
```

#### 1851. `bundles/bloxd.io/main.js` (Changed code · before: `L29332-L29334` → after: `L28845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28845) · [Before (L29332-L29334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29332-L29334)

```diff
-             c: () => Mt,
-             e: () => xt,
-             f: () => Lt,
+             d: () => vZ,
```

#### 1852. `bundles/bloxd.io/main.js` (Changed code · before: `L29337-L29338` → after: `L28848-L28851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28848-L28851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28848-L28851) · [Before (L29337-L29338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29337-L29338)

```diff
-             i: () => gt,
-             m: () => Nt
+             j: () => CZ,
+             l: () => gZ,
+             n: () => pZ,
+             q: () => GZ
```

#### 1853. `bundles/bloxd.io/main.js` (Changed code · before: `L29399` → after: `L28912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28912) · [Before (L29399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29399)

```diff
-         }, , , , , , , , (tt, rt, Bt) => {
+         }, , , , , , , , , (ZZ, fZ, QZ) => {
```

#### 1854. `bundles/bloxd.io/main.js` (Changed code · before: `L29401-L29405` → after: `L28914-L28919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28914-L28919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28914-L28919) · [Before (L29401-L29405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29401-L29405)

```diff
-             b: () => nt,
-             f: () => Yt,
-             i: () => Lt,
-             j: () => Zt,
-             n: () => Kt,
+             d: () => CZ,
+             g: () => rZ,
+             k: () => yZ,
+             m: () => oZ,
+             o: () => hZ,
+             p: () => uZ,
```

#### 1855. `bundles/bloxd.io/main.js` (Changed code · before: `L29407-L29408` → after: `L28921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28921) · [Before (L29407-L29408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29407-L29408)

```diff
-             s: () => xt,
-             w: () => ft
+             v: () => zZ
```

#### 1856. `bundles/bloxd.io/main.js` (Changed code · before: `L29410-L29412` → after: `L28923-L28925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28923-L28925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28923-L28925) · [Before (L29410-L29412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29410-L29412)

```diff
-           var kt = Bt(1156),
-             St = Bt(31),
-             Nt = Bt(112);
+           var aZ = QZ(1203),
+             sZ = QZ(34),
+             GZ = QZ(116);
```

#### 1857. `bundles/bloxd.io/main.js` (Changed code · before: `L29425` → after: `L28938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28938) · [Before (L29425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29425)

```diff
-             return `_${btoa(tt)}`
+             return `_${btoa(ZZ)}`
```

#### 1858. `bundles/bloxd.io/main.js` (Changed code · before: `L29429` → after: `L28942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28942) · [Before (L29429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29429)

```diff
-             return `${Dt}${btoa(tt)}${dt(rt)}`
+             return `${NZ}${btoa(ZZ)}${gZ(fZ)}`
```

#### 1859. `bundles/bloxd.io/main.js` (Changed code · before: `L29434` → after: `L28947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28947) · [Before (L29434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29434)

```diff
-             const rt = dt(kt.c.ANONYMOUS);
+             const fZ = gZ(aZ.e.ANONYMOUS);
```

#### 1860. `bundles/bloxd.io/main.js` (Changed code · before: `L29441` → after: `L28954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28954) · [Before (L29441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29441)

```diff
-             St.i.setItem(Ut, (Date.now() + Mt).toString())
+             sZ.j.setItem(KZ, (Date.now() + vZ).toString())
```

#### 1861. `bundles/bloxd.io/main.js` (Changed code · before: `L29447` → after: `L28960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28960) · [Before (L29447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29447)

```diff
-               rt = Number(St.i.getItem(Wt));
+               fZ = Number(sZ.j.getItem(qZ));
```

#### 1862. `bundles/bloxd.io/main.js` (Changed code · before: `L29452` → after: `L28965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28965) · [Before (L29452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29452)

```diff
-             St.i.setItem(Wt, Date.now().toString())
+             sZ.j.setItem(qZ, Date.now().toString())
```

#### 1863. `bundles/bloxd.io/main.js` (Changed code · before: `L29457` → after: `L28970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28970) · [Before (L29457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29457)

```diff
-             const tt = St.i.getItem(Ut);
+             const ZZ = sZ.j.getItem(KZ);
```

#### 1864. `bundles/bloxd.io/main.js` (Changed code · before: `L29464` → after: `L28977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28977) · [Before (L29464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29464)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 1865. `bundles/bloxd.io/main.js` (Changed code · before: `L29467-L29469` → after: `L28980-L28982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28980-L28982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28980-L28982) · [Before (L29467-L29469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29467-L29469)

```diff
-             d: () => Tt,
-             k: () => Ht,
-             h: () => bt
+             c: () => PZ,
+             i: () => RZ,
+             f: () => eZ
```

#### 1866. `bundles/bloxd.io/main.js` (Changed code · before: `L29471-L29477` → after: `L28984-L28989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28984-L28989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28984-L28989) · [Before (L29471-L29477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29471-L29477)

```diff
-           var kt = Bt(69),
-             St = Bt(112),
-             Nt = Bt(1452),
-             gt = Bt(1730),
-             Lt = Bt(1739),
-             Yt = Bt(1722),
-             Dt = Bt(1533),
+           var aZ = QZ(74),
+             sZ = QZ(116),
+             GZ = QZ(1509),
+             pZ = QZ(1732),
+             yZ = QZ(1736),
+             rZ = QZ(1717),
```

#### 1867. `bundles/bloxd.io/main.js` (Changed code · before: `L29479-L29490` → after: `L28991-L29003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28991-L29003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L28991-L29003) · [Before (L29479-L29490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29479-L29490)

```diff
-             xt = Bt(1582),
-             nt = Bt(1427),
-             Ut = Bt(1595),
-             Mt = Bt(1682),
-             it = Bt(1686),
-             Wt = Bt(1689),
-             ft = Bt(1444),
-             Kt = Bt(1695),
-             Zt = Bt(1704),
-             Xt = Bt(1718),
-             Qt = Bt(1679),
-             wt = Bt(1727);
+             gZ = QZ(1599),
+             IZ = QZ(1608),
+             CZ = QZ(1482),
+             KZ = QZ(1621),
+             vZ = QZ(1685),
+             uZ = QZ(1688),
+             qZ = QZ(1690),
+             zZ = QZ(1502),
+             hZ = QZ(1693),
+             oZ = QZ(1698),
+             nZ = QZ(1708),
+             JZ = QZ(1683),
+             cZ = QZ(1725);
```

#### 1868. `bundles/bloxd.io/main.js` (Changed code · before: `L29507` → after: `L29020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29020) · [Before (L29507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29507)

```diff
-                 const St = null !== (rt = null === (Bt = tt.attribution) || void 0 === Bt || null === (kt = Bt[0]) || void 0 === kt ? void 0 : kt.containerSrc) && void 0 !== rt ? rt : "";
+                 const sZ = null !== (fZ = null === (QZ = ZZ.attribution) || void 0 === QZ || null === (aZ = QZ[0]) || void 0 === aZ ? void 0 : aZ.containerSrc) && void 0 !== fZ ? fZ : "";
```

#### 1869. `bundles/bloxd.io/main.js` (Changed code · before: `L29525` → after: `L29038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29038) · [Before (L29525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29525)

```diff
-               return (0, Qt.b)(tt, rt)
+               return (0, JZ.d)(ZZ, fZ)
```

#### 1870. `bundles/bloxd.io/main.js` (Changed code · before: `L29530` → after: `L29043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29043) · [Before (L29530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29530)

```diff
-           var ct = Bt(1338);
+           var LZ = QZ(1395);
```

#### 1871. `bundles/bloxd.io/main.js` (Changed code · before: `L29547` → after: `L29060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29060) · [Before (L29547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29547)

```diff
-           const yt = new gt.c;
+           const XZ = new pZ.d;
```

#### 1872. `bundles/bloxd.io/main.js` (Changed code · before: `L29595` → after: `L29108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29108) · [Before (L29595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29595)

```diff
-             return (0, Zt.o)(Lt.mb).then((kt => {
+             return (0, oZ.q)(yZ.sb).then((aZ => {
```

#### 1873. `bundles/bloxd.io/main.js` (Changed code · before: `L29604` → after: `L29117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29117) · [Before (L29604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29604)

```diff
-             }), Ut.sK), () => {
+             }), KZ.fW), () => {
```

#### 1874. `bundles/bloxd.io/main.js` (Changed code · before: `L29626` → after: `L29139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29139) · [Before (L29626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29626)

```diff
-                       return await (0, nt.d)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void tt()
+                       return await (0, CZ.b)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void ZZ()
```

#### 1875. `bundles/bloxd.io/main.js` (Changed code · before: `L29636` → after: `L29149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29149) · [Before (L29636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29636)

```diff
-                     console.error(tt), (0, Ut.sK)(tt), Bt && kt && (0, ft.r)(), St(tt)
+                     console.error(ZZ), (0, KZ.fW)(ZZ), QZ && aZ && (0, zZ.p)(), sZ(ZZ)
```

#### 1876. `bundles/bloxd.io/main.js` (Changed code · before: `L29643` → after: `L29156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29156) · [Before (L29643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29643)

```diff
-                     console.error(rt), (0, Ut.sK)(rt), (0, Mt.q)(tt), Nt(rt)
+                     console.error(fZ), (0, KZ.fW)(fZ), (0, vZ.j)(ZZ), GZ(fZ)
```

#### 1877. `bundles/bloxd.io/main.js` (Changed code · before: `L29653` → after: `L29166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29166) · [Before (L29653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29653)

```diff
-                 whenTurnstileLoaded: () => rt ? St : (kt = !0, Nt),
+                 whenTurnstileLoaded: () => fZ ? sZ : (aZ = !0, GZ),
```

#### 1878. `bundles/bloxd.io/main.js` (Changed code · before: `L29656` → after: `L29169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29169) · [Before (L29656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29656)

```diff
-                   const gt = new mt(St, Nt, tt, rt, null !== kt && void 0 !== kt ? kt : null);
+                   const pZ = new MZ(sZ, GZ, ZZ, fZ, null !== aZ && void 0 !== aZ ? aZ : null);
```

#### 1879. `bundles/bloxd.io/main.js` (Changed code · before: `L29676` → after: `L29189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29189) · [Before (L29676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29676)

```diff
-             Ft ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === Gt ? rt = "silent" : "shown" !== Gt ? tt ? rt = Ct ? "shown" : "silent" : "hidden" === Gt && (0, Wt.d)() && (rt = "silent") : !tt && At && (rt = "silent") : rt = "hidden", rt !== Gt && … [truncated]
+             dZ ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === xZ ? fZ = "silent" : "shown" !== xZ ? ZZ ? fZ = iZ ? "shown" : "silent" : "hidden" === xZ && (0, qZ.h)() && (fZ = "silent") : !ZZ && VZ && (fZ = "silent") : fZ = "hidden", fZ !== xZ && … [truncated]
```

#### 1880. `bundles/bloxd.io/main.js` (Changed code · before: `L29688` → after: `L29201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29201) · [Before (L29688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29688)

```diff
-                   }(tt, (0, Wt.d)());
+                   }(ZZ, (0, qZ.h)());
```

#### 1881. `bundles/bloxd.io/main.js` (Changed code · before: `L29690` → after: `L29203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29203) · [Before (L29690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29690)

```diff
-                   "silent" === tt ? rt.setAttribute("inert", "") : rt.removeAttribute("inert"), "shown" === tt && (0, Mt.i)()
+                   "silent" === ZZ ? fZ.setAttribute("inert", "") : fZ.removeAttribute("inert"), "shown" === ZZ && (0, vZ.g)()
```

#### 1882. `bundles/bloxd.io/main.js` (Changed code · before: `L29692` → after: `L29205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29205) · [Before (L29692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29692)

```diff
-                 "shown" === tt ? (0, xt.A)(bt) : (0, xt.z)(bt)
+                 "shown" === ZZ ? (0, IZ.u)(eZ) : (0, IZ.r)(eZ)
```

#### 1883. `bundles/bloxd.io/main.js` (Changed code · before: `L29696` → after: `L29209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29209) · [Before (L29696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29696)

```diff
-                 tt && (tt.style.visibility = "silent" === Gt && (0, Wt.d)() && !Ct ? "visible" : "")
+                 ZZ && (ZZ.style.visibility = "silent" === xZ && (0, qZ.h)() && !iZ ? "visible" : "")
```

#### 1884. `bundles/bloxd.io/main.js` (Changed code · before: `L29715` → after: `L29228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29228) · [Before (L29715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29715)

```diff
-               } = (0, Nt.B)(), rt = async () => {
+               } = (0, GZ.J)(), fZ = async () => {
```

#### 1885. `bundles/bloxd.io/main.js` (Changed code · before: `L29723` → after: `L29236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29236) · [Before (L29723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29723)

```diff
-                   sitekey: null !== (tt = null === (rt = (0, Xt.c)()) || void 0 === rt ? void 0 : rt.siteKey) && void 0 !== tt ? tt : Yt.g,
+                   sitekey: null !== (ZZ = null === (fZ = (0, nZ.c)()) || void 0 === fZ ? void 0 : fZ.siteKey) && void 0 !== ZZ ? ZZ : rZ.f,
```

#### 1886. `bundles/bloxd.io/main.js` (Changed code · before: `L29729` → after: `L29242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29242) · [Before (L29729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29729)

```diff
-                   ...(0, Wt.d)() ? {
+                   ...(0, qZ.h)() ? {
```

#### 1887. `bundles/bloxd.io/main.js` (Changed code · before: `L29736` → after: `L29249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29249) · [Before (L29736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29736)

```diff
-                     (0, Mt.e)(), kt === tr && (Ct = !0, Rt())
+                     (0, vZ.d)(), aZ === BZ && (iZ = !0, wZ())
```

#### 1888. `bundles/bloxd.io/main.js` (Changed code · before: `L29739` → after: `L29252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29252) · [Before (L29739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29739)

```diff
-                     (0, Mt.t)(tt), Bt.reject(new Kt.f(String(tt), Math.round(performance.now() - St)))
+                     (0, vZ.n)(ZZ), QZ.reject(new hZ.h(String(ZZ), Math.round(performance.now() - sZ)))
```

#### 1889. `bundles/bloxd.io/main.js` (Changed code · before: `L29742` → after: `L29255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29255) · [Before (L29742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29742)

```diff
-                 (0, Wt.b)();
+                 (0, qZ.d)();
```

#### 1890. `bundles/bloxd.io/main.js` (Changed code · before: `L29755` → after: `L29268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29268) · [Before (L29755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29755)

```diff
-                     St = wt.b ? Pt("long-animation-frame", Bt) : null,
+                     sZ = cZ.d ? SZ("long-animation-frame", QZ) : null,
```

#### 1891. `bundles/bloxd.io/main.js` (Changed code · before: `L29763` → after: `L29276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29276) · [Before (L29763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29763)

```diff
-                       null === St || void 0 === St || St.takeRecords().forEach(Bt), null === St || void 0 === St || St.disconnect(), null === Nt || void 0 === Nt || Nt.takeRecords().forEach(kt), null === Nt || void 0 === Nt || Nt.disconnect(), (0, Mt.w)({
+                       null === sZ || void 0 === sZ || sZ.takeRecords().forEach(QZ), null === sZ || void 0 === sZ || sZ.disconnect(), null === GZ || void 0 === GZ || GZ.takeRecords().forEach(aZ), null === GZ || void 0 === GZ || GZ.disconnect(), (0, vZ.q)({
```

#### 1892. `bundles/bloxd.io/main.js` (Changed code · before: `L29768` → after: `L29281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29281) · [Before (L29768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29768)

```diff
-                         frames: null !== (Yt = null === (xt = rt) || void 0 === xt ? void 0 : xt.read()) && void 0 !== Yt ? Yt : null
+                         frames: null !== (rZ = null === (IZ = fZ) || void 0 === IZ ? void 0 : IZ.read()) && void 0 !== rZ ? rZ : null
```

#### 1893. `bundles/bloxd.io/main.js` (Changed code · before: `L29775` → after: `L29288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29288) · [Before (L29775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29775)

```diff
-                   St = performance.now(), Et = window.turnstile.render(`#${It}`, Nt), (0, Mt.y)(Bt.trigger), null !== Bt.deadlineMs && (Lt = setTimeout((() => {
+                   sZ = performance.now(), jZ = window.turnstile.render(`#${lZ}`, GZ), (0, vZ.t)(QZ.trigger), null !== QZ.deadlineMs && (yZ = setTimeout((() => {
```

#### 1894. `bundles/bloxd.io/main.js` (Changed code · before: `L29779` → after: `L29292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29292) · [Before (L29779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29779)

```diff
-                   (0, Ut.sK)(Dt), Bt.reject(Dt instanceof Error ? Dt : new Error(String(Dt)))
+                   (0, KZ.fW)(NZ), QZ.reject(NZ instanceof Error ? NZ : new Error(String(NZ)))
```

#### 1895. `bundles/bloxd.io/main.js` (Changed code · before: `L29798` → after: `L29311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29311) · [Before (L29798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29798)

```diff
-                 children: (0, ct.jsxs)(Dt.b, {
+                 children: (0, LZ.jsxs)(NZ.c, {
```

#### 1896. `bundles/bloxd.io/main.js` (Changed code · before: `L29802` → after: `L29315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29315) · [Before (L29802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29802)

```diff
-                   children: [(0, ct.jsx)(dt.e, {
+                   children: [(0, LZ.jsx)(gZ.d, {
```

#### 1897. `bundles/bloxd.io/main.js` (Changed code · before: `L29814` → after: `L29327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29327) · [Before (L29814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29814)

```diff
-         }, , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 1898. `bundles/bloxd.io/main.js` (Changed code · before: `L29821-L29823` → after: `L29332-L29333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29332-L29333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29332-L29333) · [Before (L29821-L29823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29821-L29823)

```diff
-             m: () => Xt,
-             n: () => Mt.i,
-             y: () => Wt,
+             n: () => uZ,
+             o: () => zZ,
```

#### 1899. `bundles/bloxd.io/main.js` (Changed code · before: `L29825-L29827` → after: `L29335-L29340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29335-L29340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29335-L29340) · [Before (L29825-L29827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29825-L29827)

```diff
-             u: () => Ot,
-             w: () => Kt,
-             B: () => ut
+             v: () => vZ.k,
+             G: () => qZ,
+             z: () => WZ,
+             A: () => AZ,
+             C: () => hZ,
+             J: () => UZ
```

#### 1900. `bundles/bloxd.io/main.js` (Changed code · before: `L29829-L29832` → after: `L29342-L29345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29342-L29345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29342-L29345) · [Before (L29829-L29832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29829-L29832)

```diff
-           var kt = Bt(69),
-             St = Bt(91);
-           const Nt = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
-           var gt = Bt(1458);
+           var aZ = QZ(74),
+             sZ = QZ(92);
+           const GZ = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
+           var pZ = QZ(1512);
```

#### 1901. `bundles/bloxd.io/main.js` (Changed code · before: `L29835-L29840` → after: `L29348-L29353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29348-L29353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29348-L29353) · [Before (L29835-L29840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29835-L29840)

```diff
-           var Dt = Bt(1465),
-             dt = Bt(1503),
-             xt = Bt(467),
-             nt = Bt(471),
-             Ut = Bt(155),
-             Mt = Bt(1518);
+           var NZ = QZ(1514),
+             gZ = QZ(1559),
+             IZ = QZ(472),
+             CZ = QZ(481),
+             KZ = QZ(167),
+             vZ = QZ(1571);
```

#### 1902. `bundles/bloxd.io/main.js` (Changed code · before: `L29844` → after: `L29357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29357) · [Before (L29844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29844)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/ar.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/ar.json`
```

#### 1903. `bundles/bloxd.io/main.js` (Changed code · before: `L29848` → after: `L29361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29361) · [Before (L29848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29848)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/de.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/de.json`
```

#### 1904. `bundles/bloxd.io/main.js` (Changed code · before: `L29859` → after: `L29372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29372) · [Before (L29859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29859)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/es.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/es.json`
```

#### 1905. `bundles/bloxd.io/main.js` (Changed code · before: `L29863` → after: `L29376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29376) · [Before (L29863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29863)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/fr.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/fr.json`
```

#### 1906. `bundles/bloxd.io/main.js` (Changed code · before: `L29867` → after: `L29380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29380) · [Before (L29867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29867)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/hi.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/hi.json`
```

#### 1907. `bundles/bloxd.io/main.js` (Changed code · before: `L29871` → after: `L29384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29384) · [Before (L29871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29871)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/id.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/id.json`
```

#### 1908. `bundles/bloxd.io/main.js` (Changed code · before: `L29875` → after: `L29388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29388) · [Before (L29875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29875)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/it.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/it.json`
```

#### 1909. `bundles/bloxd.io/main.js` (Changed code · before: `L29879` → after: `L29392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29392) · [Before (L29879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29879)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/ja.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/ja.json`
```

#### 1910. `bundles/bloxd.io/main.js` (Changed code · before: `L29883` → after: `L29396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29396) · [Before (L29883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29883)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/nl.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/nl.json`
```

#### 1911. `bundles/bloxd.io/main.js` (Changed code · before: `L29887` → after: `L29400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29400) · [Before (L29887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29887)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/pt.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/pt.json`
```

#### 1912. `bundles/bloxd.io/main.js` (Changed code · before: `L29891` → after: `L29404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29404) · [Before (L29891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29891)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/pt-br.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/pt-br.json`
```

#### 1913. `bundles/bloxd.io/main.js` (Changed code · before: `L29895` → after: `L29408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29408) · [Before (L29895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29895)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/ru.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/ru.json`
```

#### 1914. `bundles/bloxd.io/main.js` (Changed code · before: `L29899` → after: `L29412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29412) · [Before (L29899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29899)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/ta.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/ta.json`
```

#### 1915. `bundles/bloxd.io/main.js` (Changed code · before: `L29903` → after: `L29416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29416) · [Before (L29903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29903)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/tr.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/tr.json`
```

#### 1916. `bundles/bloxd.io/main.js` (Changed code · before: `L29907` → after: `L29420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29420) · [Before (L29907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29907)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/vi.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/vi.json`
```

#### 1917. `bundles/bloxd.io/main.js` (Changed code · before: `L29911` → after: `L29424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29424) · [Before (L29911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29911)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
```

#### 1918. `bundles/bloxd.io/main.js` (Changed code · before: `L29915` → after: `L29428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29428) · [Before (L29915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29915)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
```

#### 1919. `bundles/bloxd.io/main.js` (Changed code · before: `L29919` → after: `L29432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29432) · [Before (L29919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29919)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/pl.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/pl.json`
```

#### 1920. `bundles/bloxd.io/main.js` (Changed code · before: `L29923` → after: `L29436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29436) · [Before (L29923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29923)

```diff
-               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/uk.json`
+               translationsUrl: `${NZ.clientSideServerUrls.staticUrl}/translations/uk.json`
```

#### 1921. `bundles/bloxd.io/main.js` (Changed code · before: `L29946` → after: `L29459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29459) · [Before (L29946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29946)

```diff
-             return Zt(tt, rt) ? tt : dt.c.ENGLISH
+             return oZ(ZZ, fZ) ? ZZ : gZ.c.ENGLISH
```

#### 1922. `bundles/bloxd.io/main.js` (Changed code · before: `L29952` → after: `L29465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29465) · [Before (L29952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29952)

```diff
-               Nt = `${St} ${JSON.stringify(kt)}`;
+               GZ = `${sZ} ${JSON.stringify(aZ)}`;
```

#### 1923. `bundles/bloxd.io/main.js` (Changed code · before: `L29974-L29975` → after: `L29487-L29488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29487-L29488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29487-L29488) · [Before (L29974-L29975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L29974-L29975)

```diff
-             const Bt = tt.map((tt => "string" === typeof tt ? tt : `[[${tt.icon}]]`)).join("");
-             return rt ? Bt : (0, nt.Rb)(Bt)
+             const QZ = ZZ.map((ZZ => "string" === typeof ZZ ? ZZ : `[[${ZZ.icon}]]`)).join("");
+             return fZ ? QZ : (0, CZ.Ob)(QZ)
```

#### 1924. `bundles/bloxd.io/main.js` (Changed code · before: `L30010` → after: `L29523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29523) · [Before (L30010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30010)

```diff
-             if (!gt) return console.error(`Missing translation key: ${rt}`), [rt];
+             if (!pZ) return console.error(`Missing translation key: ${fZ}`), [fZ];
```

#### 1925. `bundles/bloxd.io/main.js` (Changed code · before: `L30014-L30015` → after: `L29527-L29528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29527-L29528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29527-L29528) · [Before (L30014-L30015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30014-L30015)

```diff
-               xt = Bt => (0, Ut.U)(Xt(tt, rt), Number(Bt));
-             return (0, nt.Lc)(Nt).map((tt => "string" === typeof tt ? (tt => {
+               IZ = QZ => (0, KZ.cb)(nZ(ZZ, fZ), Number(QZ));
+             return (0, CZ.Bc)(GZ).map((ZZ => "string" === typeof ZZ ? (ZZ => {
```

#### 1926. `bundles/bloxd.io/main.js` (Changed code · before: `L30020` → after: `L29533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29533) · [Before (L30020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30020)

```diff
-                   gt = String(null !== (Nt = null === Bt || void 0 === Bt ? void 0 : Bt[tt]) && void 0 !== Nt ? Nt : ""),
+                   pZ = String(null !== (GZ = null === QZ || void 0 === QZ ? void 0 : QZ[ZZ]) && void 0 !== GZ ? GZ : ""),
```

#### 1927. `bundles/bloxd.io/main.js` (Changed code · before: `L30022` → after: `L29535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29535) · [Before (L30022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30022)

```diff
-                 let dt, nt = null === Lt ? gt : xt(Lt[1]);
+                 let gZ, CZ = null === yZ ? pZ : IZ(yZ[1]);
```

#### 1928. `bundles/bloxd.io/main.js` (Changed code · before: `L30028` → after: `L29541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29541) · [Before (L30028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30028)

```diff
-                   nt = nt.replace(`$t(${tt})`, rt)
+                   CZ = CZ.replace(`$t(${ZZ})`, fZ)
```

#### 1929. `bundles/bloxd.io/main.js` (Changed code · before: `L30030` → after: `L29543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29543) · [Before (L30030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30030)

```diff
-                 kt = kt.replace(`{{${tt}}}`, (() => nt))
+                 aZ = aZ.replace(`{{${ZZ}}}`, (() => CZ))
```

#### 1930. `bundles/bloxd.io/main.js` (Changed code · before: `L30038` → after: `L29551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29551) · [Before (L30038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30038)

```diff
-             return (0, xt.D)(tt.translations) && (0, xt.D)(tt.translationFetchInFlightPromise) ? (tt.translationFetchInFlightPromise = fetch(tt.translationsUrl).then((async rt => rt.ok ? rt.json() : (console.error(`Error fetching translations from ${tt.translationsUrl}`), {}))).c … [truncated]
+             return (0, IZ.I)(ZZ.translations) && (0, IZ.I)(ZZ.translationFetchInFlightPromise) ? (ZZ.translationFetchInFlightPromise = fetch(ZZ.translationsUrl).then((async fZ => fZ.ok ? fZ.json() : (console.error(`Error fetching translations from ${ZZ.translationsUrl}`), {}))).c … [truncated]
```

#### 1931. `bundles/bloxd.io/main.js` (Changed code · before: `L30040` → after: `L29553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29553) · [Before (L30040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30040)

```diff
-             })), tt.translationFetchInFlightPromise) : null !== (rt = tt.translationFetchInFlightPromise) && void 0 !== rt ? rt : Promise.resolve()
+             })), ZZ.translationFetchInFlightPromise) : null !== (fZ = ZZ.translationFetchInFlightPromise) && void 0 !== fZ ? fZ : Promise.resolve()
```

#### 1932. `bundles/bloxd.io/main.js` (Changed code · before: `L30055-L30056` → after: `L29568-L29569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29568-L29569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29568-L29569) · [Before (L30055-L30056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30055-L30056)

```diff
-             const tt = dt.d.get().getCurrentLanguageCode();
-             return Ft(it[tt].translations ? tt : dt.c.ENGLISH)
+             const ZZ = gZ.f.get().getCurrentLanguageCode();
+             return dZ(uZ[ZZ].translations ? ZZ : gZ.c.ENGLISH)
```

#### 1933. `bundles/bloxd.io/main.js` (Changed code · before: `L30070` → after: `L29583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29583) · [Before (L30070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30070)

```diff
-               dt.d.get().getCurrentLanguageCode() === tt && Vt(tt)
+               gZ.f.get().getCurrentLanguageCode() === ZZ && HZ(ZZ)
```

#### 1934. `bundles/bloxd.io/main.js` (Changed code · before: `L30076` → after: `L29589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29589) · [Before (L30076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30076)

```diff
-             (0, kt.useEffect)((() => (null === pt && (pt = Ct().code, (0, dt.g)(Tt), Tt(dt.d.get().getCurrentLanguageCode())), st.add(rt), rt(Ct()), () => {
+             (0, aZ.useEffect)((() => (null === EZ && (EZ = iZ().code, (0, gZ.h)(PZ), PZ(gZ.f.get().getCurrentLanguageCode())), tZ.add(fZ), fZ(iZ()), () => {
```

#### 1935. `bundles/bloxd.io/main.js` (Changed code · before: `L30085-L30087` → after: `L29598-L29600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29598-L29600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29598-L29600) · [Before (L30085-L30087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30085-L30087)

```diff
-         }, , , , , , tt => {
-           tt.exports = JSON.parse('{"inGameLogin":{"linked":"Logged in with {{authProvider}}","linkFailed":"Couldn\'t log in with {{authProvider}}. Try again.","portalLinkedElsewhere":"This {{authProvider}} account has its own Bloxd account. Leave this game to use it."},"saveProm … [truncated]
-         }, , , , , , , (tt, rt, Bt) => {
+         }, , , ZZ => {
+           ZZ.exports = JSON.parse('{"inGameLogin":{"linked":"Logged in with {{authProvider}}","linkFailed":"Couldn\'t log in with {{authProvider}}. Try again.","portalLinkedElsewhere":"This {{authProvider}} account has its own Bloxd account. Leave this game to use it."},"saveProm … [truncated]
+         }, , (ZZ, fZ, QZ) => {
```

#### 1936. `bundles/bloxd.io/main.js` (Changed code · before: `L30091-L30100` → after: `L29604-L29613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29604-L29613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29604-L29613) · [Before (L30091-L30100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30091-L30100)

```diff
-           var kt = Bt(1501),
-             St = Bt(141),
-             Nt = Bt(1479),
-             gt = Bt(899),
-             Lt = Bt(1491),
-             Yt = Bt(855),
-             Dt = Bt(1470),
-             dt = Bt(778),
-             xt = Bt(31),
-             nt = Bt(1487);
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
```

#### 1937. `bundles/bloxd.io/main.js` (Changed code · before: `L30107` → after: `L29620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29620) · [Before (L30107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30107)

```diff
-               "number" === typeof kt && Number.isInteger(kt) && kt >= 1 && kt <= tt ? this.index = kt : (null !== kt && console.warn(`Stored static server ${String(kt)} is not one of 1-${tt}; picking again`), this.index = 1 + Math.floor(Bt() * tt), rt.setItem(Ut, this.index))
+               "number" === typeof aZ && Number.isInteger(aZ) && aZ >= 1 && aZ <= ZZ ? this.index = aZ : (null !== aZ && console.warn(`Stored static server ${String(aZ)} is not one of 1-${ZZ}; picking again`), this.index = 1 + Math.floor(QZ() * ZZ), fZ.setItem(KZ, this.index))
```

#### 1938. `bundles/bloxd.io/main.js` (Changed code · before: `L30118` → after: `L29631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29631) · [Before (L30118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30118)

```diff
-               null !== kt ? console.warn(`Static server ${this.index} failed its check twice (${kt}); static server ${Bt} from the next page load`) : this.storage.setItem(Ut, this.index)
+               null !== aZ ? console.warn(`Static server ${this.index} failed its check twice (${aZ}); static server ${QZ} from the next page load`) : this.storage.setItem(KZ, this.index)
```

#### 1939. `bundles/bloxd.io/main.js` (Changed code · before: `L30122` → after: `L29635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29635) · [Before (L30122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30122)

```diff
-             const rt = await (0, nt.m)(`${tt}/version`, {
+             const fZ = await (0, CZ.q)(`${ZZ}/version`, {
```

#### 1940. `bundles/bloxd.io/main.js` (Changed code · before: `L30125` → after: `L29638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29638) · [Before (L30125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30125)

```diff
-             return null === rt ? "no answer" : rt >= 200 && rt < 300 ? null : `HTTP ${rt}`
+             return null === fZ ? "no answer" : fZ >= 200 && fZ < 300 ? null : `HTTP ${fZ}`
```

#### 1941. `bundles/bloxd.io/main.js` (Changed code · before: `L30127` → after: `L29640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29640) · [Before (L30127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30127)

```diff
-           var Wt = Bt(956);
+           var qZ = QZ(944);
```

#### 1942. `bundles/bloxd.io/main.js` (Changed code · before: `L30130-L30132` → after: `L29643-L29645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29643-L29645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29643-L29645) · [Before (L30130-L30132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30130-L30132)

```diff
-               this.indexUrl = Dt.c.urls.index, this.staticUrl = (() => {
-                 if ((0, St.i)()) return "/no-cdn-static";
-                 const tt = new Mt((0, St.f)() ? 1 : 8, xt.i);
+               this.indexUrl = NZ.e.urls.index, this.staticUrl = (() => {
+                 if ((0, sZ.m)()) return "/no-cdn-static";
+                 const ZZ = new vZ((0, sZ.g)() ? 1 : 8, IZ.j);
```

#### 1943. `bundles/bloxd.io/main.js` (Changed code · before: `L30134-L30135` → after: `L29647-L29648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29647-L29648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29647-L29648) · [Before (L30134-L30135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30134-L30135)

```diff
-                 let rt = `https://static${tt.index}.bloxd.io`;
-                 return (0, Yt.isThroughDiscordProxy)() ? rt = `https://${Dt.c.discordDomain}/bloxd-static/${tt.index}` : (0, St.f)() && (rt = `https://static${tt.index}.preprod.bloxd.io`), (0, Wt.c)((() => {
+                 let fZ = `https://static${ZZ.index}.bloxd.io`;
+                 return (0, rZ.isThroughDiscordProxy)() ? fZ = `https://${NZ.e.discordDomain}/bloxd-static/${ZZ.index}` : (0, sZ.g)() && (fZ = `https://static${ZZ.index}.preprod.bloxd.io`), (0, qZ.i)((() => {
```

#### 1944. `bundles/bloxd.io/main.js` (Changed code · before: `L30138` → after: `L29651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29651) · [Before (L30138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30138)

```diff
-               })(), this.s3Url = Dt.c.urls.s3, this.texturePackUrl = (0, Yt.isThroughDiscordProxy)() ? `https://${Dt.c.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, St.i)() ? "ws://" : "wss://"
+               })(), this.s3Url = NZ.e.urls.s3, this.texturePackUrl = (0, rZ.isThroughDiscordProxy)() ? `https://${NZ.e.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, sZ.m)() ? "ws://" : "wss://"
```

#### 1945. `bundles/bloxd.io/main.js` (Changed code · before: `L30141` → after: `L29654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29654) · [Before (L30141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30141)

```diff
-               return (0, Yt.isThroughDiscordProxy)() ? `https://${Dt.c.discordDomain}/social/${tt}` : (0, Lt.ab)(tt)
+               return (0, rZ.isThroughDiscordProxy)() ? `https://${NZ.e.discordDomain}/social/${ZZ}` : (0, yZ.V)(ZZ)
```

#### 1946. `bundles/bloxd.io/main.js` (Changed code · before: `L30146` → after: `L29659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29659) · [Before (L30146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30146)

```diff
-               if (null !== Bt) return kt.b.value(Bt);
+               if (null !== QZ) return aZ.d.value(QZ);
```

#### 1947. `bundles/bloxd.io/main.js` (Changed code · before: `L30149-L30150` → after: `L29662-L29663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29662-L29663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29662-L29663) · [Before (L30149-L30150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30149-L30150)

```diff
-                   if ((0, St.i)()) return "game";
-                   const rt = (0, dt.W)(tt);
+                   if ((0, sZ.m)()) return "game";
+                   const fZ = (0, gZ._)(ZZ);
```

#### 1948. `bundles/bloxd.io/main.js` (Changed code · before: `L30156` → after: `L29669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29669) · [Before (L30156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30156)

```diff
-                   return `game/${kt}/${Bt}`
+                   return `game/${aZ}/${QZ}`
```

#### 1949. `bundles/bloxd.io/main.js` (Changed code · before: `L30158-L30161` → after: `L29671-L29674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29671-L29674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29671-L29674) · [Before (L30158-L30161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30158-L30161)

```diff
-                 if (null === Bt) return console.error("Invalid gameServerUrl for Discord client:", tt), kt.b.error("Badly formatted IP. Please report this error on Discord.");
-                 rt = `wss://${Dt.c.discordDomain}/${Bt}`
-               } else rt = `${ft.wsUrlPrefix}${(0,gt.u)(tt)}`;
-               return kt.b.value(rt)
+                 if (null === QZ) return console.error("Invalid gameServerUrl for Discord client:", ZZ), aZ.d.error("Badly formatted IP. Please report this error on Discord.");
+                 fZ = `wss://${NZ.e.discordDomain}/${QZ}`
+               } else fZ = `${zZ.wsUrlPrefix}${(0,pZ.m)(ZZ)}`;
+               return aZ.d.value(fZ)
```

#### 1950. `bundles/bloxd.io/main.js` (Changed code · before: `L30167` → after: `L29680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29680) · [Before (L30167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30167)

```diff
-         }, , , , , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 1951. `bundles/bloxd.io/main.js` (Changed code · before: `L30169` → after: `L29682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29682) · [Before (L30169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30169)

```diff
-             c: () => xt
+             e: () => IZ
```

#### 1952. `bundles/bloxd.io/main.js` (Changed code · before: `L30171-L30176` → after: `L29684-L29689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29684-L29689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29684-L29689) · [Before (L30171-L30176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30171-L30176)

```diff
-           var kt = Bt(471),
-             St = Bt(931),
-             Nt = Bt(758),
-             gt = Bt(899),
-             Lt = Bt(1479),
-             Yt = Bt(141);
+           var aZ = QZ(481),
+             sZ = QZ(913),
+             GZ = QZ(736),
+             pZ = QZ(867),
+             yZ = QZ(1523),
+             rZ = QZ(151);
```

#### 1953. `bundles/bloxd.io/main.js` (Changed code · before: `L30178` → after: `L29691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29691) · [Before (L30178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30178)

```diff
-           var dt = Bt(855);
+           var gZ = QZ(826);
```

#### 1954. `bundles/bloxd.io/main.js` (Changed code · before: `L30181` → after: `L29694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29694) · [Before (L30181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30181)

```diff
-               this.Rx = tt, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.vC = ZZ, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 1955. `bundles/bloxd.io/main.js` (Changed code · before: `L30190` → after: `L29703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29703) · [Before (L30190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30190)

```diff
-               return Dt ? kt.b.LOCAL : this.Rx.isPreprod ? kt.b.PREPROD : kt.b.PRODUCTION
+               return NZ ? aZ.e.LOCAL : this.vC.isPreprod ? aZ.e.PREPROD : aZ.e.PRODUCTION
```

#### 1956. `bundles/bloxd.io/main.js` (Changed code · before: `L30194` → after: `L29707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29707) · [Before (L30194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30194)

```diff
-               if (null !== (tt = this.Rx.client) && void 0 !== tt && tt.throughDiscordProxy) return `https://${this.discordDomain}/index`;
+               if (null !== (ZZ = this.vC.client) && void 0 !== ZZ && ZZ.throughDiscordProxy) return `https://${this.discordDomain}/index`;
```

#### 1957. `bundles/bloxd.io/main.js` (Changed code · before: `L30197` → after: `L29710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29710) · [Before (L30197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30197)

```diff
-               return null !== rt ? rt : (0, Yt.i)() ? `http://${(0,gt.t)()}:${Yt.h.indexServerPort}` : this.Rx.urls.productionIndexUrl()
+               return null !== fZ ? fZ : (0, rZ.m)() ? `http://${(0,pZ.k)()}:${rZ.j.indexServerPort}` : this.vC.urls.productionIndexUrl()
```

#### 1958. `bundles/bloxd.io/main.js` (Changed code · before: `L30201` → after: `L29714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29714) · [Before (L30201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30201)

```diff
-               return null !== (rt = this.Rx.client) && void 0 !== rt && rt.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (Dt || null !== (0, Lt.c)()) && Nt.c.useLocalDatabase ? `${tt}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (fZ = this.vC.client) && void 0 !== fZ && fZ.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (NZ || null !== (0, yZ.d)()) && GZ.c.useLocalDatabase ? `${ZZ}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 1959. `bundles/bloxd.io/main.js` (Changed code · before: `L30217-L30218` → after: `L29730-L29731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29730-L29731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29730-L29731) · [Before (L30217-L30218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30217-L30218)

```diff
-                   console.warn(`The ${tt} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${tt} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${ZZ} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${ZZ} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 1960. `bundles/bloxd.io/main.js` (Changed code · before: `L30221` → after: `L29734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29734) · [Before (L30221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30221)

```diff
-               return this.Rx.isPreprod ? St.h.discordPreprodId : St.h.discordProductionId
+               return this.vC.isPreprod ? sZ.h.discordPreprodId : sZ.h.discordProductionId
```

#### 1961. `bundles/bloxd.io/main.js` (Changed code · before: `L30227` → after: `L29740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29740) · [Before (L30227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30227)

```diff
-             isPreprod: (0, Yt.f)(),
+             isPreprod: (0, rZ.g)(),
```

#### 1962. `bundles/bloxd.io/main.js` (Changed code · before: `L30235` → after: `L29748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29748) · [Before (L30235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30235)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 1963. `bundles/bloxd.io/main.js` (Changed code · before: `L30237` → after: `L29750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29750) · [Before (L30237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30237)

```diff
-             c: () => St,
+             d: () => sZ,
```

#### 1964. `bundles/bloxd.io/main.js` (Changed code · before: `L30258` → after: `L29771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29771) · [Before (L30258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30258)

```diff
-             return `${rt?Bt.replace(/^http/,"ws"):Bt}${kt}/${tt}`
+             return `${fZ?QZ.replace(/^http/,"ws"):QZ}${aZ}/${ZZ}`
```

#### 1965. `bundles/bloxd.io/main.js` (Changed code · before: `L30260` → after: `L29773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29773) · [Before (L30260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30260)

```diff
-         }, , , , , , , , (tt, rt, Bt) => {
+         }, , , , , , , , , (ZZ, fZ, QZ) => {
```

#### 1966. `bundles/bloxd.io/main.js` (Changed code · before: `L30265` → after: `L29777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29777) · [Before (L30265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30265)

```diff
-             k: () => St,
+             i: () => NZ,
```

#### 1967. `bundles/bloxd.io/main.js` (Changed code · before: `L30268` → after: `L29780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29780) · [Before (L30268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30268)

```diff
-             p: () => nt,
+             q: () => IZ,
```

#### 1968. `bundles/bloxd.io/main.js` (Changed code · before: `L30270` → after: `L29782-L29783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29782-L29783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29782-L29783) · [Before (L30270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30270)

```diff
-             t: () => Lt
+             u: () => pZ,
+             v: () => yZ
```

#### 1969. `bundles/bloxd.io/main.js` (Changed code · before: `L30280` → after: `L29793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29793) · [Before (L30280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30280)

```diff
-             const Bt = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.reason) && void 0 !== rt ? rt : tt && kt.get(tt);
+             const QZ = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.reason) && void 0 !== fZ ? fZ : ZZ && aZ.get(ZZ);
```

#### 1970. `bundles/bloxd.io/main.js` (Changed code · before: `L30371` → after: `L29884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29884) · [Before (L30371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30371)

```diff
-         }, , , , (tt, rt, Bt) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 1971. `bundles/bloxd.io/main.js` (Changed code · before: `L30373` → after: `L29886-L29888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29886-L29888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29886-L29888) · [Before (L30373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30373)

```diff
-             e: () => Qt,
+             b: () => JZ,
+             d: () => WZ,
+             f: () => lZ,
```

#### 1972. `bundles/bloxd.io/main.js` (Changed code · before: `L30375` → after: `L29890-L29891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29890-L29891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29890-L29891) · [Before (L30375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30375)

```diff
-             m: () => It,
+             l: () => qZ,
+             n: () => iZ,
```

#### 1973. `bundles/bloxd.io/main.js` (Changed code · before: `L30377-L30378` → after: `L29893-L29894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29893-L29894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29893-L29894) · [Before (L30377-L30378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30377-L30378)

```diff
-             q: () => Wt,
-             u: () => Ct,
+             r: () => PZ,
+             s: () => OZ,
```

#### 1974. `bundles/bloxd.io/main.js` (Changed code · before: `L30380-L30381` → after: `L29896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29896) · [Before (L30380-L30381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30380-L30381)

```diff
-             y: () => Tt,
-             A: () => lt,
+             x: () => YZ,
```

#### 1975. `bundles/bloxd.io/main.js` (Changed code · before: `L30385-L30386` → after: `L29901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29901) · [Before (L30385-L30386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30385-L30386)

```diff
-             H: () => Ht,
-             L: () => Jt,
+             I: () => TZ,
```

#### 1976. `bundles/bloxd.io/main.js` (Changed code · before: `L30388-L30391` → after: `L29903-L29906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29903-L29906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29903-L29906) · [Before (L30388-L30391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30388-L30391)

```diff
-             P: () => et,
-             T: () => Ft,
-             X: () => ct,
-             $: () => mt,
+             N: () => LZ,
+             R: () => MZ,
+             V: () => AZ,
+             Y: () => SZ,
```

#### 1977. `bundles/bloxd.io/main.js` (Changed code · before: `L30393-L30394` → after: `L29908-L29909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29908-L29909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29908-L29909) · [Before (L30393-L30394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30393-L30394)

```diff
-             eb: () => Pt,
-             hb: () => pt,
+             cb: () => XZ,
+             gb: () => eZ,
```

#### 1978. `bundles/bloxd.io/main.js` (Changed code · before: `L30396-L30398` → after: `L29911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29911) · [Before (L30396-L30398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30396-L30398)

```diff
-             lb: () => bt,
-             ob: () => st,
-             rb: () => vt
+             jb: () => mZ
```

#### 1979. `bundles/bloxd.io/main.js` (Changed code · before: `L30400-L30402` → after: `L29913-L29915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29913-L29915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29913-L29915) · [Before (L30400-L30402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30400-L30402)

```diff
-           var kt = Bt(1494),
-             St = Bt(141),
-             Nt = Bt(467);
+           var aZ = QZ(1546),
+             sZ = QZ(151),
+             GZ = QZ(472);
```

#### 1980. `bundles/bloxd.io/main.js` (Changed code · before: `L30420` → after: `L29933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29933) · [Before (L30420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30420)

```diff
-               return void 0 === rt ? tt : `[${tt}${rt}]`
+               return void 0 === fZ ? ZZ : `[${ZZ}${fZ}]`
```

#### 1981. `bundles/bloxd.io/main.js` (Changed code · before: `L30424` → after: `L29937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29937) · [Before (L30424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30424)

```diff
-             dt = new RegExp(`^[0-9A-Z]?(?:${Yt(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
+             gZ = new RegExp(`^[0-9A-Z]?(?:${rZ(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
```

#### 1982. `bundles/bloxd.io/main.js` (Changed code · before: `L30429-L30431` → after: `L29942-L29944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29942-L29944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29942-L29944) · [Before (L30429-L30431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30429-L30431)

```diff
-           var nt = Bt(899),
-             Ut = Bt(1479),
-             Mt = Bt(446);
+           var CZ = QZ(867),
+             KZ = QZ(1523),
+             vZ = QZ(437);
```

#### 1983. `bundles/bloxd.io/main.js` (Changed code · before: `L30435` → after: `L29948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29948) · [Before (L30435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30435)

```diff
-             return !(0, Nt.D)(tt) && Date.now() - tt < it
+             return !(0, GZ.I)(ZZ) && Date.now() - ZZ < uZ
```

#### 1984. `bundles/bloxd.io/main.js` (Changed code · before: `L30437` → after: `L29950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29950) · [Before (L30437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30437)

```diff
-           const ft = Object.values(St.h.socialServerPorts);
+           const zZ = Object.values(sZ.j.socialServerPorts);
```

#### 1985. `bundles/bloxd.io/main.js` (Changed code · before: `L30444` → after: `L29957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29957) · [Before (L30444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30444)

```diff
-             return (0, Mt.b)(tt) ? Xt : Zt
+             return (0, vZ.b)(ZZ) ? nZ : oZ
```

#### 1986. `bundles/bloxd.io/main.js` (Changed code · before: `L30452-L30453` → after: `L29965-L29966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29965-L29966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29965-L29966) · [Before (L30452-L30453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30452-L30453)

```diff
-             const rt = Object.keys(St.h.socialServerPorts).map((tt => Number(tt)));
-             return rt[(0, kt.d)(tt, 0, rt.length)]
+             const fZ = Object.keys(sZ.j.socialServerPorts).map((ZZ => Number(ZZ)));
+             return fZ[(0, aZ.e)(ZZ, 0, fZ.length)]
```

#### 1987. `bundles/bloxd.io/main.js` (Changed code · before: `L30457-L30458` → after: `L29970-L29971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29970-L29971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29970-L29971) · [Before (L30457-L30458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30457-L30458)

```diff
-             const rt = (0, Ut.f)(`social${tt}`);
-             return null !== rt ? rt : (0, St.i)() ? `http://${(0,nt.t)()}:${St.h.socialServerPorts[tt]}` : (0, St.f)() ? `https://social${tt}.preprod.bloxd.io` : `https://social${tt}.bloxd.io`
+             const fZ = (0, KZ.f)(`social${ZZ}`);
+             return null !== fZ ? fZ : (0, sZ.m)() ? `http://${(0,CZ.k)()}:${sZ.j.socialServerPorts[ZZ]}` : (0, sZ.g)() ? `https://social${ZZ}.preprod.bloxd.io` : `https://social${ZZ}.bloxd.io`
```

#### 1988. `bundles/bloxd.io/main.js` (Changed code · before: `L30462` → after: `L29975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L29975) · [Before (L30462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30462)

```diff
-             return `social_updates_${tt}`
+             return `social_updates_${ZZ}`
```

#### 1989. `bundles/bloxd.io/main.js` (Changed code · before: `L30490` → after: `L30003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30003) · [Before (L30490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30490)

```diff
-             At = new RegExp(`[?&]${ut}=([0-9a-zA-Z]+)`);
+             VZ = new RegExp(`[?&]${UZ}=([0-9a-zA-Z]+)`);
```

#### 1990. `bundles/bloxd.io/main.js` (Changed code · before: `L30494` → after: `L30007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30007) · [Before (L30494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30494)

```diff
-             return rt.length >= Vt && rt.length <= Tt ? rt : null
+             return fZ.length >= HZ && fZ.length <= PZ ? fZ : null
```

#### 1991. `bundles/bloxd.io/main.js` (Changed code · before: `L30499` → after: `L30012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30012) · [Before (L30499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30499)

```diff
-             return qt(null !== (rt = null === (Bt = At.exec(tt)) || void 0 === Bt ? void 0 : Bt[1]) && void 0 !== rt ? rt : tt)
+             return DZ(null !== (fZ = null === (QZ = VZ.exec(ZZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : ZZ)
```

#### 1992. `bundles/bloxd.io/main.js` (Changed code · before: `L30518` → after: `L30031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30031) · [Before (L30518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30518)

```diff
-             if ((0, Nt.D)(tt)) return rt.push("Party Code is empty"), rt;
+             if ((0, GZ.I)(ZZ)) return fZ.push("Party Code is empty"), fZ;
```

#### 1993. `bundles/bloxd.io/main.js` (Changed code · before: `L30521` → after: `L30034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30034) · [Before (L30521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30521)

```diff
-             return Object.keys(St.h.socialServerPorts).includes(String(Bt)) || rt.push("First digit of Party Code must be valid Social Server index"), 0 === rt.length && xt(tt) && rt.push(et), rt
+             return Object.keys(sZ.j.socialServerPorts).includes(String(QZ)) || fZ.push("First digit of Party Code must be valid Social Server index"), 0 === fZ.length && IZ(ZZ) && fZ.push(TZ), fZ
```

#### 1994. `bundles/bloxd.io/main.js` (Changed code · before: `L30526-L30527` → after: `L30039-L30040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30039-L30040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30039-L30040) · [Before (L30526-L30527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30526-L30527)

```diff
-             const Bt = Object.keys(St.h.socialServerPorts),
-               Nt = (0, kt.d)(tt, 0, Object.keys(St.h.socialServerPorts).length),
+             const QZ = Object.keys(sZ.j.socialServerPorts),
+               GZ = (0, aZ.e)(ZZ, 0, Object.keys(sZ.j.socialServerPorts).length),
```

#### 1995. `bundles/bloxd.io/main.js` (Changed code · before: `L30530` → after: `L30043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30043) · [Before (L30530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30530)

```diff
-               Yt = (0, kt.d)(tt, 0, Lt);
+               rZ = (0, aZ.e)(ZZ, 0, yZ);
```

#### 1996. `bundles/bloxd.io/main.js` (Changed code · before: `L30532` → after: `L30045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30045) · [Before (L30532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30532)

```diff
-               const tt = `${gt}${((Yt+kt)%Lt).toString(36).toUpperCase()}`;
+               const ZZ = `${pZ}${((rZ+aZ)%yZ).toString(36).toUpperCase()}`;
```

#### 1997. `bundles/bloxd.io/main.js` (Changed code · before: `L30535` → after: `L30048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30048) · [Before (L30535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30535)

```diff
-             throw new Error(`Every Party Code with prefix ${gt} is profane`)
+             throw new Error(`Every Party Code with prefix ${pZ} is profane`)
```

#### 1998. `bundles/bloxd.io/main.js` (Changed code · before: `L30537` → after: `L30050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30050) · [Before (L30537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30537)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 1999. `bundles/bloxd.io/main.js` (Changed code · before: `L30547` → after: `L30060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30060) · [Before (L30547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30547)

```diff
-             d: () => kt
+             e: () => aZ
```

#### 2000. `bundles/bloxd.io/main.js` (Changed code · before: `L30549` → after: `L30062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30062) · [Before (L30549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30549)

```diff
-         }, , , , , , , (tt, rt, Bt) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 2001. `bundles/bloxd.io/main.js` (Changed code · before: `L30551` → after: `L30064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30064) · [Before (L30551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30551)

```diff
-             b: () => St
+             d: () => sZ
```

#### 2002. `bundles/bloxd.io/main.js` (Changed code · before: `L30624` → after: `L30137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30137) · [Before (L30624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30624)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 2003. `bundles/bloxd.io/main.js` (Changed code · before: `L30627-L30628` → after: `L30140-L30141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30140-L30141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30140-L30141) · [Before (L30627-L30628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30627-L30628)

```diff
-             d: () => nt,
-             g: () => Ut
+             f: () => CZ,
+             h: () => KZ
```

#### 2004. `bundles/bloxd.io/main.js` (Changed code · before: `L30630` → after: `L30143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30143) · [Before (L30630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30630)

```diff
-           var kt = Bt(23),
+           var aZ = QZ(30),
```

#### 2005. `bundles/bloxd.io/main.js` (Changed code · before: `L30632-L30634` → after: `L30145-L30147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30145-L30147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30145-L30147) · [Before (L30632-L30634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30632-L30634)

```diff
-             Nt = Bt(31),
-             gt = Bt(467),
-             Lt = Bt(1512);
+             GZ = QZ(34),
+             pZ = QZ(472),
+             yZ = QZ(1565);
```

#### 2006. `bundles/bloxd.io/main.js` (Changed code · before: `L30646-L30647` → after: `L30159-L30160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30159-L30160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30159-L30160) · [Before (L30646-L30647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30646-L30647)

```diff
-                 Bt = Nt.i.getItem(dt);
-               if ((0, gt.D)(Bt) || rt.push(Bt), "undefined" !== typeof navigator) {
+                 QZ = GZ.j.getItem(gZ);
+               if ((0, pZ.I)(QZ) || fZ.push(QZ), "undefined" !== typeof navigator) {
```

#### 2007. `bundles/bloxd.io/main.js` (Changed code · before: `L30653` → after: `L30166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30166) · [Before (L30653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30653)

```diff
-               const kt = null !== (tt = this.getBestLanguageCodeFromCandidates(rt)) && void 0 !== tt ? tt : Yt.ENGLISH;
+               const aZ = null !== (ZZ = this.getBestLanguageCodeFromCandidates(fZ)) && void 0 !== ZZ ? ZZ : rZ.ENGLISH;
```

#### 2008. `bundles/bloxd.io/main.js` (Changed code · before: `L30661` → after: `L30174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30174) · [Before (L30661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30661)

```diff
-               null !== rt ? this.setCurrentLanguageCode(rt) : console.error(`Failed set language: could not infer language from "${tt}"`)
+               null !== fZ ? this.setCurrentLanguageCode(fZ) : console.error(`Failed set language: could not infer language from "${ZZ}"`)
```

#### 2009. `bundles/bloxd.io/main.js` (Changed code · before: `L30664` → after: `L30177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30177) · [Before (L30664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30664)

```diff
-               tt !== this.currentLanguageCode && (this.currentLanguageCode = tt, Nt.i.setItem(dt, tt), "undefined" !== typeof document && (document.documentElement.lang = tt), Dt.emit("languageCodeUpdated", tt))
+               ZZ !== this.currentLanguageCode && (this.currentLanguageCode = ZZ, GZ.j.setItem(gZ, ZZ), "undefined" !== typeof document && (document.documentElement.lang = ZZ), NZ.emit("languageCodeUpdated", ZZ))
```

#### 2010. `bundles/bloxd.io/main.js` (Changed code · before: `L30691` → after: `L30204-L30227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30204-L30227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30204-L30227) · [Before (L30691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30691)

```diff
-           const ht = [2, 0, 1, 8, 226, "a", 67, 210, 5, "f", 228, 255, "length", 114, "g", 38, 147, "undefined", void 0, 186, 3, 80, 235, 63, 6, "fromCodePoint", 7, 12, "push", 155, "c", 29, "h", 33, "i", 9, 91, 45, 8191, 88, 13, 14, 4, 118, 44, 109, 94, 65, 150, 170, null, 86, 2 … [truncated]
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
+ ... (8 more added lines; see GitHub link above)
```

#### 2011. `bundles/bloxd.io/main.js` (Changed code · before: `L30694` → after: `L30230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30230) · [Before (L30694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30694)

```diff
-             return tt[ht[12]] = ht[2], typeof ft !== ht[17] && ft ? (new ft).decode(new Kt(tt[ht[1]])) : typeof Zt !== ht[17] && Zt ? Zt.from(tt[ht[1]]).toString("utf-8") : wt(tt[ht[1]])
+             if (ZZ[bZ[4]] = bZ[19], ZZ[bZ[0]] === AZ(93) + bZ[43]) return ZZ[bZ[1]] + ZZ[bZ[11]]
```

#### 2012. `bundles/bloxd.io/main.js` (Changed code · before: `L30698-L30699` → after: `L30234-L30235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30234-L30235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30234-L30235) · [Before (L30698-L30699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30698-L30699)

```diff
-           Pt(Mt = {}, it = ["}:)nBT5$5>zzM.g}lqd<{WIVWxg1D", "9S(T0{+`[q?$,n4=%Ch!x8rV<0l81P^N6d4m@", "$Co(j+]PnBdUbcQ:w!Kx#HNA", ",h5LuHt1U%PYeW>`v4p$52U$}IutpgJa>5", "NlO$8{.Z?ke_,O;,?<y6;#ms+yIdvlzC%C:!UO((C%:", "4]TF]+]`r*~_ZA", 'uocL}(citq:*>Qp+&d26^,8kl*<[M.iy9S_sO|iPOx"',  … [truncated]
-             Pt(tt[ht[12]] = ht[1], tt[-ht[15]] = [function() {
+           eZ(vZ = {}, uZ = ["$RTWA9TZupp)DdE!BrTK!QcZRtjQ4d)8bj}`m/!ia10zA$}ZE#2l", "/uZj7,}{xjrm1p:L5$Fo", "HVfo{[s/+bF!AH>$!S^_iFp{epN%XP)8<*", '~2"l{~*z^jT#fd;Lf=sj/uYTn{"&L$`V)OsjF,$Ww&WUYP,$;5^', "B=2Q&%!YO%Jt=:wWHj?jT@5AafQ+^iD8x?B]A?3rU?G", '(~#4"f3@5L+/,!uc', "!BRUr4Aix", … [truncated]
+             var ZZ, fZ, QZ, aZ = [function() {
```

#### 2013. `bundles/bloxd.io/main.js` (Changed code · before: `L30707` → after: `L30243-L30244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30243-L30244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30243-L30244) · [Before (L30707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30707)

```diff
-             }], tt[-ht[13]] = ht[18], tt[ht[0]] = []);
+             }];
+             eZ(ZZ = void 0, fZ = []);
```

#### 2014. `bundles/bloxd.io/main.js` (Changed code · before: `L30709` → after: `L30246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30246) · [Before (L30709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30709)

```diff
-               Pt(tt[-ht[13]] = Object, tt[ht[0]][ht[28]]("".__proto__.constructor.name))
+               eZ(ZZ = Object, fZ[bZ[17]]("".__proto__.constructor.name))
```

#### 2015. `bundles/bloxd.io/main.js` (Changed code · before: `L30711-L30714` → after: `L30248-L30252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30248-L30252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30248-L30252) · [Before (L30711-L30714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30711-L30714)

```diff
-             tt: for (tt[ht[14]] = ht[1]; tt[ht[14]] < tt[-ht[15]][ht[12]]; tt[ht[14]]++) try {
-               for (tt[-ht[13]] = tt[-ht[15]][tt[ht[14]]](), tt[ht[16]] = ht[1]; tt[ht[16]] < tt[ht[0]][ht[12]]; tt[ht[16]]++)
-                 if (typeof tt[-ht[13]][tt[ht[0]][tt[ht[16]]]] === ht[17]) continue tt;
-               return tt[-ht[13]]
+             ZZ: for (QZ = bZ[0]; QZ < aZ[bZ[4]]; QZ++) try {
+               var sZ;
+               for (ZZ = aZ[QZ](), sZ = bZ[0]; sZ < fZ[bZ[4]]; sZ++)
+                 if (typeof ZZ[fZ[sZ]] === bZ[5]) continue ZZ;
+               return ZZ
```

#### 2016. `bundles/bloxd.io/main.js` (Changed code · before: `L30716-L30718` → after: `L30254-L30256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30254-L30256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30254-L30256) · [Before (L30716-L30718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30716-L30718)

```diff
-             return tt[-ht[13]] || this
-           }() || {}, ft = Wt.TextDecoder, Kt = Wt.Uint8Array, Zt = Wt.Cx, Xt = Wt.String || String, Qt = Wt.Array || Array, wt = function(...tt) {
-             return Pt(tt[ht[12]] = ht[1], tt[-ht[29]] = new Qt(128), tt[ht[30]] = Xt[ht[25]] || Xt.fromCharCode, tt[ht[0]] = []),
+             return ZZ || this
+           }() || {}, zZ = qZ.TextDecoder, hZ = qZ.Uint8Array, oZ = qZ.BI, nZ = qZ.String || String, JZ = qZ.Array || Array, cZ = function(...ZZ) {
+             return eZ(ZZ[bZ[4]] = bZ[0], ZZ[bZ[6]] = new JZ(bZ[57]), ZZ[bZ[18]] = nZ[bZ[14]] || nZ.fromCharCode, ZZ[bZ[8]] = []),
```

#### 2017. `bundles/bloxd.io/main.js` (Changed code · before: `L30720-L30721` → after: `L30258-L30259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30258-L30259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30258-L30259) · [Before (L30720-L30721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30720-L30721)

```diff
-                 for (Pt(rt[ht[12]] = ht[2], rt[ht[22]] = ht[18], rt[-ht[21]] = ht[18], rt[ht[20]] = rt[ht[1]][ht[12]], tt[ht[0]][ht[12]] = ht[1]), rt[ht[19]] = ht[1]; rt[ht[19]] < rt[ht[20]];) Pt(rt[-ht[21]] = rt[ht[1]][rt[ht[19]]++], rt[-ht[21]] <= 127 ? rt[ht[22]] = rt[-ht[21]] … [truncated]
-                 return tt[ht[0]].join("")
+                 for (eZ(fZ[bZ[4]] = bZ[1], fZ[bZ[6]] = bZ[7], fZ[bZ[11]] = bZ[7], fZ[-bZ[10]] = fZ[bZ[0]][bZ[4]], ZZ[bZ[8]][bZ[4]] = bZ[0]), fZ[bZ[9]] = bZ[0]; fZ[bZ[9]] < fZ[-bZ[10]];) eZ(fZ[bZ[11]] = fZ[bZ[0]][fZ[bZ[9]]++], fZ[bZ[11]] <= bZ[55] ? fZ[bZ[6]] = fZ[bZ[11]] : fZ[bZ[ … [truncated]
+                 return ZZ[bZ[8]].join("")
```

#### 2018. `bundles/bloxd.io/main.js` (Changed code · before: `L30723-L30724` → after: `L30261-L30280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30261-L30280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30261-L30280) · [Before (L30723-L30724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30723-L30724)

```diff
-           }());
-           {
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
+ ... (4 more added lines; see GitHub link above)
```

#### 2019. `bundles/bloxd.io/main.js` (Changed code · before: `L30726-L30728` → after: `L30282-L30284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30282-L30284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30282-L30284) · [Before (L30726-L30728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30726-L30728)

```diff
-               for (Pt(tt[ht[12]] = ht[2], tt[ht[2]] = '^SHGFpqCgLJXdroOfVl9~&PuT?s!<nZIhvw:x8;MyU=>*4%2_B/[153$mz{(@NQ}WE0a#R+6bj7iKc|eY`A)t,"Dk.]', tt[ht[31]] = "" + (tt[ht[1]] || ""), tt[ht[33]] = tt[ht[31]].length, tt[ht[42]] = [], tt[-ht[37]] = ht[1], tt[ht[9]] = ht[1], tt[ht … [truncated]
-                 if (tt[ht[34]] = tt[ht[2]].indexOf(tt[ht[31]][tt[ht[32]]]), tt[ht[34]] !== -ht[2])
-                   if (tt[ht[35]] < ht[1]) tt[ht[35]] = tt[ht[34]];
+               for (eZ(ZZ[bZ[4]] = bZ[1], ZZ[bZ[6]] = '7lLcQUsSDAaCI+ZExM$W#*g=Rw&%1[Tn!B3N@~9?|Hv]i0j<GX:4OrF^{q("2m8p/`f,zh_6YV.}Puoy;5tJ)b>kKed', ZZ[bZ[18]] = "" + (ZZ[bZ[0]] || ""), ZZ[bZ[19]] = ZZ[bZ[18]].length, ZZ[bZ[33]] = [], ZZ[bZ[24]] = bZ[0], ZZ[-bZ[29]] = bZ[0], ZZ[bZ … [truncated]
+                 if (ZZ[bZ[26]] = ZZ[bZ[6]].indexOf(ZZ[bZ[18]][ZZ[-bZ[25]]]), ZZ[bZ[26]] !== -bZ[1])
+                   if (ZZ[bZ[27]] < bZ[0]) ZZ[bZ[27]] = ZZ[bZ[26]];
```

#### 2020. `bundles/bloxd.io/main.js` (Changed code · before: `L30730` → after: `L30286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30286) · [Before (L30730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30730)

```diff
-                     Pt(tt[ht[35]] += tt[ht[34]] * ht[36], tt[-ht[37]] |= tt[ht[35]] << tt[ht[9]], tt[ht[9]] += (tt[ht[35]] & ht[38]) > ht[39] ? ht[40] : ht[41]);
+                     eZ(ZZ[bZ[27]] += ZZ[bZ[26]] * bZ[28], ZZ[bZ[24]] |= ZZ[bZ[27]] << ZZ[-bZ[29]], ZZ[-bZ[29]] += (ZZ[bZ[27]] & bZ[30]) > bZ[31] ? bZ[24] : bZ[32]);
```

#### 2021. `bundles/bloxd.io/main.js` (Changed code · before: `L30732-L30735` → after: `L30288-L30291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30288-L30291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30288-L30291) · [Before (L30732-L30735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30732-L30735)

```diff
-                       Pt(tt[ht[42]].push(tt[-ht[37]] & ht[11]), tt[-ht[37]] >>= ht[3], tt[ht[9]] -= ht[3])
-                     } while (tt[ht[9]] > ht[26]);
-                     tt[ht[35]] = -ht[2]
-                   } return tt[ht[35]] > -ht[2] && tt[ht[42]].push((tt[-ht[37]] | tt[ht[35]] << tt[ht[9]]) & ht[11]), Ot(tt[ht[42]])
+                       eZ(ZZ[bZ[33]].push(ZZ[bZ[24]] & bZ[3]), ZZ[bZ[24]] >>= bZ[2], ZZ[-bZ[29]] -= bZ[2])
+                     } while (ZZ[-bZ[29]] > bZ[15]);
+                     ZZ[bZ[27]] = -bZ[1]
+                   } return ZZ[bZ[27]] > -bZ[1] && ZZ[bZ[33]].push((ZZ[bZ[24]] | ZZ[bZ[27]] << ZZ[-bZ[29]]) & bZ[3]), WZ(ZZ[bZ[33]])
```

#### 2022. `bundles/bloxd.io/main.js` (Changed code · before: `L30738-L30739` → after: `L30294-L30295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30294-L30295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30294-L30295) · [Before (L30738-L30739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30738-L30739)

```diff
-             function bt(...tt) {
-               return tt[ht[12]] = ht[2], typeof Mt[tt[ht[1]]] === ht[17] ? Mt[tt[ht[1]]] = ct(it[tt[ht[1]]]) : Mt[tt[ht[1]]]
+             function XZ(ZZ) {
+               return typeof vZ[ZZ] === bZ[5] ? vZ[ZZ] = MZ(uZ[ZZ]) : vZ[ZZ]
```

#### 2023. `bundles/bloxd.io/main.js` (Changed code · before: `L30742-L30776` → after: `L30304-L30406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30304-L30406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30304-L30406) · [Before (L30742-L30776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30742-L30776)

```diff
-             function mt() {
-               var tt;
-               Pt(tt = function(...rt) {
-                 if (Pt(rt[ht[12]] = ht[24], rt[ht[24]] = ht[50]), !(rt[ht[8]] < ht[1])) {
-                   if (rt[ht[8]] === ht[1]) return rt[ht[1]].push(rt[ht[2]]);
-                   for (rt[ht[26]] = rt[ht[0]]; rt[ht[26]] < rt[ht[20]] && !(rt[ht[42]][rt[ht[26]]] > rt[ht[8]]); rt[ht[26]]++) rt[ht[26]] > rt[ht[0]] && rt[ht[42]][rt[ht[26]]] === rt[ht[42]][rt[ht[26]] - ht[2]] || Pt(rt[ht[24]] = Array.from(rt[ht[2]]), rt[ht[24]].push(rt[ht[42]][ … [truncated]
-                 }
-               }, console.log((function(...rt) {
-                 return Pt(rt[ht[12]] = ht[0], rt[ht[5]] = [], rt[ht[20]] = rt[ht[1]].length, rt[ht[1]].sort(((tt, rt) => tt - rt)), tt(rt[ht[5]], [], ht[1], rt[ht[20]], rt[ht[1]], rt[ht[2]])), rt[ht[5]]
-               })))
-             }
-             bt(117) in jt && mt();
-             const yt = window[bt(ht[43])];
-             window[bt(ht[43])] = function() {
-               function tt(...tt) {
-                 return tt[ht[12]] = ht[2], typeof Mt[tt[ht[1]]] === ht[17] ? Mt[tt[ht[1]]] = function(...tt) {
- ... (19 more removed lines; see GitHub link above)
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
+ 
+ ... (87 more added lines; see GitHub link above)
```

#### 2024. `bundles/bloxd.io/main.js` (Changed code · before: `L30778-L30780` → after: `L30408-L30462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30408-L30462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30408-L30462) · [Before (L30778-L30780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30778-L30780)

```diff
-                   }, console.log(tt[ht[53]]))
-                 }(), (0, Nt.r)()) {
-                 tt(120), (0, Lt[ht[32]])()
+ 
+                     function CZ(...ZZ) {
+                       return ZZ[bZ[4]] = bZ[19], ZZ[bZ[0]] & ZZ[bZ[1]] ^ ~ZZ[bZ[0]] & ZZ[bZ[11]]
+                     }
+ 
+                     function KZ(ZZ, fZ, QZ) {
+                       return ZZ & fZ ^ ZZ & QZ ^ fZ & QZ
+                     }
+ 
+                     function qZ(...ZZ) {
+                       return ZZ[bZ[4]] = bZ[1], gZ(ZZ[bZ[0]], bZ[11]) ^ gZ(ZZ[bZ[0]], bZ[24]) ^ gZ(ZZ[bZ[0]], bZ[60])
+                     }
+ 
+                     function zZ(...ZZ) {
+                       return ZZ[bZ[4]] = bZ[1], gZ(ZZ[bZ[0]], bZ[13]) ^ gZ(ZZ[bZ[0]], 11) ^ gZ(ZZ[bZ[0]], 25)
+                     }
+ ... (39 more added lines; see GitHub link above)
```

#### 2025. `bundles/bloxd.io/main.js` (Changed code · before: `L30789` → after: `L30471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30471) · [Before (L30789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30789)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 2026. `bundles/bloxd.io/main.js` (Changed code · before: `L30792-L30793` → after: `L30474-L30475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30474-L30475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30474-L30475) · [Before (L30792-L30793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30792-L30793)

```diff
-             c: () => Nt,
-             e: () => kt,
+             d: () => GZ,
+             f: () => aZ,
```

#### 2027. `bundles/bloxd.io/main.js` (Changed code · before: `L30797` → after: `L30479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30479) · [Before (L30797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30797)

```diff
-             const nt = [102, 0, 1, 211, 3, "a", 9, 18, "e", 6, "d", 8, 255, "length", 2, "f", "c", 86, "undefined", void 0, 150, "b", 235, 63, "fromCodePoint", 7, 12, "push", 220, "h", 205, 135, 91, 5, 130, 8191, 88, 13, 14, 133, !1, "i", 228, 149, 112, 29, 247, 81, 4, 70, 1023,  … [truncated]
+             const CZ = ["b", 0, 1, 111, 73, "a", 9, "g", 97, 72, 4, 8, 255, "length", 2, 94, "undefined", void 0, "d", 3, 226, 63, 6, "fromCodePoint", 7, 12, "push", 67, 121, 234, 91, "e", "f", 8191, 88, 13, 14, 187, 47, 90, 185, 219, !1, 209, !0, 239, "h", 146, 5, 21, 151, 60, " … [truncated]
```

#### 2028. `bundles/bloxd.io/main.js` (Changed code · before: `L30800-L30802` → after: `L30482-L30484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30482-L30484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30482-L30484) · [Before (L30800-L30802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30800-L30802)

```diff
-               return Bt[nt[13]] = nt[2], typeof tt[Bt[nt[1]]] === nt[18] ? tt[Bt[nt[1]]] = function(...tt) {
-                 for (Kt(tt[nt[13]] = nt[2], tt[nt[5]] = 'zkaJXDABKlHWQGgbI]x4@$8vqP=,NCy?2&9ES~}#+L0Th"j`1Y%|Fn>!Z5*/)t_du^me(MwfpRO7:i6;<3srV.{c[Uo', tt[-nt[0]] = "" + (tt[nt[1]] || ""), tt[nt[4]] = tt[-nt[0]].length, tt[nt[10]] = [], tt[nt[8]] = nt[1], tt[nt[9]] = nt[1], tt[nt[ … [truncated]
-                   if (tt[nt[6]] = tt[nt[5]].indexOf(tt[-nt[0]][tt[nt[3]]]), tt[nt[6]] !== -nt[2])
+               return QZ[CZ[13]] = CZ[2], typeof ZZ[QZ[CZ[1]]] === CZ[16] ? ZZ[QZ[CZ[1]]] = function(...ZZ) {
+                 for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[5]] = 'xNXeDLPbqVgs1GMA.aW6{hw7kY[Or_C<8IQ]F9B}|T?Z,`jv"pJtl!U&@u4~%3R^+*;noK:c>5/2$0yi(=EfSdzH)#m', ZZ[CZ[0]] = "" + (ZZ[CZ[1]] || ""), ZZ[CZ[4]] = ZZ[CZ[0]].length, ZZ[CZ[10]] = [], ZZ[-CZ[8]] = CZ[1], ZZ[CZ[9]] = CZ[1], ZZ[CZ[7 … [truncated]
+                   if (ZZ[CZ[6]] = ZZ[CZ[5]].indexOf(ZZ[CZ[0]][ZZ[-CZ[3]]]), ZZ[CZ[6]] !== -CZ[2])
```

#### 2029. `bundles/bloxd.io/main.js` (Changed code · before: `L30805` → after: `L30487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30487) · [Before (L30805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30805)

```diff
-                       Kt(tt[nt[7]] += tt[nt[6]] * nt[32], tt[nt[8]] |= tt[nt[7]] << tt[nt[9]], tt[nt[9]] += (tt[nt[7]] & nt[35]) > nt[36] ? nt[37] : nt[38]);
+                       hZ(ZZ[CZ[7]] += ZZ[CZ[6]] * CZ[30], ZZ[-CZ[8]] |= ZZ[CZ[7]] << ZZ[CZ[9]], ZZ[CZ[9]] += (ZZ[CZ[7]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
```

#### 2030. `bundles/bloxd.io/main.js` (Changed code · before: `L30807-L30808` → after: `L30489-L30490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30489-L30490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30489-L30490) · [Before (L30807-L30808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30807-L30808)

```diff
-                         Kt(tt[nt[10]].push(tt[nt[8]] & nt[12]), tt[nt[8]] >>= nt[11], tt[nt[9]] -= nt[11])
-                       } while (tt[nt[9]] > nt[25]);
+                         hZ(ZZ[CZ[10]].push(ZZ[-CZ[8]] & CZ[12]), ZZ[-CZ[8]] >>= CZ[11], ZZ[CZ[9]] -= CZ[11])
+                       } while (ZZ[CZ[9]] > CZ[24]);
```

#### 2031. `bundles/bloxd.io/main.js` (Changed code · before: `L30810` → after: `L30492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30492) · [Before (L30810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30810)

```diff
-                     } return tt[nt[7]] > -nt[2] && tt[nt[10]].push((tt[nt[8]] | tt[nt[7]] << tt[nt[9]]) & nt[12]), Mt(tt[nt[10]])
+                     } return ZZ[CZ[7]] > -CZ[2] && ZZ[CZ[10]].push((ZZ[-CZ[8]] | ZZ[CZ[7]] << ZZ[CZ[9]]) & CZ[12]), vZ(ZZ[CZ[10]])
```

#### 2032. `bundles/bloxd.io/main.js` (Changed code · before: `L30815` → after: `L30497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30497) · [Before (L30815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30815)

```diff
-               return tt[nt[13]] = nt[2], typeof gt !== nt[18] && gt ? (new gt).decode(new Lt(tt[nt[1]])) : typeof Yt !== nt[18] && Yt ? Yt.from(tt[nt[1]]).toString("utf-8") : xt(tt[nt[1]])
+               return ZZ[CZ[13]] = CZ[2], typeof pZ !== CZ[16] && pZ ? (new pZ).decode(new yZ(ZZ[CZ[1]])) : typeof rZ !== CZ[16] && rZ ? rZ.from(ZZ[CZ[1]]).toString("utf-8") : IZ(ZZ[CZ[1]])
```

#### 2033. `bundles/bloxd.io/main.js` (Changed code · before: `L30819-L30820` → after: `L30501-L30502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30501-L30502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30501-L30502) · [Before (L30819-L30820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30819-L30820)

```diff
-             Kt(tt = {}, rt = ["69_!Fi%u%>ZY5Iw?WQ}XR;^L7ZZ<pfcLjl8!yF(x6W*/<J", "Gd{lDpkc.Gi<VbtS,Cl,A_FxnG?,zJ", ";_]>P+i|*^SB</>+q(vFLZDLoW{5Uqe~~].%NrWP_WY<9*Exo^j:X;z", './3|U"hj}u(N,}Q#856fK;Kxk>LghJdy$OFHx', "CQIyq:XxP_jFk", "C+(Ds&.B;Qck!snEM|bF!;3Bjxfj|wzv@fFH)18q*/]y7gb+ … [truncated]
-               Kt(tt[nt[13]] = nt[1], tt[nt[16]] = [function() {
+             hZ(ZZ = {}, fZ = ["p`mLK>glZM/(N", "Yc~8(RO]H{XE&B}98VGbp2}G,~G2;GA", "RR^V*S>PpA", 'A8cl+S>WT{=n>>OamR{<]p:lZ{_Q,~@Q/`Rr=&%j%*/nP[hTqj"5XQklT{%(x', "A|Lb~0IvC;+@TD", "`ad<VRl()4}", "Ocl/2Bx", "4c0rXRz4oUvRE=87J`?>>=h].AupJ9wQ|Pt8TvQFPg6g^B:kiMo!s&iNqG9", "WA#UgFuTg*N … [truncated]
+               hZ(ZZ[CZ[13]] = CZ[1], ZZ[CZ[5]] = [function() {
```

#### 2034. `bundles/bloxd.io/main.js` (Changed code · before: `L30828` → after: `L30510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30510) · [Before (L30828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30828)

```diff
-               }], tt[nt[10]] = nt[19], tt[nt[14]] = []);
+               }], ZZ[CZ[2]] = CZ[17], ZZ[CZ[14]] = []);
```

#### 2035. `bundles/bloxd.io/main.js` (Changed code · before: `L30830` → after: `L30512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30512) · [Before (L30830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30830)

```diff
-                 Kt(tt[nt[10]] = Object, tt[nt[14]][nt[27]]("".__proto__.constructor.name))
+                 hZ(ZZ[CZ[2]] = Object, ZZ[CZ[14]][CZ[26]]("".__proto__.constructor.name))
```

#### 2036. `bundles/bloxd.io/main.js` (Changed code · before: `L30832-L30835` → after: `L30514-L30517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30514-L30517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30514-L30517) · [Before (L30832-L30835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30832-L30835)

```diff
-               tt: for (tt[nt[15]] = nt[1]; tt[nt[15]] < tt[nt[16]][nt[13]]; tt[nt[15]]++) try {
-                 for (tt[nt[10]] = tt[nt[16]][tt[nt[15]]](), tt[-nt[17]] = nt[1]; tt[-nt[17]] < tt[nt[14]][nt[13]]; tt[-nt[17]]++)
-                   if (typeof tt[nt[10]][tt[nt[14]][tt[-nt[17]]]] === nt[18]) continue tt;
-                 return tt[nt[10]]
+               ZZ: for (ZZ[-CZ[15]] = CZ[1]; ZZ[-CZ[15]] < ZZ[CZ[5]][CZ[13]]; ZZ[-CZ[15]]++) try {
+                 for (ZZ[CZ[2]] = ZZ[CZ[5]][ZZ[-CZ[15]]](), ZZ[CZ[10]] = CZ[1]; ZZ[CZ[10]] < ZZ[CZ[14]][CZ[13]]; ZZ[CZ[10]]++)
+                   if (typeof ZZ[CZ[2]][ZZ[CZ[14]][ZZ[CZ[10]]]] === CZ[16]) continue ZZ;
+                 return ZZ[CZ[2]]
```

#### 2037. `bundles/bloxd.io/main.js` (Changed code · before: `L30837-L30840` → after: `L30519-L30521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30519-L30521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30519-L30521) · [Before (L30837-L30840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30837-L30840)

```diff
-               return tt[nt[10]] || this
-             }() || {}, gt = Bt.TextDecoder, Lt = Bt.Uint8Array, Yt = Bt.Cx, Dt = Bt.String || String, dt = Bt.Array || Array, xt = function() {
-               var tt, rt, Bt = new dt(nt[57]);
-               return Kt(tt = Dt[nt[24]] || Dt.fromCharCode, rt = []),
+               return ZZ[CZ[2]] || this
+             }() || {}, pZ = QZ.TextDecoder, yZ = QZ.Uint8Array, rZ = QZ.BI, NZ = QZ.String || String, gZ = QZ.Array || Array, IZ = function(...ZZ) {
+               return hZ(ZZ[CZ[13]] = CZ[1], ZZ[CZ[0]] = new gZ(CZ[79]), ZZ[CZ[2]] = NZ[CZ[23]] || NZ.fromCharCode, ZZ[CZ[18]] = []),
```

#### 2038. `bundles/bloxd.io/main.js` (Changed code · before: `L30842-L30843` → after: `L30523-L30524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30523-L30524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30523-L30524) · [Before (L30842-L30843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30842-L30843)

```diff
-                   for (Kt(kt[nt[13]] = nt[2], kt[-nt[22]] = nt[19], kt[nt[21]] = nt[19], kt[nt[4]] = kt[nt[1]][nt[13]], rt[nt[13]] = nt[1]), kt[nt[20]] = nt[1]; kt[nt[20]] < kt[nt[4]];) Kt(kt[nt[21]] = kt[nt[1]][kt[nt[20]]++], kt[nt[21]] <= nt[89] ? kt[-nt[22]] = kt[nt[21]] : kt[ … [truncated]
-                   return rt.join("")
+                   for (hZ(fZ[CZ[13]] = CZ[2], fZ[CZ[20]] = CZ[17], fZ[CZ[0]] = CZ[17], fZ[CZ[19]] = fZ[CZ[1]][CZ[13]], ZZ[CZ[18]][CZ[13]] = CZ[1]), fZ[CZ[10]] = CZ[1]; fZ[CZ[10]] < fZ[CZ[19]];) hZ(fZ[CZ[0]] = fZ[CZ[1]][fZ[CZ[10]]++], fZ[CZ[0]] <= CZ[77] ? fZ[CZ[20]] = fZ[CZ[0]] : … [truncated]
+                   return ZZ[CZ[18]].join("")
```

#### 2039. `bundles/bloxd.io/main.js` (Changed code · before: `L30845-L30927` → after: `L30526-L30535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30526-L30535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30526-L30535) · [Before (L30845-L30927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30845-L30927)

```diff
-             }()), Ut(96) in it && function() {
-               function Bt(...tt) {
-                 for (Kt(tt[nt[13]] = nt[2], tt[nt[5]] = '<fNaIDcnTLUtmQVqBMSiRP0Z{`1,4sGF7@;|xvC+j?!H%gOhld3_:J6/*rEzW"A5#(bp]uXe8&2~=woy)>^k.$9K[Y}', tt[nt[28]] = "" + (tt[nt[1]] || ""), tt[-nt[30]] = tt[nt[28]].length, tt[-nt[39]] = [], tt[nt[33]] = nt[1], tt[-nt[34]] = nt[1],  … [truncated]
-                   if (tt[nt[31]] = tt[nt[5]].indexOf(tt[nt[28]][tt[nt[29]]]), tt[nt[31]] !== -nt[2])
-                     if (tt[nt[25]] < nt[1]) tt[nt[25]] = tt[nt[31]];
-                     else {
-                       Kt(tt[nt[25]] += tt[nt[31]] * nt[32], tt[nt[33]] |= tt[nt[25]] << tt[-nt[34]], tt[-nt[34]] += (tt[nt[25]] & nt[35]) > nt[36] ? nt[37] : nt[38]);
-                       do {
-                         Kt(tt[-nt[39]].push(tt[nt[33]] & nt[12]), tt[nt[33]] >>= nt[11], tt[-nt[34]] -= nt[11])
-                       } while (tt[-nt[34]] > nt[25]);
-                       tt[nt[25]] = -nt[2]
-                     } return tt[nt[25]] > -nt[2] && tt[-nt[39]].push((tt[nt[33]] | tt[nt[25]] << tt[-nt[34]]) & nt[12]), Mt(tt[-nt[39]])
-               }
- 
-               function kt(...kt) {
-                 return kt[nt[13]] = nt[2], typeof tt[kt[nt[1]]] === nt[18] ? tt[kt[nt[1]]] = Bt(rt[kt[nt[1]]]) : tt[kt[nt[1]]]
- ... (67 more removed lines; see GitHub link above)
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
```

#### 2040. `bundles/bloxd.io/main.js` (Changed code · before: `L30931-L30933` → after: `L30538-L30550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30538-L30550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30538-L30550) · [Before (L30931-L30933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30931-L30933)

```diff
- 
-                 function St(Bt) {
-                   return typeof tt[Bt] === nt[18] ? tt[Bt] = kt(rt[Bt]) : tt[Bt]
+                 static generate(...ZZ) {
+                   ZZ[CZ[13]] = CZ[2];
+                   const QZ = fZ(65537);
+                   let aZ, sZ;
+                   ZZ[CZ[5]] = CZ[17];
+                   do {
+                     hZ(aZ = this.randomPrime(ZZ[CZ[1]] / CZ[14]), sZ = this.randomPrime(ZZ[CZ[1]] / CZ[14]), ZZ[CZ[5]] = fZ.lcm(aZ.prev(), sZ.prev()))
+                   } while (fZ.gcd(QZ, ZZ[CZ[5]]).notEquals(CZ[2]) || aZ.minus(sZ).abs().shiftRight(ZZ[CZ[1]] / CZ[14] - 100).isZero());
+                   return {
+                     e: QZ,
+                     n: aZ.multiply(sZ),
+                     d: QZ.modInv(ZZ[CZ[5]])
+                   }
```

#### 2041. `bundles/bloxd.io/main.js` (Changed code · before: `L30935-L30992` → after: `L30552-L30604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30552-L30604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30552-L30604) · [Before (L30935-L30992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30935-L30992)

```diff
-                 Bt[nt[13]] = nt[1],
-                   function(...Bt) {
-                     function kt(...tt) {
-                       for (Kt(tt[nt[13]] = nt[2], tt[nt[2]] = 'iWYNDbhu#Tz$[6@?I)av~93tR/C:7wMx*.>VS}=GK2Ul!m(<poPBH,eyFk"jd]5`;nZQXf1EcO8_%sLAgq0J+^{&4|r', tt[nt[44]] = "" + (tt[nt[1]] || ""), tt[nt[4]] = tt[nt[44]].length, tt[nt[48]] = [], tt[nt[46]] = nt[1], tt[nt[47]] = nt[1] … [truncated]
-                         if (tt[nt[6]] = tt[nt[2]].indexOf(tt[nt[44]][tt[nt[11]]]), tt[nt[6]] !== -nt[2])
-                           if (tt[-nt[45]] < nt[1]) tt[-nt[45]] = tt[nt[6]];
-                           else {
-                             Kt(tt[-nt[45]] += tt[nt[6]] * nt[32], tt[nt[46]] |= tt[-nt[45]] << tt[nt[47]], tt[nt[47]] += (tt[-nt[45]] & nt[35]) > nt[36] ? nt[37] : nt[38]);
-                             do {
-                               Kt(tt[nt[48]].push(tt[nt[46]] & nt[12]), tt[nt[46]] >>= nt[11], tt[nt[47]] -= nt[11])
-                             } while (tt[nt[47]] > nt[25]);
-                             tt[-nt[45]] = -nt[2]
-                           } return tt[-nt[45]] > -nt[2] && tt[nt[48]].push((tt[nt[46]] | tt[-nt[45]] << tt[nt[47]]) & nt[12]), Mt(tt[nt[48]])
-                     }
- 
-                     function St(...Bt) {
- ... (42 more removed lines; see GitHub link above)
+                 static encrypt(...ZZ) {
+                   return ZZ[CZ[13]] = CZ[19], fZ(ZZ[CZ[1]]).modPow(ZZ[CZ[14]], ZZ[CZ[2]])
+                 }
+                 static decrypt(...ZZ) {
+                   return ZZ[CZ[13]] = CZ[19], fZ(ZZ[CZ[1]]).modPow(ZZ[CZ[2]], ZZ[CZ[14]])
+                 }
+                 static encode(...ZZ) {
+                   ZZ[CZ[13]] = CZ[2];
+                   const QZ = ZZ[CZ[1]].split("").map((ZZ => ZZ.charCodeAt())).join("");
+                   return fZ(QZ)
+                 }
+                 static decode(...ZZ) {
+                   ZZ[CZ[13]] = CZ[2];
+                   const fZ = ZZ[CZ[1]].toString();
+                   ZZ[CZ[2]] = "";
+                   for (let QZ = CZ[1]; QZ < fZ.length; QZ += CZ[14]) {
+ ... (37 more added lines; see GitHub link above)
```

#### 2042. `bundles/bloxd.io/main.js` (Changed code · before: `L30994-L30997` → after: `L30606-L30608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30606-L30608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30606-L30608) · [Before (L30994-L30997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L30994-L30997)

```diff
-                     function dt(...tt) {
-                       for (Kt(tt[nt[13]] = nt[2], tt[nt[2]] = Nt(tt[nt[1]]), tt[-nt[4]] = tt[nt[2]].length, tt[nt[60]] = -nt[2], tt[nt[10]] = nt[19], tt[nt[55]] = ""); ++tt[nt[60]] < tt[-nt[4]];) Kt(tt[nt[10]] = tt[nt[2]][tt[nt[60]]], tt[nt[55]] += Dt(tt[nt[10]]));
-                       return tt[nt[55]]
-                     }
+                   function aZ(...aZ) {
+                     return aZ[CZ[13]] = CZ[2], typeof ZZ[aZ[CZ[1]]] === CZ[16] ? ZZ[aZ[CZ[1]]] = QZ(fZ[aZ[CZ[1]]]) : ZZ[aZ[CZ[1]]]
+                   }
```

#### 2043. `bundles/bloxd.io/main.js` (Changed code · before: `L31000-L31020` → after: `L30612-L30623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30612-L30623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30612-L30623) · [Before (L31000-L31020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31000-L31020)

```diff
-                       if (kt[nt[13]] = nt[1], Bt[nt[14]] >= Bt[nt[16]]) {
-                         function St(...tt) {
-                           for (Kt(tt[nt[13]] = nt[2], tt[nt[5]] = 'rAxS!w>[aP]4vym|Olj?6d5<EQ{*2)~^K#qtLu}H;iU%B+C`03z1Z=8JoYI:pnW_9(,&.TR/F@N7$M"hGDsfVkXgbec', tt[nt[14]] = "" + (tt[nt[1]] || ""), tt[nt[4]] = tt[nt[14]].length, tt[nt[63]] = [], tt[-nt[57]] = nt[1], tt[-nt[62]] = … [truncated]
-                             if (tt[nt[55]] = tt[nt[5]].indexOf(tt[nt[14]][tt[nt[29]]]), tt[nt[55]] !== -nt[2])
-                               if (tt[nt[61]] < nt[1]) tt[nt[61]] = tt[nt[55]];
-                               else {
-                                 Kt(tt[nt[61]] += tt[nt[55]] * nt[32], tt[-nt[57]] |= tt[nt[61]] << tt[-nt[62]], tt[-nt[62]] += (tt[nt[61]] & nt[35]) > nt[36] ? nt[37] : nt[38]);
-                                 do {
-                                   Kt(tt[nt[63]].push(tt[-nt[57]] & nt[12]), tt[-nt[57]] >>= nt[11], tt[-nt[62]] -= nt[11])
-                                 } while (tt[-nt[62]] > nt[25]);
-                                 tt[nt[61]] = -nt[2]
-                               } return tt[nt[61]] > -nt[2] && tt[nt[63]].push((tt[-nt[57]] | tt[nt[61]] << tt[-nt[62]]) & nt[12]), Mt(tt[nt[63]])
-                         }
- 
-                         function Nt(Bt) {
-                           return typeof tt[Bt] === nt[18] ? tt[Bt] = St(rt[Bt]) : tt[Bt]
- ... (5 more removed lines; see GitHub link above)
+                       return QZ[CZ[13]] = CZ[2], typeof ZZ[QZ[CZ[1]]] === CZ[16] ? ZZ[QZ[CZ[1]]] = function(...ZZ) {
+                         for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[2]] = '_MgCNToYqjhPUeSpIXJGOAQWlVm.Kwa%xdEzD&*n(~r<1{Zs;b/vLt|@iuk5B^>RHf+Fc"y=[8:!]}`0,3$2?)4#679', ZZ[CZ[59]] = "" + (ZZ[CZ[1]] || ""), ZZ[CZ[19]] = ZZ[CZ[59]].length, ZZ[CZ[18]] = [], ZZ[CZ[31]] = CZ[1], ZZ[CZ[22]] = CZ … [truncated]
+                           if (ZZ[-CZ[60]] = ZZ[CZ[2]].indexOf(ZZ[CZ[59]][ZZ[CZ[46]]]), ZZ[-CZ[60]] !== -CZ[2])
+                             if (ZZ[-CZ[61]] < CZ[1]) ZZ[-CZ[61]] = ZZ[-CZ[60]];
+                             else {
+                               hZ(ZZ[-CZ[61]] += ZZ[-CZ[60]] * CZ[30], ZZ[CZ[31]] |= ZZ[-CZ[61]] << ZZ[CZ[22]], ZZ[CZ[22]] += (ZZ[-CZ[61]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
+                               do {
+                                 hZ(ZZ[CZ[18]].push(ZZ[CZ[31]] & CZ[12]), ZZ[CZ[31]] >>= CZ[11], ZZ[CZ[22]] -= CZ[11])
+                               } while (ZZ[CZ[22]] > CZ[24]);
+                               ZZ[-CZ[61]] = -CZ[2]
+                             } return ZZ[-CZ[61]] > -CZ[2] && ZZ[CZ[18]].push((ZZ[CZ[31]] | ZZ[-CZ[61]] << ZZ[CZ[22]]) & CZ[12]), vZ(ZZ[CZ[18]])
+                       }(fZ[QZ[CZ[1]]]) : ZZ[QZ[CZ[1]]]
```

#### 2044. `bundles/bloxd.io/main.js` (Changed code · before: `L31024-L31094` → after: `L30627-L30632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30627-L30632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30627-L30632) · [Before (L31024-L31094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31024-L31094)

```diff
-                       if (Kt(kt[nt[13]] = nt[1], kt[nt[68]] = nt[19], kt[nt[70]] = nt[19], kt[nt[14]] = nt[19], kt[nt[4]] = nt[19], kt[nt[48]] = nt[19]), Bt[nt[14]] > Bt[nt[16]]) {
-                         function St(...tt) {
-                           for (Kt(tt[nt[13]] = nt[2], tt[nt[67]] = 'TOcPjCkIJhoDlat0/ZY#GFg(d_v734snq;m>QBEKS@N~Ubru6M?R12LApf+ix:Ve{wWX[&^!y9*=}$5z.8)"<,%`|]H', tt[nt[65]] = "" + (tt[nt[1]] || ""), tt[nt[66]] = tt[nt[65]].length, tt[nt[48]] = [], tt[nt[8]] = nt[1], tt[nt[15]] =  … [truncated]
-                             if (tt[nt[41]] = tt[nt[67]].indexOf(tt[nt[65]][tt[nt[29]]]), tt[nt[41]] !== -nt[2])
-                               if (tt[nt[61]] < nt[1]) tt[nt[61]] = tt[nt[41]];
-                               else {
-                                 Kt(tt[nt[61]] += tt[nt[41]] * nt[32], tt[nt[8]] |= tt[nt[61]] << tt[nt[15]], tt[nt[15]] += (tt[nt[61]] & nt[35]) > nt[36] ? nt[37] : nt[38]);
-                                 do {
-                                   Kt(tt[nt[48]].push(tt[nt[8]] & nt[12]), tt[nt[8]] >>= nt[11], tt[nt[15]] -= nt[11])
-                                 } while (tt[nt[15]] > nt[25]);
-                                 tt[nt[61]] = -nt[2]
-                               } return tt[nt[61]] > -nt[2] && tt[nt[48]].push((tt[nt[8]] | tt[nt[61]] << tt[nt[15]]) & nt[12]), Mt(tt[nt[48]])
-                         }
- 
-                         function Nt(...Bt) {
-                           return Bt[nt[13]] = nt[2], typeof tt[Bt[nt[1]]] === nt[18] ? tt[Bt[nt[1]]] = St(rt[Bt[nt[1]]]) : tt[Bt[nt[1]]]
- ... (55 more removed lines; see GitHub link above)
+                       if (ZZ[CZ[13]] = CZ[2], !ZZ[CZ[1]]) return -CZ[2];
+                       const fZ = sZ(ZZ[CZ[1]].left),
+                         QZ = sZ(ZZ[CZ[1]].right),
+                         aZ = Math.abs(fZ - QZ);
+                       if (fZ === 1 / 0 || QZ === 1 / 0 || aZ > CZ[2]) return 1 / 0;
+                       return Math.max(fZ, QZ) + CZ[2]
```

#### 2045. `bundles/bloxd.io/main.js` (Changed code · before: `L31096-L31100` → after: `L30634-L30652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30634-L30652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30634-L30652) · [Before (L31096-L31100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31096-L31100)

```diff
- 
-                     function Wt(...tt) {
-                       for (Kt(tt[nt[13]] = nt[2], Bt[nt[48]] = Nt(tt[nt[1]]), Bt[nt[16]] = Bt[nt[48]].length, Bt[nt[14]] = nt[1], tt[nt[5]] = [], tt[nt[14]] = nt[19]);
-                         (tt[nt[14]] = it()) !== nt[40];) tt[nt[5]].push(tt[nt[14]]);
-                       return gt(tt[nt[5]])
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

#### 2046. `bundles/bloxd.io/main.js` (Changed code · before: `L31129` → after: `L30655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30655) · [Before (L31129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31129)

```diff
-                   kt(120) + nt[61] in it && St(), Wt = "v3"
+                   aZ(113) + "X" in uZ && sZ(), qZ = "v3"
```

#### 2047. `bundles/bloxd.io/main.js` (Changed code · before: `L31131-L31137` → after: `L30657-L30661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30657-L30661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30657-L30661) · [Before (L31131-L31137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31131-L31137)

```diff
-               }), nt[80]) {
-               function Zt(tt) {
-                 var rt, Bt, kt, St, Nt, gt, Lt;
-                 for (Kt(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = nt[1], Nt = nt[1], gt = -nt[2]), Lt = nt[1]; Lt < Bt; Lt++) {
-                   var Yt = 'juv,&1{5z#eCE|}kPODi%!+t/rgx4LJ9R0sWbQBpA"nN(o~_G)HTKwY<V;`=F[6MldhqX2I$]S3y>.7@?m:aZ*Uf^c8'.indexOf(rt[Lt]);
-                   if (Yt !== -nt[2])
-                     if (gt < nt[1]) gt = Yt;
+               }), CZ[44]) {
+               function oZ(...ZZ) {
+                 for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[5]] = 'KZ?GQAyw|R;8e~E0Hg+h"LXY6(B2t@}]vi$D4s1T=`Cnxrd>/ml#Vo!W<%&uf39N{)z:q5S.^[FJ7,*kjMbOpcUPaI_', ZZ[-CZ[62]] = "" + (ZZ[CZ[1]] || ""), ZZ[CZ[52]] = ZZ[-CZ[62]].length, ZZ[CZ[10]] = [], ZZ[CZ[48]] = CZ[1], ZZ[-CZ[64]] = CZ[1],  … [truncated]
+                   if (ZZ[CZ[63]] = ZZ[CZ[5]].indexOf(ZZ[-CZ[62]][ZZ[CZ[11]]]), ZZ[CZ[63]] !== -CZ[2])
+                     if (ZZ[CZ[24]] < CZ[1]) ZZ[CZ[24]] = ZZ[CZ[63]];
```

#### 2048. `bundles/bloxd.io/main.js` (Changed code · before: `L31139` → after: `L30663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30663) · [Before (L31139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31139)

```diff
-                       Kt(gt += Yt * nt[32], St |= gt << Nt, Nt += (gt & nt[35]) > nt[36] ? nt[37] : nt[38]);
+                       hZ(ZZ[CZ[24]] += ZZ[CZ[63]] * CZ[30], ZZ[CZ[48]] |= ZZ[CZ[24]] << ZZ[-CZ[64]], ZZ[-CZ[64]] += (ZZ[CZ[24]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
```

#### 2049. `bundles/bloxd.io/main.js` (Changed code · before: `L31141-L31146` → after: `L30665-L30668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30665-L30668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30665-L30668) · [Before (L31141-L31146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31141-L31146)

```diff
-                         Kt(kt.push(St & nt[12]), St >>= nt[11], Nt -= nt[11])
-                       } while (Nt > nt[25]);
-                       gt = -nt[2]
-                     }
-                 }
-                 return gt > -nt[2] && kt.push((St | gt << Nt) & nt[12]), Mt(kt)
+                         hZ(ZZ[CZ[10]].push(ZZ[CZ[48]] & CZ[12]), ZZ[CZ[48]] >>= CZ[11], ZZ[-CZ[64]] -= CZ[11])
+                       } while (ZZ[-CZ[64]] > CZ[24]);
+                       ZZ[CZ[24]] = -CZ[2]
+                     } return ZZ[CZ[24]] > -CZ[2] && ZZ[CZ[10]].push((ZZ[CZ[48]] | ZZ[CZ[24]] << ZZ[-CZ[64]]) & CZ[12]), vZ(ZZ[CZ[10]])
```

#### 2050. `bundles/bloxd.io/main.js` (Changed code · before: `L31149-L31150` → after: `L30671-L30672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30671-L30672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30671-L30672) · [Before (L31149-L31150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31149-L31150)

```diff
-               function Xt(...Bt) {
-                 return Bt[nt[13]] = nt[2], typeof tt[Bt[nt[1]]] === nt[18] ? tt[Bt[nt[1]]] = Zt(rt[Bt[nt[1]]]) : tt[Bt[nt[1]]]
+               function nZ(QZ) {
+                 return typeof ZZ[QZ] === CZ[16] ? ZZ[QZ] = oZ(fZ[QZ]) : ZZ[QZ]
```

#### 2051. `bundles/bloxd.io/main.js` (Changed code · before: `L31154-L31180` → after: `L30676-L30680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30676-L30680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30676-L30680) · [Before (L31154-L31180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31154-L31180)

```diff
-                 Kt(tt[nt[13]] = nt[1], tt[nt[85]] = function(...rt) {
-                   return Kt(rt[nt[13]] = nt[2], rt[-nt[81]] = []), (rt[nt[1]] === nt[2] || rt[nt[1]] >= nt[48]) && tt[-nt[82]](rt[-nt[81]], [], rt[nt[1]], nt[1]), rt[-nt[81]]
-                 }, tt[-nt[82]] = function(...rt) {
-                   for (rt[nt[13]] = nt[48], rt[nt[5]] = rt[nt[4]]; rt[nt[5]] < rt[nt[14]]; rt[nt[5]]++) {
-                     if (rt[nt[2]].length !== rt[nt[5]]) return;
-                     for (rt[nt[21]] = nt[1]; rt[nt[21]] < rt[nt[14]]; rt[nt[21]]++) tt[nt[16]](rt[nt[2]], [rt[nt[5]], rt[nt[21]]]) && (Kt(rt[nt[2]].push([rt[nt[5]], rt[nt[21]]]), tt[-nt[82]](rt[nt[1]], rt[nt[2]], rt[nt[14]], rt[nt[5]] + nt[2])), rt[nt[2]].length === rt[nt[14]] && … [truncated]
-                   }
-                 }, tt[nt[83]] = function(...tt) {
-                   for (Kt(tt[nt[13]] = nt[2], tt[nt[5]] = [], tt[nt[21]] = tt[nt[1]].length), tt[nt[16]] = nt[1]; tt[nt[16]] < tt[nt[21]]; tt[nt[16]]++)
-                     for (tt[nt[5]][tt[nt[16]]] = "", tt[-nt[84]] = nt[1]; tt[-nt[84]] < tt[nt[21]]; tt[-nt[84]]++) tt[nt[5]][tt[nt[16]]] += tt[nt[1]][tt[nt[16]]][nt[2]] === tt[-nt[84]] ? "Q" : ".";
-                   return tt[nt[5]]
-                 }, tt[nt[16]] = function(...tt) {
-                   for (Kt(tt[nt[13]] = nt[14], tt[nt[5]] = tt[nt[1]].length), tt[nt[4]] = nt[1]; tt[nt[4]] < tt[nt[5]]; tt[nt[4]]++) {
-                     if (tt[nt[1]][tt[nt[4]]][nt[1]] === tt[nt[2]][nt[1]] || tt[nt[1]][tt[nt[4]]][nt[2]] === tt[nt[2]][nt[2]]) return nt[40];
-                     if (Math.abs((tt[nt[1]][tt[nt[4]]][nt[1]] - tt[nt[2]][nt[1]]) / (tt[nt[1]][tt[nt[4]]][nt[2]] - tt[nt[2]][nt[2]])) === nt[2]) return nt[40]
-                   }
- ... (11 more removed lines; see GitHub link above)
+                 function aZ(...QZ) {
+                   return QZ[CZ[13]] = CZ[2], typeof ZZ[QZ[CZ[1]]] === CZ[16] ? ZZ[QZ[CZ[1]]] = function(...ZZ) {
+                     for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[2]] = '^THsomZaXABCgUSIPW.J,]@tzL1pn($~3q*iYl5O6y9R>/<_[%DExkbFM+rjVN`#wef7!v:;2h4QK?=Gcu{})08d|"&', ZZ[CZ[0]] = "" + (ZZ[CZ[1]] || ""), ZZ[CZ[52]] = ZZ[CZ[0]].length, ZZ[CZ[10]] = [], ZZ[CZ[31]] = CZ[1], ZZ[-CZ[65]] = CZ[1],  … [truncated]
+                       if (ZZ[CZ[6]] = ZZ[CZ[2]].indexOf(ZZ[CZ[0]][ZZ[CZ[11]]]), ZZ[CZ[6]] !== -CZ[2])
+                         if (ZZ[CZ[46]] < CZ[1]) ZZ[CZ[46]] = ZZ[CZ[6]];
```

#### 2052. `bundles/bloxd.io/main.js` (Changed code · before: `L31182` → after: `L30682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30682) · [Before (L31182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31182)

```diff
-                           Kt(tt[nt[61]] += tt[nt[41]] * nt[32], tt[nt[8]] |= tt[nt[61]] << tt[nt[15]], tt[nt[15]] += (tt[nt[61]] & nt[35]) > nt[36] ? nt[37] : nt[38]);
+                           hZ(ZZ[CZ[46]] += ZZ[CZ[6]] * CZ[30], ZZ[CZ[31]] |= ZZ[CZ[46]] << ZZ[-CZ[65]], ZZ[-CZ[65]] += (ZZ[CZ[46]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
```

#### 2053. `bundles/bloxd.io/main.js` (Changed code · before: `L31184-L31187` → after: `L30684-L30687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30684-L30687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30684-L30687) · [Before (L31184-L31187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31184-L31187)

```diff
-                             Kt(tt[nt[88]].push(tt[nt[8]] & nt[12]), tt[nt[8]] >>= nt[11], tt[nt[15]] -= nt[11])
-                           } while (tt[nt[15]] > nt[25]);
-                           tt[nt[61]] = -nt[2]
-                         } return tt[nt[61]] > -nt[2] && tt[nt[88]].push((tt[nt[8]] | tt[nt[61]] << tt[nt[15]]) & nt[12]), Mt(tt[nt[88]])
+                             hZ(ZZ[CZ[10]].push(ZZ[CZ[31]] & CZ[12]), ZZ[CZ[31]] >>= CZ[11], ZZ[-CZ[65]] -= CZ[11])
+                           } while (ZZ[-CZ[65]] > CZ[24]);
+                           ZZ[CZ[46]] = -CZ[2]
+                         } return ZZ[CZ[46]] > -CZ[2] && ZZ[CZ[10]].push((ZZ[CZ[31]] | ZZ[CZ[46]] << ZZ[-CZ[65]]) & CZ[12]), vZ(ZZ[CZ[10]])
```

#### 2054. `bundles/bloxd.io/main.js` (Changed code · before: `L31189-L31229` → after: `L30689-L30710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30689-L30710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30689-L30710) · [Before (L31189-L31229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31189-L31229)

```diff
-                 }(126) + "F" in it && function(...tt) {
-                   tt[nt[13]] = nt[1]
-                 }(), wt),
-                 [Xt(nt[89])]: Bt => {
-                   (function(...Bt) {
-                     return Bt[nt[13]] = nt[2], typeof tt[Bt[nt[1]]] === nt[18] ? tt[Bt[nt[1]]] = function(tt) {
-                       var rt, Bt, kt, St, Nt, gt, Lt;
-                       for (Kt(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = nt[1], Nt = nt[1], gt = -nt[2]), Lt = nt[1]; Lt < Bt; Lt++) {
-                         var Yt = 'CTW3YOtDSnMdmHapq5=oi&QRl;%*6zI2NcG#^euxBs$rjyE[.,U)>~h(Kfk}0"18{b9Vg7:F+L`AJZ!PXv|w]?@_4</'.indexOf(rt[Lt]);
-                         if (Yt !== -nt[2])
-                           if (gt < nt[1]) gt = Yt;
-                           else {
-                             Kt(gt += Yt * nt[32], St |= gt << Nt, Nt += (gt & nt[35]) > nt[36] ? nt[37] : nt[38]);
-                             do {
-                               Kt(kt.push(St & nt[12]), St >>= nt[11], Nt -= nt[11])
-                             } while (Nt > nt[25]);
- ... (25 more removed lines; see GitHub link above)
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
+ ... (6 more added lines; see GitHub link above)
```

#### 2055. `bundles/bloxd.io/main.js` (Changed code · before: `L31231-L31234` → after: `L30712-L30715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30712-L30715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30712-L30715) · [Before (L31231-L31234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31231-L31234)

```diff
-                     return Bt[nt[13]] = nt[2], typeof tt[Bt[nt[1]]] === nt[18] ? tt[Bt[nt[1]]] = function(...tt) {
-                       for (Kt(tt[nt[13]] = nt[2], tt[nt[31]] = 'q6z|y*HK2wP^n"x+(sr,Ick{7C9&p;t}mWY5_B/#AZ$<>8N)EL[~]ediJS3D%lF.Vb!U0:Qa=GMu`Rv4@gO1ThofXj?', tt[nt[95]] = "" + (tt[nt[1]] || ""), tt[nt[55]] = tt[nt[95]].length, tt[nt[71]] = [], tt[nt[8]] = nt[1], tt[nt[9]] = nt[1] … [truncated]
-                         if (tt[nt[41]] = tt[nt[31]].indexOf(tt[nt[95]][tt[-nt[96]]]), tt[nt[41]] !== -nt[2])
-                           if (tt[nt[25]] < nt[1]) tt[nt[25]] = tt[nt[41]];
+                     return QZ[CZ[13]] = CZ[2], typeof ZZ[QZ[CZ[1]]] === CZ[16] ? ZZ[QZ[CZ[1]]] = function(...ZZ) {
+                       for (hZ(ZZ[CZ[13]] = CZ[2], ZZ[CZ[2]] = '`89*5#70z4xH}K{p[C;SuPVBvOw.=h>N"XirmGf2MZ%gsn^3J]bcdLYkE6j!F:UD+/,yRt@&|(A<o?I_aQlT1We)$~q', ZZ[CZ[0]] = "" + (ZZ[CZ[1]] || ""), ZZ[-CZ[68]] = ZZ[CZ[0]].length, ZZ[CZ[10]] = [], ZZ[CZ[48]] = CZ[1], ZZ[CZ[32]] = CZ[1] … [truncated]
+                         if (ZZ[CZ[6]] = ZZ[CZ[2]].indexOf(ZZ[CZ[0]][ZZ[CZ[67]]]), ZZ[CZ[6]] !== -CZ[2])
+                           if (ZZ[CZ[24]] < CZ[1]) ZZ[CZ[24]] = ZZ[CZ[6]];
```

#### 2056. `bundles/bloxd.io/main.js` (Changed code · before: `L31236` → after: `L30717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30717) · [Before (L31236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31236)

```diff
-                             Kt(tt[nt[25]] += tt[nt[41]] * nt[32], tt[nt[8]] |= tt[nt[25]] << tt[nt[9]], tt[nt[9]] += (tt[nt[25]] & nt[35]) > nt[36] ? nt[37] : nt[38]);
+                             hZ(ZZ[CZ[24]] += ZZ[CZ[6]] * CZ[30], ZZ[CZ[48]] |= ZZ[CZ[24]] << ZZ[CZ[32]], ZZ[CZ[32]] += (ZZ[CZ[24]] & CZ[33]) > CZ[34] ? CZ[35] : CZ[36]);
```

#### 2057. `bundles/bloxd.io/main.js` (Changed code · before: `L31238-L31241` → after: `L30719-L30722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30719-L30722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30719-L30722) · [Before (L31238-L31241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31238-L31241)

```diff
-                               Kt(tt[nt[71]].push(tt[nt[8]] & nt[12]), tt[nt[8]] >>= nt[11], tt[nt[9]] -= nt[11])
-                             } while (tt[nt[9]] > nt[25]);
-                             tt[nt[25]] = -nt[2]
-                           } return tt[nt[25]] > -nt[2] && tt[nt[71]].push((tt[nt[8]] | tt[nt[25]] << tt[nt[9]]) & nt[12]), Mt(tt[nt[71]])
+                               hZ(ZZ[CZ[10]].push(ZZ[CZ[48]] & CZ[12]), ZZ[CZ[48]] >>= CZ[11], ZZ[CZ[32]] -= CZ[11])
+                             } while (ZZ[CZ[32]] > CZ[24]);
+                             ZZ[CZ[24]] = -CZ[2]
+                           } return ZZ[CZ[24]] > -CZ[2] && ZZ[CZ[10]].push((ZZ[CZ[48]] | ZZ[CZ[24]] << ZZ[CZ[32]]) & CZ[12]), vZ(ZZ[CZ[10]])
```

#### 2058. `bundles/bloxd.io/main.js` (Changed code · before: `L31244-L31257` → after: `L30725-L30727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30725-L30727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30725-L30727) · [Before (L31244-L31257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31244-L31257)

```diff
-                   return Bt[nt[13]] = nt[1], kt(nt[70]) in it && function(...Bt) {
-                     function St(...tt) {
-                       for (Kt(tt[nt[13]] = nt[2], tt[nt[97]] = '0u4y`]*^=;2%z/379.herZb1Dpd@QU)f|lWjTwS{i#KFOq"?ts+kom5RxJ8ENL~X:P}[A(HI_&aGn<v!V,BM6C>gYc$', tt[nt[21]] = "" + (tt[nt[1]] || ""), tt[nt[16]] = tt[nt[21]].length, tt[nt[48]] = [], tt[nt[33]] = nt[1], tt[-nt[98]] = nt … [truncated]
-                         if (tt[nt[41]] = tt[nt[97]].indexOf(tt[nt[21]][tt[nt[11]]]), tt[nt[41]] !== -nt[2])
-                           if (tt[nt[61]] < nt[1]) tt[nt[61]] = tt[nt[41]];
-                           else {
-                             Kt(tt[nt[61]] += tt[nt[41]] * nt[32], tt[nt[33]] |= tt[nt[61]] << tt[-nt[98]], tt[-nt[98]] += (tt[nt[61]] & nt[35]) > nt[36] ? nt[37] : nt[38]);
-                             do {
-                               Kt(tt[nt[48]].push(tt[nt[33]] & nt[12]), tt[nt[33]] >>= nt[11], tt[-nt[98]] -= nt[11])
-                             } while (tt[-nt[98]] > nt[25]);
-                             tt[nt[61]] = -nt[2]
-                           } return tt[nt[61]] > -nt[2] && tt[nt[48]].push((tt[nt[33]] | tt[nt[61]] << tt[-nt[98]]) & nt[12]), Mt(tt[nt[48]])
-                     }
- 
+                   if (QZ[CZ[13]] = CZ[2], aZ(125) + "0" in uZ && function(...ZZ) {
+                       ZZ[CZ[13]] = CZ[1]
+                     }(), qZ === CZ[54]) {
```

#### 2059. `bundles/bloxd.io/main.js` (Changed code · before: `L31259-L31326` → after: `L30729-L30738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30729-L30738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30729-L30738) · [Before (L31259-L31326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31259-L31326)

```diff
-                       return Bt[nt[13]] = nt[2], typeof tt[Bt[nt[1]]] === nt[18] ? tt[Bt[nt[1]]] = St(rt[Bt[nt[1]]]) : tt[Bt[nt[1]]]
-                     }
-                     Bt[nt[13]] = nt[1],
-                       function(Bt) {
-                         var St, Nt, gt, Lt;
- 
-                         function Yt(...tt) {
-                           for (Kt(tt[nt[13]] = nt[2], tt[-nt[101]] = '*`:]u5vw"}=9/ZMGRm(4hCk76~N&I@goYlB0pr$#_E18^XOdqT3[n%W2P.Vf{LHt?xDUisb!aFc,ey+<A)K;|Jj>SQz', tt[-nt[99]] = "" + (tt[nt[1]] || ""), tt[nt[100]] = tt[-nt[99]].length, tt[nt[48]] = [], tt[nt[33]] = nt[1], tt[nt[1 … [truncated]
-                             if (tt[-nt[102]] = tt[-nt[101]].indexOf(tt[-nt[99]][tt[nt[11]]]), tt[-nt[102]] !== -nt[2])
-                               if (tt[nt[61]] < nt[1]) tt[nt[61]] = tt[-nt[102]];
-                               else {
-                                 Kt(tt[nt[61]] += tt[-nt[102]] * nt[32], tt[nt[33]] |= tt[nt[61]] << tt[nt[15]], tt[nt[15]] += (tt[nt[61]] & nt[35]) > nt[36] ? nt[37] : nt[38]);
-                                 do {
-                                   Kt(tt[nt[48]].push(tt[nt[33]] & nt[12]), tt[nt[33]] >>= nt[11], tt[nt[15]] -= nt[11])
-                                 } while (tt[nt[15]] > nt[25]);
-                                 tt[nt[61]] = -nt[2]
- ... (52 more removed lines; see GitHub link above)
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

#### 2060. `bundles/bloxd.io/main.js` (Changed code · before: `L31329-L31356` → after: `L30767-L30769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30767-L30769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30767-L30769) · [Before (L31329-L31356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31329-L31356)

```diff
-                         function Zt() {
-                           var Bt;
-                           if (Lt >= gt) {
-                             function St(tt) {
-                               var rt, Bt, kt, St, Nt, gt, Lt, Yt = 'M+kATJOea/`>5cp}gx8zWu3L2,iK(mR]jFC~<So1nE^B$0_tsf)PqXDH#N*yY{;4V@dvr9&.whIl7Z"|6!%[=?G:UQb';
-                               for (Kt(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = nt[1], Nt = nt[1], gt = -nt[2]), Lt = nt[1]; Lt < Bt; Lt++) {
-                                 var Dt = Yt.indexOf(rt[Lt]);
-                                 if (Dt !== -nt[2])
-                                   if (gt < nt[1]) gt = Dt;
-                                   else {
-                                     Kt(gt += Dt * nt[32], St |= gt << Nt, Nt += (gt & nt[35]) > nt[36] ? nt[37] : nt[38]);
-                                     do {
-                                       Kt(kt.push(St & nt[12]), St >>= nt[11], Nt -= nt[11])
-                                     } while (Nt > nt[25]);
-                                     gt = -nt[2]
-                                   }
- ... (12 more removed lines; see GitHub link above)
+                       function sZ(...QZ) {
+                         return QZ[CZ[13]] = CZ[2], typeof ZZ[QZ[CZ[1]]] === CZ[16] ? ZZ[QZ[CZ[1]]] = aZ(fZ[QZ[CZ[1]]]) : ZZ[QZ[CZ[1]]]
+                       }
```

#### 2061. `bundles/bloxd.io/main.js` (Changed code · before: `L31358-L31370` → after: `L30771-L30776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30771-L30776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30771-L30776) · [Before (L31358-L31370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31358-L31370)

```diff
-                         function Xt(...Bt) {
-                           function kt(...tt) {
-                             for (Kt(tt[nt[13]] = nt[2], tt[nt[2]] = '=Pg/C?[lJuOj4MW(Va5KA%_dE7vr+@{NDwf#q.^HeQXGm!}]TocLIt|:~xBSys$9h;zY3n`FUpZ8i&"6,R20b1)*>k<', tt[nt[14]] = "" + (tt[nt[1]] || ""), tt[nt[115]] = tt[nt[14]].length, tt[nt[10]] = [], tt[nt[8]] = nt[1], tt[nt[15]]  … [truncated]
-                               if (tt[nt[41]] = tt[nt[2]].indexOf(tt[nt[14]][tt[nt[11]]]), tt[nt[41]] !== -nt[2])
-                                 if (tt[nt[61]] < nt[1]) tt[nt[61]] = tt[nt[41]];
-                                 else {
-                                   Kt(tt[nt[61]] += tt[nt[41]] * nt[32], tt[nt[8]] |= tt[nt[61]] << tt[nt[15]], tt[nt[15]] += (tt[nt[61]] & nt[35]) > nt[36] ? nt[37] : nt[38]);
-                                   do {
-                                     Kt(tt[nt[10]].push(tt[nt[8]] & nt[12]), tt[nt[8]] >>= nt[11], tt[nt[15]] -= nt[11])
-                                   } while (tt[nt[15]] > nt[25]);
-                                   tt[nt[61]] = -nt[2]
-                                 } return tt[nt[61]] > -nt[2] && tt[nt[10]].push((tt[nt[8]] | tt[nt[61]] << tt[nt[15]]) & nt[12]), Mt(tt[nt[10]])
-                           }
+                       function GZ(...ZZ) {
+                         ZZ[CZ[13]] = CZ[2];
+                         const fZ = {};
+                         for (let QZ of ZZ[CZ[1]].replace(/[^w]/g, "").toLowerCase()) fZ[QZ] = fZ[QZ] + CZ[2] || CZ[2];
+                         return fZ
+                       }
```

#### 2062. `bundles/bloxd.io/main.js` (Changed code · before: `L31372-L31391` → after: `L30778-L30785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30778-L30785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30778-L30785) · [Before (L31372-L31391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31372-L31391)

```diff
-                           function St(...Bt) {
-                             return Bt[nt[13]] = nt[2], typeof tt[Bt[nt[1]]] === nt[18] ? tt[Bt[nt[1]]] = kt(rt[Bt[nt[1]]]) : tt[Bt[nt[1]]]
-                           }
-                           if (Bt[nt[13]] = nt[1], Kt(Bt[-nt[116]] = nt[19], Bt[nt[16]] = nt[19], Bt[nt[14]] = nt[19], Bt[nt[125]] = nt[19], Bt[nt[15]] = nt[19]), Lt > gt) {
-                             function Yt(tt) {
-                               var rt, Bt, kt, St, Nt, gt, Lt, Yt = 'H+u"v(be%*f^np@]_.IMKdOl7P5EDG[!WN:wCx`&q/Ta3=sQ)V0y,zF61U?o<t8LZY#{ckJ2$mX9S4r|iBj}~Ah>Rg;';
-                               for (Kt(rt = "" + (tt || ""), Bt = rt.length, kt = [], St = nt[1], Nt = nt[1], gt = -nt[2]), Lt = nt[1]; Lt < Bt; Lt++) {
-                                 var Dt = Yt.indexOf(rt[Lt]);
-                                 if (Dt !== -nt[2])
-                                   if (gt < nt[1]) gt = Dt;
-                                   else {
-                                     Kt(gt += Dt * nt[32], St |= gt << Nt, Nt += (gt & nt[35]) > nt[36] ? nt[37] : nt[38]);
-                                     do {
-                                       Kt(kt.push(St & nt[12]), St >>= nt[11], Nt -= nt[11])
-                                     } while (Nt > nt[25]);
-                                     gt = -nt[2]
- ... (4 more removed lines; see GitHub link above)
+                       function pZ(...ZZ) {
+                         ZZ[CZ[13]] = CZ[14];
+                         const fZ = buildCharMap(ZZ[CZ[1]]),
+                           QZ = buildCharMap(ZZ[CZ[2]]);
+                         for (let aZ in fZ)
+                           if (fZ[aZ] !== QZ[aZ]) return CZ[42];
+                         return Object.keys(fZ).length !== Object.keys(QZ).length ? CZ[42] : CZ[44]
+                       }
```

#### 2063. `bundles/bloxd.io/main.js` (Changed code · before: `L31393-L31414` → after: `L30787-L30790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30787-L30790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30787-L30790) · [Before (L31393-L31414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31393-L31414)

```diff
-                             function Dt(Bt) {
-                               return typeof tt[Bt] === nt[18] ? tt[Bt] = Yt(rt[Bt]) : tt[Bt]
-                             }
-                             throw Error(Dt(142))
-                           }
-                           if (Lt == gt) return nt[40];
-                           if (Kt(Bt[-nt[116]] = Nt[Lt] & nt[12], Lt++), (Bt[-nt[116]] & nt[57]) == nt[1]) return Bt[-nt[116]];
-                           if ((Bt[-nt[116]] & nt[69]) == nt[64]) {
-                             if (Kt(Bt[nt[16]] = Zt(), Bt[nt[15]] = (Bt[-nt[116]] & nt[58]) << nt[9] | Bt[nt[16]]), Bt[nt[15]] >= nt[57]) return Bt[nt[15]];
-                             {
-                               function dt(...tt) {
-                                 for (Kt(tt[nt[13]] = nt[2], tt[-nt[117]] = 'v0z^mqZu3BN)59R:%7bpY#1ieHlJ!o8}Wdh{gya*C~PXA|jnISE`[.k<t2s4(DLMf,]w="TGVc_rQ;KOF?U+6x/$&>@', tt[nt[14]] = "" + (tt[nt[1]] || ""), tt[nt[6]] = tt[nt[14]].length, tt[nt[119]] = [], tt[nt[8]] = nt[1], tt[nt … [truncated]
-                                   if (tt[nt[118]] = tt[-nt[117]].indexOf(tt[nt[14]][tt[nt[29]]]), tt[nt[118]] !== -nt[2])
-                                     if (tt[nt[25]] < nt[1]) tt[nt[25]] = tt[nt[118]];
-                                     else {
-                                       Kt(tt[nt[25]] += tt[nt[118]] * nt[32], tt[nt[8]] |= tt[nt[25]] << tt[nt[9]], tt[nt[9]] += (tt[nt[25]] & nt[35]) > nt[36] ? nt[37] : nt[38]);
- ... (6 more removed lines; see GitHub link above)
+                       function yZ(...ZZ) {
+                         ZZ[CZ[13]] = CZ[2];
+                         return rZ(ZZ[CZ[1]]) !== 1 / 0
+                       }
```

#### 2064. `bundles/bloxd.io/main.js` (Changed code · before: `L31416-L31436` → after: `L30792-L30818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30792-L30818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30792-L30818) · [Before (L31416-L31436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31416-L31436)

```diff
-                               function xt(...Bt) {
-                                 return Bt[nt[13]] = nt[2], typeof tt[Bt[nt[1]]] === nt[18] ? tt[Bt[nt[1]]] = dt(rt[Bt[nt[1]]]) : tt[Bt[nt[1]]]
-                               }
-                               throw Error(xt(143))
-                             }
-                           }
-                           if ((Bt[-nt[116]] & nt[72]) == nt[69]) {
-                             if (Kt(Bt[nt[16]] = Zt(), Bt[nt[14]] = Zt(), Bt[nt[15]] = (Bt[-nt[116]] & nt[59]) << nt[26] | Bt[nt[16]] << nt[9] | Bt[nt[14]]), Bt[nt[15]] >= nt[120]) return Ut(Bt[nt[15]]), Bt[nt[15]];
-                             {
-                               function it(...tt) {
-                                 for (Kt(tt[nt[13]] = nt[2], tt[nt[2]] = 'KPtmiOLys1uk52)j*o[n3QDqdfGIwH]eCS:/(BcM,=lAE?6!%rZhaRTY`xv+X{J~^8bpUVW"&@>|_z.7;9}F#N<04$g', tt[nt[21]] = "" + (tt[nt[1]] || ""), tt[nt[16]] = tt[nt[21]].length, tt[nt[10]] = [], tt[-nt[121]] = nt[1], tt[-n … [truncated]
-                                   if (tt[-nt[37]] = tt[nt[2]].indexOf(tt[nt[21]][tt[-nt[122]]]), tt[-nt[37]] !== -nt[2])
-                                     if (tt[nt[61]] < nt[1]) tt[nt[61]] = tt[-nt[37]];
-                                     else {
-                                       Kt(tt[nt[61]] += tt[-nt[37]] * nt[32], tt[-nt[121]] |= tt[nt[61]] << tt[-nt[123]], tt[-nt[123]] += (tt[nt[61]] & nt[35]) > nt[36] ? nt[37] : nt[38]);
-                                       do {
- ... (5 more removed lines; see GitHub link above)
+                       function rZ(...ZZ) {
+                         if (ZZ[CZ[13]] = CZ[2], !ZZ[CZ[1]]) return -CZ[2];
+                         const fZ = rZ(ZZ[CZ[1]].left),
+                           QZ = rZ(ZZ[CZ[1]].right),
+                           aZ = Math.abs(fZ - QZ);
+                         if (fZ === 1 / 0 || QZ === 1 / 0 || aZ > CZ[2]) return 1 / 0;
+                         return Math.max(fZ, QZ) + CZ[2]
+                       }
+                       QZ[CZ[13]] = CZ[1], window[sZ(133) + sZ(134) + sZ(135) + CZ[87]] = {
+                         buildCharacterMap: GZ,
+                         isAnagrams: pZ,
+                         isBalanced: yZ,
+                         getHeightBalanced: rZ
+                       }
+                     }(), qZ === CZ[54]) {
+                     function aZ(...ZZ) {
+ ... (11 more added lines; see GitHub link above)
```

#### 2065. `bundles/bloxd.io/main.js` (Changed code · before: `L31438-L31446` → after: `L30820-L30822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30820-L30822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30820-L30822) · [Before (L31438-L31446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31438-L31446)

```diff
-                               function Wt(...Bt) {
-                                 return Bt[nt[13]] = nt[2], typeof tt[Bt[nt[1]]] === nt[18] ? tt[Bt[nt[1]]] = it(rt[Bt[nt[1]]]) : tt[Bt[nt[1]]]
-                               }
-                               throw Error(Wt(144))
-                             }
-                           }
-                           if ((Bt[-nt[116]] & nt[124]) == nt[72] && (Kt(Bt[nt[16]] = Zt(), Bt[nt[14]] = Zt(), Bt[nt[125]] = Zt(), Bt[nt[15]] = (Bt[-nt[116]] & nt[25]) << nt[7] | Bt[nt[16]] << nt[26] | Bt[nt[14]] << nt[9] | Bt[nt[125]]), Bt[nt[15]] >= nt[51] && Bt[nt[15]] <= nt[12 … [truncated]
-                           throw Error(St(145))
-                         }
+                     function sZ(...QZ) {
+                       return QZ[CZ[13]] = CZ[2], typeof ZZ[QZ[CZ[1]]] === CZ[16] ? ZZ[QZ[CZ[1]]] = aZ(fZ[QZ[CZ[1]]]) : ZZ[QZ[CZ[1]]]
+                     }
```

#### 2066. `bundles/bloxd.io/main.js` (Changed code · before: `L31448-L31472` → after: `L30824-L30830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30824-L30830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30824-L30830) · [Before (L31448-L31472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31448-L31472)

```diff
-                         function Qt(...tt) {
-                           for (Kt(tt[nt[13]] = nt[2], Nt = dt(tt[nt[1]]), gt = Nt.length, Lt = nt[1], tt[nt[2]] = [], tt[nt[14]] = nt[19]);
-                             (tt[nt[14]] = Xt()) !== nt[40];) tt[nt[2]].push(tt[nt[14]]);
-                           return xt(tt[nt[2]])
-                         }
-                         St = String.fromCharCode, Kt(Nt = void 0, gt = void 0, Lt = void 0), Kt(Bt.version = Dt(146), Bt.encode = ft, Bt.decode = Qt)
-                       }(typeof exports === Nt(147) + Nt(148) ? this.utf8 = {} : exports)
-                   }(), ht
-                 },
-                 [Xt(nt[89])]: tt => {
-                   if (Wt === nt[79]) {
-                     function rt() {
-                       var tt;
-                       Kt(tt = function(...rt) {
-                         if (Kt(rt[nt[13]] = nt[4], rt[nt[5]] = {}), rt[nt[1]][rt[nt[2]] + rt[nt[14]]] !== nt[19]) return rt[nt[1]][rt[nt[2]] + rt[nt[14]]];
-                         if (rt[nt[2]] === rt[nt[14]]) return nt[80];
- ... (9 more removed lines; see GitHub link above)
+                     function GZ(...ZZ) {
+                       function fZ() {}
+                       ZZ[CZ[13]] = CZ[1], hZ(ZZ[CZ[93]] = function(ZZ, QZ) {
+                         var aZ, sZ, GZ, pZ, yZ, rZ = CZ[1];
+                         for (hZ(aZ = CZ[1], sZ = new fZ(CZ[1]), GZ = sZ, pZ = ZZ, yZ = QZ); pZ !== CZ[91] || yZ !== CZ[91];) hZ(aZ = (pZ ? pZ.val : CZ[1]) + (yZ ? yZ.val : CZ[1]) + rZ, rZ = Math.floor(aZ / CZ[92]), GZ.next = new fZ(aZ % CZ[92]), GZ = GZ.next, pZ = pZ ? pZ.next :  … [truncated]
+                         return rZ && (GZ.next = new fZ(rZ)), sZ.next
+                       }, console.log(ZZ[CZ[93]]))
```

#### 2067. `bundles/bloxd.io/main.js` (Changed code · before: `L31474` → after: `L30832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30832) · [Before (L31474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31474)

```diff
-                     Xt(nt[43]) + "5" in it && rt(), Wt = "v5"
+                     sZ(136) + "u" in uZ && GZ(), qZ = "v5"
```

#### 2068. `bundles/bloxd.io/main.js` (Changed code · before: `L31476` → after: `L30834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30834) · [Before (L31476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31476)

```diff
-                   ht = tt
+                   bZ = QZ[CZ[1]]
```

#### 2069. `bundles/bloxd.io/main.js` (Changed code · before: `L31478` → after: `L30836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30836) · [Before (L31478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31478)

```diff
-                 [Xt(nt[128]) + Xt(nt[34])]: nt[80]
+                 [nZ(CZ[94]) + nZ(CZ[95])]: CZ[44]
```

#### 2070. `bundles/bloxd.io/main.js` (Changed code · before: `L31488-L31490` → after: `L30846-L30848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30846-L30848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30846-L30848) · [Before (L31488-L31490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31488-L31490)

```diff
-             c: () => Nt,
-             e: () => gt,
-             i: () => Lt
+             d: () => GZ,
+             h: () => pZ,
+             k: () => yZ
```

#### 2071. `bundles/bloxd.io/main.js` (Changed code · before: `L31492-L31493` → after: `L30850-L30851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30850-L30851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30850-L30851) · [Before (L31492-L31493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31492-L31493)

```diff
-           var kt = Bt(1525),
-             St = Bt(112);
+           var aZ = QZ(1573),
+             sZ = QZ(116);
```

#### 2072. `bundles/bloxd.io/main.js` (Changed code · before: `L31501` → after: `L30859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30859) · [Before (L31501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31501)

```diff
-             return null !== Bt ? Bt : Object.values(rt).includes(tt) ? tt : (0, kt.c)(tt, !St.featureFlags.canSeeRealPlayerNames)
+             return null !== QZ ? QZ : Object.values(fZ).includes(ZZ) ? ZZ : (0, aZ.e)(ZZ, !sZ.featureFlags.canSeeRealPlayerNames)
```

#### 2073. `bundles/bloxd.io/main.js` (Changed code · before: `L31509` → after: `L30867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30867) · [Before (L31509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31509)

```diff
-                 Bt[kt] = "object" === typeof St && null !== St && "entityName" in St ? gt(St.entityName, rt) : String(null !== St && void 0 !== St ? St : "")
+                 QZ[aZ] = "object" === typeof sZ && null !== sZ && "entityName" in sZ ? pZ(sZ.entityName, fZ) : String(null !== sZ && void 0 !== sZ ? sZ : "")
```

#### 2074. `bundles/bloxd.io/main.js` (Changed code · before: `L31513` → after: `L30871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30871) · [Before (L31513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31513)

```diff
-         }, , , , , , , (tt, rt, Bt) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 2075. `bundles/bloxd.io/main.js` (Changed code · before: `L31515-L31517` → after: `L30873-L30874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30873-L30874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30873-L30874) · [Before (L31515-L31517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31515-L31517)

```diff
-             c: () => nt,
-             d: () => Yt,
-             h: () => gt,
+             e: () => CZ,
+             i: () => rZ,
```

#### 2076. `bundles/bloxd.io/main.js` (Changed code · before: `L31519-L31520` → after: `L30876-L30878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30876-L30878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30876-L30878) · [Before (L31519-L31520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31519-L31520)

```diff
-             o: () => dt,
-             q: () => xt
+             m: () => GZ,
+             q: () => gZ,
+             u: () => IZ
```

#### 2077. `bundles/bloxd.io/main.js` (Changed code · before: `L31522-L31523` → after: `L30880-L30881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30880-L30881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30880-L30881) · [Before (L31522-L31523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31522-L31523)

```diff
-           var kt = Bt(155),
-             St = Bt(1494);
+           var aZ = QZ(167),
+             sZ = QZ(1546);
```

#### 2078. `bundles/bloxd.io/main.js` (Changed code · before: `L31530` → after: `L30888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30888) · [Before (L31530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31530)

```diff
-             return `${(0,kt.Pb)(kt.Uc)}${(0,kt.Pb)(kt.Xc)}${tt}`
+             return `${(0,aZ.Yb)(aZ.Zc)}${(0,aZ.Yb)(aZ.$c)}${ZZ}`
```

#### 2079. `bundles/bloxd.io/main.js` (Changed code · before: `L31539-L31543` → after: `L30897-L30901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30897-L30901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30897-L30901) · [Before (L31539-L31543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31539-L31543)

```diff
-               Yt = null === rt ? Nt : `${Nt}:${rt}`,
-               Dt = null === rt ? gt : `${gt}:${rt}`,
-               dt = (0, St.d)(Yt, 0, kt.Uc.length),
-               xt = (0, St.d)(Dt, 0, kt.Xc.length),
-               nt = `${kt.Uc[dt]}${kt.Xc[xt]}`;
+               rZ = null === fZ ? GZ : `${GZ}:${fZ}`,
+               NZ = null === fZ ? pZ : `${pZ}:${fZ}`,
+               gZ = (0, sZ.e)(rZ, 0, aZ.Zc.length),
+               IZ = (0, sZ.e)(NZ, 0, aZ.$c.length),
+               CZ = `${aZ.Zc[gZ]}${aZ.$c[IZ]}`;
```

#### 2080. `bundles/bloxd.io/main.js` (Changed code · before: `L31545` → after: `L30903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30903) · [Before (L31545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31545)

```diff
-             return `${nt}${(0,St.d)(`${tt}:${rt}`,0,Math.pow(10,Lt))}`
+             return `${CZ}${(0,sZ.e)(`${ZZ}:${fZ}`,0,Math.pow(10,yZ))}`
```

#### 2081. `bundles/bloxd.io/main.js` (Changed code · before: `L31561-L31564` → after: `L30919-L30922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30919-L30922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30919-L30922) · [Before (L31561-L31564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31561-L31564)

```diff
-           kt.Uc.forEach((tt => {
-             if (tt.length > 7) throw new Error(`random name adjective ${tt} is too long`)
-           })), kt.Xc.forEach((tt => {
-             if (tt.length > 7) throw new Error(`random name noun ${tt} is too long`)
+           aZ.Zc.forEach((ZZ => {
+             if (ZZ.length > 7) throw new Error(`random name adjective ${ZZ} is too long`)
+           })), aZ.$c.forEach((ZZ => {
+             if (ZZ.length > 7) throw new Error(`random name noun ${ZZ} is too long`)
```

#### 2082. `bundles/bloxd.io/main.js` (Changed code · before: `L31566` → after: `L30924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30924) · [Before (L31566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31566)

```diff
-         }, , , , , , , , (tt, rt, Bt) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 2083. `bundles/bloxd.io/main.js` (Changed code · before: `L31568` → after: `L30926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30926) · [Before (L31568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31568)

```diff
-             b: () => Wt
+             c: () => qZ
```

#### 2084. `bundles/bloxd.io/main.js` (Changed code · before: `L31570-L31572` → after: `L30928-L30930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30928-L30930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30928-L30930) · [Before (L31570-L31572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31570-L31572)

```diff
-           var kt = Bt(1540),
-             St = Bt(69),
-             Nt = Bt(1313),
+           var aZ = QZ(1581),
+             sZ = QZ(74),
+             GZ = QZ(1360),
```

#### 2085. `bundles/bloxd.io/main.js` (Changed code · before: `L31574-L31577` → after: `L30932-L30935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30932-L30935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30932-L30935) · [Before (L31574-L31577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31574-L31577)

```diff
-             Lt = Bt(1559),
-             Yt = Bt(13),
-             Dt = Bt(1564),
-             dt = Bt(1567);
+             yZ = QZ(1590),
+             rZ = QZ(20),
+             NZ = QZ(1593),
+             gZ = QZ(1595);
```

#### 2086. `bundles/bloxd.io/main.js` (Changed code · before: `L31580` → after: `L30938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30938) · [Before (L31580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31580)

```diff
-             return Array.from(tt.querySelectorAll(dt.d)).filter((tt => tt.tabIndex >= 0 && !tt.matches(":disabled") && (!("checkVisibility" in tt) || tt.checkVisibility())))
+             return Array.from(ZZ.querySelectorAll(gZ.c)).filter((ZZ => ZZ.tabIndex >= 0 && !ZZ.matches(":disabled") && (!("checkVisibility" in ZZ) || ZZ.checkVisibility())))
```

#### 2087. `bundles/bloxd.io/main.js` (Changed code · before: `L31594-L31595` → after: `L30952-L30953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30952-L30953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30952-L30953) · [Before (L31594-L31595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31594-L31595)

```diff
-           var Mt = Bt(1573),
-             it = Bt(1338);
+           var vZ = QZ(1597),
+             uZ = QZ(1395);
```

#### 2088. `bundles/bloxd.io/main.js` (Changed code · before: `L31615-L31616` → after: `L30973-L30974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30973-L30974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L30973-L30974) · [Before (L31615-L31616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31615-L31616)

```diff
-               } = (0, Mt.b)();
-             (0, Lt.z)("popup", wt, Zt ? null : Bt),
+               } = (0, vZ.d)();
+             (0, yZ.p)("popup", cZ, oZ ? null : QZ),
```

#### 2089. `bundles/bloxd.io/main.js` (Changed code · before: `L31651` → after: `L31009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31009) · [Before (L31651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31651)

```diff
-             } = (0, Yt.j)(["isTouchScreen"]), ct = Xt && Pt;
+             } = (0, rZ.p)(["isTouchScreen"]), LZ = nZ && SZ;
```

#### 2090. `bundles/bloxd.io/main.js` (Changed code · before: `L31656` → after: `L31014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31014) · [Before (L31656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31656)

```diff
-               const Bt = (0, Dt.c)((Bt => {
+               const QZ = (0, NZ.d)((QZ => {
```

#### 2091. `bundles/bloxd.io/main.js` (Changed code · before: `L31661` → after: `L31019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31019) · [Before (L31661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31661)

```diff
-                 if (tt.style.top = `${kt}px`, tt.style.height = `${St}px`, tt.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${kt}px - ${St}px)))`, St !== rt) {
+                 if (ZZ.style.top = `${aZ}px`, ZZ.style.height = `${sZ}px`, ZZ.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${aZ}px - ${sZ}px)))`, sZ !== fZ) {
```

#### 2092. `bundles/bloxd.io/main.js` (Changed code · before: `L31693` → after: `L31051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31051) · [Before (L31693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31693)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${Wt}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${qZ}`,
```

#### 2093. `bundles/bloxd.io/main.js` (Changed code · before: `L31699` → after: `L31057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31057) · [Before (L31699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31699)

```diff
-         }, , , , , , , (tt, rt, Bt) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 2094. `bundles/bloxd.io/main.js` (Changed code · before: `L31703` → after: `L31061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31061) · [Before (L31703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31703)

```diff
-           var kt = Bt(1313),
+           var aZ = QZ(1360),
```

#### 2095. `bundles/bloxd.io/main.js` (Changed code · before: `L31705-L31708` → after: `L31063-L31066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31063-L31066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31063-L31066) · [Before (L31705-L31708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31705-L31708)

```diff
-             Nt = Bt(69),
-             gt = Bt(1547),
-             Lt = Bt(1550),
-             Yt = Bt(1338);
+             GZ = QZ(74),
+             pZ = QZ(1584),
+             yZ = QZ(1588),
+             rZ = QZ(1395);
```

#### 2096. `bundles/bloxd.io/main.js` (Changed code · before: `L31713` → after: `L31071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31071) · [Before (L31713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31713)

```diff
-             Bt || null !== tt.currentTarget.querySelector("[data-pressing]") || Lt.f.onPointerDown(tt), Bt || 0 !== tt.button || "touch" === tt.pointerType || (0, gt.b)(tt.currentTarget)
+             QZ || null !== ZZ.currentTarget.querySelector("[data-pressing]") || yZ.e.onPointerDown(ZZ), QZ || 0 !== ZZ.button || "touch" === ZZ.pointerType || (0, pZ.b)(ZZ.currentTarget)
```

#### 2097. `bundles/bloxd.io/main.js` (Changed code · before: `L31739-L31740` → after: `L31097-L31098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31097-L31098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31097-L31098) · [Before (L31739-L31740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31739-L31740)

```diff
-                 onPointerUp: xt(Lt.f.onPointerUp, it.onPointerUp),
-                 onPointerCancel: xt(Lt.f.onPointerCancel, it.onPointerCancel),
+                 onPointerUp: IZ(yZ.e.onPointerUp, uZ.onPointerUp),
+                 onPointerCancel: IZ(yZ.e.onPointerCancel, uZ.onPointerCancel),
```

#### 2098. `bundles/bloxd.io/main.js` (Changed code · before: `L31742` → after: `L31100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31100) · [Before (L31742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31742)

```diff
-                   Lt.f.onPointerLeave(tt), (0, gt.d)(tt.currentTarget)
+                   yZ.e.onPointerLeave(ZZ), (0, pZ.e)(ZZ.currentTarget)
```

#### 2099. `bundles/bloxd.io/main.js` (Changed code · before: `L31744-L31745` → after: `L31102-L31103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31102-L31103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31102-L31103) · [Before (L31744-L31745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31744-L31745)

```diff
-                 onClickCapture: xt(Lt.f.onClickCapture, it.onClickCapture),
-                 onContextMenu: xt(Lt.f.onContextMenu, it.onContextMenu),
+                 onClickCapture: IZ(yZ.e.onClickCapture, uZ.onClickCapture),
+                 onContextMenu: IZ(yZ.e.onContextMenu, uZ.onContextMenu),
```

#### 2100. `bundles/bloxd.io/main.js` (Changed code · before: `L31749-L31751` → after: `L31107-L31109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31107-L31109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31107-L31109) · [Before (L31749-L31751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31749-L31751)

```diff
-               className: St()("Box", `BoxLevel${kt}`, Mt, {
-                 [`Box-${Nt}`]: 3 === kt,
-                 [`BoxSurface-${nt}`]: nt,
+               className: sZ()("Box", `BoxLevel${aZ}`, vZ, {
+                 [`Box-${GZ}`]: 3 === aZ,
+                 [`BoxSurface-${CZ}`]: CZ,
```

#### 2101. `bundles/bloxd.io/main.js` (Changed code · before: `L31756` → after: `L31114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31114) · [Before (L31756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31756)

```diff
-         }, , , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 2102. `bundles/bloxd.io/main.js` (Changed code · before: `L31759` → after: `L31117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31117) · [Before (L31759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31759)

```diff
-             d: () => Lt
+             e: () => rZ
```

#### 2103. `bundles/bloxd.io/main.js` (Changed code · before: `L31766` → after: `L31124-L31128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31124-L31128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31124-L31128) · [Before (L31766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31766)

```diff
-             "function" === typeof matchMedia && (Nt ??= matchMedia("(hover: hover) and (pointer: fine)"), Nt.matches) && (tt.setAttribute("data-boxpress", ""), Lt(tt))
+             ZZ.target === ZZ.currentTarget && "--boxOffset" === ZZ.propertyName && rZ(ZZ.currentTarget)
+           }
+ 
+           function yZ(ZZ) {
+             "function" === typeof matchMedia && (GZ ??= matchMedia("(hover: hover) and (pointer: fine)"), GZ.matches) && (ZZ.setAttribute("data-boxpress", ""), ZZ.addEventListener("transitionend", pZ), ZZ.addEventListener("transitioncancel", pZ), rZ(ZZ))
```

#### 2104. `bundles/bloxd.io/main.js` (Changed code · before: `L31771-L31772` → after: `L31133-L31135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31133-L31135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31133-L31135) · [Before (L31771-L31772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31771-L31772)

```diff
-             const rt = () => {
-               tt.isConnected && (tt.hasAttribute("data-pressing") || tt.classList.contains("pad-focused") || tt.matches(":active") ? kt.set(tt, setTimeout(rt, St)) : tt.matches(":hover") || (! function(tt) {
+             clearTimeout(aZ.get(ZZ)), aZ.set(ZZ, setTimeout((() => {
+               const fZ = ZZ.hasAttribute("data-pressing") || ZZ.classList.contains("pad-focused") || ZZ.matches(":active");
+               ZZ.isConnected && !fZ && !ZZ.matches(":hover") && function(ZZ) {
```

#### 2105. `bundles/bloxd.io/main.js` (Changed code · before: `L31774-L31776` → after: `L31137-L31138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31137-L31138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31137-L31138) · [Before (L31774-L31776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31774-L31776)

```diff
-               }(tt) ? kt.set(tt, setTimeout(rt, St)) : tt.removeAttribute("data-boxpress")))
-             };
-             clearTimeout(kt.get(tt)), kt.set(tt, setTimeout(rt, St))
+               }(ZZ) && (ZZ.removeAttribute("data-boxpress"), ZZ.removeEventListener("transitionend", pZ), ZZ.removeEventListener("transitioncancel", pZ))
+             }), sZ))
```

#### 2106. `bundles/bloxd.io/main.js` (Changed code · before: `L31778` → after: `L31140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31140) · [Before (L31778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31778)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 2107. `bundles/bloxd.io/main.js` (Changed code · before: `L31780-L31781` → after: `L31142-L31143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31142-L31143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31142-L31143) · [Before (L31780-L31781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31780-L31781)

```diff
-             c: () => xt,
-             f: () => dt,
+             b: () => CZ,
+             e: () => IZ,
```

#### 2108. `bundles/bloxd.io/main.js` (Changed code · before: `L31784` → after: `L31146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31146) · [Before (L31784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31784)

```diff
-           var kt = Bt(1547);
+           var aZ = QZ(1584);
```

#### 2109. `bundles/bloxd.io/main.js` (Changed code · before: `L31791` → after: `L31153-L31157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31153-L31157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31153-L31157) · [Before (L31791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31791)

```diff
-             gt.delete(tt.currentTarget), tt.currentTarget.removeAttribute("data-pressing")
+             ZZ.removeAttribute("data-pressing"), (0, aZ.e)(ZZ)
+           }
+ 
+           function NZ(ZZ) {
+             pZ.delete(ZZ.currentTarget), rZ(ZZ.currentTarget)
```

#### 2110. `bundles/bloxd.io/main.js` (Changed code · before: `L31813` → after: `L31179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31179) · [Before (L31813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31813)

```diff
-                 rt.removeAttribute("data-pressing")
+                 rZ(fZ)
```

#### 2111. `bundles/bloxd.io/main.js` (Changed code · before: `L31815` → after: `L31181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31181) · [Before (L31815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31815)

```diff
-                 Nt.has(Bt) && (clearTimeout(St.get(rt)), rt.removeAttribute("data-pressing"))
+                 GZ.has(QZ) && (clearTimeout(sZ.get(fZ)), rZ(fZ))
```

#### 2112. `bundles/bloxd.io/main.js` (Changed code · before: `L31831` → after: `L31197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31197) · [Before (L31831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31831)

```diff
-             clearTimeout(St.get(tt)), tt.toggleAttribute("data-pressing", rt), rt && tt.classList.contains("BoxInteractive") && (0, kt.b)(tt)
+             clearTimeout(sZ.get(ZZ)), fZ ? (ZZ.setAttribute("data-pressing", ""), ZZ.classList.contains("BoxInteractive") && (0, aZ.b)(ZZ)) : rZ(ZZ)
```

#### 2113. `bundles/bloxd.io/main.js` (Changed code · before: `L31833` → after: `L31199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31199) · [Before (L31833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31833)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 2114. `bundles/bloxd.io/main.js` (Changed code · before: `L31835-L31836` → after: `L31201-L31203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31201-L31203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31201-L31203) · [Before (L31835-L31836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31835-L31836)

```diff
-             d: () => Yt,
-             g: () => Lt,
+             b: () => rZ,
+             f: () => yZ,
+             j: () => CZ,
```

#### 2115. `bundles/bloxd.io/main.js` (Changed code · before: `L31838-L31841` → after: `L31205-L31207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31205-L31207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31205-L31207) · [Before (L31838-L31841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31838-L31841)

```diff
-             n: () => xt,
-             r: () => Ut,
-             v: () => St,
-             z: () => it
+             m: () => KZ,
+             o: () => sZ,
+             p: () => uZ
```

#### 2116. `bundles/bloxd.io/main.js` (Changed code · before: `L31843` → after: `L31209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31209) · [Before (L31843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31843)

```diff
-           var kt = Bt(69);
+           var aZ = QZ(74);
```

#### 2117. `bundles/bloxd.io/main.js` (Changed code · before: `L31848` → after: `L31214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31214) · [Before (L31848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31848)

```diff
-               return null === rt ? tt.id : "string" === typeof rt ? rt : rt()
+               return null === fZ ? ZZ.id : "string" === typeof fZ ? fZ : fZ()
```

#### 2118. `bundles/bloxd.io/main.js` (Changed code · before: `L31879` → after: `L31245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31245) · [Before (L31879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31879)

```diff
-             Lt.current || (Mt++, Lt.current = `${tt}-${Mt}`);
+             yZ.current || (vZ++, yZ.current = `${ZZ}-${vZ}`);
```

#### 2119. `bundles/bloxd.io/main.js` (Changed code · before: `L31900` → after: `L31266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31266) · [Before (L31900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31900)

```diff
-                   return "function" === typeof tt ? tt() : null !== tt && void 0 !== tt ? tt : Bt
+                   return "function" === typeof ZZ ? ZZ() : null !== ZZ && void 0 !== ZZ ? ZZ : QZ
```

#### 2120. `bundles/bloxd.io/main.js` (Changed code · before: `L31906` → after: `L31272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31272) · [Before (L31906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31906)

```diff
-         }, , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 2121. `bundles/bloxd.io/main.js` (Changed code · before: `L31922` → after: `L31288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L31288) · [Before (L31922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L31922)

```diff
-             c: () => kt
+             d: () => aZ
```
