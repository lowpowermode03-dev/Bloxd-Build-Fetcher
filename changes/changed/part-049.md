# Changed — Bundle Modifications Report (Part 049 / 172)

- **Updated at**: `2027-01-01T22:02 JST`
- **Part**: `49 / 172` (**418** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 048](part-048.md) · [Part 050 →](part-050.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (emduab.0f45d2ca → uvb2m.710711b0 · continued)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (177 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 31. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L449) · [Before (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L449)

```diff
-           pU.byteLength > aU.offset && this.jK.handshake && this.jK.handshake(pU, aU), this.reconnectionToken = `${this.roomId}:${UU}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = cU.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
+           FC.byteLength > zC.offset && this.LJ.handshake && this.LJ.handshake(FC, zC), this.reconnectionToken = `${this.roomId}:${CC}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = wC.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
```

#### 32. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L455-L456` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L455-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L455-L456) · [Before (L455-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L455-L456)

```diff
-         else if (EU === cU.Protocol.ROOM_STATE) this.jK.setState(pU, aU), this.onStateChange.invoke(this.jK.getState());
-         else if (EU === cU.Protocol.ROOM_STATE_PATCH) this.jK.patch(pU, aU), this.onStateChange.invoke(this.jK.getState());
+         else if (IC === wC.Protocol.ROOM_STATE) this.LJ.setState(FC, zC), this.onStateChange.invoke(this.LJ.getState());
+         else if (IC === wC.Protocol.ROOM_STATE_PATCH) this.LJ.patch(FC, zC), this.onStateChange.invoke(this.LJ.getState());
```

#### 33. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L471` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L471) · [Before (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L471)

```diff
-         this.onMessageHandlers.events[EU] ? this.onMessageHandlers.emit(EU, pU) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", UU, pU) : null === (aU = console.warn) || void 0 === aU || aU.call(console, `colyseus.js: onMessage() not registered for type '$ … [truncated]
+         this.onMessageHandlers.events[IC] ? this.onMessageHandlers.emit(IC, FC) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", CC, FC) : null === (zC = console.warn) || void 0 === zC || zC.call(console, `colyseus.js: onMessage() not registered for type '$ … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L474) · [Before (L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L474)

```diff
-         this.jK && this.jK.teardown()
+         this.LJ && this.LJ.teardown()
```

#### 35. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L481) · [Before (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L481)

```diff
-             return `i${UU}`;
+             return `i${CC}`;
```

#### 36. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L487) · [Before (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L487)

```diff
-     pU.oM = AU
+     FC.Fi = nC
```

#### 37. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L489-L490` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L489-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L489-L490) · [Before (L489-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L489-L490)

```diff
-   14362: (UU, pU, aU) => {
-     var EU = aU(14258);
+   14434: (CC, FC, zC) => {
+     var IC = zC(14325);
```

#### 38. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L547) · [Before (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L547)

```diff
-   14315: (UU, pU) => {
+   14383: (CC, FC) => {
```

#### 39. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L564) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L564)

```diff
-   14323: (UU, pU) => {
+   14392: (CC, FC) => {
```

#### 40. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L607) · [Before (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L607)

```diff
-   14261: (UU, pU) => {
+   14332: (CC, FC) => {
```

#### 41. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L622-L632` → after: `L622-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L622-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L622-L632) · [Before (L622-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L622-L632)

```diff
-   14244: (UU, pU, aU) => {
-     aU(14247);
-     var EU = aU(14250),
-       cU = aU(14302),
-       XU = aU(14264),
-       dU = aU(14360),
-       HU = aU(14261),
-       sU = aU(14329),
-       hU = aU(14372),
-       DU = aU(14311);
-     DU.registerSerializer("schema", sU.uZ), DU.registerSerializer("none", hU.NoneSerializer), pU.Client = EU.Client, pU.MatchMakeError = EU.MatchMakeError, Object.defineProperty(pU, "ErrorCode", {
+   14309: (CC, FC, zC) => {
+     zC(14315);
+     var IC = zC(14320),
+       wC = zC(14371),
+       cC = zC(14341),
+       gC = zC(14427),
+       yC = zC(14332),
+       kC = zC(14400),
+       GC = zC(14440),
+       vC = zC(14377);
+     vC.registerSerializer("schema", kC.lE), vC.registerSerializer("none", GC.NoneSerializer), FC.Client = IC.Client, FC.MatchMakeError = IC.MatchMakeError, Object.defineProperty(FC, "ErrorCode", {
```

#### 42. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L642) · [Before (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L642)

```diff
-     }), pU.oM = XU.oM, pU.Auth = dU.Auth, pU.ServerError = HU.ServerError, pU.uZ = sU.uZ, pU.getStateCallbacks = sU.getStateCallbacks, pU.registerSerializer = DU.registerSerializer
+     }), FC.Fi = cC.Fi, FC.Auth = gC.Auth, FC.ServerError = yC.ServerError, FC.lE = kC.lE, FC.getStateCallbacks = kC.getStateCallbacks, FC.registerSerializer = vC.registerSerializer
```

#### 43. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L644) · [Before (L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L644)

```diff
-   14247: () => {
+   14315: () => {
```

#### 44. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L647) · [Before (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L647)

```diff
-   14372: (UU, pU) => {
+   14440: (CC, FC) => {
```

#### 45. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L658-L660` → after: `L658-L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L658-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L658-L660) · [Before (L658-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L658-L660)

```diff
-   14329: (UU, pU, aU) => {
-     var EU = aU(14280);
-     pU.uZ = class {
+   14400: (CC, FC, zC) => {
+     var IC = zC(14361);
+     FC.lE = class {
```

#### 46. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L662) · [Before (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L662)

```diff
-         this.XA.decode(UU, pU)
+         this.Cn.decode(CC, FC)
```

#### 47. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L668) · [Before (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L668)

```diff
-         return this.XA.decode(UU, pU)
+         return this.Cn.decode(CC, FC)
```

#### 48. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L671` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L671) · [Before (L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L671)

```diff
-         this.XA.root.clearRefs()
+         this.Cn.root.clearRefs()
```

#### 49. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L674` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L674) · [Before (L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L674)

```diff
-         this.state ? (EU.Reflection.decode(UU, pU), this.XA = new EU.Decoder(this.state)) : (this.XA = EU.Reflection.decode(UU, pU), this.state = this.XA.state)
+         this.state ? (IC.Reflection.decode(CC, FC), this.Cn = new IC.Decoder(this.state)) : (this.Cn = IC.Reflection.decode(CC, FC), this.state = this.Cn.state)
```

#### 50. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L678) · [Before (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L678)

```diff
-         return EU.getDecoderStateCallbacks(UU.jK.XA)
+         return IC.getDecoderStateCallbacks(CC.LJ.Cn)
```

#### 51. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L684) · [Before (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L684)

```diff
-   14311: (UU, pU) => {
+   14377: (CC, FC) => {
```

#### 52. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L694-L696` → after: `L694-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L694-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L694-L696) · [Before (L694-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L694-L696)

```diff
-   14274: (UU, pU, aU) => {
-     var EU = aU(14258),
-       cU = aU(14280);
+   14354: (CC, FC, zC) => {
+     var IC = zC(14325),
+       wC = zC(14361);
```

#### 53. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L816-L817` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L816-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L816-L817) · [Before (L816-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L816-L817)

```diff
-   14289: (UU, pU, aU) => {
-     var EU = aU(14293);
+   14363: (CC, FC, zC) => {
+     var IC = zC(14366);
```

#### 54. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L848` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L848) · [Before (L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L848)

```diff
-   14293: UU => {
+   14366: CC => {
```

#### 55. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L853) · [Before (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L853)

```diff
-   14351: (UU, pU, aU) => {
+   14418: (CC, FC, zC) => {
```

#### 56. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L874) · [Before (L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L874)

```diff
-             }(hU.status >= 400 ? XU : cU)(hU)
+             }(GC.status >= 400 ? cC : wC)(GC)
```

#### 57. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L895` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L895) · [Before (L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L895)

```diff
-   14337: (UU, pU, aU) => {
+   14408: (CC, FC, zC) => {
```

#### 58. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L956` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L956) · [Before (L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L956)

```diff
-         UU.buffer || UU.constructor !== ArrayBuffer || (UU = "undefined" !== typeof Buffer ? Buffer.from(UU) : new Uint8Array(UU)), "object" === typeof pU ? (XU = pU.end || UU.length, dU = pU.start || 0) : (dU = 0, XU = pU > -1 ? pU : UU.length), MU = 0, bU = 0, hU = null, nU = H … [truncated]
+         CC.buffer || CC.constructor !== ArrayBuffer || (CC = "undefined" !== typeof Buffer ? Buffer.from(CC) : new Uint8Array(CC)), "object" === typeof FC ? (cC = FC.end || CC.length, gC = FC.start || 0) : (gC = 0, cC = FC > -1 ? FC : CC.length), NC = 0, JC = 0, GC = null, MC = y … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1020` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L1020) · [Before (L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L1020)

```diff
-               UU = JSON.stringify(pU, ((UU, pU) => "bigint" === typeof pU ? `${pU}n` : pU)).slice(0, 100)
+               CC = JSON.stringify(FC, ((CC, FC) => "bigint" === typeof FC ? `${FC}n` : FC)).slice(0, 100)
```

#### 60. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1406` → after: `L1406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L1406) · [Before (L1406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L1406)

```diff
-       return EU.string = null != vU ? vU : NU(UU)
+       return IC.string = null != pC ? pC : qC(CC)
```

#### 61. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L1631) · [Before (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L1631)

```diff
-             pU < 16 ? Rp[xp++] = 144 | pU : pU < 65536 ? (Rp[xp++] = 220, Rp[xp++] = pU >> 8, Rp[xp++] = 255 & pU) : (Rp[xp++] = 221, Pp.setUint32(xp, pU), xp += 4);
+             FC < 16 ? HF[ZF++] = 144 | FC : FC < 65536 ? (HF[ZF++] = 220, HF[ZF++] = FC >> 8, HF[ZF++] = 255 & FC) : (HF[ZF++] = 221, OF.setUint32(ZF, FC), ZF += 4);
```

#### 62. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1645` → after: `L1645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L1645) · [Before (L1645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L1645)

```diff
-                 return zp[aU ? 0 : 1] += UU, Rp[xp++] = 193, void rU(aU ? -cU : cU)
+                 return EF[zC ? 0 : 1] += CC, HF[ZF++] = 193, void UC(zC ? -wC : wC)
```

#### 63. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1651` → after: `L1651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L1651) · [Before (L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L1651)

```diff
-                 for (pU = 0; pU < cU; pU++) XU = UU.charCodeAt(pU), XU < 128 ? Rp[HU++] = XU : XU < 2048 ? (Rp[HU++] = XU >> 6 | 192, Rp[HU++] = 63 & XU | 128) : 55296 === (64512 & XU) && 56320 === (64512 & (dU = UU.charCodeAt(pU + 1))) ? (XU = 65536 + ((1023 & XU) << 10) + (1023 … [truncated]
+                 for (FC = 0; FC < wC; FC++) cC = CC.charCodeAt(FC), cC < 128 ? HF[yC++] = cC : cC < 2048 ? (HF[yC++] = cC >> 6 | 192, HF[yC++] = 63 & cC | 128) : 55296 === (64512 & cC) && 56320 === (64512 & (gC = CC.charCodeAt(FC + 1))) ? (cC = 65536 + ((1023 & cC) << 10) + (1023 … [truncated]
```

#### 64. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1654` → after: `L1654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L1654) · [Before (L1654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L1654)

```diff
-               aU < 32 ? Rp[xp++] = 160 | aU : aU < 256 ? (EU < 2 && Rp.copyWithin(xp + 2, xp + 1, xp + 1 + aU), Rp[xp++] = 217, Rp[xp++] = aU) : aU < 65536 ? (EU < 3 && Rp.copyWithin(xp + 3, xp + 2, xp + 2 + aU), Rp[xp++] = 218, Rp[xp++] = aU >> 8, Rp[xp++] = 255 & aU) : (EU < 5  … [truncated]
+               zC < 32 ? HF[ZF++] = 160 | zC : zC < 256 ? (IC < 2 && HF.copyWithin(ZF + 2, ZF + 1, ZF + 1 + zC), HF[ZF++] = 217, HF[ZF++] = zC) : zC < 65536 ? (IC < 3 && HF.copyWithin(ZF + 3, ZF + 2, ZF + 2 + zC), HF[ZF++] = 218, HF[ZF++] = zC >> 8, HF[ZF++] = 255 & zC) : (IC < 5  … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1656-L1657` → after: `L1656-L1657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1656-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L1656-L1657) · [Before (L1656-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L1656-L1657)

```diff
-               if (UU >>> 0 === UU) UU < 32 || UU < 128 && !1 === this.useRecords || UU < 64 && !this.randomAccessStructure ? Rp[xp++] = UU : UU < 256 ? (Rp[xp++] = 204, Rp[xp++] = UU) : UU < 65536 ? (Rp[xp++] = 205, Rp[xp++] = UU >> 8, Rp[xp++] = 255 & UU) : (Rp[xp++] = 206, Pp.s … [truncated]
-               else if ((UU | 0) === UU) UU >= -32 ? Rp[xp++] = 256 + UU : UU >= -128 ? (Rp[xp++] = 208, Rp[xp++] = UU + 256) : UU >= -32768 ? (Rp[xp++] = 209, Pp.setInt16(xp, UU), xp += 2) : (Rp[xp++] = 210, Pp.setInt32(xp, UU), xp += 4);
+               if (CC >>> 0 === CC) CC < 32 || CC < 128 && !1 === this.useRecords || CC < 64 && !this.randomAccessStructure ? HF[ZF++] = CC : CC < 256 ? (HF[ZF++] = 204, HF[ZF++] = CC) : CC < 65536 ? (HF[ZF++] = 205, HF[ZF++] = CC >> 8, HF[ZF++] = 255 & CC) : (HF[ZF++] = 206, OF.s … [truncated]
+               else if ((CC | 0) === CC) CC >= -32 ? HF[ZF++] = 256 + CC : CC >= -128 ? (HF[ZF++] = 208, HF[ZF++] = CC + 256) : CC >= -32768 ? (HF[ZF++] = 209, OF.setInt16(ZF, CC), ZF += 2) : (HF[ZF++] = 210, OF.setInt32(ZF, CC), ZF += 4);
```

#### 66. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1687` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L1687) · [Before (L1687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L1687)

```diff
-                     (aU = UU.size) < 16 ? Rp[xp++] = 128 | aU : aU < 65536 ? (Rp[xp++] = 222, Rp[xp++] = aU >> 8, Rp[xp++] = 255 & aU) : (Rp[xp++] = 223, Pp.setUint32(xp, aU), xp += 4);
+                     (zC = CC.size) < 16 ? HF[ZF++] = 128 | zC : zC < 65536 ? (HF[ZF++] = 222, HF[ZF++] = zC >> 8, HF[ZF++] = 255 & zC) : (HF[ZF++] = 223, OF.setUint32(ZF, zC), ZF += 4);
```

#### 67. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1761` → after: `L1761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L1761) · [Before (L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L1761)

```diff
-             if (EU < 16 ? Rp[xp++] = 128 | EU : EU < 65536 ? (Rp[xp++] = 222, Rp[xp++] = EU >> 8, Rp[xp++] = 255 & EU) : (Rp[xp++] = 223, Pp.setUint32(xp, EU), xp += 4), this.coercibleKeyAsNumber)
+             if (IC < 16 ? HF[ZF++] = 128 | IC : IC < 65536 ? (HF[ZF++] = 222, HF[ZF++] = IC >> 8, HF[ZF++] = 255 & IC) : (HF[ZF++] = 223, OF.setUint32(ZF, IC), ZF += 4), this.coercibleKeyAsNumber)
```

#### 68. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1765` → after: `L1765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L1765) · [Before (L1765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L1765)

```diff
-                 rU(isNaN(EU) ? aU : EU), rU(UU[aU])
+                 UC(isNaN(IC) ? zC : IC), UC(CC[zC])
```

#### 69. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1777` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L1777) · [Before (L1777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L1777)

```diff
-           fU = !1 === this.useRecords ? TU : UU.progressiveRecords && !vU ? UU => {
+           PC = !1 === this.useRecords ? SC : CC.progressiveRecords && !pC ? CC => {
```

#### 70. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1797` → after: `L1797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L1797) · [Before (L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L1797)

```diff
-               aU ? Rp[dU + pU] = aU : FU(XU, Object.keys(UU), dU, 0)
+               zC ? HF[gC + FC] = zC : RC(cC, Object.keys(CC), gC, 0)
```

#### 71. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1804` → after: `L1804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L1804) · [Before (L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L1804)

```diff
-             XU ? XU >= 96 && vU ? (Rp[xp++] = 96 + (31 & (XU -= 96)), Rp[xp++] = XU >> 5) : Rp[xp++] = XU : RU(aU, aU.__keys__ || Object.keys(UU), cU);
+             cC ? cC >= 96 && pC ? (HF[ZF++] = 96 + (31 & (cC -= 96)), HF[ZF++] = cC >> 5) : HF[ZF++] = cC : HC(zC, zC.__keys__ || Object.keys(CC), wC);
```

#### 72. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2122` → after: `L2122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2122) · [Before (L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2122)

```diff
-   14280: (UU, pU, aU) => {
+   14361: (CC, FC, zC) => {
```

#### 73. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2169` → after: `L2169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2169) · [Before (L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2169)

```diff
-       SA: () => uE,
+       Xn: () => QI,
```

#### 74. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2251` → after: `L2251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2251) · [Before (L2251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2251)

```diff
-       for (var EU = 0, cU = 0, XU = pU.length; cU < XU; cU++)(EU = pU.charCodeAt(cU)) < 128 ? UU[aU.offset++] = EU : EU < 2048 ? (UU[aU.offset] = 192 | EU >> 6, UU[aU.offset + 1] = 128 | 63 & EU, aU.offset += 2) : EU < 55296 || EU >= 57344 ? (UU[aU.offset] = 224 | EU >> 12, UU[aU … [truncated]
+       for (var IC = 0, wC = 0, cC = FC.length; wC < cC; wC++)(IC = FC.charCodeAt(wC)) < 128 ? CC[zC.offset++] = IC : IC < 2048 ? (CC[zC.offset] = 192 | IC >> 6, CC[zC.offset + 1] = 128 | 63 & IC, zC.offset += 2) : IC < 55296 || IC >= 57344 ? (CC[zC.offset] = 224 | IC >> 12, CC[zC … [truncated]
```

#### 75. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2426` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2426) · [Before (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2426)

```diff
-           return aU < 192 ? EU = 31 & aU : 217 === aU ? EU = Dp(UU, pU) : 218 === aU ? EU = Ap(UU, pU) : 219 === aU && (EU = Mp(UU, pU)), sp(UU, pU, EU)
+           return zC < 192 ? IC = 31 & zC : 217 === zC ? IC = vF(CC, FC) : 218 === zC ? IC = nF(CC, FC) : 219 === zC && (IC = NF(CC, FC)), kF(CC, FC, IC)
```

#### 76. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2430` → after: `L2430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2430) · [Before (L2430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2430)

```diff
-           return aU < 128 ? aU : 202 === aU ? Kp(UU, pU) : 203 === aU ? Vp(UU, pU) : 204 === aU ? Dp(UU, pU) : 205 === aU ? Ap(UU, pU) : 206 === aU ? Mp(UU, pU) : 207 === aU ? Cp(UU, pU) : 208 === aU ? hp(UU, pU) : 209 === aU ? vp(UU, pU) : 210 === aU ? np(UU, pU) : 211 === aU ?  … [truncated]
+           return zC < 128 ? zC : 202 === zC ? iF(CC, FC) : 203 === zC ? tF(CC, FC) : 204 === zC ? vF(CC, FC) : 205 === zC ? nF(CC, FC) : 206 === zC ? NF(CC, FC) : 207 === zC ? fF(CC, FC) : 208 === zC ? GF(CC, FC) : 209 === zC ? pF(CC, FC) : 210 === zC ? MF(CC, FC) : 211 === zC ?  … [truncated]
```

#### 77. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2552) · [Before (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2552)

```diff
-       if ("number" !== typeof pU || "number" !== typeof aU || !(aU > pU) || !Number.isFinite(pU) || !Number.isFinite(aU)) throw new Error(`t.quantized(): require finite min < max (got min=${pU}, max=${aU}).`);
+       if ("number" !== typeof FC || "number" !== typeof zC || !(zC > FC) || !Number.isFinite(FC) || !Number.isFinite(zC)) throw new Error(`t.quantized(): require finite min < max (got min=${FC}, max=${zC}).`);
```

#### 78. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2554` → after: `L2554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2554) · [Before (L2554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2554)

```diff
-       if (8 !== EU && 16 !== EU && 32 !== EU) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${EU}).`);
+       if (8 !== IC && 16 !== IC && 32 !== IC) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${IC}).`);
```

#### 79. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2556` → after: `L2556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2556) · [Before (L2556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2556)

```diff
-       if ("clamp" !== cU && "wrap" !== cU) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(cU)}).`);
+       if ("clamp" !== wC && "wrap" !== wC) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(wC)}).`);
```

#### 80. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2566` → after: `L2566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2566) · [Before (L2566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2566)

```diff
-         span: XU ? dU : pU === -aU ? dU - 2 : dU - 1
+         span: cC ? gC : FC === -zC ? gC - 2 : gC - 1
```

#### 81. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2674` → after: `L2674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2674) · [Before (L2674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2674)

```diff
-       if (cU) throw new Error(`${pU?`${pU}: `:""}@colyseus/schema: nested collections are not supported ("${EU}" of "${cU}"). Collections can only hold primitive types or Schema classes, wrap the inner ${cU} in a Schema class.`);
+       if (wC) throw new Error(`${FC?`${FC}: `:""}@colyseus/schema: nested collections are not supported ("${IC}" of "${wC}"). Collections can only hold primitive types or Schema classes, wrap the inner ${wC} in a Schema class.`);
```

#### 82. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2689` → after: `L2689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2689) · [Before (L2689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2689)

```diff
-       if (Sp(UU)) return "string" === typeof UU.quantized.wire ? UU : {
+       if (hF(CC)) return "string" === typeof CC.quantized.wire ? CC : {
```

#### 83. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2714` → after: `L2714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2714) · [Before (L2714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2714)

```diff
-           if (pU >= 63) throw new Error(`Can't define field '${aU}'.\nSchema instances may only have up to 63 fields.`);
+           if (FC >= 63) throw new Error(`Can't define field '${zC}'.\nSchema instances may only have up to 63 fields.`);
```

#### 84. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2773` → after: `L2773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2773) · [Before (L2773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2773)

```diff
-           if ("string" !== typeof UU[aU].type) throw new Error(`@unreliable cannot be applied to ref-type field "${pU}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
+           if ("string" !== typeof CC[zC].type) throw new Error(`@unreliable cannot be applied to ref-type field "${FC}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
```

#### 85. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2783` → after: `L2783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2783) · [Before (L2783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2783)

```diff
-           if (UU[aU].fullStateOnly) throw new Error(`field "${pU}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
+           if (CC[zC].fullStateOnly) throw new Error(`field "${FC}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
```

#### 86. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2796` → after: `L2796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2796) · [Before (L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2796)

```diff
-           if (UU[aU].patchOnly) throw new Error(`field "${pU}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
+           if (CC[zC].patchOnly) throw new Error(`field "${FC}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
```

#### 87. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2819` → after: `L2819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2819) · [Before (L2819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2819)

```diff
-           const XU = yp(cU, `${UU.name}.${EU}`),
+           const cC = eF(wC, `${CC.name}.${IC}`),
```

#### 88. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2846` → after: `L2846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2846) · [Before (L2846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2846)

```diff
-             if (void 0 !== XU[HU]) throw new Error(`@colyseus/schema: Duplicate '${HU}' definition on '${aU.name||"(anonymous)"}'.`);
+             if (void 0 !== cC[yC]) throw new Error(`@colyseus/schema: Duplicate '${yC}' definition on '${zC.name||"(anonymous)"}'.`);
```

#### 89. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2922` → after: `L2922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2922) · [Before (L2922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2922)

```diff
-         0 === aU ? this.ops[UU] = pU : (aU === cU.DELETE || aU === cU.ADD && pU === cU.DELETE_AND_ADD) && (this.ops[UU] = cU.DELETE_AND_ADD), UU < 32 ? this.dirtyLow |= 1 << UU : this.dirtyHigh |= 1 << UU - 32
+         0 === zC ? this.ops[CC] = FC : (zC === wC.DELETE || zC === wC.ADD && FC === wC.DELETE_AND_ADD) && (this.ops[CC] = wC.DELETE_AND_ADD), CC < 32 ? this.dirtyLow |= 1 << CC : this.dirtyHigh |= 1 << CC - 32
```

#### 90. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2925` → after: `L2925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2925) · [Before (L2925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2925)

```diff
-         this.ops[UU] = pU, UU < 32 ? this.dirtyLow |= 1 << UU : this.dirtyHigh |= 1 << UU - 32
+         this.ops[CC] = FC, CC < 32 ? this.dirtyLow |= 1 << CC : this.dirtyHigh |= 1 << CC - 32
```

#### 91. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2969-L2970` → after: `L2969-L2970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2969-L2970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2969-L2970) · [Before (L2969-L2970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2969-L2970)

```diff
-         const aU = this.kF.get(UU);
-         void 0 === aU ? this.kF.set(UU, pU) : (aU === cU.DELETE || aU === cU.ADD && pU === cU.DELETE_AND_ADD) && this.kF.set(UU, cU.DELETE_AND_ADD)
+         const zC = this.bZ.get(CC);
+         void 0 === zC ? this.bZ.set(CC, FC) : (zC === wC.DELETE || zC === wC.ADD && FC === wC.DELETE_AND_ADD) && this.bZ.set(CC, wC.DELETE_AND_ADD)
```

#### 92. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2973` → after: `L2973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2973) · [Before (L2973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2973)

```diff
-         this.kF.set(UU, pU)
+         this.bZ.set(CC, FC)
```

#### 93. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2976` → after: `L2976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2976) · [Before (L2976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2976)

```diff
-         this.kF.set(UU, pU)
+         this.bZ.set(CC, FC)
```

#### 94. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2979` → after: `L2979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2979) · [Before (L2979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2979)

```diff
-         this.pureOps.push([this.kF.size, UU])
+         this.pureOps.push([this.bZ.size, CC])
```

#### 95. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2982` → after: `L2982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2982) · [Before (L2982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2982)

```diff
-         return this.kF.get(UU)
+         return this.bZ.get(CC)
```

#### 96. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2985` → after: `L2985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2985) · [Before (L2985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2985)

```diff
-         this.kF.has(UU) && this.kF.set(UU, pU)
+         this.bZ.has(CC) && this.bZ.set(CC, FC)
```

#### 97. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2995` → after: `L2995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L2995) · [Before (L2995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L2995)

```diff
-           for (const [XU, dU] of this.kF) {
+           for (const [cC, gC] of this.bZ) {
```

#### 98. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3007` → after: `L3007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L3007) · [Before (L3007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L3007)

```diff
-           for (const [EU, cU] of this.kF) pU(UU, EU, cU)
+           for (const [IC, wC] of this.bZ) FC(CC, IC, wC)
```

#### 99. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3010` → after: `L3010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L3010) · [Before (L3010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L3010)

```diff
-         return this.kF.size + this.pureOps.length
+         return this.bZ.size + this.pureOps.length
```

#### 100. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3013` → after: `L3013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L3013) · [Before (L3013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L3013)

```diff
-         return this.kF.size > 0 || this.pureOps.length > 0
+         return this.bZ.size > 0 || this.pureOps.length > 0
```

#### 101. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3016` → after: `L3016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L3016) · [Before (L3016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L3016)

```diff
-         this.kF.clear(), this.pureOps.length = 0
+         this.bZ.clear(), this.pureOps.length = 0
```

#### 102. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3020-L3021` → after: `L3020-L3021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3020-L3021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L3020-L3021) · [Before (L3020-L3021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L3020-L3021)

```diff
-         for (const [aU, EU] of this.kF) pU.set(aU + UU, EU);
-         this.kF = pU
+         for (const [zC, IC] of this.bZ) FC.set(zC + CC, IC);
+         this.bZ = FC
```

#### 103. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3226` → after: `L3226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L3226) · [Before (L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L3226)

```diff
-       const dU = (XU?.[zU]?.includes(aU) ? ja : 0) | (XU?.[uU]?.includes(aU) ? ea : 0),
+       const gC = (cC?.[EC]?.includes(zC) ? Bz : 0) | (cC?.[DC]?.includes(zC) ? Xz : 0),
```

#### 104. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3453` → after: `L3453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L3453) · [Before (L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L3453)

```diff
-         this.flags = UU ? this.flags | ja : this.flags & ~ja
+         this.flags = CC ? this.flags | Bz : this.flags & ~Bz
```

#### 105. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3459` → after: `L3459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L3459) · [Before (L3459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L3459)

```diff
-         this.flags = UU ? this.flags | ea : this.flags & ~ea
+         this.flags = CC ? this.flags | Xz : this.flags & ~Xz
```

#### 106. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3471` → after: `L3471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L3471) · [Before (L3471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L3471)

```diff
-         this.flags = UU ? this.flags | Qa : -129 & this.flags
+         this.flags = CC ? this.flags | mz : -129 & this.flags
```

#### 107. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3514` → after: `L3514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L3514) · [Before (L3514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L3514)

```diff
-         UU < 4 ? this.opsLow = this.opsLow & cU | pU << EU : this.opsHigh = this.opsHigh & cU | pU << EU
+         CC < 4 ? this.opsLow = this.opsLow & wC | FC << IC : this.opsHigh = this.opsHigh & wC | FC << IC
```

#### 108. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3517` → after: `L3517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L3517) · [Before (L3517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L3517)

```diff
-         UU < 32 ? this.dirtyLow |= 1 << UU : this.dirtyHigh |= 1 << UU - 32
+         CC < 32 ? this.dirtyLow |= 1 << CC : this.dirtyHigh |= 1 << CC - 32
```

#### 109. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3527` → after: `L3527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L3527) · [Before (L3527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L3527)

```diff
-           XU = void 0 === EU ? pU : EU === cU.DELETE || EU === cU.ADD && pU === cU.DELETE_AND_ADD ? cU.DELETE_AND_ADD : EU, aU.set(UU, XU)
+           cC = void 0 === IC ? FC : IC === wC.DELETE || IC === wC.ADD && FC === wC.DELETE_AND_ADD ? wC.DELETE_AND_ADD : IC, zC.set(CC, cC)
```

#### 110. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3721` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L3721) · [Before (L3721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L3721)

```diff
-             throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${UU}'`)
+             throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${CC}'`)
```

#### 111. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4043` → after: `L4043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L4043) · [Before (L4043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L4043)

```diff
-         (HU & cU.ADD) === cU.ADD ? DU === HE ? (vU = rp.string(pU, aU), dU.setIndex(sU, vU)) : vU = sU : vU = dU.getIndex(sU);
+         (yC & wC.ADD) === wC.ADD ? vC === gI ? (pC = UF.string(FC, zC), gC.setIndex(kC, pC)) : pC = kC : pC = gC.getIndex(kC);
```

#### 112. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4047` → after: `L4047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L4047) · [Before (L4047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L4047)

```diff
-           case HE:
+           case gI:
```

#### 113. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4050` → after: `L4050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L4050) · [Before (L4050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L4050)

```diff
-           case sE:
+           case yI:
```

#### 114. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4053-L4055` → after: `L4053-L4055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4053-L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L4053-L4055) · [Before (L4053-L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L4053-L4055)

```diff
-           case hE:
-           case DE:
-           case vE:
+           case kI:
+           case GI:
+           case vI:
```

#### 115. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4059` → after: `L4059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L4059) · [Before (L4059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L4059)

```diff
-             console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${dU.constructor?.name} \u2014 item at index ${sU} was not stored.`)
+             console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${gC.constructor?.name} \u2014 item at index ${kC} was not stored.`)
```

#### 116. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4110` → after: `L4110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L4110) · [Before (L4110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L4110)

```diff
-       if (!(UU instanceof pU)) throw new VE(`a '${pU.name}' was expected, but '${UU&&UU.constructor.name}' was provided in ${aU.constructor.name}#${EU}`)
+       if (!(CC instanceof FC)) throw new iI(`a '${FC.name}' was expected, but '${CC&&CC.constructor.name}' was provided in ${zC.constructor.name}#${IC}`)
```

#### 117. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4614` → after: `L4614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L4614) · [Before (L4614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L4614)

```diff
-         if (void 0 === pU || null === pU) throw new Error(`MapSchema#set('${UU}', ${pU}): trying to set ${pU} value on '${UU}'.`);
+         if (void 0 === FC || null === FC) throw new Error(`MapSchema#set('${CC}', ${FC}): trying to set ${FC} value on '${CC}'.`);
```

#### 118. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5230` → after: `L5230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5230) · [Before (L5230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5230)

```diff
-         throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof pU?`use the type name instead: t.array("${pU}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
+         throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof FC?`use the type name instead: t.array("${FC}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
```

#### 119. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5315-L5316` → after: `L5315-L5316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5315-L5316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5315-L5316) · [Before (L5315-L5316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5315-L5316)

```diff
-         if (!UU) throw new Error(`${cU.name}: @type() reference provided for "${EU}" is undefined. Make sure you don't have any circular dependencies.`);
-         UU = yp(UU, `${cU.name}.${EU}`), tp.register(cU);
+         if (!CC) throw new Error(`${wC.name}: @type() reference provided for "${IC}" is undefined. Make sure you don't have any circular dependencies.`);
+         CC = eF(CC, `${wC.name}.${IC}`), LF.register(wC);
```

#### 120. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5323-L5324` → after: `L5323-L5324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5323-L5324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5323-L5324) · [Before (L5323-L5324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5323-L5324)

```diff
-             const UU = new Error(`@colyseus/schema: Duplicate '${EU}' definition on '${cU.name}'.\nCheck @type() annotation`);
-             throw new Error(`${UU.message} ${UU.stack.split("\n")[4].trim()}`)
+             const CC = new Error(`@colyseus/schema: Duplicate '${IC}' definition on '${wC.name}'.\nCheck @type() annotation`);
+             throw new Error(`${CC.message} ${CC.stack.split("\n")[4].trim()}`)
```

#### 121. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5375-L5376` → after: `L5375-L5376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5375-L5376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5375-L5376) · [Before (L5375-L5376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5375-L5376)

```diff
-               const pU = aU && aU.constructor ? ` (${aU.constructor.name})` : "";
-               throw new VE(`a '${EU}' was expected, but '${JSON.stringify(aU)}'${pU} was provided in ${this.constructor.name}#${UU}`)
+               const FC = zC && zC.constructor ? ` (${zC.constructor.name})` : "";
+               throw new iI(`a '${IC}' was expected, but '${JSON.stringify(zC)}'${FC} was provided in ${this.constructor.name}#${CC}`)
```

#### 122. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5436` → after: `L5436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5436) · [Before (L5436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5436)

```diff
-           if ("number" !== typeof EU) throw new VE(`a 'number' was expected, but '${JSON.stringify(EU)}' was provided in ${this.constructor.name}#${UU}`);
+           if ("number" !== typeof IC) throw new iI(`a 'number' was expected, but '${JSON.stringify(IC)}' was provided in ${this.constructor.name}#${CC}`);
```

#### 123. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5465` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5465) · [Before (L5465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5465)

```diff
-             throw new Error(`${aU} is deprecated.`)
+             throw new Error(`${zC} is deprecated.`)
```

#### 124. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5493` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5493) · [Before (L5493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5493)

```diff
-       if (null == UU || "object" !== typeof UU) throw new Error(`schema(): first argument must be a fields object (got ${typeof UU}).`);
+       if (null == CC || "object" !== typeof CC) throw new Error(`schema(): first argument must be a fields object (got ${typeof CC}).`);
```

#### 125. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5499` → after: `L5499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5499) · [Before (L5499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5499)

```diff
-           "function" === typeof pU ? dU[UU] = pU : pU && "function" === typeof pU.clone ? dU[UU] = () => pU.clone() : XU[UU] = pU
+           "function" === typeof FC ? gC[CC] = FC : FC && "function" === typeof FC.clone ? gC[CC] = () => FC.clone() : cC[CC] = FC
```

#### 126. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5518` → after: `L5518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5518) · [Before (L5518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5518)

```diff
-           XU = `schema(${pU?`'${pU}'`:""}): field '${qU}'`;
+           cC = `schema(${FC?`'${FC}'`:""}): field '${VC}'`;
```

#### 127. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5522` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5522) · [Before (L5522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5522)

```diff
-             if (void 0 !== UU.view || UU.unreliable || UU.patchOnly || UU.fullStateOnly || UU.stream) throw new Error(`${XU} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
+             if (void 0 !== CC.view || CC.unreliable || CC.patchOnly || CC.fullStateOnly || CC.stream) throw new Error(`${cC} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
```

#### 128. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5526` → after: `L5526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5526) · [Before (L5526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5526)

```diff
-           if (UU.patchOnly && UU.fullStateOnly) throw new Error(`${XU} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
+           if (CC.patchOnly && CC.fullStateOnly) throw new Error(`${cC} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
```

#### 129. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5528` → after: `L5528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5528) · [Before (L5528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5528)

```diff
-           if ("function" === typeof pU && !Uc.is(pU)) throw new Error(`${XU} is a synced ref to non-Schema class '${pU.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
+           if ("function" === typeof FC && !oI.is(FC)) throw new Error(`${cC} is a synced ref to non-Schema class '${FC.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
```

#### 130. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5531` → after: `L5531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5531) · [Before (L5531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5531)

```diff
-           if ("function" !== typeof aU) throw new Error(`${XU} must be a t.* builder, Schema subclass, or method (got ${typeof aU}).`);
+           if ("function" !== typeof zC) throw new Error(`${cC} must be a t.* builder, Schema subclass, or method (got ${typeof zC}).`);
```

#### 131. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5591` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5591) · [Before (L5591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5591)

```diff
-         void 0 !== UU ? (aU.refs.push(`refId#${UU.ref[HU]}`), UU.forEach(((UU, pU) => {
+         void 0 !== CC ? (zC.refs.push(`refId#${CC.ref[yC]}`), CC.forEach(((CC, FC) => {
```

#### 132. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5618` → after: `L5618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5618) · [Before (L5618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5618)

```diff
-         if (void 0 !== pU.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${UU.constructor.name}) with multiple parents.`);
+         if (void 0 !== FC.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${CC.constructor.name}) with multiple parents.`);
```

#### 133. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5644` → after: `L5644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5644) · [Before (L5644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5644)

```diff
-         return void 0 === aU ? void 0 === cU : void 0 === cU || (cU === BE ? aU.isChangeTreeVisible(UU[KU]) : aU.hasTagOnTree(UU[KU], cU))
+         return void 0 === zC ? void 0 === wC : void 0 === wC || (wC === EI ? zC.isChangeTreeVisible(CC[iC]) : zC.hasTagOnTree(CC[iC], wC))
```

#### 134. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5749` → after: `L5749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5749) · [Before (L5749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5749)

```diff
-         const XU = pU ? ` - ${JSON.stringify(UU.toJSON())}` : "",
+         const cC = FC ? ` - ${JSON.stringify(CC.toJSON())}` : "",
```

#### 135. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5753-L5754` → after: `L5753-L5754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5753-L5754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5753-L5754) · [Before (L5753-L5754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5753-L5754)

```diff
-           DU = hU > 1 ? ` [\xd7${hU}]` : "";
-         let vU = `${wE(aU)}${cU}${UU.constructor.name} (refId: ${sU})${DU}${XU}\n`;
+           vC = GC > 1 ? ` [\xd7${GC}]` : "";
+         let pC = `${rI(zC)}${wC}${CC.constructor.name} (refId: ${kC})${vC}${cC}\n`;
```

#### 136. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5758` → after: `L5758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5758) · [Before (L5758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5758)

```diff
-           const HU = void 0 !== UU.forEach && void 0 !== dU ? `["${dU}"]: ` : "";
+           const yC = void 0 !== CC.forEach && void 0 !== gC ? `["${gC}"]: ` : "";
```

#### 137. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5785` → after: `L5785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5785) · [Before (L5785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5785)

```diff
-         let XU = `${UU.constructor.name} (${UU[HU]}) -> .${EU}:\n`;
+         let cC = `${CC.constructor.name} (${CC[yC]}) -> .${IC}:\n`;
```

#### 138. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5787` → after: `L5787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5787) · [Before (L5787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5787)

```diff
-           XU += `- [${UU}]: ADD (${JSON.stringify(aU.getValue(Number(UU),!0))})\n`
+           cC += `- [${CC}]: ADD (${JSON.stringify(zC.getValue(Number(CC),!0))})\n`
```

#### 139. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5789` → after: `L5789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5789) · [Before (L5789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5789)

```diff
-           UU < 0 || !pU || (XU += `- [${UU}]: ${cU[pU]} (${JSON.stringify(aU.getValue(Number(UU),!1))})\n`)
+           CC < 0 || !FC || (cC += `- [${CC}]: ${wC[FC]} (${JSON.stringify(zC.getValue(Number(CC),!1))})\n`)
```

#### 140. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5963` → after: `L5963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR5963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L5963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L5963) · [Before (L5963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L5963)

```diff
-       return "string" === pU ? JSON.stringify(UU.length > 30 ? `${UU.slice(0,30)}\u2026` : UU) : "object" !== pU && "function" !== pU ? `${pU} ${String(UU)}` : Array.isArray(UU) ? `Array(${UU.length})` : UU.constructor?.name ?? "Object"
+       return "string" === FC ? JSON.stringify(CC.length > 30 ? `${CC.slice(0,30)}\u2026` : CC) : "object" !== FC && "function" !== FC ? `${FC} ${String(CC)}` : Array.isArray(CC) ? `Array(${CC.length})` : CC.constructor?.name ?? "Object"
```

#### 141. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6077` → after: `L6077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6077) · [Before (L6077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6077)

```diff
-         if (!XU) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${dc(UU)}`), !1;
+         if (!cC) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${gw(CC)}`), !1;
```

#### 142. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6079` → after: `L6079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6079) · [Before (L6079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6079)

```diff
-         if (!dU && 0 !== UU[HU]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${XU.ref.constructor.name}" instance to the state before calling view.add()`);
+         if (!gC && 0 !== CC[yC]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${cC.ref.constructor.name}" instance to the state before calling view.add()`);
```

#### 143. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6134` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6134) · [Before (L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6134)

```diff
-           void 0 !== dU && dU !== BE && 0 !== (dU & pU) && this.addTag(aU, pU), XU.set(aU.isArray ? UU : EU, cU.ADD)
+           void 0 !== gC && gC !== EI && 0 !== (gC & FC) && this.addTag(zC, FC), cC.set(zC.isArray ? CC : IC, wC.ADD)
```

#### 144. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6155` → after: `L6155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6155) · [Before (L6155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6155)

```diff
-         if (!EU) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${dc(UU)}`), this;
+         if (!IC) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${gw(CC)}`), this;
```

#### 145. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6184` → after: `L6184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6184) · [Before (L6184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6184)

```diff
-             const pU = XU.isArray ? EU : EU.parentIndex,
+             const FC = cC.isArray ? IC : IC.parentIndex,
```

#### 146. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6205` → after: `L6205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6205) · [Before (L6205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6205)

```diff
-         if (!aU) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${dc(UU)}`), this;
+         if (!zC) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${gw(CC)}`), this;
```

#### 147. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6213` → after: `L6213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6213) · [Before (L6213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6213)

```diff
-             if (void 0 === EU) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${pU} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
+             if (void 0 === IC) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${FC} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
```

#### 148. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6216-L6217` → after: `L6216-L6217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6216-L6217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6216-L6217) · [Before (L6216-L6217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6216-L6217)

```diff
-                 cU = UU ? `${EU.constructor.name}#${UU}` : pU;
-               console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${cU} is a ${pU}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
+                 wC = CC ? `${IC.constructor.name}#${CC}` : FC;
+               console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${wC} is a ${FC}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
```

#### 149. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6233` → after: `L6233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6233) · [Before (L6233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6233)

```diff
-         if (!pU) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${dc(UU)}`), this;
+         if (!FC) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${gw(CC)}`), this;
```

#### 150. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6253` → after: `L6253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6253) · [Before (L6253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6253)

```diff
-             void 0 === EU && (EU = new Map, this.changes.set(aU, EU)), EU.set(UU ? pU : XU, cU.DELETE), this.unmarkVisible(pU)
+             void 0 === IC && (IC = new Map, this.changes.set(zC, IC)), IC.set(CC ? FC : cC, wC.DELETE), this.unmarkVisible(FC)
```

#### 151. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6632` → after: `L6632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6632) · [Before (L6632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6632)

```diff
-         void 0 !== XU ? cU !== XU && (UU[EU.offset++] = 213, pp.number(UU, XU, EU)) : console.warn(`@colyseus/schema WARNING: Class "${aU.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
+         void 0 !== cC ? wC !== cC && (CC[IC.offset++] = 213, FF.number(CC, cC, IC)) : console.warn(`@colyseus/schema WARNING: Class "${zC.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
```

#### 152. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6681` → after: `L6681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6681) · [Before (L6681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6681)

```diff
-             throw new Kc(`trying to remove refId '${UU}' with 0 refCount (${pU.constructor.name}: ${JSON.stringify(pU)})`)
+             throw new iw(`trying to remove refId '${CC}' with 0 refCount (${FC.constructor.name}: ${JSON.stringify(FC)})`)
```

#### 153. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6715` → after: `L6715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6715) · [Before (L6715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6715)

```diff
-           throw new Error(`Can't addCallback on '${UU}' (refId is undefined)`)
+           throw new Error(`Can't addCallback on '${CC}' (refId is undefined)`)
```

#### 154. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6743` → after: `L6743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6743) · [Before (L6743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6743)

```diff
-         const cU = void 0 !== this.wZ ? [] : null,
+         const wC = void 0 !== this.FQ ? [] : null,
```

#### 155. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6752` → after: `L6752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6752) · [Before (L6752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6752)

```diff
-             cU ? (aU = cU, HU = aU.constructor[DU], this.currentRefId = EU) : (console.error(`"refId" not found: ${EU}`, {
+             wC ? (zC = wC, yC = zC.constructor[vC], this.currentRefId = IC) : (console.error(`"refId" not found: ${IC}`, {
```

#### 156. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6759` → after: `L6759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6759) · [Before (L6759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6759)

```diff
-         return aU[TU]?.(), null !== this.resyncVisited && cE(this, cU), null !== cU && this.wZ?.(cU), XU.garbageCollectDeletedRefs(), cU
+         return zC[SC]?.(), null !== this.resyncVisited && II(this, wC), null !== wC && this.FQ?.(wC), cC.garbageCollectDeletedRefs(), wC
```

#### 157. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6901` → after: `L6901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6901) · [Before (L6901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6901)

```diff
-             uF: function(pU) {
+             Kx: function(FC) {
```

#### 158. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6911` → after: `L6911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6911) · [Before (L6911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6911)

```diff
-             zI: function(UU) {
+             kE: function(CC) {
```

#### 159. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6931` → after: `L6931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6931) · [Before (L6931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6931)

```diff
-               if (!UU[pU]) throw new Error(`Can't access '${pU}' through callback proxy. access the instance directly.`);
+               if (!CC[FC]) throw new Error(`Can't access '${FC}' through callback proxy. access the instance directly.`);
```

#### 160. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6950` → after: `L6950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6950) · [Before (L6950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6950)

```diff
-       return UU.wZ = function(UU) {
+       return CC.FQ = function(CC) {
```

#### 161. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6997` → after: `L6997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L6997) · [Before (L6997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L6997)

```diff
-       UU.wZ = pU
+       CC.FQ = FC
```

#### 162. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7111` → after: `L7111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7111) · [Before (L7111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7111)

```diff
-         this.XA = UU, this.XA.wZ = this.wZ.bind(this)
+         this.Cn = CC, this.Cn.FQ = this.FQ.bind(this)
```

#### 163. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7114` → after: `L7114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7114) · [Before (L7114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7114)

```diff
-         return this.XA.root.callbacks
+         return this.Cn.root.callbacks
```

#### 164. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7117` → after: `L7117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7117) · [Before (L7117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7117)

```diff
-         return this.XA.state
+         return this.Cn.state
```

#### 165. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7120` → after: `L7120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7120) · [Before (L7120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7120)

```diff
-         return this.XA.root.addCallback(UU, pU, aU)
+         return this.Cn.root.addCallback(CC, FC, zC)
```

#### 166. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7256` → after: `L7256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7256) · [Before (L7256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7256)

```diff
-         if ("XA" in UU.jK) return new Rc(UU.jK.XA);
+         if ("Cn" in CC.LJ) return new Hw(CC.LJ.Cn);
```

#### 167. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7261` → after: `L7261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7261) · [Before (L7261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7261)

```diff
-         if ("XA" in UU.jK) return qc(UU.jK.XA);
+         if ("Cn" in CC.LJ) return Vw(CC.LJ.Cn);
```

#### 168. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7300` → after: `L7300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7300) · [Before (L7300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7300)

```diff
-   14258: (UU, pU, aU) => {
+   14325: (CC, FC, zC) => {
```

#### 169. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7375` → after: `L7375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7375) · [Before (L7375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7375)

```diff
-         dU = XU < 3 ? pU : null === EU ? EU = Object.getOwnPropertyDescriptor(pU, aU) : EU;
+         gC = cC < 3 ? FC : null === IC ? IC = Object.getOwnPropertyDescriptor(FC, zC) : IC;
```

#### 170. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7393` → after: `L7393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7393) · [Before (L7393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7393)

```diff
-       for (var HU, sU = EU.kind, hU = "getter" === sU ? "get" : "setter" === sU ? "set" : "value", DU = !pU && UU ? EU.static ? UU : UU.prototype : null, vU = pU || (DU ? Object.getOwnPropertyDescriptor(DU, EU.name) : {}), AU = !1, nU = aU.length - 1; nU >= 0; nU--) {
+       for (var yC, kC = IC.kind, GC = "getter" === kC ? "get" : "setter" === kC ? "set" : "value", vC = !FC && CC ? IC.static ? CC : CC.prototype : null, pC = FC || (vC ? Object.getOwnPropertyDescriptor(vC, IC.name) : {}), nC = !1, MC = zC.length - 1; MC >= 0; MC--) {
```

#### 171. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7416` → after: `L7416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7416) · [Before (L7416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7416)

```diff
-       return EU ? aU : void 0
+       return IC ? zC : void 0
```

#### 172. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7420` → after: `L7420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7420) · [Before (L7420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7420)

```diff
-       return "symbol" === typeof UU ? UU : "".concat(UU)
+       return "symbol" === typeof CC ? CC : "".concat(CC)
```

#### 173. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7454` → after: `L7454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7454) · [Before (L7454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7454)

```diff
-           UU.done ? cU(UU.value) : (pU = UU.value, pU instanceof aU ? pU : new aU((function(UU) {
+           CC.done ? wC(CC.value) : (FC = CC.value, FC instanceof zC ? FC : new zC((function(CC) {
```

#### 174. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7730` → after: `L7730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7730) · [Before (L7730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7730)

```diff
-       return UU && UU.__esModule ? UU : {
+       return CC && CC.__esModule ? CC : {
```

#### 175. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7737-L7738` → after: `L7737-L7738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7737-L7738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7737-L7738) · [Before (L7737-L7738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7737-L7738)

```diff
-       if ("function" === typeof pU ? UU !== pU || !EU : !pU.has(UU)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === aU ? EU : "a" === aU ? EU.call(UU) : EU ? EU.value : pU.get(UU)
+       if ("function" === typeof FC ? CC !== FC || !IC : !FC.has(CC)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === zC ? IC : "a" === zC ? IC.call(CC) : IC ? IC.value : FC.get(CC)
```

#### 176. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7744-L7745` → after: `L7744-L7745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7744-L7745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7744-L7745) · [Before (L7744-L7745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7744-L7745)

```diff
-       if ("function" === typeof pU ? UU !== pU || !cU : !pU.has(UU)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === EU ? cU.call(UU, aU) : cU ? cU.value = aU : pU.set(UU, aU), aU
+       if ("function" === typeof FC ? CC !== FC || !wC : !FC.has(CC)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === IC ? wC.call(CC, zC) : wC ? wC.value = zC : FC.set(CC, zC), zC
```

#### 177. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7750` → after: `L7750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/266.js#L7750) · [Before (L7750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/266.js#L7750)

```diff
-       return "function" === typeof UU ? pU === UU : UU.has(pU)
+       return "function" === typeof CC ? FC === CC : CC.has(FC)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (emduab.0f45d2ca → uvb2m.710711b0)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L4)

```diff
-   14398: (UU, pU, aU) => {
+   14467: (CC, FC, zC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L11)

```diff
-         Fp: dU = () => !1
+         EF: gC = () => !1
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L25) · [Before (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L25)

```diff
-       c: () => EU
+       b: () => IC
```

#### 4. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L28-L30` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L28-L29) · [Before (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L28-L30)

```diff
-   14403: (UU, pU, aU) => {
-     aU.d(pU, {
-       b: () => HU,
+   14480: (CC, FC, zC) => {
+     zC.d(FC, {
```

#### 5. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L32-L33` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L31-L33) · [Before (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L32-L33)

```diff
-       g: () => XU,
-       k: () => cU
+       e: () => gC,
+       f: () => cC,
+       h: () => wC
```

#### 6. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L86-L90` → after: `L86-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L86-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L86-L90) · [Before (L86-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L86-L90)

```diff
-   14401: (UU, pU, aU) => {
-     aU.d(pU, {
-       b: () => AU,
-       f: () => nU,
-       h: () => MU
+   14475: (CC, FC, zC) => {
+     zC.d(FC, {
+       d: () => nC,
+       g: () => MC,
+       k: () => NC
```

#### 7. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L92-L96` → after: `L92-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L92-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L92-L96) · [Before (L92-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L92-L96)

```diff
-     var EU = aU(28),
-       cU = aU(1320),
-       XU = aU(14403),
-       dU = aU(31),
-       HU = aU(979);
+     var IC = zC(29),
+       wC = zC(1345),
+       cC = zC(14480),
+       gC = zC(37),
+       yC = zC(1021);
```

#### 8. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L100) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L100)

```diff
-           (0, cU.d)(pU(), (() => {
+           (0, wC.c)(FC(), (() => {
```

#### 9. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L104) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L104)

```diff
-         XU = dU.n.subscribe("appManagerUpdated|gameState", (pU => {
+         cC = gC.k.subscribe("appManagerUpdated|gameState", (FC => {
```

#### 10. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L129) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L129)

```diff
-           dU.n.unsubscribe(XU)
+           gC.k.unsubscribe(cC)
```

#### 11. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L133-L135` → after: `L133-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L133-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L133-L135) · [Before (L133-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L133-L135)

```diff
-     const hU = () => EU.e.get("gameState"),
-       DU = sU(XU.g, hU, HU.i),
-       vU = sU(XU.k, hU, HU.i),
+     const GC = () => IC.b.get("gameState"),
+       vC = kC(cC.f, GC, yC.g),
+       pC = kC(cC.h, GC, yC.g),
```

#### 12. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L140-L142` → after: `L140-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L140-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L140-L142) · [Before (L140-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L140-L142)

```diff
-   14385: (UU, pU, aU) => {
-     aU.d(pU, {
-       d: () => sU,
+   14455: (CC, FC, zC) => {
+     zC.d(FC, {
+       e: () => kC,
```

#### 13. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L145-L149` → after: `L145-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L145-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L145-L149) · [Before (L145-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L145-L149)

```diff
-     var EU = aU(14390),
-       cU = aU(8734),
-       XU = aU(14398),
-       dU = aU(14401),
-       HU = aU(1618);
+     var IC = zC(14459),
+       wC = zC(8789),
+       cC = zC(14467),
+       gC = zC(14475),
+       yC = zC(1612);
```

#### 14. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L162) · [Before (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L162)

```diff
-           const aU = sU((0, EU.u)(pU).src, UU.canPlay);
+           const zC = kC((0, IC.l)(FC).src, CC.canPlay);
```

#### 15. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L167)

```diff
-         const sU = (0, EU.h)(dU),
+         const kC = (0, IC.d)(gC),
```

#### 16. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L169-L170` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L169-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L169-L170) · [Before (L169-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L169-L170)

```diff
-         pU.has(sU) || (pU.add(sU), hU.push(...cU((0, EU.l)(sU).filter((UU => UU !== dU)))));
-         const [DU, vU] = null !== (HU = [...EU.d].find((UU => {
+         FC.has(kC) || (FC.add(kC), GC.push(...wC((0, IC.f)(kC).filter((CC => CC !== gC)))));
+         const [vC, pC] = null !== (yC = [...IC.b].find((CC => {
```

#### 17. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L173) · [Before (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L173)

```diff
-         }))) && void 0 !== HU ? HU : [void 0, []];
+         }))) && void 0 !== yC ? yC : [void 0, []];
```

#### 18. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L176)

```diff
-           for (const UU of vU) pU.has(UU) || (pU.add(UU), hU.push(...cU((0, EU.l)(UU))))
+           for (const CC of pC) FC.has(CC) || (FC.add(CC), GC.push(...wC((0, IC.f)(CC))))
```

#### 19. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L178) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L178)

```diff
-         hU.length > 0 && (0, XU.c)(hU, UU)
+         GC.length > 0 && (0, cC.b)(GC, CC)
```

#### 20. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L181) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L181)

```diff
-       ...dU.b,
+       ...gC.d,
```

#### 21. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L186) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L186)

```diff
-   14377: (UU, pU, aU) => {
+   14443: (CC, FC, zC) => {
```

#### 22. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L188-L196` → after: `L188-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L188-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L188-L196) · [Before (L188-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L188-L196)

```diff
-     var EU = aU(1203),
-       cU = aU(8734),
-       XU = aU(14382),
-       dU = aU(979),
-       HU = aU(14385),
-       sU = aU(1618),
-       hU = aU(8009),
-       DU = aU(14390),
-       vU = aU(2358);
+     var IC = zC(1252),
+       wC = zC(8789),
+       cC = zC(14448),
+       gC = zC(1021),
+       yC = zC(14455),
+       kC = zC(1612),
+       GC = zC(8014),
+       vC = zC(14459),
+       pC = zC(2333);
```

#### 23. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L204) · [Before (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L204)

```diff
-         src: [...(0, DU.u)("uiClick").src]
+         src: [...(0, vC.l)("uiClick").src]
```

#### 24. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L217-L220` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L217-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L217-L220) · [Before (L217-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L217-L220)

```diff
-       if (KU = aU, null !== MU && UU._playLock) return void(0, XU.c)(UU, .5 * pU, MU);
-       const EU = (0, XU.b)(UU, .5 * pU);
-       MU = UU._playLock ? EU : null, null !== MU && UU.once("resume", (() => {
-         (0, vU.e)(KU) && (0, XU.c)(UU, 0, EU)
+       if (iC = zC, null !== NC && CC._playLock) return void(0, cC.g)(CC, .5 * FC, NC);
+       const IC = (0, cC.e)(CC, .5 * FC);
+       NC = CC._playLock ? IC : null, null !== NC && CC.once("resume", (() => {
+         (0, pC.e)(iC) && (0, cC.g)(CC, 0, IC)
```

#### 25. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L222) · [Before (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L222)

```diff
-     }(0, vU.r)(((UU, pU) => {
+     }(0, pC.u)(((CC, FC) => {
```

#### 26. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L225) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L225)

```diff
-       (0, hU.m)() && "running" !== (null === (aU = cU.howlerOutput.ctx) || void 0 === aU ? void 0 : aU.state) ? (0, EU.b)(performance.now(), (() => {
+       (0, GC.m)() && "running" !== (null === (zC = wC.howlerOutput.ctx) || void 0 === zC ? void 0 : zC.state) ? (0, IC.c)(performance.now(), (() => {
```

#### 27. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L228-L229` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L228-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/267.js#L228-L229) · [Before (L228-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/267.js#L228-L229)

```diff
-     })), (0, dU.i)((() => {
-       const UU = (0, HU.d)((0, DU.u)("uiClick").src, (UU => !!cU.Howler.codecs(UU)));
+     })), (0, gC.g)((() => {
+       const CC = (0, yC.e)((0, vC.l)("uiClick").src, (CC => !!wC.Howler.codecs(CC)));
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (emduab.0f45d2ca → uvb2m.710711b0)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/268.js#L4)

```diff
-   14390: (UU, pU, aU) => {
+   14459: (CC, FC, zC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L7-L8` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/268.js#L9-L11) · [Before (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/268.js#L7-L8)

```diff
-       e: () => Tp,
-       h: () => vp,
+       f: () => NF,
+       i: () => MF,
+       j: () => PF,
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L10-L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/268.js#L13) · [Before (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/268.js#L10-L13)

```diff
-       p: () => np,
-       r: () => fp,
-       u: () => Ap,
-       x: () => Vp
+       p: () => tF
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/268.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/268.js#L69)

```diff
-     var Xp = aU(1577);
+     var cF = zC(1558);
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/268.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/268.js#L133)

```diff
-         if (void 0 !== aU) throw new Error(`duplicate sound name ${UU} in ${aU.group} and ${Wp}`);
+         if (void 0 !== zC) throw new Error(`duplicate sound name ${CC} in ${zC.group} and ${WF}`);
```

#### 6. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/268.js#L150) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/268.js#L150)

```diff
-       if (void 0 === pU) throw new Error(`Invalid sound name ${UU} (not in any sound group)`);
+       if (void 0 === FC) throw new Error(`Invalid sound name ${CC} (not in any sound group)`);
```

#### 7. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/268.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/268.js#L167)

```diff
-       if (!(UU in Hp)) throw new Error(`Invalid sound group ${UU}`);
+       if (!(CC in yF)) throw new Error(`Invalid sound group ${CC}`);
```

#### 8. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/268.js#L180) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/268.js#L180)

```diff
-       const aU = `${pU}\n${UU}`;
+       const zC = `${FC}\n${CC}`;
```

#### 9. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/268.js#L199) · [Before (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/268.js#L199)

```diff
-   14382: (UU, pU, aU) => {
+   14448: (CC, FC, zC) => {
```

#### 10. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L216-L218` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L216-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/268.js#L216-L218) · [Before (L216-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/268.js#L216-L218)

```diff
-       b: () => XU,
-       c: () => cU,
-       f: () => sU
+       e: () => cC,
+       g: () => wC,
+       i: () => kC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (emduab.0f45d2ca → uvb2m.710711b0)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L4)

```diff
-   14424: (UU, pU, aU) => {
+   14509: (CC, FC, zC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L8)

```diff
-     var EU = aU(1423),
+     var IC = zC(1420),
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L10-L11) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L10-L11)

```diff
-       XU = aU(76),
-       dU = aU(419),
+       cC = zC(81),
+       gC = zC(433),
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L13-L26` → after: `L13-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L13-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L13-L26) · [Before (L13-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L13-L26)

```diff
-       sU = aU(4990),
-       hU = aU(5641),
-       DU = aU(2038),
-       vU = aU(2865),
-       AU = aU(5869),
-       nU = aU(1609),
-       MU = aU(1897),
-       KU = aU(1901),
-       VU = aU(5038),
-       bU = aU(2018),
-       CU = aU(1482),
-       rU = aU(6227),
-       TU = aU(6125),
-       fU = aU(2857),
+       kC = zC(4996),
+       GC = zC(5628),
+       vC = zC(2028),
+       pC = zC(2846),
+       nC = zC(5845),
+       MC = zC(1598),
+       NC = zC(1874),
+       iC = zC(1880),
+       tC = zC(5043),
+       JC = zC(1992),
+       fC = zC(1473),
+       UC = zC(6214),
+       SC = zC(6127),
+       PC = zC(2844),
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L28-L33` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L28-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L28-L33) · [Before (L28-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L28-L33)

```diff
-       qU = aU(4876),
-       lU = aU(5854),
-       RU = aU(14433),
-       FU = aU(14436),
-       PU = aU(2791),
-       IU = aU(3921);
+       VC = zC(4891),
+       aC = zC(5828),
+       HC = zC(14518),
+       RC = zC(14520),
+       OC = zC(2778),
+       bC = zC(3944);
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L52)

```diff
-       const aU = null !== (pU = PU.e.get("middleTextLower")) && void 0 !== pU ? pU : "";
+       const zC = null !== (FC = OC.d.get("middleTextLower")) && void 0 !== FC ? FC : "";
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L54) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L54)

```diff
-       null !== ZU && (clearTimeout(ZU.timer), aU === ZU.line && (EU = ZU.replaced)), PU.e.apply({
+       null !== xC && (clearTimeout(xC.timer), zC === xC.line && (IC = xC.replaced)), OC.d.apply({
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L58)

```diff
-         ZU = null, PU.e.get("middleTextLower") === UU && PU.e.apply({
+         xC = null, OC.d.get("middleTextLower") === CC && OC.d.apply({
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L61)

```diff
-       }), FU.f);
+       }), RC.g);
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L70-L72` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L70-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L70-L72) · [Before (L70-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L70-L72)

```diff
-       return null === pU ? `rankBenefitPopup:${UU}` : `rankBenefitPopup:${UU}:${pU}`
-     }
-     var uU = aU(1455);
+       return null === FC ? `rankBenefitPopup:${CC}` : `rankBenefitPopup:${CC}:${FC}`
+     }
+     var DC = zC(1449);
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L89)

```diff
-       } = (0, nU.J)(), {
+       } = (0, MC.D)(), {
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L91)

```diff
-       } = (0, CU.d)(), IU = (0, fU.f)(), ZU = PU.getPlayerRanks().includes(dU.e.rank), xU = (0, XU.useRef)(ZU), [zU, YU] = (0, XU.useState)(vU.subscriptionsSold), GU = IU && (0, vU.subscriptionsSold)() && zU, SU = null !== (pU = EU.noteKey) && void 0 !== pU ? pU : IU ? LU(EU) : n … [truncated]
+       } = (0, fC.d)(), bC = (0, PC.c)(), xC = OC.getPlayerRanks().includes(gC.f.rank), ZC = (0, cC.useRef)(xC), [EC, uC] = (0, cC.useState)(pC.subscriptionsSold), hC = bC && (0, pC.subscriptionsSold)() && EC, TC = null !== (FC = IC.noteKey) && void 0 !== FC ? FC : bC ? dC(IC) : n … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L94-L95` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L94-L95) · [Before (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L94-L95)

```diff
-         const UU = sU.k.id;
-         (0, RU.e)(MU, {
+         const CC = kC.q.id;
+         (0, HC.d)(NC, {
```

#### 14. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L98) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L98)

```diff
-             (0, qU.o)(EU.benefit, QU), (0, AU.g)(UU, pU)
+             (0, VC.u)(IC.benefit, LC), (0, nC.e)(CC, FC)
```

#### 15. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L105) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L105)

```diff
-             pU === hU.h.rankTierNotSold && (0, lU.b)(UU)
+             FC === GC.c.rankTierNotSold && (0, aC.e)(CC)
```

#### 16. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L111) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L111)

```diff
-       }), [ZU, MU]), (0, uU.jsxs)(KU.i, {
+       }), [xC, NC]), (0, DC.jsxs)(iC.g, {
```

#### 17. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L114)

```diff
-         subtitle: IU ? EU.textKey : null !== (aU = EU.textKeyNoPurchase) && void 0 !== aU ? aU : EU.textKey,
+         subtitle: bC ? IC.textKey : null !== (zC = IC.textKeyNoPurchase) && void 0 !== zC ? zC : IC.textKey,
```

#### 18. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L132) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L132)

```diff
-             MU(), (0, qU.o)(EU.benefit, QU)
+             NC(), (0, VC.u)(IC.benefit, LC)
```

#### 19. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L136)

```diff
-         children: [(0, uU.jsx)(WU.e, {
+         children: [(0, DC.jsx)(WC.c, {
```

#### 20. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L159-L161` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L159-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L159-L161) · [Before (L159-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L159-L161)

```diff
-             children: (0, uU.jsx)(TU.c, {
-               days: sU.k.product.days,
-               price: sU.k.price,
+             children: (0, DC.jsx)(SC.b, {
+               days: kC.q.product.days,
+               price: kC.q.price,
```

#### 21. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L167)

```diff
-             children: (0, uU.jsxs)(bU.e, {
+             children: (0, DC.jsxs)(JC.k, {
```

#### 22. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L181) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L181)

```diff
-                   days: sU.k.product.days
+                   days: kC.q.product.days
```

#### 23. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L185-L186` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L185-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L185-L186) · [Before (L185-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L185-L186)

```diff
-                 children: ["\xb7", (0, uU.jsx)(VU.j, {
-                   amount: sU.k.price
+                 children: ["\xb7", (0, DC.jsx)(tC.g, {
+                   amount: kC.q.price
```

#### 24. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L197) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L197)

```diff
-       const aU = xU(UU, YU, fU.e);
+       const zC = ZC(CC, uC, PC.b);
```

#### 25. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L217) · [Before (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L217)

```diff
-   14433: (UU, pU, aU) => {
+   14518: (CC, FC, zC) => {
```

#### 26. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L219) · [Before (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L219)

```diff
-       e: () => vU
+       d: () => pC
```

#### 27. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L221-L226` → after: `L221-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L221-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L221-L226) · [Before (L221-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L221-L226)

```diff
-     var EU = aU(2038),
-       cU = aU(1705),
-       XU = aU(1897),
-       dU = aU(5559),
-       HU = aU(5647),
-       sU = aU(5863);
+     var IC = zC(2028),
+       wC = zC(1694),
+       cC = zC(1874),
+       gC = zC(5539),
+       yC = zC(5633),
+       kC = zC(5837);
```

#### 28. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L240)

```diff
-         const UU = await (0, HU.f)(pU, null, aU, DU);
+         const CC = await (0, yC.g)(FC, null, zC, vC);
```

#### 29. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L253) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L253)

```diff
-         hU = !1, (0, cU.w)(AU)
+         GC = !1, (0, wC.t)(nC)
```

#### 30. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L258) · [Before (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L258)

```diff
-       hU ? UU() : ((0, cU.A)(pU.pointerKey), UU(), DU(pU))
+       GC ? CC() : ((0, wC.v)(FC.pointerKey), CC(), vC(FC))
```

#### 31. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L261) · [Before (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L261)

```diff
-   14436: (UU, pU, aU) => {
+   14520: (CC, FC, zC) => {
```

#### 32. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L263-L265` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L263-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/269.js#L263-L265) · [Before (L263-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/269.js#L263-L265)

```diff
-       b: () => sU,
-       f: () => dU,
-       j: () => EU
+       d: () => kC,
+       g: () => gC,
+       i: () => IC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (emduab.0f45d2ca → uvb2m.710711b0)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L4)

```diff
-   14424: (UU, pU, aU) => {
+   14509: (CC, FC, zC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L8)

```diff
-     var EU = aU(1423),
+     var IC = zC(1420),
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L10-L11) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L10-L11)

```diff
-       XU = aU(76),
-       dU = aU(419),
+       cC = zC(81),
+       gC = zC(433),
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L13-L26` → after: `L13-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L13-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L13-L26) · [Before (L13-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L13-L26)

```diff
-       sU = aU(4990),
-       hU = aU(5641),
-       DU = aU(2038),
-       vU = aU(2865),
-       AU = aU(5869),
-       nU = aU(1609),
-       MU = aU(1897),
-       KU = aU(1901),
-       VU = aU(5038),
-       bU = aU(2018),
-       CU = aU(1482),
-       rU = aU(6227),
-       TU = aU(6125),
-       fU = aU(2857),
+       kC = zC(4996),
+       GC = zC(5628),
+       vC = zC(2028),
+       pC = zC(2846),
+       nC = zC(5845),
+       MC = zC(1598),
+       NC = zC(1874),
+       iC = zC(1880),
+       tC = zC(5043),
+       JC = zC(1992),
+       fC = zC(1473),
+       UC = zC(6214),
+       SC = zC(6127),
+       PC = zC(2844),
```

#### 5. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L28-L33` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L28-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L28-L33) · [Before (L28-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L28-L33)

```diff
-       qU = aU(4876),
-       lU = aU(5854),
-       RU = aU(14433),
-       FU = aU(14436),
-       PU = aU(2791),
-       IU = aU(3921);
+       VC = zC(4891),
+       aC = zC(5828),
+       HC = zC(14518),
+       RC = zC(14520),
+       OC = zC(2778),
+       bC = zC(3944);
```

#### 6. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L52)

```diff
-       const aU = null !== (pU = PU.e.get("middleTextLower")) && void 0 !== pU ? pU : "";
+       const zC = null !== (FC = OC.d.get("middleTextLower")) && void 0 !== FC ? FC : "";
```

#### 7. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L54) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L54)

```diff
-       null !== ZU && (clearTimeout(ZU.timer), aU === ZU.line && (EU = ZU.replaced)), PU.e.apply({
+       null !== xC && (clearTimeout(xC.timer), zC === xC.line && (IC = xC.replaced)), OC.d.apply({
```

#### 8. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L58)

```diff
-         ZU = null, PU.e.get("middleTextLower") === UU && PU.e.apply({
+         xC = null, OC.d.get("middleTextLower") === CC && OC.d.apply({
```

#### 9. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L61)

```diff
-       }), FU.f);
+       }), RC.g);
```

#### 10. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L70-L72` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L70-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L70-L72) · [Before (L70-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L70-L72)

```diff
-       return null === pU ? `rankBenefitPopup:${UU}` : `rankBenefitPopup:${UU}:${pU}`
-     }
-     var uU = aU(1455);
+       return null === FC ? `rankBenefitPopup:${CC}` : `rankBenefitPopup:${CC}:${FC}`
+     }
+     var DC = zC(1449);
```

#### 11. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L89)

```diff
-       } = (0, nU.J)(), {
+       } = (0, MC.D)(), {
```

#### 12. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L91)

```diff
-       } = (0, CU.d)(), IU = (0, fU.f)(), ZU = PU.getPlayerRanks().includes(dU.e.rank), xU = (0, XU.useRef)(ZU), [zU, YU] = (0, XU.useState)(vU.subscriptionsSold), GU = IU && (0, vU.subscriptionsSold)() && zU, SU = null !== (pU = EU.noteKey) && void 0 !== pU ? pU : IU ? LU(EU) : n … [truncated]
+       } = (0, fC.d)(), bC = (0, PC.c)(), xC = OC.getPlayerRanks().includes(gC.f.rank), ZC = (0, cC.useRef)(xC), [EC, uC] = (0, cC.useState)(pC.subscriptionsSold), hC = bC && (0, pC.subscriptionsSold)() && EC, TC = null !== (FC = IC.noteKey) && void 0 !== FC ? FC : bC ? dC(IC) : n … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L94-L95` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L94-L95) · [Before (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L94-L95)

```diff
-         const UU = sU.k.id;
-         (0, RU.e)(MU, {
+         const CC = kC.q.id;
+         (0, HC.d)(NC, {
```

#### 14. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L98) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L98)

```diff
-             (0, qU.o)(EU.benefit, QU), (0, AU.g)(UU, pU)
+             (0, VC.u)(IC.benefit, LC), (0, nC.e)(CC, FC)
```

#### 15. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L105) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L105)

```diff
-             pU === hU.h.rankTierNotSold && (0, lU.b)(UU)
+             FC === GC.c.rankTierNotSold && (0, aC.e)(CC)
```

#### 16. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L111) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L111)

```diff
-       }), [ZU, MU]), (0, uU.jsxs)(KU.i, {
+       }), [xC, NC]), (0, DC.jsxs)(iC.g, {
```

#### 17. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L114)

```diff
-         subtitle: IU ? EU.textKey : null !== (aU = EU.textKeyNoPurchase) && void 0 !== aU ? aU : EU.textKey,
+         subtitle: bC ? IC.textKey : null !== (zC = IC.textKeyNoPurchase) && void 0 !== zC ? zC : IC.textKey,
```

#### 18. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L132) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L132)

```diff
-             MU(), (0, qU.o)(EU.benefit, QU)
+             NC(), (0, VC.u)(IC.benefit, LC)
```

#### 19. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L136)

```diff
-         children: [(0, uU.jsx)(WU.e, {
+         children: [(0, DC.jsx)(WC.c, {
```

#### 20. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L159-L161` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L159-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L159-L161) · [Before (L159-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L159-L161)

```diff
-             children: (0, uU.jsx)(TU.c, {
-               days: sU.k.product.days,
-               price: sU.k.price,
+             children: (0, DC.jsx)(SC.b, {
+               days: kC.q.product.days,
+               price: kC.q.price,
```

#### 21. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L167)

```diff
-             children: (0, uU.jsxs)(bU.e, {
+             children: (0, DC.jsxs)(JC.k, {
```

#### 22. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L181) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L181)

```diff
-                   days: sU.k.product.days
+                   days: kC.q.product.days
```

#### 23. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L185-L186` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L185-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L185-L186) · [Before (L185-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L185-L186)

```diff
-                 children: ["\xb7", (0, uU.jsx)(VU.j, {
-                   amount: sU.k.price
+                 children: ["\xb7", (0, DC.jsx)(tC.g, {
+                   amount: kC.q.price
```

#### 24. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L197) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L197)

```diff
-       const aU = xU(UU, YU, fU.e);
+       const zC = ZC(CC, uC, PC.b);
```

#### 25. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L217) · [Before (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L217)

```diff
-   14433: (UU, pU, aU) => {
+   14518: (CC, FC, zC) => {
```

#### 26. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L219) · [Before (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L219)

```diff
-       e: () => vU
+       d: () => pC
```

#### 27. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L221-L226` → after: `L221-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L221-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L221-L226) · [Before (L221-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L221-L226)

```diff
-     var EU = aU(2038),
-       cU = aU(1705),
-       XU = aU(1897),
-       dU = aU(5559),
-       HU = aU(5647),
-       sU = aU(5863);
+     var IC = zC(2028),
+       wC = zC(1694),
+       cC = zC(1874),
+       gC = zC(5539),
+       yC = zC(5633),
+       kC = zC(5837);
```

#### 28. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L240)

```diff
-         const UU = await (0, HU.f)(pU, null, aU, DU);
+         const CC = await (0, yC.g)(FC, null, zC, vC);
```

#### 29. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L253) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L253)

```diff
-         hU = !1, (0, cU.w)(AU)
+         GC = !1, (0, wC.t)(nC)
```

#### 30. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/270.js#L258) · [Before (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/270.js#L258)

```diff
-       hU ? UU() : ((0, cU.A)(pU.pointerKey), UU(), DU(pU))
+       GC ? CC() : ((0, wC.v)(FC.pointerKey), CC(), vC(FC))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (emduab.0f45d2ca → uvb2m.710711b0)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L4)

```diff
-   67444: (UU, pU, aU) => {
+   66729: (CC, FC, zC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L9)

```diff
-     var EU = aU(1423),
+     var IC = zC(1420),
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L11-L27` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L11-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L11-L27) · [Before (L11-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L11-L27)

```diff
-       XU = aU(2116),
-       dU = aU(4990),
-       HU = aU(4186),
-       sU = aU(2038),
-       hU = aU(5869),
-       DU = aU(1609),
-       vU = aU(1897),
-       AU = aU(1932),
-       nU = aU(5038),
-       MU = aU(2018),
-       KU = aU(1482),
-       VU = aU(5908),
-       bU = aU(4129),
-       CU = aU(14433),
-       rU = aU(4122),
-       TU = aU(5902),
- ... (1 more removed lines; see GitHub link above)
+       cC = zC(2121),
+       gC = zC(4996),
+       yC = zC(4177),
+       kC = zC(2028),
+       GC = zC(5845),
+       vC = zC(1598),
+       pC = zC(1874),
+       nC = zC(1918),
+       MC = zC(5043),
+       NC = zC(1992),
+       iC = zC(1473),
+       tC = zC(5878),
+       JC = zC(4117),
+       fC = zC(14518),
+       UC = zC(4113),
+       SC = zC(5872),
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L38)

```diff
-       } = (0, DU.J)(), {
+       } = (0, vC.D)(), {
```

#### 5. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L40) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L40)

```diff
-       } = (0, KU.d)(), lU = XU.b[EU], RU = null !== (pU = null === (aU = (0, dU.g)((0, dU.b)(EU))) || void 0 === aU ? void 0 : aU.price) && void 0 !== pU ? pU : null, FU = (0, HU.x)(EU, qU.getOwnedCosmeticPacks()), PU = (0, bU.j)(EU);
+       } = (0, iC.d)(), aC = cC.b[IC], HC = null !== (FC = null === (zC = (0, gC.m)((0, gC.e)(IC))) || void 0 === zC ? void 0 : zC.price) && void 0 !== FC ? FC : null, RC = (0, yC.C)(IC, VC.getOwnedCosmeticPacks()), OC = (0, JC.l)(IC);
```

#### 6. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L42-L43` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L42-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L42-L43) · [Before (L42-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L42-L43)

```diff
-         className: cU()("LobbyPromo", `LobbyPromo-${lU.tier}`),
-         children: [(0, fU.jsx)(MU.f, {
+         className: wC()("LobbyPromo", `LobbyPromo-${aC.tier}`),
+         children: [(0, PC.jsx)(NC.m, {
```

#### 7. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L58)

```diff
-           children: [(0, fU.jsx)(TU.c, {
+           children: [(0, PC.jsx)(SC.b, {
```

#### 8. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L75)

```diff
-             children: (0, fU.jsxs)(MU.j, {
+             children: (0, PC.jsxs)(NC.q, {
```

#### 9. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L82-L83` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L82-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L82-L83) · [Before (L82-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L82-L83)

```diff
-                 }), (0, CU.e)(vU, {
-                   productId: (0, dU.b)(EU),
+                 }), (0, fC.d)(pC, {
+                   productId: (0, gC.e)(IC),
```

#### 10. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L85) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L85)

```diff
-                     (0, rU.v)({
+                     (0, UC.o)({
```

#### 11. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L90) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L90)

```diff
-                     }), (0, hU.g)(UU, pU)
+                     }), (0, GC.e)(CC, FC)
```

#### 12. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L93) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L93)

```diff
-                   doneValue: `self:${EU}`,
+                   doneValue: `self:${IC}`,
```

#### 13. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L101)

```diff
-               }), (0, fU.jsx)(nU.j, {
+               }), (0, PC.jsx)(MC.g, {
```

#### 14. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L135) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L135)

```diff
-   14433: (UU, pU, aU) => {
+   14518: (CC, FC, zC) => {
```

#### 15. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L137) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L137)

```diff
-       e: () => vU
+       d: () => pC
```

#### 16. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L139-L144` → after: `L139-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L139-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L139-L144) · [Before (L139-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L139-L144)

```diff
-     var EU = aU(2038),
-       cU = aU(1705),
-       XU = aU(1897),
-       dU = aU(5559),
-       HU = aU(5647),
-       sU = aU(5863);
+     var IC = zC(2028),
+       wC = zC(1694),
+       cC = zC(1874),
+       gC = zC(5539),
+       yC = zC(5633),
+       kC = zC(5837);
```

#### 17. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L158) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L158)

```diff
-         const UU = await (0, HU.f)(pU, null, aU, DU);
+         const CC = await (0, yC.g)(FC, null, zC, vC);
```

#### 18. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L171) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L171)

```diff
-         hU = !1, (0, cU.w)(AU)
+         GC = !1, (0, wC.t)(nC)
```

#### 19. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/271.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/271.js#L176)

```diff
-       hU ? UU() : ((0, cU.A)(pU.pointerKey), UU(), DU(pU))
+       GC ? CC() : ((0, wC.v)(FC.pointerKey), CC(), vC(FC))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (emduab.0f45d2ca → uvb2m.710711b0)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L4-L7) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L4-L7)

```diff
-   43280: (UU, pU, aU) => {
-     aU.d(pU, {
-       e: () => cU,
-       g: () => XU
+   43016: (CC, FC, zC) => {
+     zC.d(FC, {
+       c: () => wC,
+       f: () => cC
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L24-L26` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L24-L25) · [Before (L24-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L24-L26)

```diff
-   43503: (UU, pU, aU) => {
-     aU.d(pU, {
-       c: () => TU,
+   43231: (CC, FC, zC) => {
+     zC.d(FC, {
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L28-L32` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L27-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L27-L32) · [Before (L28-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L28-L32)

```diff
-       e: () => bU,
-       i: () => CU
-     });
-     var EU = aU(43507),
-       cU = aU(43509);
+       f: () => UC,
+       i: () => JC,
+       l: () => fC
+     });
+     var IC = zC(43239),
+       wC = zC(43246);
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L48) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L48)

```diff
-       return pU.length > 0 ? pU : null
+       return FC.length > 0 ? FC : null
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L51-L57` → after: `L51-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L51-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L51-L57) · [Before (L51-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L51-L57)

```diff
-     var hU = aU(14436),
-       DU = aU(43518),
-       vU = aU(5328),
-       AU = aU(2760),
-       nU = aU(1846),
-       MU = aU(43280),
-       KU = aU(31);
+     var GC = zC(14520),
+       vC = zC(43250),
+       pC = zC(5311),
+       nC = zC(2744),
+       MC = zC(1817),
+       NC = zC(43016),
+       iC = zC(37);
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L70) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L70)

```diff
-       return "refetchCode" === UU || UU === EU.g || UU === EU.e || "devDownloadJson" === UU || UU.startsWith("Plugin")
+       return "refetchCode" === CC || CC === IC.f || CC === IC.b || "devDownloadJson" === CC || CC.startsWith("Plugin")
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L75-L76` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L75-L76) · [Before (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L75-L76)

```diff
-         if (UU !== EU.g)
-           if (UU !== EU.e)
+         if (CC !== IC.f)
+           if (CC !== IC.b)
```

#### 8. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L79-L80` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L79-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L79-L80) · [Before (L79-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L79-L80)

```diff
-                 if (UU !== cU.g && UU !== cU.h && UU !== cU.d)
-                   if (UU !== DU.e)
+                 if (CC !== wC.c && CC !== wC.e && CC !== wC.b)
+                   if (CC !== vC.d)
```

#### 9. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L85) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L85)

```diff
-                         return (0, MU.e)((() => {
+                         return (0, NC.c)((() => {
```

#### 10. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L87)

```diff
-                         })), void Promise.all([aU.e(105), aU.e(104), aU.e(106), aU.e(101), aU.e(177)]).then((() => aU(56141))).then((UU => {
+                         })), void Promise.all([zC.e(105), zC.e(104), zC.e(106), zC.e(101), zC.e(177)]).then((() => zC(55722))).then((CC => {
```

#### 11. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L93) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L93)

```diff
-                           console.error(`Game message ${UU} failed`, aU);
+                           console.error(`Game message ${CC} failed`, zC);
```

#### 12. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L96) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L96)

```diff
-                             YH: cU.cpPromptId,
+                             By: wC.cpPromptId,
```

#### 13. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L98) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L98)

```diff
-                             NH: 0
+                             Xy: 0
```

#### 14. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L102) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L102)

```diff
-                       if (UU !== hU.j) Promise.all([aU.e(156), aU.e(149), aU.e(147)]).then((() => aU(56150))).then((aU => {
+                       if (CC !== GC.i) Promise.all([zC.e(156), zC.e(149), zC.e(147)]).then((() => zC(55730))).then((zC => {
```

#### 15. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L108) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L108)

```diff
-                         console.error(`Game message ${UU} failed`, pU)
+                         console.error(`Game message ${CC} failed`, FC)
```

#### 16. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L111) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L111)

```diff
-                         const EU = (0, hU.b)(pU);
+                         const IC = (0, GC.d)(FC);
```

#### 17. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L113) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L113)

```diff
-                         aU.e(270).then((() => aU(14424))).then((UU => {
+                         zC.e(270).then((() => zC(14509))).then((CC => {
```

#### 18. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L119)

```diff
-                           console.error(`Game message ${UU} failed`, pU)
+                           console.error(`Game message ${CC} failed`, FC)
```

#### 19. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L125)

```diff
-                       aU.e(375).then((() => aU(56134))).then((UU => {
+                       zC.e(375).then((() => zC(55717))).then((CC => {
```

#### 20. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L131)

```diff
-                         console.error(`Game message ${UU} failed`, pU)
+                         console.error(`Game message ${CC} failed`, FC)
```

#### 21. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L134) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L134)

```diff
-       else(0, vU.c)() && Promise.all([aU.e(322), aU.e(317), aU.e(299)]).then((() => aU(45428))).then((UU => {
+       else(0, pC.e)() && Promise.all([zC.e(322), zC.e(317), zC.e(299)]).then((() => zC(45192))).then((CC => {
```

#### 22. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L142) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L142)

```diff
-       else aU.e(374).then((() => aU(56127))).then((aU => {
+       else zC.e(374).then((() => zC(55710))).then((zC => {
```

#### 23. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L148) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L148)

```diff
-         console.error(`Game message ${UU} failed`, pU)
+         console.error(`Game message ${CC} failed`, FC)
```

#### 24. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L150-L161` → after: `L150-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L150-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L150-L161) · [Before (L150-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L150-L161)

```diff
-       else KU.n.Ov("showPetUi", pU);
-       else KU.n.Ov("WorldLinkedSchematic", pU);
-       else KU.n.Ov("codeBlockRun", pU);
-       else KU.n.Ov("worldCodeCallbackActivity", pU);
-       else KU.n.Ov("refetchCode")
-     }
-   },
-   43509: (UU, pU, aU) => {
-     aU.d(pU, {
-       d: () => dU,
-       g: () => cU,
-       h: () => XU,
+       else iC.k.sp("showPetUi", FC);
+       else iC.k.sp("WorldLinkedSchematic", FC);
+       else iC.k.sp("codeBlockRun", FC);
+       else iC.k.sp("worldCodeCallbackActivity", FC);
+       else iC.k.sp("refetchCode")
+     }
+   },
+   43246: (CC, FC, zC) => {
+     zC.d(FC, {
+       b: () => gC,
+       c: () => wC,
+       e: () => cC,
```

#### 25. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L163-L165` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L163-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L163-L165) · [Before (L163-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L163-L165)

```diff
-       m: () => sU
-     });
-     var EU = aU(789);
+       j: () => kC
+     });
+     var IC = zC(830);
```

#### 26. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L174) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L174)

```diff
-       return (0, EU.w)(pU) ? {
+       return (0, IC.x)(FC) ? {
```

#### 27. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L179-L180` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L179-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L179-L181) · [Before (L179-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L179-L180)

```diff
-   43518: (UU, pU, aU) => {
-     aU.d(pU, {
+   43250: (CC, FC, zC) => {
+     zC.d(FC, {
+       c: () => wC,
```

#### 28. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L182-L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L183) · [Before (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L182-L183)

```diff
-       e: () => EU,
-       g: () => HU
+       e: () => yC
```

#### 29. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L194-L201` → after: `L194-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L194-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L194-L201) · [Before (L194-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L194-L201)

```diff
-       return dU(UU) && XU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
-     }
-   },
-   14436: (UU, pU, aU) => {
-     aU.d(pU, {
-       b: () => sU,
-       f: () => dU,
-       j: () => EU
+       return gC(CC) && cC.includes(CC.achKind) ? CC : (console.warn("Ignored a malformed achievements message"), null)
+     }
+   },
+   14520: (CC, FC, zC) => {
+     zC.d(FC, {
+       d: () => kC,
+       g: () => gC,
+       i: () => IC
```

#### 30. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L253) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L253)

```diff
-   43507: (UU, pU, aU) => {
+   43239: (CC, FC, zC) => {
```

#### 31. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L258-L263` → after: `L258-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L258-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/272.js#L258-L263) · [Before (L258-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/272.js#L258-L263)

```diff
-       e: () => sU,
-       g: () => HU,
-       j: () => XU,
-       n: () => dU,
-       q: () => EU,
-       u: () => cU
+       b: () => kC,
+       f: () => yC,
+       h: () => cC,
+       k: () => gC,
+       l: () => IC,
+       o: () => wC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (emduab.0f45d2ca → uvb2m.710711b0)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (657 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L4)

```diff
-   43313: (UU, pU, aU) => {
+   43051: (CC, FC, zC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L6)

```diff
-       d: () => FU
+       c: () => RC
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L8-L9)

```diff
-     var EU = aU(76),
-       cU = aU(1423),
+     var IC = zC(81),
+       wC = zC(1420),
```

#### 4. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L11-L29` → after: `L11-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L11-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L11-L29) · [Before (L11-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L11-L29)

```diff
-       dU = aU(3977),
-       HU = aU(31),
-       sU = aU(3370),
-       hU = aU(3434),
-       DU = aU(2815),
-       vU = aU(28),
-       AU = aU(2716),
-       nU = aU(43316),
-       MU = aU(3455),
-       KU = aU(3986),
-       VU = aU(3864),
-       bU = aU(3809),
-       CU = aU(3802),
-       rU = aU(3880),
-       TU = aU(43324),
-       fU = aU(3344),
- ... (3 more removed lines; see GitHub link above)
+       gC = zC(3995),
+       yC = zC(37),
+       kC = zC(3382),
+       GC = zC(3465),
+       vC = zC(2803),
+       pC = zC(29),
+       nC = zC(2715),
+       MC = zC(43053),
+       NC = zC(3499),
+       iC = zC(3999),
+       tC = zC(3886),
+       JC = zC(3837),
+       fC = zC(3831),
+       UC = zC(3904),
+       SC = zC(43062),
+       PC = zC(3348),
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L33) · [Before (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L33)

```diff
-         const EU = "string" === typeof(pU = UU[aU]) ? pU : "str" in pU && "string" === typeof pU.str ? pU.str : "";
+         const IC = "string" === typeof(FC = CC[zC]) ? FC : "str" in FC && "string" === typeof FC.str ? FC.str : "";
```

#### 6. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L46) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L46)

```diff
-       const cU = (0, qU.h)(pU, EU);
+       const wC = (0, VC.f)(FC, IC);
```

#### 7. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L63) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L63)

```diff
-         [PU] = (0, EU.useState)(fU.l),
+         [OC] = (0, IC.useState)(PC.i),
```

#### 8. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L68) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L68)

```diff
-       } = aU, xU = null === ZU || void 0 === ZU ? void 0 : ZU.id, zU = null !== (pU = null === ZU || void 0 === ZU ? void 0 : ZU.name) && void 0 !== pU ? pU : void 0, BU = (0, DU.b)(zU), uU = null !== ZU && void 0 !== ZU && ZU.profileEffect ? MU.e[ZU.profileEffect] : void 0, YU = … [truncated]
+       } = zC, ZC = null === xC || void 0 === xC ? void 0 : xC.id, EC = null !== (FC = null === xC || void 0 === xC ? void 0 : xC.name) && void 0 !== FC ? FC : void 0, QC = (0, vC.c)(EC), DC = null !== xC && void 0 !== xC && xC.profileEffect ? NC.f[xC.profileEffect] : void 0, uC = … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L70) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L70)

```diff
-       } = aU, LU = (0, WU.j)("hiddenPlayerNames", (UU => (0, KU.l)(YU, zU, UU))), GU = null === aU.serverChatMsgId || null === ZU ? null : {
+       } = zC, dC = (0, WC.j)("hiddenPlayerNames", (CC => (0, iC.j)(uC, EC, CC))), hC = null === zC.serverChatMsgId || null === xC ? null : {
```

#### 10. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L75)

```diff
-       }, SU = (0, hU.h)(YU && null !== zU && void 0 !== zU ? zU : null), iU = (0, CU.i)(FU);
+       }, TC = (0, GC.h)(uC && null !== EC && void 0 !== EC ? EC : null), BC = (0, fC.k)(RC);
```

#### 11. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L77)

```diff
-         CU.d.closeIfOwner(FU)
+         fC.c.closeIfOwner(RC)
```

#### 12. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L85) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L85)

```diff
-           HU.n.Ov("OpenReportMenu", {
+           yC.k.sp("OpenReportMenu", {
```

#### 13. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L88) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L88)

```diff
-             KH: GU,
+             ty: hC,
```

#### 14. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L96) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L96)

```diff
-           HU.n.Ov("OpenReportMenu", {
+           yC.k.sp("OpenReportMenu", {
```

#### 15. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L99-L100` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L99-L100) · [Before (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L99-L100)

```diff
-             KH: {
-               text: (0, dU.f)(aU.content),
+             ty: {
+               text: (0, gC.i)(zC.content),
```

#### 16. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L107) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L107)

```diff
-       const QU = YU && void 0 !== zU ? (0, rU.b)(SU, zU, GU) : [];
+       const LC = uC && void 0 !== EC ? (0, UC.d)(TC, EC, hC) : [];
```

#### 17. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L118-L119` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L118-L119) · [Before (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L118-L119)

```diff
-           (0, VU.e)(FU, UU, {
-             ...(0, KU.i)(xU, zU),
+           (0, tC.f)(RC, CC, {
+             ...(0, iC.g)(ZC, EC),
```

#### 18. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L125)

```diff
-           }, vU.e.get("isTouchScreen"))
+           }, pC.b.get("isTouchScreen"))
```

#### 19. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L128) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L128)

```diff
-           (0, bU.b)(UU, (() => (0, KU.i)(xU, zU).playerSocialPreview))
+           (0, JC.c)(CC, (() => (0, iC.g)(ZC, EC).playerSocialPreview))
```

#### 20. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L134) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L134)

```diff
-         }), (YU || null !== NU) && !iU && (0, lU.jsx)(nU.d, {
+         }), (uC || null !== qC) && !BC && (0, aC.jsx)(MC.e, {
```

#### 21. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L152) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L152)

```diff
-               (0, sU.i)(zU, "chat")
+               (0, kC.g)(EC, "chat")
```

#### 22. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L160) · [Before (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L160)

```diff
-         }), (0, lU.jsx)(AU.c, {
+         }), (0, aC.jsx)(nC.d, {
```

#### 23. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L162) · [Before (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L162)

```diff
-           friendBadgeFor: BU ? zU : void 0
+           friendBadgeFor: QC ? EC : void 0
```

#### 24. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L167)

```diff
-   43497: (UU, pU, aU) => {
+   43229: (CC, FC, zC) => {
```

#### 25. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L171-L188` → after: `L171-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L171-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L171-L188) · [Before (L171-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L171-L188)

```diff
-     var EU = aU(76),
-       cU = aU(5157),
-       XU = aU(31),
-       dU = aU(2010),
-       HU = aU(2760),
-       sU = aU(43503),
-       hU = aU(43521),
-       DU = aU(2820),
-       vU = aU(4291),
-       AU = aU(1484),
-       nU = aU(1651),
-       MU = aU(7812),
-       KU = aU(5093),
-       VU = aU(2018),
-       bU = aU(106),
-       CU = aU(2728),
- ... (2 more removed lines; see GitHub link above)
+     var IC = zC(81),
+       wC = zC(5159),
+       cC = zC(37),
+       gC = zC(1981),
+       yC = zC(2744),
+       kC = zC(43231),
+       GC = zC(43252),
+       vC = zC(2808),
+       pC = zC(4302),
+       nC = zC(1479),
+       MC = zC(1644),
+       NC = zC(7836),
+       iC = zC(5096),
+       tC = zC(1992),
+       JC = zC(119),
+       fC = zC(2722),
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L190-L202` → after: `L190-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L190-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L190-L202) · [Before (L190-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L190-L202)

```diff
-       WU = aU(1609),
-       qU = aU(768),
-       lU = aU(789),
-       RU = aU(5091),
-       FU = aU(43535),
-       PU = aU(144),
-       IU = aU(42664),
-       ZU = aU(153),
-       xU = aU(1932),
-       zU = aU(1901),
-       BU = aU(1897),
-       uU = aU(3787),
-       YU = aU(1455);
+       WC = zC(1598),
+       VC = zC(810),
+       aC = zC(830),
+       HC = zC(5094),
+       RC = zC(43269),
+       OC = zC(162),
+       bC = zC(42425),
+       xC = zC(169),
+       ZC = zC(1918),
+       EC = zC(1880),
+       QC = zC(1874),
+       DC = zC(3819),
+       uC = zC(1449);
```

#### 27. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L208) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L208)

```diff
-       const [aU, cU] = (0, EU.useState)(null), XU = (0, DU.l)("players"), dU = (0, EU.useRef)(pU);
+       const [zC, wC] = (0, IC.useState)(null), cC = (0, vC.k)("players"), gC = (0, IC.useRef)(FC);
```

#### 28. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L215) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L215)

```diff
-           const dU = null !== (pU = null === (EU = XU.byId[UU.playerId]) || void 0 === EU ? void 0 : EU.cosmetics) && void 0 !== pU ? pU : {};
+           const gC = null !== (FC = null === (IC = cC.byId[CC.playerId]) || void 0 === IC ? void 0 : IC.cosmetics) && void 0 !== FC ? FC : {};
```

#### 29. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L229) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L229)

```diff
-             children: [(0, YU.jsx)(uU.e, {
+             children: [(0, uC.jsx)(DC.c, {
```

#### 30. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L242-L245` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L242-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L242-L245) · [Before (L242-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L242-L245)

```diff
-     var LU = aU(1177),
-       GU = aU(43523),
-       SU = aU(43316),
-       iU = aU(43538);
+     var dC = zC(1221),
+       hC = zC(43261),
+       TC = zC(43053),
+       BC = zC(43278);
```

#### 31. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L307) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L307)

```diff
-     var tU = aU(43528);
+     var lC = zC(43267);
```

#### 32. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L330) · [Before (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L330)

```diff
-       } = (0, WU.J)(), fU = null !== (pU = (0, FU.d)(aU)) && void 0 !== pU ? pU : lU.f, qU = Object.keys(aU), [PU, ZU] = (0, EU.useState)((() => new Set)), zU = eU(qU, fU, PU);
+       } = (0, WC.D)(), PC = null !== (FC = (0, RC.c)(zC)) && void 0 !== FC ? FC : aC.f, VC = Object.keys(zC), [OC, xC] = (0, IC.useState)((() => new Set)), EC = mC(VC, PC, OC);
```

#### 33. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L336) · [Before (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L336)

```diff
-           return aU ? pU : UU
+           return zC ? FC : CC
```

#### 34. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L339) · [Before (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L339)

```diff
-       const uU = qU.length >= IU.H,
+       const DC = VC.length >= bC.C,
```

#### 35. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L341-L342` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L341-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L341-L342) · [Before (L341-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L341-L342)

```diff
-           if (UU.length > RU.B) return `Path must be at most ${RU.B} characters`;
-           if (!(0, RU.y)(UU)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
+           if (CC.length > HC.x) return `Path must be at most ${HC.x} characters`;
+           if (!(0, HC.u)(CC)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
```

#### 36. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L344-L345` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L344-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L344-L345) · [Before (L344-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L344-L345)

```diff
-           const EU = !!pU && (0, FU.g)(pU, UU);
-           if (pU && (0, FU.j)(pU) && !EU) return `Cannot rename ${pU} (only swapping ${lU.f} and ${lU.i} is allowed)`;
+           const IC = !!FC && (0, RC.d)(FC, CC);
+           if (FC && (0, RC.f)(FC) && !IC) return `Cannot rename ${FC} (only swapping ${aC.f} and ${aC.j} is allowed)`;
```

#### 37. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L347-L348` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L347-L348) · [Before (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L347-L348)

```diff
-           if ((0, FU.j)(UU) && !EU) {
-             if ((UU === lU.f ? lU.i : lU.f) in aU) return `World code cannot have both ${lU.f} and ${lU.i}`
+           if ((0, RC.f)(CC) && !IC) {
+             if ((CC === aC.f ? aC.j : aC.f) in zC) return `World code cannot have both ${aC.f} and ${aC.j}`
```

#### 38. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L357) · [Before (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L357)

```diff
-             initialValue: void 0 === UU ? void 0 : `${UU}/`,
+             initialValue: void 0 === CC ? void 0 : `${CC}/`,
```

#### 39. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L360) · [Before (L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L360)

```diff
-             middleScreenPopupContainerClassName: `FileTreePathPopup ${tU.d}`,
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${lC.c}`,
```

#### 40. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L373) · [Before (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L373)

```diff
-             middleScreenPopupContainerClassName: `FileTreePathPopup ${tU.d}`,
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${lC.c}`,
```

#### 41. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L387) · [Before (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L387)

```diff
-             middleScreenPopupContainerClassName: `FileTreePathPopup ${tU.d}`,
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${lC.c}`,
```

#### 42. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L391) · [Before (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L391)

```diff
-               for (const [pU, cU] of(0, FU.q)(qU, UU, EU)) {
+               for (const [FC, wC] of(0, RC.n)(VC, CC, IC)) {
```

#### 43. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L413) · [Before (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L413)

```diff
-             middleScreenPopupContainerClassName: tU.d
+             middleScreenPopupContainerClassName: lC.c
```

#### 44. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L424` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L424) · [Before (L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L424)

```diff
-           }), XU && !uU && (0, YU.jsx)(VU.m, {
+           }), cC && !DC && (0, uC.jsx)(tC.w, {
```

#### 45. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L453-L455` → after: `L453-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L453-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L453-L455) · [Before (L453-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L453-L455)

```diff
-             }, `folder:${pU}`);
-             const EU = (0, FU.j)(pU),
-               dU = lU.f in aU && lU.i in aU,
+             }, `folder:${FC}`);
+             const IC = (0, RC.f)(FC),
+               gC = aC.f in zC && aC.j in zC,
```

#### 46. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L472-L473` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L472-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L472-L473) · [Before (L472-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L472-L473)

```diff
-               children: ["Schematics (", Object.keys(CU).length, "/", iU.d, ")"]
-             }), XU && (0, YU.jsx)(VU.m, {
+               children: ["Schematics (", Object.keys(fC).length, "/", BC.g, ")"]
+             }), cC && (0, uC.jsx)(tC.w, {
```

#### 47. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L475) · [Before (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L475)

```diff
-               disabled: Object.keys(CU).length >= iU.d,
+               disabled: Object.keys(fC).length >= BC.g,
```

#### 48. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L497-L498` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L497-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L497-L498) · [Before (L497-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L497-L498)

```diff
-               const aU = GU.e[UU],
-                 EU = Object.keys(null !== (pU = null === aU || void 0 === aU ? void 0 : aU.files) && void 0 !== pU ? pU : {
+               const zC = hC.g[CC],
+                 IC = Object.keys(null !== (FC = null === zC || void 0 === zC ? void 0 : zC.files) && void 0 !== FC ? FC : {
```

#### 49. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L504) · [Before (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L504)

```diff
-                   children: (0, FU.w)(UU)
+                   children: (0, RC.v)(CC)
```

#### 50. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L520) · [Before (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L520)

```diff
-           children: (0, YU.jsx)(VU.c, {
+           children: (0, uC.jsx)(tC.h, {
```

#### 51. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L620) · [Before (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L620)

```diff
-           "aria-label": `Actions for ${pU}`,
+           "aria-label": `Actions for ${FC}`,
```

#### 52. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L624) · [Before (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L624)

```diff
-         }), (0, YU.jsx)(SU.d, {
+         }), (0, uC.jsx)(TC.e, {
```

#### 53. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L682) · [Before (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L682)

```diff
-       const pU = (0, FU.d)(UU);
+       const FC = (0, RC.c)(CC);
```

#### 54. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L686-L687` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L686-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L686-L687) · [Before (L686-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L686-L687)

```diff
-       } = await Promise.all([aU.e(371), aU.e(372)]).then((() => aU(56154)));
-       return (0, GU.d)(EU(UU))
+       } = await Promise.all([zC.e(371), zC.e(372)]).then((() => zC(55739)));
+       return (0, hC.e)(IC(CC))
```

#### 55. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L704-L706` → after: `L704-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L704-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L704-L706) · [Before (L704-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L704-L706)

```diff
-     var Up = aU(43543),
-       pp = aU(455),
-       ap = aU(1702);
+     var CF = zC(43282),
+       FF = zC(467),
+       zF = zC(1692);
```

#### 56. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L735-L739` → after: `L735-L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L735-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L735-L739) · [Before (L735-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L735-L739)

```diff
-         cU = (0, FU.d)(pU),
-         XU = (0, FU.d)(EU);
-       if (lU.f in EU && lU.i in EU) {
-         const UU = null !== cU && void 0 !== cU ? cU : lU.i,
-           aU = UU === lU.f ? lU.i : lU.f;
+         wC = (0, RC.c)(FC),
+         cC = (0, RC.c)(IC);
+       if (aC.f in IC && aC.j in IC) {
+         const CC = null !== wC && void 0 !== wC ? wC : aC.j,
+           zC = CC === aC.f ? aC.j : aC.f;
```

#### 57. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L741` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L741) · [Before (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L741)

```diff
-         if (!(UU in EU)) EU[UU] = null !== (dU = pU[UU]) && void 0 !== dU ? dU : "";
+         if (!(CC in IC)) IC[CC] = null !== (gC = FC[CC]) && void 0 !== gC ? gC : "";
```

#### 58. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L745) · [Before (L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L745)

```diff
-       return cU && !(cU in EU) ? (XU || (EU[cU] = null !== (HU = pU[cU]) && void 0 !== HU ? HU : ""), EU) : (XU || cU || (EU[lU.f] = null !== (aU = EU[lU.f]) && void 0 !== aU ? aU : "", delete EU[lU.i]), EU)
+       return wC && !(wC in IC) ? (cC || (IC[wC] = null !== (yC = FC[wC]) && void 0 !== yC ? yC : ""), IC) : (cC || wC || (IC[aC.f] = null !== (zC = IC[aC.f]) && void 0 !== zC ? zC : "", delete IC[aC.j]), IC)
```

#### 59. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L749` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L749) · [Before (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L749)

```diff
-       return null !== (0, FU.d)(UU)
+       return null !== (0, RC.c)(CC)
```

#### 60. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L753-L754` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L753-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L753-L754) · [Before (L753-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L753-L754)

```diff
-       const aU = (0, FU.d)(UU),
-         EU = (0, FU.d)(pU);
+       const zC = (0, RC.c)(CC),
+         IC = (0, RC.c)(FC);
```

#### 61. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L762-L764` → after: `L762-L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L762-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L762-L764) · [Before (L762-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L762-L764)

```diff
-       const aU = (0, FU.d)(pU),
-         EU = lU.f in pU && lU.i in pU;
-       return UU.filter((UU => !(0, FU.j)(UU) || (!!EU || aU !== UU)))
+       const zC = (0, RC.c)(FC),
+         IC = aC.f in FC && aC.j in FC;
+       return CC.filter((CC => !(0, RC.f)(CC) || (!!IC || zC !== CC)))
```

#### 62. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L776-L782` → after: `L776-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L776-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L776-L782) · [Before (L776-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L776-L782)

```diff
-         dU = (0, RU.E)(pU.docKey);
-       XU.length <= RU.m ? HU.gameBridge.send("sendCodeCollab", {
-         Pp: RU.e.Push,
-         Ip: dU,
-         Zp: pU.version,
-         Bp: XU
-       }) : await (0, AU.postJsonWithMetricsCookiesAndJsonResponse)(`${pU.httpConfig.gsUrl}/code/collab-push`, vU.p["collab-push"].toBuffer({
+         gC = (0, HC.z)(FC.docKey);
+       cC.length <= HC.j ? yC.gameBridge.send("sendCodeCollab", {
+         QF: HC.e.Push,
+         DF: gC,
+         uF: FC.version,
+         hF: cC
+       }) : await (0, nC.postJsonWithMetricsCookiesAndJsonResponse)(`${FC.httpConfig.gsUrl}/code/collab-push`, pC.i["collab-push"].toBuffer({
```

#### 63. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L794) · [Before (L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L794)

```diff
-         XU = (0, IU.p)(EU, (0, FU.r)(cU, pU)),
+         cC = (0, bC.l)(IC, (0, RC.o)(wC, FC)),
```

#### 64. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L796) · [Before (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L796)

```diff
-         HU = (0, RU.E)(dU.docKey);
+         yC = (0, HC.z)(gC.docKey);
```

#### 65. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L800) · [Before (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L800)

```diff
-         if (aU && (0, RU.E)(aU.docKey) === HU && UU.getActivePath() === pU) {
+         if (zC && (0, HC.z)(zC.docKey) === yC && CC.getActivePath() === FC) {
```

#### 66. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L802-L803` → after: `L802-L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L802-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L802-L803) · [Before (L802-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L802-L803)

```diff
-           await (0, pp.N)(40)
-         } else await (0, pp.N)(40)
+           await (0, FF.I)(40)
+         } else await (0, FF.I)(40)
```

#### 67. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L807` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L807) · [Before (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L807)

```diff
-       } = await aU.e(368).then((() => aU(55719))), hU = UU.getCollabSnapshot(), DU = hU && (0, RU.E)(hU.docKey) === HU ? hU : dU;
+       } = await zC.e(368).then((() => zC(55340))), GC = CC.getCollabSnapshot(), vC = GC && (0, HC.z)(GC.docKey) === yC ? GC : gC;
```

#### 68. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L831) · [Before (L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L831)

```diff
-             return (0, IU.p)(EU, (0, FU.r)(aU, pU)) === EU
+             return (0, bC.l)(IC, (0, RC.o)(zC, FC)) === IC
```

#### 69. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L855` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L855) · [Before (L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L855)

```diff
-         const UU = await (0, Up.r)(this.bridge.getStorageKey());
+         const CC = await (0, CF.z)(this.bridge.getStorageKey());
```

#### 70. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L860) · [Before (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L860)

```diff
-         this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, Up.b)(UU), this.bridge.onUnlinked()
+         this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, CF.d)(CC), this.bridge.onUnlinked()
```

#### 71. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L864-L865` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L864-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L864-L865) · [Before (L864-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L864-L865)

```diff
-           pU = await (0, Up.p)(UU);
-         return !!pU && (!!await (0, Up.f)(pU, "readwrite") && (this.handle = pU, this.linked = !0, await (0, Up.x)(UU, pU), await this.scaffoldLocalTypes(pU), !0))
+           FC = await (0, CF.v)(CC);
+         return !!FC && (!!await (0, CF.i)(FC, "readwrite") && (this.handle = FC, this.linked = !0, await (0, CF.I)(CC, FC), await this.scaffoldLocalTypes(FC), !0))
```

#### 72. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L871) · [Before (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L871)

```diff
-             const EU = (await wU(pU)).map((UU => GU.e[UU])),
+             const IC = (await AC(FC)).map((CC => hC.g[CC])),
```

#### 73. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L874) · [Before (L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L874)

```diff
-                 return `${UU.name}:${Object.keys(null!==(pU=null===UU||void 0===UU?void 0:UU.files)&&void 0!==pU?pU:{}).sort().join(",")}`
+                 return `${CC.name}:${Object.keys(null!==(FC=null===CC||void 0===CC?void 0:CC.files)&&void 0!==FC?FC:{}).sort().join(",")}`
```

#### 74. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L879` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L879) · [Before (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L879)

```diff
-             } = await Promise.all([aU.e(121), aU.e(369), aU.e(376)]).then((() => aU(56158)));
+             } = await Promise.all([zC.e(121), zC.e(369), zC.e(376)]).then((() => zC(55742)));
```

#### 75. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L911` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L911) · [Before (L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L911)

```diff
-             for (const [aU, EU] of pU) this.lastSynced[aU] !== EU && (await (0, Up.D)(UU, aU, EU), this.lastSynced = {
+             for (const [zC, IC] of FC) this.lastSynced[zC] !== IC && (await (0, CF.P)(CC, zC, IC), this.lastSynced = {
```

#### 76. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L929) · [Before (L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L929)

```diff
-             await this.onDiskFilesChanged(await (0, Up.s)(this.handle))
+             await this.onDiskFilesChanged(await (0, CF.B)(this.handle))
```

#### 77. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L941` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L941) · [Before (L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L941)

```diff
-             if (!await (0, Up.f)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
+             if (!await (0, CF.i)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
```

#### 78. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L944` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L944) · [Before (L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L944)

```diff
-               aU = await (0, Up.s)(this.handle);
+               zC = await (0, CF.B)(this.handle);
```

#### 79. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L946-L947` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L946-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L946-L947) · [Before (L946-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L946-L947)

```diff
-               if (aU[UU] === Up.k) return void this.bridge.setMessage(`Move ${UU} outside the linked folder before syncing its placeholder.`, "warning");
-               aU[UU] = iU.n
+               if (zC[CC] === CF.o) return void this.bridge.setMessage(`Move ${CC} outside the linked folder before syncing its placeholder.`, "warning");
+               zC[CC] = BC.p
```

#### 80. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L950) · [Before (L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L950)

```diff
-               for (const UU of Object.keys(pU).filter(iU.c)) await (0, Up.D)(this.handle, UU, iU.n);
+               for (const CC of Object.keys(FC).filter(BC.c)) await (0, CF.P)(this.handle, CC, BC.p);
```

#### 81. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L963` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L963) · [Before (L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L963)

```diff
-                 for (const UU of Object.keys(pU).filter(iU.c)) await (0, Up.D)(this.handle, UU, iU.n);
+                 for (const CC of Object.keys(FC).filter(BC.c)) await (0, CF.P)(this.handle, CC, BC.p);
```

#### 82. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L965` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L965) · [Before (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L965)

```diff
-                   ...await (0, Up.s)(this.handle)
+                   ...await (0, CF.B)(this.handle)
```

#### 83. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L967) · [Before (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L967)

```diff
-               } else await (0, Up.H)(this.handle, pU), this.lastSynced = {
+               } else await (0, CF.S)(this.handle, FC), this.lastSynced = {
```

#### 84. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L988` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L988) · [Before (L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L988)

```diff
-               Button: VU.c,
+               Button: tC.h,
```

#### 85. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L993) · [Before (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L993)

```diff
-               Button: VU.c,
+               Button: tC.h,
```

#### 86. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L998) · [Before (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L998)

```diff
-               Button: VU.c,
+               Button: tC.h,
```

#### 87. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1025` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1025) · [Before (L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1025)

```diff
-                       children: this.bridge.t(`codeEditor:${cU}`)
+                       children: this.bridge.t(`codeEditor:${wC}`)
```

#### 88. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1028` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1028) · [Before (L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1028)

```diff
-                       children: this.bridge.t(`codeEditor:${XU}`)
+                       children: this.bridge.t(`codeEditor:${cC}`)
```

#### 89. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1039` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1039) · [Before (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1039)

```diff
-               middleScreenPopupContainerClassName: tU.d
+               middleScreenPopupContainerClassName: lC.c
```

#### 90. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1047` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1047) · [Before (L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1047)

```diff
-         this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, Up.y)(this.handle, (UU => {
+         this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, CF.J)(this.handle, (CC => {
```

#### 91. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1066` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1066) · [Before (L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1066)

```diff
-           if ((0, iU.c)(XU) && aU[XU] === Up.k) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
+           if ((0, BC.c)(cC) && zC[cC] === CF.o) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
```

#### 92. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1069) · [Before (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1069)

```diff
-         for (const XU of Object.keys(pU).filter(iU.c))(XU in aU || EU.length > 0 || !(XU in this.lastSynced)) && (aU[XU] = iU.n);
+         for (const cC of Object.keys(FC).filter(BC.c))(cC in zC || IC.length > 0 || !(cC in this.lastSynced)) && (zC[cC] = BC.p);
```

#### 93. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1073` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1073) · [Before (L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1073)

```diff
-             await this.persistEntryRepair(UU, aU), aU = Xp(await (0, Up.s)(this.handle), this.lastSynced)
+             await this.persistEntryRepair(CC, zC), zC = cF(await (0, CF.B)(this.handle), this.lastSynced)
```

#### 94. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1096-L1097` → after: `L1096-L1097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1096-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1096-L1097) · [Before (L1096-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1096-L1097)

```diff
-           for (const aU of Object.keys(UU)) aU in pU || await (0, Up.u)(this.handle, aU);
-           for (const [aU, EU] of Object.entries(pU)) UU[aU] !== EU && await (0, Up.D)(this.handle, aU, EU)
+           for (const zC of Object.keys(CC)) zC in FC || await (0, CF.E)(this.handle, zC);
+           for (const [zC, IC] of Object.entries(FC)) CC[zC] !== IC && await (0, CF.P)(this.handle, zC, IC)
```

#### 95. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1112` → after: `L1112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1112) · [Before (L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1112)

```diff
-               if (pU in UU) await (0, Up.D)(this.handle, pU, UU[pU]), this.lastSynced = {
+               if (FC in CC) await (0, CF.P)(this.handle, FC, CC[FC]), this.lastSynced = {
```

#### 96. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1120` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1120) · [Before (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1120)

```diff
-                 await (0, Up.u)(this.handle, pU);
+                 await (0, CF.E)(this.handle, FC);
```

#### 97. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1153) · [Before (L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1153)

```diff
-         if (!(0, FU.d)(this.bridge.getLobbyFiles()) && !(0, FU.d)(UU)) {
+         if (!(0, RC.c)(this.bridge.getLobbyFiles()) && !(0, RC.c)(CC)) {
```

#### 98. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1157` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1157) · [Before (L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1157)

```diff
-           await (0, Up.D)(this.handle, lU.f, ""), UU = {
+           await (0, CF.P)(this.handle, aC.f, ""), CC = {
```

#### 99. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1165` → after: `L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1165) · [Before (L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1165)

```diff
-           sU = aU in HU ? aU : null !== (pU = (0, FU.d)(HU)) && void 0 !== pU ? pU : lU.f;
+           kC = zC in yC ? zC : null !== (FC = (0, RC.c)(yC)) && void 0 !== FC ? FC : aC.f;
```

#### 100. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1181` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1181) · [Before (L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1181)

```diff
-     var Ap = aU(1577);
+     var nF = zC(1558);
```

#### 101. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1201` → after: `L1201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1201) · [Before (L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1201)

```diff
-       return await (0, AU.postBinaryWithMetricsCookiesAndCustomResponse)(`${pU}/code/schematics`, vU.Jb.schematics.toBuffer({
+       return await (0, nC.postBinaryWithMetricsCookiesAndCustomResponse)(`${FC}/code/schematics`, pC.Lb.schematics.toBuffer({
```

#### 102. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1209-L1211` → after: `L1209-L1211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1209-L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1209-L1211) · [Before (L1209-L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1209-L1211)

```diff
-     var Kp = aU(434),
-       Vp = aU(2370),
-       bp = aU(39953);
+     var iF = zC(453),
+       tF = zC(2346),
+       JF = zC(39633);
```

#### 103. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1225` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1225) · [Before (L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1225)

```diff
-           UU || XU(`data:image/webp;base64,${pU.previewBase64}`)
+           CC || cC(`data:image/webp;base64,${FC.previewBase64}`)
```

#### 104. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1235-L1236` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1235-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1235-L1236) · [Before (L1235-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1235-L1236)

```diff
-           alt: `Preview of ${pU}`
-         }), !cU && !dU && (0, YU.jsx)(rU.c, {
+           alt: `Preview of ${FC}`
+         }), !wC && !gC && (0, uC.jsx)(UC.b, {
```

#### 105. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1243` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1243) · [Before (L1243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1243)

```diff
-           }), (0, YU.jsx)(VU.c, {
+           }), (0, uC.jsx)(tC.h, {
```

#### 106. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1252) · [Before (L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1252)

```diff
-     var rp = aU(6898);
+     var UF = zC(6899);
```

#### 107. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1282` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1282) · [Before (L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1282)

```diff
-         PU = Object.keys(null !== (pU = null === HU || void 0 === HU ? void 0 : HU.assets) && void 0 !== pU ? pU : {}).length,
+         OC = Object.keys(null !== (FC = null === yC || void 0 === yC ? void 0 : yC.assets) && void 0 !== FC ? FC : {}).length,
```

#### 108. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1285` → after: `L1285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1285) · [Before (L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1285)

```diff
-         xU = !!IU && !ZU && (dU ? PU < iU.d : IU !== aU),
+         ZC = !!bC && !xC && (gC ? OC < BC.g : bC !== zC),
```

#### 109. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1298` → after: `L1298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1298) · [Before (L1298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1298)

```diff
-             if (console.error("Schematic asset operation failed", aU), RU.current) WU(aU instanceof Kp.c ? null !== (pU = aU.errorMessageForUser) && void 0 !== pU ? pU : aU.message : String(aU));
+             if (console.error("Schematic asset operation failed", zC), HC.current) WC(zC instanceof iF.b ? null !== (FC = zC.errorMessageForUser) && void 0 !== FC ? FC : zC.message : String(zC));
```

#### 110. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1314` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1314) · [Before (L1314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1314)

```diff
-           const UU = await (0, AU.postJsonWithMetricsCookiesAndJsonResponse)(`${Ap.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
+           const CC = await (0, nC.postJsonWithMetricsCookiesAndJsonResponse)(`${nF.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
```

#### 111. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1359` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1359) · [Before (L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1359)

```diff
-             children: [PU >= iU.d && (0, YU.jsxs)("div", {
+             children: [OC >= BC.g && (0, uC.jsxs)("div", {
```

#### 112. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1361` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1361) · [Before (L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1361)

```diff
-               children: ["Delete a schematic before adding another (", iU.d, " maximum)."]
+               children: ["Delete a schematic before adding another (", BC.g, " maximum)."]
```

#### 113. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1369` → after: `L1369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1369) · [Before (L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1369)

```diff
-                 children: (0, YU.jsx)(bp.b, {
+                 children: (0, uC.jsx)(JF.c, {
```

#### 114. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1371` → after: `L1371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1371) · [Before (L1371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1371)

```diff
-                   schematics: null !== bU && void 0 !== bU ? bU : [],
+                   schematics: null !== JC && void 0 !== JC ? JC : [],
```

#### 115. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1383` → after: `L1383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1383) · [Before (L1383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1383)

```diff
-                 children: (0, YU.jsx)(VU.c, {
+                 children: (0, uC.jsx)(tC.h, {
```

#### 116. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1394` → after: `L1394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1394) · [Before (L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1394)

```diff
-               children: [(0, YU.jsx)(VU.c, {
+               children: [(0, uC.jsx)(tC.h, {
```

#### 117. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1398` → after: `L1398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1398) · [Before (L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1398)

```diff
-                   (0, rp.g)(qU.current)
+                   (0, UF.f)(VC.current)
```

#### 118. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1401` → after: `L1401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1401) · [Before (L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1401)

```diff
-               }), (0, YU.jsx)(VU.c, {
+               }), (0, uC.jsx)(tC.h, {
```

#### 119. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1418` → after: `L1418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1418) · [Before (L1418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1418)

```diff
-                 if (aU.size > iU.g) return void WU("The schematic file is too large.");
+                 if (zC.size > BC.i) return void WC("The schematic file is too large.");
```

#### 120. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1443` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1443) · [Before (L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1443)

```diff
-                 children: [(0, YU.jsx)(VU.c, {
+                 children: [(0, uC.jsx)(tC.h, {
```

#### 121. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1454` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1454) · [Before (L1454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1454)

```diff
-                 }), (0, YU.jsx)(VU.c, {
+                 }), (0, uC.jsx)(tC.h, {
```

#### 122. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L1463` → after: `L1463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R1463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/273.js#L1463) · [Before (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/273.js#L1463)

```diff
-                 children: [(0, YU.jsx)(VU.c, {
+                 children: [(0, uC.jsx)(tC.h, {
```
