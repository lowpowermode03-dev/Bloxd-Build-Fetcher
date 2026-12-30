# Changed — Bundle Modifications Report (Part 139 / 140)

- **Updated at**: `2026-12-30T17:35 JST`
- **Part**: `139 / 140` (**387** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 138](part-138.md) · [Part 140 →](part-140.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (49qi7v.a32b8f7a → damc28.c01b215b · continued)

- **File**: `bundles/bloxd.io/main.js` (2297 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1744. `bundles/bloxd.io/main.js` (Changed code · before: `L27855` → after: `L27871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L27871) · [Before (L27855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27855)

```diff
-               return null !== (KK = null === (wK = this.userContexts.get(this.currentUserContextType)) || void 0 === wK ? void 0 : wK.whamm) && void 0 !== KK ? KK : null
+               return null !== (ww = null === (dw = this.userContexts.get(this.currentUserContextType)) || void 0 === dw ? void 0 : dw.whamm) && void 0 !== ww ? ww : null
```

#### 1745. `bundles/bloxd.io/main.js` (Changed code · before: `L27861` → after: `L27877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L27877) · [Before (L27861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27861)

```diff
-               null !== wK && (0, QK.e)(wK) && await yi().refresh.refreshIfDue(wK, this.userContexts.get(wK));
+               null !== dw && (0, Sw.c)(dw) && await kx().refresh.refreshIfDue(dw, this.userContexts.get(dw));
```

#### 1746. `bundles/bloxd.io/main.js` (Changed code · before: `L27864` → after: `L27880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L27880) · [Before (L27864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27864)

```diff
-                 if ((0, QK.e)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
+                 if ((0, Sw.c)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
```

#### 1747. `bundles/bloxd.io/main.js` (Changed code · before: `L27870` → after: `L27886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L27886) · [Before (L27870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27870)

```diff
-                   throw console.error("Failed to get current user context:", KK.message), zK.i.reloadIfScheduled(), this.updateCurrentUserContext(null), KK
+                   throw console.error("Failed to get current user context:", ww.message), zw.c.reloadIfScheduled(), this.updateCurrentUserContext(null), ww
```

#### 1748. `bundles/bloxd.io/main.js` (Changed code · before: `L27898` → after: `L27914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L27914) · [Before (L27898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27898)

```diff
-               return null !== (KK = this.peekCurrentUserContext()) && void 0 !== KK ? KK : iK
+               return null !== (ww = this.peekCurrentUserContext()) && void 0 !== ww ? ww : xw
```

#### 1749. `bundles/bloxd.io/main.js` (Changed code · before: `L27905` → after: `L27921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L27921) · [Before (L27905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27905)

```diff
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (KK = this.userContexts.get(this.currentUserContextType)) && void 0 !== KK ? KK : null
+               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (ww = this.userContexts.get(this.currentUserContextType)) && void 0 !== ww ? ww : null
```

#### 1750. `bundles/bloxd.io/main.js` (Changed code · before: `L27920` → after: `L27936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L27936) · [Before (L27920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27920)

```diff
-               return null !== (iK = this.tryGetUserContext(KK)) && void 0 !== iK ? iK : await this.createUserContext(KK, wK, pK)
+               return null !== (xw = this.tryGetUserContext(ww)) && void 0 !== xw ? xw : await this.createUserContext(ww, dw, sw)
```

#### 1751. `bundles/bloxd.io/main.js` (Changed code · before: `L27924` → after: `L27940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L27940) · [Before (L27924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27924)

```diff
-               return wK && !((0, QK.e)(KK) ? wK.isPastHardExpiry() : wK.hasExpired()) ? wK : null
+               return dw && !((0, Sw.c)(ww) ? dw.isPastHardExpiry() : dw.hasExpired()) ? dw : null
```

#### 1752. `bundles/bloxd.io/main.js` (Changed code · before: `L27930-L27931` → after: `L27946-L27947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27946-L27947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L27946-L27947) · [Before (L27930-L27931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27930-L27931)

```diff
-               if (wK === Yi.LINK && KK === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${KK}`);
-               if ((0, QK.e)(KK)) throw new Error(`${KK} logs in only through GameAccountLogin`);
+               if (dw === Vx.LINK && ww === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${ww}`);
+               if ((0, Sw.c)(ww)) throw new Error(`${ww} logs in only through GameAccountLogin`);
```

#### 1753. `bundles/bloxd.io/main.js` (Changed code · before: `L27935` → after: `L27951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L27951) · [Before (L27935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27935)

```diff
-                     return this.getOrCreateUserContext(rK.b.ANONYMOUS, wK);
+                     return this.getOrCreateUserContext(Ww.d.ANONYMOUS, dw);
```

#### 1754. `bundles/bloxd.io/main.js` (Changed code · before: `L27942` → after: `L27958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L27958) · [Before (L27942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27942)

```diff
-                   case rK.b.ANONYMOUS:
+                   case Ww.d.ANONYMOUS:
```

#### 1755. `bundles/bloxd.io/main.js` (Changed code · before: `L27947-L27949` → after: `L27963-L27965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27963-L27965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L27963-L27965) · [Before (L27947-L27949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27947-L27949)

```diff
-                   case rK.b.GOOGLE:
-                   case rK.b.APPLE:
-                   case rK.b.MICROSOFT: {
+                   case Ww.d.GOOGLE:
+                   case Ww.d.APPLE:
+                   case Ww.d.MICROSOFT: {
```

#### 1756. `bundles/bloxd.io/main.js` (Changed code · before: `L27970` → after: `L27986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L27986) · [Before (L27970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27970)

```diff
-                           return pK ? "auth/popup-closed-by-user" === iK.code || "auth/cancelled-popup-request" === iK.code ? (XK = !1, aK = iK.code, VK = "sign_in_closed") : (aK = (0, ew.l)(iK.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === iK.code ? VK … [truncated]
+                           return sw ? "auth/popup-closed-by-user" === xw.code || "auth/cancelled-popup-request" === xw.code ? (vw = !1, Kw = xw.code, Ow = "sign_in_closed") : (Kw = (0, ud.o)(xw.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === xw.code ? Ow … [truncated]
```

#### 1757. `bundles/bloxd.io/main.js` (Changed code · before: `L27987` → after: `L28003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28003) · [Before (L27987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27987)

```diff
-                   case rK.b.DISCORD: {
+                   case Ww.d.DISCORD: {
```

#### 1758. `bundles/bloxd.io/main.js` (Changed code · before: `L27990` → after: `L28006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28006) · [Before (L27990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27990)

```diff
-                       const pK = (0, nw.c)(KK, iK).then((async iK => {
+                       const sw = (0, gd.e)(ww, xw).then((async xw => {
```

#### 1759. `bundles/bloxd.io/main.js` (Changed code · before: `L27997` → after: `L28013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28013) · [Before (L27997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L27997)

```diff
-                       return (0, Bw.i)(pK), await pK
+                       return (0, wx.k)(sw), await sw
```

#### 1760. `bundles/bloxd.io/main.js` (Changed code · before: `L28006` → after: `L28022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28022) · [Before (L28006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28006)

```diff
-                           if ((0, lw.c)(KK)) throw new wp(rK.b.DISCORD, rK.f, {
+                           if ((0, Ld.e)(ww)) throw new ws(Ww.d.DISCORD, Ww.g, {
```

#### 1761. `bundles/bloxd.io/main.js` (Changed code · before: `L28023-L28024` → after: `L28039-L28040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28039-L28040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28039-L28040) · [Before (L28023-L28024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28023-L28024)

```diff
-                           wK = (0, lw.c)(XK);
-                         throw new wp(rK.b.DISCORD, wK ? rK.f : null !== (AK = null === XK || void 0 === XK ? void 0 : XK.error) && void 0 !== AK ? AK : null === XK || void 0 === XK ? void 0 : XK.message, {
+                           dw = (0, Ld.e)(vw);
+                         throw new ws(Ww.d.DISCORD, dw ? Ww.g : null !== (ow = null === vw || void 0 === vw ? void 0 : vw.error) && void 0 !== ow ? ow : null === vw || void 0 === vw ? void 0 : vw.message, {
```

#### 1762. `bundles/bloxd.io/main.js` (Changed code · before: `L28037` → after: `L28053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28053) · [Before (L28037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28037)

```diff
-                   case rK.b.CRAZY_GAMES: {
+                   case Ww.d.CRAZY_GAMES: {
```

#### 1763. `bundles/bloxd.io/main.js` (Changed code · before: `L28041` → after: `L28057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28057) · [Before (L28041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28041)

```diff
-                     if (null === iK) throw (0, Ki.l)(null !== (XK = eK.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== XK ? XK : "unknown", !KK);
+                     if (null === xw) throw (0, dx.u)(null !== (vw = uw.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== vw ? vw : "unknown", !ww);
```

#### 1764. `bundles/bloxd.io/main.js` (Changed code · before: `L28045-L28046` → after: `L28061-L28062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28061-L28062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28061-L28062) · [Before (L28045-L28046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28045-L28046)

```diff
-                       if (!KK) throw new wp(rK.b.CRAZY_GAMES, "No CrazyGames token");
-                       return await vp(rK.b.CRAZY_GAMES, "/index/crazy-games/context", {
+                       if (!ww) throw new ws(Ww.d.CRAZY_GAMES, "No CrazyGames token");
+                       return await Hs(Ww.d.CRAZY_GAMES, "/index/crazy-games/context", {
```

#### 1765. `bundles/bloxd.io/main.js` (Changed code · before: `L28049` → after: `L28065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28065) · [Before (L28049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28049)

```diff
-                     }(aK, VK), WK = QK.includes(rK.b.ANONYMOUS), UK = VK.availableUserContextTypes.includes(rK.b.CRAZY_GAMES), vK = !WK && UK, sK = pK ? null === (0, EK.e)() : await EK.j;
+                     }(Kw, Ow), Cw = Sw.includes(Ww.d.ANONYMOUS), Hw = Ow.availableUserContextTypes.includes(Ww.d.CRAZY_GAMES), bw = !Cw && Hw, mw = sw ? null === (0, Xw.f)() : await Xw.k;
```

#### 1766. `bundles/bloxd.io/main.js` (Changed code · before: `L28051` → after: `L28067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28067) · [Before (L28051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28051)

```diff
-                     if (sK ? (console.log("CrazyGames user type: first time"), jK = !0) : WK || UK ? (console.log("CrazyGames user type: automatic tie required"), jK = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), jK = await iK.doesUserWant … [truncated]
+                     if (mw ? (console.log("CrazyGames user type: first time"), Dw = !0) : Cw || Hw ? (console.log("CrazyGames user type: automatic tie required"), Dw = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), Dw = await xw.doesUserWant … [truncated]
```

#### 1767. `bundles/bloxd.io/main.js` (Changed code · before: `L28056-L28057` → after: `L28072-L28073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28072-L28073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28072-L28073) · [Before (L28056-L28057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28056-L28057)

```diff
-                         if (!KK) throw new wp(rK.b.CRAZY_GAMES, "No CrazyGames token");
-                         return await sp(rK.b.CRAZY_GAMES, "/index/crazy-games/login", {
+                         if (!ww) throw new ws(Ww.d.CRAZY_GAMES, "No CrazyGames token");
+                         return await bs(Ww.d.CRAZY_GAMES, "/index/crazy-games/login", {
```

#### 1768. `bundles/bloxd.io/main.js` (Changed code · before: `L28070` → after: `L28086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28086) · [Before (L28070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28070)

```diff
-                     })), RK
+                     })), tw
```

#### 1769. `bundles/bloxd.io/main.js` (Changed code · before: `L28072` → after: `L28088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28088) · [Before (L28072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28072)

```diff
-                   case rK.b.MSN: {
+                   case Ww.d.MSN: {
```

#### 1770. `bundles/bloxd.io/main.js` (Changed code · before: `L28076-L28077` → after: `L28092-L28093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28092-L28093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28092-L28093) · [Before (L28076-L28077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28076-L28077)

```diff
-                     }, XK = (await vp(rK.b.MSN, "/index/msn/context", aK, pK)).includes(rK.b.ANONYMOUS);
-                     return await sp(rK.b.MSN, "/index/msn/login", {
+                     }, vw = (await Hs(Ww.d.MSN, "/index/msn/context", Kw, sw)).includes(Ww.d.ANONYMOUS);
+                     return await bs(Ww.d.MSN, "/index/msn/login", {
```

#### 1771. `bundles/bloxd.io/main.js` (Changed code · before: `L28079` → after: `L28095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28095) · [Before (L28079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28079)

```diff
-                       preferMsnName: await EK.j && !XK,
+                       preferMsnName: await Xw.k && !vw,
```

#### 1772. `bundles/bloxd.io/main.js` (Changed code · before: `L28084` → after: `L28100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28100) · [Before (L28084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28084)

```diff
-                     throw new Error(`Unknown user context type: ${KK}`)
+                     throw new Error(`Unknown user context type: ${ww}`)
```

#### 1773. `bundles/bloxd.io/main.js` (Changed code · before: `L28086-L28087` → after: `L28102-L28103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28102-L28103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28102-L28103) · [Before (L28086-L28087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28086-L28087)

```diff
-               })().then((wK => (this.userContexts.set(KK, wK), bK.f.setItem("recentlyPlayedGames", wK.getRecentlyPlayedGames()), this.onFirstUserContext(wK), wK))).catch((wK => {
-                 throw this.userContexts.delete(KK), new Error(`Failed to create ${KK} user context: ${wK.message}`, {
+               })().then((dw => (this.userContexts.set(ww, dw), Tw.k.setItem("recentlyPlayedGames", dw.getRecentlyPlayedGames()), this.onFirstUserContext(dw), dw))).catch((dw => {
+                 throw this.userContexts.delete(ww), new Error(`Failed to create ${ww} user context: ${dw.message}`, {
```

#### 1774. `bundles/bloxd.io/main.js` (Changed code · before: `L28095` → after: `L28111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28111) · [Before (L28095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28095)

```diff
-             return Zi ??= new si((KK => xi.runLoginJob(KK)), Uw.appBridge, Ew.c, (0, wi.d)(wi.l)), Zi
+             return rx ??= new mx((ww => lx.runLoginJob(ww)), bd.appBridge, Xd.c, (0, xx.c)(xx.h)), rx
```

#### 1775. `bundles/bloxd.io/main.js` (Changed code · before: `L28101` → after: `L28117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28117) · [Before (L28101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28101)

```diff
-               null !== wK.type && (PK.m.unsubscribe(KK), console.log(`Boot login: ${wK.type}, set ${Math.round(performance.now())} ms after page start`))
+               null !== dw.type && (nw.m.unsubscribe(ww), console.log(`Boot login: ${dw.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1776. `bundles/bloxd.io/main.js` (Changed code · before: `L28105` → after: `L28121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28121) · [Before (L28105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28105)

```diff
-             if (window.location.pathname.startsWith(Mw.d)) return;
+             if (window.location.pathname.startsWith(Ad.c)) return;
```

#### 1777. `bundles/bloxd.io/main.js` (Changed code · before: `L28107-L28108` → after: `L28123-L28124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28123-L28124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28123-L28124) · [Before (L28107-L28108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28107-L28108)

```diff
-               if (null !== Kw || KK || (0, GK.isMobileApp)() || (0, mK.isDiscordClient)() || !(0, MK.j)()) return;
-               const wK = (0, EK.g)((0, EK.l)());
+               if (null !== dd || ww || (0, Zw.isMobileApp)() || (0, Gw.isDiscordClient)() || !(0, Aw.k)()) return;
+               const dw = (0, Xw.h)((0, Xw.o)());
```

#### 1778. `bundles/bloxd.io/main.js` (Changed code · before: `L28114` → after: `L28130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28130) · [Before (L28114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28114)

```diff
-                   token: OK.j.whenTurnstileLoaded().then((() => (0, MK.r)() ? OK.j.getTurnstileToken(wK, "boot", iK.signal, dK.e) : OK.j.getTurnstileToken(wK, "boot", iK.signal))).then((KK => (pK.issuedAt = Date.now(), KK))),
+                   token: jw.j.whenTurnstileLoaded().then((() => (0, Aw.u)() ? jw.j.getTurnstileToken(dw, "boot", xw.signal, hw.d) : jw.j.getTurnstileToken(dw, "boot", xw.signal))).then((ww => (sw.issuedAt = Date.now(), ww))),
```

#### 1779. `bundles/bloxd.io/main.js` (Changed code · before: `L28119-L28120` → after: `L28135-L28136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28135-L28136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28135-L28136) · [Before (L28119-L28120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28119-L28120)

```diff
-                 pK.timedOut = (0, OK.f)(KK)
-               })), (0, BK.i)("a"), Kw = pK
+                 sw.timedOut = (0, jw.e)(ww)
+               })), (0, wd.h)("a"), dd = sw
```

#### 1780. `bundles/bloxd.io/main.js` (Changed code · before: `L28129-L28131` → after: `L28145-L28147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28145-L28147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28145-L28147) · [Before (L28129-L28131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28129-L28131)

```diff
-             null !== (null !== (KK = await (null === VK || void 0 === VK ? void 0 : VK.getCurrentUser(rK.b.GOOGLE))) && void 0 !== KK ? KK : null) && AK.push(rK.b.GOOGLE);
-             null !== (null !== (wK = await (null === VK || void 0 === VK ? void 0 : VK.getCurrentUser(rK.b.APPLE))) && void 0 !== wK ? wK : null) && AK.push(rK.b.APPLE);
-             null !== (null !== (iK = await (null === VK || void 0 === VK ? void 0 : VK.getCurrentUser(rK.b.MICROSOFT))) && void 0 !== iK ? iK : null) && AK.push(rK.b.MICROSOFT);
+             null !== (null !== (ww = await (null === Ow || void 0 === Ow ? void 0 : Ow.getCurrentUser(Ww.d.GOOGLE))) && void 0 !== ww ? ww : null) && ow.push(Ww.d.GOOGLE);
+             null !== (null !== (dw = await (null === Ow || void 0 === Ow ? void 0 : Ow.getCurrentUser(Ww.d.APPLE))) && void 0 !== dw ? dw : null) && ow.push(Ww.d.APPLE);
+             null !== (null !== (xw = await (null === Ow || void 0 === Ow ? void 0 : Ow.getCurrentUser(Ww.d.MICROSOFT))) && void 0 !== xw ? xw : null) && ow.push(Ww.d.MICROSOFT);
```

#### 1781. `bundles/bloxd.io/main.js` (Changed code · before: `L28136` → after: `L28152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28152) · [Before (L28136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28136)

```diff
-               XK = (0, Ki.l)(null !== (WK = eK.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== WK ? WK : "unknown", !1)
+               vw = (0, dx.u)(null !== (Cw = uw.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== Cw ? Cw : "unknown", !1)
```

#### 1782. `bundles/bloxd.io/main.js` (Changed code · before: `L28138` → after: `L28154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28154) · [Before (L28138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28138)

```diff
-             null !== (null !== (pK = await (null === QK || void 0 === QK ? void 0 : QK.getCurrentUser().catch((KK => (console.error("Failed to get the current CrazyGames user:", KK), XK = (0, Ki.j)("user", KK), null))))) && void 0 !== pK ? pK : null) && AK.push(rK.b.CRAZY_GAMES);
+             null !== (null !== (sw = await (null === Sw || void 0 === Sw ? void 0 : Sw.getCurrentUser().catch((ww => (console.error("Failed to get the current CrazyGames user:", ww), vw = (0, dx.p)("user", ww), null))))) && void 0 !== sw ? sw : null) && ow.push(Ww.d.CRAZY_GAMES);
```

#### 1783. `bundles/bloxd.io/main.js` (Changed code · before: `L28140` → after: `L28156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28156) · [Before (L28140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28140)

```diff
-             if (null !== UK)(0, Bw.m)(UK), AK.push(rK.b.DISCORD), (0, nw.j)(UK);
+             if (null !== Hw)(0, wx.o)(Hw), ow.push(Ww.d.DISCORD), (0, gd.k)(Hw);
```

#### 1784. `bundles/bloxd.io/main.js` (Changed code · before: `L28142` → after: `L28158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28158) · [Before (L28142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28142)

```diff
-               (await eK.bloxdSdkManager.discord()).hasCurrentUser() && AK.push(rK.b.DISCORD)
+               (await uw.bloxdSdkManager.discord()).hasCurrentUser() && ow.push(Ww.d.DISCORD)
```

#### 1785. `bundles/bloxd.io/main.js` (Changed code · before: `L28145-L28146` → after: `L28161-L28162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28161-L28162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28161-L28162) · [Before (L28145-L28146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28145-L28146)

```diff
-             null !== (null !== (aK = await (null === vK || void 0 === vK ? void 0 : vK.getSignedInUser())) && void 0 !== aK ? aK : null) && AK.push(rK.b.MSN);
-             zi && (0 === AK.length && await Uw.appBridge.ready, ow.c.markHomepageLoadEnd());
+             null !== (null !== (Kw = await (null === bw || void 0 === bw ? void 0 : bw.getSignedInUser())) && void 0 !== Kw ? Kw : null) && ow.push(Ww.d.MSN);
+             Qx && (0 === ow.length && await bd.appBridge.ready, rd.e.markHomepageLoadEnd());
```

#### 1786. `bundles/bloxd.io/main.js` (Changed code · before: `L28152` → after: `L28168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28168) · [Before (L28152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28152)

```diff
-               console.error(`Failed to set initial user context to ${jK}:`, sK), jK === rK.b.CRAZY_GAMES && (XK = sK)
+               console.error(`Failed to set initial user context to ${Dw}:`, mw), Dw === Ww.d.CRAZY_GAMES && (vw = mw)
```

#### 1787. `bundles/bloxd.io/main.js` (Changed code · before: `L28155` → after: `L28171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28171) · [Before (L28155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28155)

```diff
-             null !== XK && (sK = XK, "sign_in_closed" !== (0, Ki.t)(sK) && (0, Ri.reportAnalyticsClick)({
+             null !== vw && (mw = vw, "sign_in_closed" !== (0, dx.I)(mw) && (0, tx.reportAnalyticsClick)({
```

#### 1788. `bundles/bloxd.io/main.js` (Changed code · before: `L28157` → after: `L28173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28173) · [Before (L28157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28157)

```diff
-               value: (0, Ki.s)(`${rK.b.CRAZY_GAMES}:launch`, sK)
+               value: (0, dx.E)(`${Ww.d.CRAZY_GAMES}:launch`, mw)
```

#### 1789. `bundles/bloxd.io/main.js` (Changed code · before: `L28163` → after: `L28179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28179) · [Before (L28163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28163)

```diff
-           const mi = PK.m.kR("bloxdRequiresUpdate", (() => {
+           const zx = nw.m.JY("bloxdRequiresUpdate", (() => {
```

#### 1790. `bundles/bloxd.io/main.js` (Changed code · before: `L28171` → after: `L28187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28187) · [Before (L28171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28171)

```diff
-               PK.m.kR("updateBloxd", (() => {
+               nw.m.JY("updateBloxd", (() => {
```

#### 1791. `bundles/bloxd.io/main.js` (Changed code · before: `L28179` → after: `L28195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28195) · [Before (L28179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28179)

```diff
-               [XK.pb]: mK.subsiteUsed
+               [vw.tb]: Gw.subsiteUsed
```

#### 1792. `bundles/bloxd.io/main.js` (Changed code · before: `L28188` → after: `L28204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28204) · [Before (L28188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28188)

```diff
-             const AK = await (0, EK.t)(),
+             const ow = await (0, Xw.v)(),
```

#### 1793. `bundles/bloxd.io/main.js` (Changed code · before: `L28191-L28192` → after: `L28207-L28208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28207-L28208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28207-L28208) · [Before (L28191-L28192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28191-L28192)

```diff
-                 const wK = bK.b.getItem(KK);
-                 return (0, bK.o)(wK) ? wK : XK[KK.replaceAll("_", "").replace("Secure-", "")]
+                 const dw = Tw.e.getItem(ww);
+                 return (0, Tw.v)(dw) ? dw : vw[ww.replaceAll("_", "").replace("Secure-", "")]
```

#### 1794. `bundles/bloxd.io/main.js` (Changed code · before: `L28203` → after: `L28219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28219) · [Before (L28203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28203)

```diff
-             WK["3PSIDMCSP"] === XK["3PSIDMCSP"] && (WK["3PSIDMCSP"] = (0, pK.f)((0, oK.e)(VK.b))), (0, EK.B)(WK["3PSIDMC"], {
+             Cw["3PSIDMCSP"] === vw["3PSIDMCSP"] && (Cw["3PSIDMCSP"] = (0, sw.f)((0, rw.i)(Ow.e))), (0, Xw.A)(Cw["3PSIDMC"], {
```

#### 1795. `bundles/bloxd.io/main.js` (Changed code · before: `L28205-L28206` → after: `L28221-L28222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28221-L28222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28221-L28222) · [Before (L28205-L28206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28205-L28206)

```diff
-             }), wK || ow.c.markHomepageLoadEnd(), Si && (await Gi, Si = !1), PK.m.unsubscribe(mi);
-             const vK = await Vw((() => lK.post(WK["3PSIDMC"], ((KK, iK) => (WK["3PSIDMC"] = KK, Yp(`${ZK.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === Ei ? {} : {
+             }), dw || rd.e.markHomepageLoadEnd(), Rx && (await Gx, Rx = !1), nw.m.unsubscribe(zx);
+             const bw = await Wd((() => Lw.post(Cw["3PSIDMC"], ((ww, xw) => (Cw["3PSIDMC"] = ww, Ms(`${kw.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === Fx ? {} : {
```

#### 1796. `bundles/bloxd.io/main.js` (Changed code · before: `L28212` → after: `L28228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28228) · [Before (L28212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28212)

```diff
-                 WK["3PSIDMC"] = (0, EK.F)()
+                 Cw["3PSIDMC"] = (0, Xw.E)()
```

#### 1797. `bundles/bloxd.io/main.js` (Changed code · before: `L28237` → after: `L28253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28253) · [Before (L28237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28237)

```diff
-             return WK["3PSIDMCPP"] = cK, (0, nK.f)(!0 === MK), new Ji(rK.b.ANONYMOUS, null, sK, jK, tK, WK, null, RK, KK, uK, null !== qK && void 0 !== qK ? qK : [], null !== gK && void 0 !== gK ? gK : null, null !== hK && void 0 !== hK ? hK : null, null !== NK && void 0 !== NK ? … [truncated]
+             return Cw["3PSIDMCPP"] = Mw, (0, gw.f)(!0 === Aw), new Ux(Ww.d.ANONYMOUS, null, mw, Dw, Yw, Cw, null, tw, ww, Vw, null !== Nw && void 0 !== Nw ? Nw : [], null !== Pw && void 0 !== Pw ? Pw : null, null !== Jw && void 0 !== Jw ? Jw : null, null !== pw && void 0 !== pw ? … [truncated]
```

#### 1798. `bundles/bloxd.io/main.js` (Changed code · before: `L28248` → after: `L28264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28264) · [Before (L28248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28248)

```diff
-           class wp extends Ki.f {
+           class ws extends dx.g {
```

#### 1799. `bundles/bloxd.io/main.js` (Changed code · before: `L28254` → after: `L28270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28270) · [Before (L28254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28254)

```diff
-               super(`Failed to log in with ${KK}: ${wK}`, null !== (iK = pK.failure) && void 0 !== iK ? iK : "failed", wK, pK.providerCode), this.told = aK
+               super(`Failed to log in with ${ww}: ${dw}`, null !== (xw = sw.failure) && void 0 !== xw ? xw : "failed", dw, sw.providerCode), this.told = Kw
```

#### 1800. `bundles/bloxd.io/main.js` (Changed code · before: `L28260-L28261` → after: `L28276-L28277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28276-L28277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28276-L28277) · [Before (L28260-L28261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28260-L28261)

```diff
-             if (pK === Yi.LINK && iK.type === rK.b.ANONYMOUS && "linkedElsewhere" === (null === (aK = (0, kw.r)(wK)) || void 0 === aK ? void 0 : aK.errorCode)) throw new wp(KK, "its login is on another account", {
-               forceSignOut: !(0, QK.e)(KK),
+             if (sw === Vx.LINK && xw.type === Ww.d.ANONYMOUS && "linkedElsewhere" === (null === (Kw = (0, Bd.o)(dw)) || void 0 === Kw ? void 0 : Kw.errorCode)) throw new ws(ww, "its login is on another account", {
+               forceSignOut: !(0, Sw.c)(ww),
```

#### 1801. `bundles/bloxd.io/main.js` (Changed code · before: `L28272` → after: `L28288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28288) · [Before (L28272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28272)

```diff
-             const pK = rK.h[KK];
+             const sw = Ww.i[ww];
```

#### 1802. `bundles/bloxd.io/main.js` (Changed code · before: `L28289` → after: `L28305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28305) · [Before (L28289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28289)

```diff
-             const AK = (0, QK.e)(KK);
+             const ow = (0, Sw.c)(ww);
```

#### 1803. `bundles/bloxd.io/main.js` (Changed code · before: `L28291` → after: `L28307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28307) · [Before (L28291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28291)

```diff
-             const VK = await Vw((() => Yp(`${ZK.clientSideServerUrls.indexUrl}${Fi[KK]}`, (async () => ({
+             const Ow = await Wd((() => Ms(`${kw.clientSideServerUrls.indexUrl}${ux[ww]}`, (async () => ({
```

#### 1804. `bundles/bloxd.io/main.js` (Changed code · before: `L28293` → after: `L28309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28309) · [Before (L28293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28293)

```diff
-                 throw XK = new(NK().AbortError)(KK instanceof Error ? KK : String(KK)), XK
+                 throw vw = new(pw().AbortError)(ww instanceof Error ? ww : String(ww)), vw
```

#### 1805. `bundles/bloxd.io/main.js` (Changed code · before: `L28300` → after: `L28316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28316) · [Before (L28300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28300)

```diff
-                 if (KK === rK.b.GAME_CENTER && (0, kw.m)(wK)) throw wK
+                 if (ww === Ww.d.GAME_CENTER && (0, Bd.m)(dw)) throw dw
```

#### 1806. `bundles/bloxd.io/main.js` (Changed code · before: `L28303` → after: `L28319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28319) · [Before (L28303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28303)

```diff
-               if (KK !== rK.b.GAME_CENTER) throw oi[KK](), new Ki.c(KK)
+               if (ww !== Ww.d.GAME_CENTER) throw qx[ww](), new dx.c(ww)
```

#### 1807. `bundles/bloxd.io/main.js` (Changed code · before: `L28306-L28308` → after: `L28322-L28324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28322-L28324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28322-L28324) · [Before (L28306-L28308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28306-L28308)

```diff
-               if (ip(KK, wK, iK, pK), AK || wK === (null === (aK = XK) || void 0 === aK ? void 0 : aK.originalError) || wK instanceof Ki.f) throw wK;
-               return console.error(`Bad response from the server when trying to login with ${KK} Firebase:`, wK), {
-                 error: (0, kw.q)(wK, (0, Ki.E)(`on ${KK} login`))
+               if (ds(ww, dw, xw, sw), ow || dw === (null === (Kw = vw) || void 0 === Kw ? void 0 : Kw.originalError) || dw instanceof dx.g) throw dw;
+               return console.error(`Bad response from the server when trying to login with ${ww} Firebase:`, dw), {
+                 error: (0, Bd.n)(dw, (0, dx.R)(`on ${ww} login`))
```

#### 1808. `bundles/bloxd.io/main.js` (Changed code · before: `L28311` → after: `L28327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28327) · [Before (L28311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28311)

```diff
-             if (VK.error && AK) throw new kw.e(`The index server refused the ${KK} credential: ${VK.error}`);
+             if (Ow.error && ow) throw new Bd.e(`The index server refused the ${ww} credential: ${Ow.error}`);
```

#### 1809. `bundles/bloxd.io/main.js` (Changed code · before: `L28342` → after: `L28358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28358) · [Before (L28342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28342)

```diff
-             console.log(`Successfully logged in with ${KK}:`, wK.accountId);
+             console.log(`Successfully logged in with ${ww}:`, dw.accountId);
```

#### 1810. `bundles/bloxd.io/main.js` (Changed code · before: `L28345-L28346` → after: `L28361-L28362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28361-L28362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28361-L28362) · [Before (L28345-L28346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28345-L28346)

```diff
-               authProvider: rK.h[KK]
-             }, AK, XK, vK, hK, WK, VK, !0, sK, null !== tK && void 0 !== tK ? tK : [], null !== RK && void 0 !== RK ? RK : null, null !== qK && void 0 !== qK ? qK : null, null !== gK && void 0 !== gK ? gK : [], null !== IK && void 0 !== IK ? IK : 0, null !== LK && void 0 !== LK ? … [truncated]
+               authProvider: Ww.i[ww]
+             }, ow, vw, bw, Jw, Cw, Ow, !0, mw, null !== Yw && void 0 !== Yw ? Yw : [], null !== tw && void 0 !== tw ? tw : null, null !== Nw && void 0 !== Nw ? Nw : null, null !== Pw && void 0 !== Pw ? Pw : [], null !== yw && void 0 !== yw ? yw : 0, null !== Ew && void 0 !== Ew ? … [truncated]
```

#### 1811. `bundles/bloxd.io/main.js` (Changed code · before: `L28349` → after: `L28365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28365) · [Before (L28349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28349)

```diff
-             if (!KK) throw new wp(rK.b.DISCORD, "No Discord token");
+             if (!ww) throw new ws(Ww.d.DISCORD, "No Discord token");
```

#### 1812. `bundles/bloxd.io/main.js` (Changed code · before: `L28375` → after: `L28391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28391) · [Before (L28375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28375)

```diff
-             } = await Vw((() => Yp(`${ZK.clientSideServerUrls.indexUrl}/index/discord/login`, {
+             } = await Wd((() => Ms(`${kw.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1813. `bundles/bloxd.io/main.js` (Changed code · before: `L28384-L28385` → after: `L28400-L28401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28400-L28401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28400-L28401) · [Before (L28384-L28385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28384-L28385)

```diff
-               ip(rK.b.DISCORD, KK, wK, pK), console.error("Bad response from the server when trying to login with Discord:", KK), VK = KK instanceof XK.b && 401 === KK.httpCode;
-               const aK = null === (iK = (0, kw.r)(KK)) || void 0 === iK ? void 0 : iK.errorCode;
+               ds(Ww.d.DISCORD, ww, dw, sw), console.error("Bad response from the server when trying to login with Discord:", ww), Ow = ww instanceof vw.d && 401 === ww.httpCode;
+               const Kw = null === (xw = (0, Bd.o)(ww)) || void 0 === xw ? void 0 : xw.errorCode;
```

#### 1814. `bundles/bloxd.io/main.js` (Changed code · before: `L28389` → after: `L28405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28405) · [Before (L28389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28389)

```diff
-                 error: (0, kw.q)(KK, (0, mK.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
+                 error: (0, Bd.n)(ww, (0, Gw.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
```

#### 1815. `bundles/bloxd.io/main.js` (Changed code · before: `L28392` → after: `L28408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28408) · [Before (L28392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28392)

```diff
-             if (PK) throw new wp(rK.b.DISCORD, PK, {
+             if (nw) throw new ws(Ww.d.DISCORD, nw, {
```

#### 1816. `bundles/bloxd.io/main.js` (Changed code · before: `L28397-L28399` → after: `L28413-L28415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28413-L28415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28413-L28415) · [Before (L28397-L28399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28397-L28399)

```diff
-             return (0, mK.isDiscordClient)() && (await (0, nw.g)(KK, tK), vw.e.holdWebGpuForAccountLoss(DK)), console.log("Successfully logged in with Discord!"), AK["3PSIDMCPP"] = RK, (0, ji.e)(cK, !0 === LK), new Ji(rK.b.DISCORD, {
-               authProvider: rK.h.DISCORD
-             }, WK, vK, sK, AK, cK, jK, !(0, mK.isDiscordClient)(), uK, null !== qK && void 0 !== qK ? qK : [], null !== gK && void 0 !== gK ? gK : null, null !== NK && void 0 !== NK ? NK : null, null !== bK && void 0 !== bK ? bK : [], null !== CK && void 0 !== CK ? CK : 0, null ! … [truncated]
+             return (0, Gw.isDiscordClient)() && (await (0, gd.h)(ww, Yw), md.c.holdWebGpuForAccountLoss(iw)), console.log("Successfully logged in with Discord!"), ow["3PSIDMCPP"] = tw, (0, Dx.e)(Mw, !0 === Ew), new Ux(Ww.d.DISCORD, {
+               authProvider: Ww.i.DISCORD
+             }, Cw, bw, mw, ow, Mw, Dw, !(0, Gw.isDiscordClient)(), Vw, null !== Nw && void 0 !== Nw ? Nw : [], null !== Pw && void 0 !== Pw ? Pw : null, null !== pw && void 0 !== pw ? pw : null, null !== Tw && void 0 !== Tw ? Tw : [], null !== Uw && void 0 !== Uw ? Uw : 0, null ! … [truncated]
```

#### 1817. `bundles/bloxd.io/main.js` (Changed code · before: `L28405` → after: `L28421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28421) · [Before (L28405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28405)

```diff
-                 throw (0, Ki.j)("user", KK)
+                 throw (0, dx.p)("user", ww)
```

#### 1818. `bundles/bloxd.io/main.js` (Changed code · before: `L28411-L28413` → after: `L28427-L28429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28427-L28429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28427-L28429) · [Before (L28411-L28413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28411-L28413)

```diff
-                   if ((0, Ki.p)(wK)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
-                   const KK = (0, Ki.A)(wK);
-                   throw new wp(rK.b.CRAZY_GAMES, null !== KK ? wK.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
+                   if ((0, dx.y)(dw)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
+                   const ww = (0, dx.Q)(dw);
+                   throw new ws(Ww.d.CRAZY_GAMES, null !== ww ? dw.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
```

#### 1819. `bundles/bloxd.io/main.js` (Changed code · before: `L28416-L28417` → after: `L28432-L28433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28432-L28433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28432-L28433) · [Before (L28416-L28417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28416-L28417)

```diff
-                     failure: null !== KK && void 0 !== KK ? KK : "failed",
-                     providerCode: (0, Ki.k)("prompt", wK)
+                     failure: null !== ww && void 0 !== ww ? ww : "failed",
+                     providerCode: (0, dx.q)("prompt", dw)
```

#### 1820. `bundles/bloxd.io/main.js` (Changed code · before: `L28423` → after: `L28439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28439) · [Before (L28423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28423)

```diff
-                 return iK || (console.warn("Asking for the CrazyGames token once more"), await (0, xK.Q)(rp), await (0, Ow.l)(KK.getCurrentUserToken(), Qp, "No answer to the second request for the CrazyGames token").catch((KK => (console.warn("CrazyGames gave no token again:", KK … [truncated]
+                 return xw || (console.warn("Asking for the CrazyGames token once more"), await (0, Qw.O)(Os), await (0, jd.m)(ww.getCurrentUserToken(), Ws, "No answer to the second request for the CrazyGames token").catch((ww => (console.warn("CrazyGames gave no token again:", ww … [truncated]
```

#### 1821. `bundles/bloxd.io/main.js` (Changed code · before: `L28425` → after: `L28441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28441) · [Before (L28425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28425)

```diff
-                 throw (0, Ki.j)(iK, KK)
+                 throw (0, dx.p)(xw, ww)
```

#### 1822. `bundles/bloxd.io/main.js` (Changed code · before: `L28427-L28429` → after: `L28443-L28445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28443-L28445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28443-L28445) · [Before (L28427-L28429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28427-L28429)

```diff
-             if (!aK) throw new wp(rK.b.CRAZY_GAMES, "No CrazyGames token", {
-               providerCode: (0, Ki.k)(iK, {
-                 code: Ki.g
+             if (!Kw) throw new ws(Ww.d.CRAZY_GAMES, "No CrazyGames token", {
+               providerCode: (0, dx.q)(xw, {
+                 code: dx.k
```

#### 1823. `bundles/bloxd.io/main.js` (Changed code · before: `L28439` → after: `L28455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28455) · [Before (L28439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28439)

```diff
-             if (!KK) throw new wp(rK.b.MSN, "Not signed in to MSN Play");
+             if (!ww) throw new ws(Ww.d.MSN, "Not signed in to MSN Play");
```

#### 1824. `bundles/bloxd.io/main.js` (Changed code · before: `L28445` → after: `L28461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28461) · [Before (L28445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28445)

```diff
-               throw new wp(rK.b.MSN, KK ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (pK = null === aK || void 0 === aK ? void 0 : aK.message) && void 0 !== pK ? pK : aK), {
+               throw new ws(Ww.d.MSN, ww ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (sw = null === Kw || void 0 === Kw ? void 0 : Kw.message) && void 0 !== sw ? sw : Kw), {
```

#### 1825. `bundles/bloxd.io/main.js` (Changed code · before: `L28452` → after: `L28468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28468) · [Before (L28452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28452)

```diff
-             const aK = rK.h[KK],
+             const Kw = Ww.i[ww],
```

#### 1826. `bundles/bloxd.io/main.js` (Changed code · before: `L28457` → after: `L28473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28473) · [Before (L28457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28457)

```diff
-               } = await Yp(`${ZK.clientSideServerUrls.indexUrl}${wK}`, iK, {
+               } = await Ms(`${kw.clientSideServerUrls.indexUrl}${dw}`, xw, {
```

#### 1827. `bundles/bloxd.io/main.js` (Changed code · before: `L28459-L28460` → after: `L28475-L28476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28475-L28476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28475-L28476) · [Before (L28459-L28460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28459-L28460)

```diff
-               }, AK).catch((KK => (console.error(`Bad response from the server when trying to get ${aK} context:`, KK), {
-                 error: (0, Ki.E)(`when logging in with ${aK}`)
+               }, ow).catch((ww => (console.error(`Bad response from the server when trying to get ${Kw} context:`, ww), {
+                 error: (0, dx.R)(`when logging in with ${Kw}`)
```

#### 1828. `bundles/bloxd.io/main.js` (Changed code · before: `L28469` → after: `L28485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28485) · [Before (L28469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28469)

```diff
-             const AK = rK.h[KK],
+             const ow = Ww.i[ww],
```

#### 1829. `bundles/bloxd.io/main.js` (Changed code · before: `L28492` → after: `L28508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28508) · [Before (L28492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28492)

```diff
-               } = await Vw((() => Yp(`${ZK.clientSideServerUrls.indexUrl}${wK}`, iK, {
+               } = await Wd((() => Ms(`${kw.clientSideServerUrls.indexUrl}${dw}`, xw, {
```

#### 1830. `bundles/bloxd.io/main.js` (Changed code · before: `L28494-L28495` → after: `L28510-L28511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28510-L28511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28510-L28511) · [Before (L28494-L28495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28494-L28495)

```diff
-               }, XK, ki()))).catch((wK => (ip(KK, wK, pK, aK), console.error(`Bad response from the server when trying to login with ${AK}:`, wK), {
-                 error: (0, kw.q)(wK, (0, Ki.E)(`when logging in with ${AK}`))
+               }, vw, Zx()))).catch((dw => (ds(ww, dw, sw, Kw), console.error(`Bad response from the server when trying to login with ${ow}:`, dw), {
+                 error: (0, Bd.n)(dw, (0, dx.R)(`when logging in with ${ow}`))
```

#### 1831. `bundles/bloxd.io/main.js` (Changed code · before: `L28502` → after: `L28518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28518) · [Before (L28502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28502)

```diff
-             return console.log(`Successfully logged in with ${AK}!`), void 0 !== NK && vw.e.holdWebGpuForAccountLoss(NK), XK["3PSIDMCPP"] = sK, (0, ji.e)(jK, !0 === qK), new Ji(KK, {
+             return console.log(`Successfully logged in with ${ow}!`), void 0 !== pw && md.c.holdWebGpuForAccountLoss(pw), vw["3PSIDMCPP"] = mw, (0, Dx.e)(Dw, !0 === Nw), new Ux(ww, {
```

#### 1832. `bundles/bloxd.io/main.js` (Changed code · before: `L28504` → after: `L28520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28520) · [Before (L28504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28504)

```diff
-             }, VK, QK, WK, XK, jK, vK, !0, RK, null !== PK && void 0 !== PK ? PK : [], null !== uK && void 0 !== uK ? uK : null, null !== LK && void 0 !== LK ? LK : null, null !== HK && void 0 !== HK ? HK : [], null !== hK && void 0 !== hK ? hK : 0, null !== bK && void 0 !== bK ? … [truncated]
+             }, Ow, Sw, Cw, vw, Dw, bw, !0, tw, null !== nw && void 0 !== nw ? nw : [], null !== Vw && void 0 !== Vw ? Vw : null, null !== Ew && void 0 !== Ew ? Ew : null, null !== fw && void 0 !== fw ? fw : [], null !== Jw && void 0 !== Jw ? Jw : 0, null !== Tw && void 0 !== Tw ? … [truncated]
```

#### 1833. `bundles/bloxd.io/main.js` (Changed code · before: `L28508` → after: `L28524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28524) · [Before (L28508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28508)

```diff
-             return xi.setCurrentUserContext(rK.b.ANONYMOUS, KK, Yi.LOGIN).catch(Rp)
+             return lx.setCurrentUserContext(Ww.d.ANONYMOUS, ww, Vx.LOGIN).catch(Ys)
```

#### 1834. `bundles/bloxd.io/main.js` (Changed code · before: `L28516` → after: `L28532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28532) · [Before (L28516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28516)

```diff
-               if (!wK || !(0, QK.e)(pK)) try {
+               if (!dw || !(0, Sw.c)(sw)) try {
```

#### 1835. `bundles/bloxd.io/main.js` (Changed code · before: `L28524` → after: `L28540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28540) · [Before (L28524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28524)

```diff
-             console.error("Failed to set current user context to anonymous:", KK.message), zK.i.isReloading || PK.m.OU("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
+             console.error("Failed to set current user context to anonymous:", ww.message), zw.c.isReloading || nw.m.Mb("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
```

#### 1836. `bundles/bloxd.io/main.js` (Changed code · before: `L28539` → after: `L28555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28555) · [Before (L28539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28539)

```diff
-               vK = new aw.d,
+               bw = new od.c,
```

#### 1837. `bundles/bloxd.io/main.js` (Changed code · before: `L28544` → after: `L28560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28560) · [Before (L28544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28544)

```diff
-                     iK = (0, fw.c)(VK);
+                     xw = (0, qd.f)(Ow);
```

#### 1838. `bundles/bloxd.io/main.js` (Changed code · before: `L28553` → after: `L28569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28569) · [Before (L28553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28553)

```diff
-                 if (aK === cp.json) sK = async () => (0, iw.f)(KK, await QK(), rK, pK);
+                 if (Kw === ts.json) mw = async () => (0, sd.c)(ww, await Sw(), Ww, sw);
```

#### 1839. `bundles/bloxd.io/main.js` (Changed code · before: `L28557-L28558` → after: `L28573-L28574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28573-L28574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28573-L28574) · [Before (L28557-L28558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28557-L28558)

```diff
-                   } = await iK.e(214).then((() => iK(11293))), pK = wK(await QK()).toString("base64");
-                   sK = () => (0, iw.e)(KK, pK, rK)
+                   } = await xw.e(214).then((() => xw(11073))), sw = dw(await Sw()).toString("base64");
+                   mw = () => (0, sd.b)(ww, sw, Ww)
```

#### 1840. `bundles/bloxd.io/main.js` (Changed code · before: `L28568-L28570` → after: `L28584-L28586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28584-L28586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28584-L28586) · [Before (L28568-L28570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28568-L28570)

```diff
-                     zK.i.schedule();
-                     const KK = (0, SK.z)(yK.g.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new XK.b(jK.status, KK, KK, null)
+                     zw.c.schedule();
+                     const ww = (0, ew.D)(Rw.f.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new vw.d(Dw.status, ww, ww, null)
```

#### 1841. `bundles/bloxd.io/main.js` (Changed code · before: `L28575` → after: `L28591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28591) · [Before (L28575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28575)

```diff
-                     return new XK.b(jK.status, jK.status.toString(), null !== (tK = KK.errorMessageForUser) && void 0 !== tK ? tK : null, null !== (RK = KK.errorMessageTranslationParams) && void 0 !== RK ? RK : null, KK)
+                     return new vw.d(Dw.status, Dw.status.toString(), null !== (Yw = ww.errorMessageForUser) && void 0 !== Yw ? Yw : null, null !== (tw = ww.errorMessageTranslationParams) && void 0 !== tw ? tw : null, ww)
```

#### 1842. `bundles/bloxd.io/main.js` (Changed code · before: `L28578` → after: `L28594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28594) · [Before (L28578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28578)

```diff
-                 throw new XK.b(jK.status, `${jK.status} ${new URL(KK,location.href).pathname}`, null, null, null, (0, aw.f)(jK))
+                 throw new vw.d(Dw.status, `${Dw.status} ${new URL(ww,location.href).pathname}`, null, null, null, (0, od.f)(Dw))
```

#### 1843. `bundles/bloxd.io/main.js` (Changed code · before: `L28580` → after: `L28596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28596) · [Before (L28580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28580)

```diff
-             if (sK instanceof XK.b) throw sK;
+             if (mw instanceof vw.d) throw mw;
```

#### 1844. `bundles/bloxd.io/main.js` (Changed code · before: `L28598` → after: `L28614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28614) · [Before (L28598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28598)

```diff
-         }, , , , , , KK => {
+         }, , , , ww => {
```

#### 1845. `bundles/bloxd.io/main.js` (Changed code · before: `L28637` → after: `L28653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28653) · [Before (L28637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28637)

```diff
-               rK = iK ? iK + wK : wK;
+               Ww = xw ? xw + dw : dw;
```

#### 1846. `bundles/bloxd.io/main.js` (Changed code · before: `L28642` → after: `L28658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28658) · [Before (L28642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28642)

```diff
-             0 === --KK._eventsCount ? KK._events = new pK : delete KK._events[wK]
+             0 === --ww._eventsCount ? ww._events = new sw : delete ww._events[dw]
```

#### 1847. `bundles/bloxd.io/main.js` (Changed code · before: `L28654` → after: `L28670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28670) · [Before (L28654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28654)

```diff
-             var wK = iK ? iK + KK : KK,
+             var dw = xw ? xw + ww : ww,
```

#### 1848. `bundles/bloxd.io/main.js` (Changed code · before: `L28661` → after: `L28677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28677) · [Before (L28661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28661)

```diff
-             var wK = iK ? iK + KK : KK,
+             var dw = xw ? xw + ww : ww,
```

#### 1849. `bundles/bloxd.io/main.js` (Changed code · before: `L28665` → after: `L28681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28681) · [Before (L28665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28665)

```diff
-             var VK = iK ? iK + KK : KK;
+             var Ow = xw ? xw + ww : ww;
```

#### 1850. `bundles/bloxd.io/main.js` (Changed code · before: `L28713` → after: `L28729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28729) · [Before (L28713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28713)

```diff
-             var AK = iK ? iK + KK : KK;
+             var ow = xw ? xw + ww : ww;
```

#### 1851. `bundles/bloxd.io/main.js` (Changed code · before: `L28720` → after: `L28736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28736) · [Before (L28720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28720)

```diff
-               QK.length ? this._events[AK] = 1 === QK.length ? QK[0] : QK : XK(this, AK)
+               Sw.length ? this._events[ow] = 1 === Sw.length ? Sw[0] : Sw : vw(this, ow)
```

#### 1852. `bundles/bloxd.io/main.js` (Changed code · before: `L28723` → after: `L28739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28739) · [Before (L28723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28723)

```diff
-           }, VK.prototype.Cv = function(KK) {
+           }, Ow.prototype.Zb = function(ww) {
```

#### 1853. `bundles/bloxd.io/main.js` (Changed code · before: `L28725` → after: `L28741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28741) · [Before (L28725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28725)

```diff
-             return KK ? (wK = iK ? iK + KK : KK, this._events[wK] && XK(this, wK)) : (this._events = new pK, this._eventsCount = 0), this
+             return ww ? (dw = xw ? xw + ww : ww, this._events[dw] && vw(this, dw)) : (this._events = new sw, this._eventsCount = 0), this
```

#### 1854. `bundles/bloxd.io/main.js` (Changed code · before: `L28728` → after: `L28744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28744) · [Before (L28728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28728)

```diff
-           const pK = iK(1429),
+           const sw = xw(1506),
```

#### 1855. `bundles/bloxd.io/main.js` (Changed code · before: `L28748` → after: `L28764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28764) · [Before (L28748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28748)

```diff
-                 if (!(QK instanceof Error)) return void XK(new TypeError(`Non-error was thrown: "${QK}". You should only throw errors.`));
+                 if (!(Sw instanceof Error)) return void vw(new TypeError(`Non-error was thrown: "${Sw}". You should only throw errors.`));
```

#### 1856. `bundles/bloxd.io/main.js` (Changed code · before: `L28768-L28771` → after: `L28784-L28787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28784-L28787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28784-L28787) · [Before (L28768-L28771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28768-L28771)

```diff
-         }, , , , , (KK, wK, iK) => {
-           KK.exports = iK(1437)
-         }, , , , , , , , (KK, wK, iK) => {
-           var pK = iK(1445);
+         }, , , , , , (ww, dw, xw) => {
+           ww.exports = xw(1513)
+         }, , , , , , , (ww, dw, xw) => {
+           var sw = xw(1515);
```

#### 1857. `bundles/bloxd.io/main.js` (Changed code · before: `L28816` → after: `L28832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28832) · [Before (L28816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28816)

```diff
-         }, , , , , , , , KK => {
+         }, , ww => {
```

#### 1858. `bundles/bloxd.io/main.js` (Changed code · before: `L28866` → after: `L28882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28882) · [Before (L28866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28866)

```diff
-         }, , , , , , , , (KK, wK, iK) => {
+         }, , , (ww, dw, xw) => {
```

#### 1859. `bundles/bloxd.io/main.js` (Changed code · before: `L28870` → after: `L28886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28886) · [Before (L28870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28870)

```diff
-           var pK = iK(36);
+           var sw = xw(30);
```

#### 1860. `bundles/bloxd.io/main.js` (Changed code · before: `L28883` → after: `L28899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28899) · [Before (L28883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28883)

```diff
-                 XK - VK >= 1e3 && (VK = XK, rK = 0), (rK < 2 || 32 * (AK === iK.length && (wK(iK), AK = 0), iK[AK++] / 2 ** 32) * (rK / 2) ** 2 < 1) && ((0, pK.k)() && (aK = "2 "), rK += KK() - XK)
+                 vw - Ow >= 1e3 && (Ow = vw, Ww = 0), (Ww < 2 || 32 * (ow === xw.length && (dw(xw), ow = 0), xw[ow++] / 2 ** 32) * (Ww / 2) ** 2 < 1) && ((0, sw.u)() && (Kw = "2 "), Ww += ww() - vw)
```

#### 1861. `bundles/bloxd.io/main.js` (Changed code · before: `L28888` → after: `L28904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28904) · [Before (L28888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28888)

```diff
-         }, , , , , , , , (KK, wK, iK) => {
+         }, , , , , , , (ww, dw, xw) => {
```

#### 1862. `bundles/bloxd.io/main.js` (Changed code · before: `L28890` → after: `L28906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28906) · [Before (L28890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28890)

```diff
-             e: () => PK
+             b: () => nw
```

#### 1863. `bundles/bloxd.io/main.js` (Changed code · before: `L28892-L28895` → after: `L28908-L28911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28908-L28911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28908-L28911) · [Before (L28892-L28895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28892-L28895)

```diff
-           var pK = iK(96),
-             aK = iK(1465),
-             AK = iK(1473),
-             XK = iK(1478);
+           var sw = xw(106),
+             Kw = xw(1529),
+             ow = xw(1538),
+             vw = xw(1547);
```

#### 1864. `bundles/bloxd.io/main.js` (Changed code · before: `L28917` → after: `L28933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28933) · [Before (L28917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28917)

```diff
-                   of KK.reverse()) iK.insertBefore(wK, null !== pK && pK.parentNode === iK ? pK : null);
+                   of ww.reverse()) xw.insertBefore(dw, null !== sw && sw.parentNode === xw ? sw : null);
```

#### 1865. `bundles/bloxd.io/main.js` (Changed code · before: `L28928` → after: `L28944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L28944) · [Before (L28928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L28928)

```diff
-             const iK = null !== (KK = (new Error).stack) && void 0 !== KK ? KK : "";
+             const xw = null !== (ww = (new Error).stack) && void 0 !== ww ? ww : "";
```

#### 1866. `bundles/bloxd.io/main.js` (Changed code · before: `L29004` → after: `L29020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29020) · [Before (L29004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29004)

```diff
-                   }), 0)))), RK.call(this, KK, null !== (aK = AK) && void 0 !== aK ? aK : wK, iK)
+                   }), 0)))), tw.call(this, ww, null !== (Kw = ow) && void 0 !== Kw ? Kw : dw, xw)
```

#### 1867. `bundles/bloxd.io/main.js` (Changed code · before: `L29009` → after: `L29025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29025) · [Before (L29009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29009)

```diff
-                   }(KK, wK)) && void 0 !== pK ? pK : wK, iK)
+                   }(ww, dw)) && void 0 !== sw ? sw : dw, xw)
```

#### 1868. `bundles/bloxd.io/main.js` (Changed code · before: `L29080` → after: `L29096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29096) · [Before (L29080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29080)

```diff
-                 window.onRecaptchaLoaded = KK, (0, aK.b)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${vK}`, {}, !1).catch((KK => {
+                 window.onRecaptchaLoaded = ww, (0, Kw.c)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${bw}`, {}, !1).catch((ww => {
```

#### 1869. `bundles/bloxd.io/main.js` (Changed code · before: `L29093` → after: `L29109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29109) · [Before (L29093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29093)

```diff
-                 aK(new Error(`Recaptcha didn't ${iK} within ${wK} ms`))
+                 Kw(new Error(`Recaptcha didn't ${xw} within ${dw} ms`))
```

#### 1870. `bundles/bloxd.io/main.js` (Changed code · before: `L29108-L29110` → after: `L29124-L29126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29124-L29126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29124-L29126) · [Before (L29108-L29110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29108-L29110)

```diff
-                     const pK = null !== KK && KK > 0 ? KK : wK ? 16e3 : null;
-                     return null === pK ? iK : Math.max(iK, Math.ceil(37e7 / (.25 * pK)))
-                   }((0, AK.b)(), (0, XK.b)(), 15e3), "load"), await sK.whenReady(1e4), await RK(window.grecaptcha.execute(vK, {
+                     const sw = null !== ww && ww > 0 ? ww : dw ? 16e3 : null;
+                     return null === sw ? xw : Math.max(xw, Math.ceil(37e7 / (.25 * sw)))
+                   }((0, ow.c)(), (0, vw.c)(), 15e3), "load"), await mw.whenReady(1e4), await tw(window.grecaptcha.execute(bw, {
```

#### 1871. `bundles/bloxd.io/main.js` (Changed code · before: `L29121` → after: `L29137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29137) · [Before (L29121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29121)

```diff
-             PK = pK.featureFlags.useRecaptcha ? cK : {
+             nw = sw.featureFlags.useRecaptcha ? Mw : {
```

#### 1872. `bundles/bloxd.io/main.js` (Changed code · before: `L29128` → after: `L29144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29144) · [Before (L29128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29128)

```diff
-             b: () => AK
+             c: () => ow
```

#### 1873. `bundles/bloxd.io/main.js` (Changed code · before: `L29130-L29131` → after: `L29146-L29147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29146-L29147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29146-L29147) · [Before (L29130-L29131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29130-L29131)

```diff
-           var pK = iK(29),
-             aK = iK(26);
+           var sw = xw(17),
+             Kw = xw(14);
```

#### 1874. `bundles/bloxd.io/main.js` (Changed code · before: `L29140` → after: `L29156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29156) · [Before (L29140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29140)

```diff
-                   XK(new Error(`Failed to load script ${KK}`, {
+                   vw(new Error(`Failed to load script ${ww}`, {
```

#### 1875. `bundles/bloxd.io/main.js` (Changed code · before: `L29147` → after: `L29163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29163) · [Before (L29147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29147)

```diff
-               !iK || aK.e.get("requiredLibrariesLoaded") ? VK() : pK.m.subscribe("requiredLibrariesLoaded", (() => {
+               !xw || Kw.c.get("requiredLibrariesLoaded") ? Ow() : sw.m.subscribe("requiredLibrariesLoaded", (() => {
```

#### 1876. `bundles/bloxd.io/main.js` (Changed code · before: `L29152` → after: `L29168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29168) · [Before (L29152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29152)

```diff
-         }, , , , , , , , (KK, wK, iK) => {
+         }, , , , , , , , , (ww, dw, xw) => {
```

#### 1877. `bundles/bloxd.io/main.js` (Changed code · before: `L29154-L29155` → after: `L29170-L29171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29170-L29171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29170-L29171) · [Before (L29154-L29155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29154-L29155)

```diff
-             b: () => aK,
-             d: () => AK
+             c: () => Kw,
+             g: () => ow
```

#### 1878. `bundles/bloxd.io/main.js` (Changed code · before: `L29157` → after: `L29173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29173) · [Before (L29157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29157)

```diff
-           var pK = iK(1478);
+           var sw = xw(1547);
```

#### 1879. `bundles/bloxd.io/main.js` (Changed code · before: `L29161` → after: `L29177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29177) · [Before (L29161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29161)

```diff
-               return (0, pK.l)(performance.getEntriesByType("resource"))
+               return (0, sw.p)(performance.getEntriesByType("resource"))
```

#### 1880. `bundles/bloxd.io/main.js` (Changed code · before: `L29168` → after: `L29184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29184) · [Before (L29168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29168)

```diff
-             return (0, pK.c)(aK(), navigator.connection)
+             return (0, sw.g)(Kw(), navigator.connection)
```

#### 1881. `bundles/bloxd.io/main.js` (Changed code · before: `L29170` → after: `L29186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29186) · [Before (L29170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29170)

```diff
-         }, , , , , (KK, wK, iK) => {
+         }, , , , , , , , , (ww, dw, xw) => {
```

#### 1882. `bundles/bloxd.io/main.js` (Changed code · before: `L29174` → after: `L29189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29189) · [Before (L29174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29174)

```diff
-             e: () => VK,
+             g: () => Hw,
```

#### 1883. `bundles/bloxd.io/main.js` (Changed code · before: `L29177-L29178` → after: `L29192-L29194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29192-L29194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29192-L29194) · [Before (L29177-L29178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29177-L29178)

```diff
-             n: () => XK,
-             q: () => AK
+             p: () => Cw,
+             s: () => vw,
+             t: () => ow
```

#### 1884. `bundles/bloxd.io/main.js` (Changed code · before: `L29239` → after: `L29255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29255) · [Before (L29239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29239)

```diff
-         }, , , , (KK, wK, iK) => {
+         }, , , , , , , , (ww, dw, xw) => {
```

#### 1885. `bundles/bloxd.io/main.js` (Changed code · before: `L29241-L29246` → after: `L29257-L29261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29257-L29261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29257-L29261) · [Before (L29241-L29246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29241-L29246)

```diff
-             b: () => vK,
-             e: () => rK,
-             g: () => VK,
-             j: () => uK,
-             n: () => PK,
-             o: () => tK,
+             d: () => bw,
+             h: () => Ww,
+             i: () => Ow,
+             k: () => Vw,
+             l: () => nw,
```

#### 1886. `bundles/bloxd.io/main.js` (Changed code · before: `L29248` → after: `L29263-L29264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29263-L29264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29263-L29264) · [Before (L29248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29248)

```diff
-             r: () => cK
+             s: () => Hw,
+             u: () => Mw
```

#### 1887. `bundles/bloxd.io/main.js` (Changed code · before: `L29250-L29252` → after: `L29266-L29268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29266-L29268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29266-L29268) · [Before (L29250-L29252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29250-L29252)

```diff
-           var pK = iK(1170),
-             aK = iK(36),
-             AK = iK(96);
+           var sw = xw(1232),
+             Kw = xw(30),
+             ow = xw(106);
```

#### 1888. `bundles/bloxd.io/main.js` (Changed code · before: `L29265` → after: `L29281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29281) · [Before (L29265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29265)

```diff
-             return `_${btoa(KK)}`
+             return `_${btoa(ww)}`
```

#### 1889. `bundles/bloxd.io/main.js` (Changed code · before: `L29269` → after: `L29285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29285) · [Before (L29269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29269)

```diff
-             return `${QK}${btoa(KK)}${WK(wK)}`
+             return `${Sw}${btoa(ww)}${Cw(dw)}`
```

#### 1890. `bundles/bloxd.io/main.js` (Changed code · before: `L29274` → after: `L29290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29290) · [Before (L29274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29274)

```diff
-             const wK = WK(pK.b.ANONYMOUS);
+             const dw = Cw(sw.d.ANONYMOUS);
```

#### 1891. `bundles/bloxd.io/main.js` (Changed code · before: `L29281` → after: `L29297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29297) · [Before (L29281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29281)

```diff
-             aK.f.setItem(sK, (Date.now() + jK).toString())
+             Kw.k.setItem(mw, (Date.now() + Dw).toString())
```

#### 1892. `bundles/bloxd.io/main.js` (Changed code · before: `L29287` → after: `L29303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29303) · [Before (L29287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29287)

```diff
-               wK = Number(aK.f.getItem(RK));
+               dw = Number(Kw.k.getItem(tw));
```

#### 1893. `bundles/bloxd.io/main.js` (Changed code · before: `L29292` → after: `L29308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29308) · [Before (L29292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29292)

```diff
-             aK.f.setItem(RK, Date.now().toString())
+             Kw.k.setItem(tw, Date.now().toString())
```

#### 1894. `bundles/bloxd.io/main.js` (Changed code · before: `L29297` → after: `L29313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29313) · [Before (L29297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29297)

```diff
-             const KK = aK.f.getItem(sK);
+             const ww = Kw.k.getItem(mw);
```

#### 1895. `bundles/bloxd.io/main.js` (Changed code · before: `L29307` → after: `L29323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29323) · [Before (L29307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29307)

```diff
-             f: () => fK,
+             e: () => qw,
```

#### 1896. `bundles/bloxd.io/main.js` (Changed code · before: `L29311-L29330` → after: `L29327-L29346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29327-L29346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29327-L29346) · [Before (L29311-L29330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29311-L29330)

```diff
-           var pK = iK(59),
-             aK = iK(96),
-             AK = iK(1496),
-             XK = iK(1765),
-             VK = iK(1774),
-             rK = iK(1749),
-             QK = iK(1569),
-             WK = iK(1606),
-             UK = iK(1610),
-             vK = iK(1465),
-             sK = iK(1625),
-             jK = iK(1714),
-             tK = iK(1722),
-             RK = iK(1724),
-             cK = iK(1482),
-             PK = iK(1732),
- ... (4 more removed lines; see GitHub link above)
+           var sw = xw(66),
+             Kw = xw(106),
+             ow = xw(1567),
+             vw = xw(1825),
+             Ow = xw(1829),
+             Ww = xw(1809),
+             Sw = xw(1644),
+             Cw = xw(1685),
+             Hw = xw(1688),
+             bw = xw(1529),
+             mw = xw(1696),
+             Dw = xw(1775),
+             Yw = xw(1777),
+             tw = xw(1784),
+             Mw = xw(1555),
+             nw = xw(1791),
+ ... (4 more added lines; see GitHub link above)
```

#### 1897. `bundles/bloxd.io/main.js` (Changed code · before: `L29347` → after: `L29363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29363) · [Before (L29347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29347)

```diff
-                 const aK = null !== (wK = null === (iK = KK.attribution) || void 0 === iK || null === (pK = iK[0]) || void 0 === pK ? void 0 : pK.containerSrc) && void 0 !== wK ? wK : "";
+                 const Kw = null !== (dw = null === (xw = ww.attribution) || void 0 === xw || null === (sw = xw[0]) || void 0 === sw ? void 0 : sw.containerSrc) && void 0 !== dw ? dw : "";
```

#### 1898. `bundles/bloxd.io/main.js` (Changed code · before: `L29362` → after: `L29378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29378) · [Before (L29362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29362)

```diff
-           var hK = iK(1368);
+           var Jw = xw(1446);
```

#### 1899. `bundles/bloxd.io/main.js` (Changed code · before: `L29379` → after: `L29395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29395) · [Before (L29379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29379)

```diff
-           const CK = new XK.e;
+           const Uw = new vw.b;
```

#### 1900. `bundles/bloxd.io/main.js` (Changed code · before: `L29427` → after: `L29443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29443) · [Before (L29427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29427)

```diff
-             return (0, uK.p)(VK.ub).then((pK => {
+             return (0, Vw.s)(Ow.Gb).then((sw => {
```

#### 1901. `bundles/bloxd.io/main.js` (Changed code · before: `L29436` → after: `L29452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29452) · [Before (L29436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29436)

```diff
-             }), sK.Zq), () => {
+             }), mw.jV), () => {
```

#### 1902. `bundles/bloxd.io/main.js` (Changed code · before: `L29458` → after: `L29474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29474) · [Before (L29458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29458)

```diff
-                       return await (0, vK.b)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void KK()
+                       return await (0, bw.c)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void ww()
```

#### 1903. `bundles/bloxd.io/main.js` (Changed code · before: `L29468` → after: `L29484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29484) · [Before (L29468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29468)

```diff
-                     console.error(KK), (0, sK.Zq)(KK), iK && pK && (0, cK.o)(), aK(KK)
+                     console.error(ww), (0, mw.jV)(ww), xw && sw && (0, Mw.p)(), Kw(ww)
```

#### 1904. `bundles/bloxd.io/main.js` (Changed code · before: `L29475` → after: `L29491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29491) · [Before (L29475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29475)

```diff
-                     console.error(wK), (0, sK.Zq)(wK), (0, jK.k)(KK), AK(wK)
+                     console.error(dw), (0, mw.jV)(dw), (0, Dw.i)(ww), ow(dw)
```

#### 1905. `bundles/bloxd.io/main.js` (Changed code · before: `L29485` → after: `L29501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29501) · [Before (L29485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29485)

```diff
-                 whenTurnstileLoaded: () => wK ? aK : (pK = !0, AK),
+                 whenTurnstileLoaded: () => dw ? Kw : (sw = !0, ow),
```

#### 1906. `bundles/bloxd.io/main.js` (Changed code · before: `L29488` → after: `L29504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29504) · [Before (L29488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29488)

```diff
-                   const XK = new bK(aK, AK, KK, wK, null !== pK && void 0 !== pK ? pK : null);
+                   const vw = new Tw(Kw, ow, ww, dw, null !== sw && void 0 !== sw ? sw : null);
```

#### 1907. `bundles/bloxd.io/main.js` (Changed code · before: `L29508` → after: `L29524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29524) · [Before (L29508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29508)

```diff
-             DK ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === EK ? wK = "silent" : "shown" !== EK ? KK ? wK = OK ? "shown" : "silent" : "hidden" === EK && (0, RK.h)() && (wK = "silent") : !KK && FK && (wK = "silent") : wK = "hidden", wK !== EK && … [truncated]
+             iw ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === Xw ? dw = "silent" : "shown" !== Xw ? ww ? dw = jw ? "shown" : "silent" : "hidden" === Xw && (0, tw.i)() && (dw = "silent") : !ww && lw && (dw = "silent") : dw = "hidden", dw !== Xw && … [truncated]
```

#### 1908. `bundles/bloxd.io/main.js` (Changed code · before: `L29520` → after: `L29536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29536) · [Before (L29520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29520)

```diff
-                   }(KK, (0, RK.h)());
+                   }(ww, (0, tw.i)());
```

#### 1909. `bundles/bloxd.io/main.js` (Changed code · before: `L29522` → after: `L29538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29538) · [Before (L29522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29522)

```diff
-                   "silent" === KK ? wK.setAttribute("inert", "") : wK.removeAttribute("inert"), "shown" === KK && (0, jK.h)()
+                   "silent" === ww ? dw.setAttribute("inert", "") : dw.removeAttribute("inert"), "shown" === ww && (0, Dw.g)()
```

#### 1910. `bundles/bloxd.io/main.js` (Changed code · before: `L29524` → after: `L29540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29540) · [Before (L29524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29524)

```diff
-                 "shown" === KK ? (0, UK.w)(NK) : (0, UK.s)(NK)
+                 "shown" === ww ? (0, Hw.B)(pw) : (0, Hw.z)(pw)
```

#### 1911. `bundles/bloxd.io/main.js` (Changed code · before: `L29528` → after: `L29544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29544) · [Before (L29528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29528)

```diff
-                 KK && (KK.style.visibility = "silent" === EK && (0, RK.h)() && !OK ? "visible" : "")
+                 ww && (ww.style.visibility = "silent" === Xw && (0, tw.i)() && !jw ? "visible" : "")
```

#### 1912. `bundles/bloxd.io/main.js` (Changed code · before: `L29547` → after: `L29563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29563) · [Before (L29547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29547)

```diff
-               } = (0, AK.C)(), wK = async () => {
+               } = (0, ow.I)(), dw = async () => {
```

#### 1913. `bundles/bloxd.io/main.js` (Changed code · before: `L29555` → after: `L29571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29571) · [Before (L29555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29555)

```diff
-                   sitekey: null !== (KK = null === (wK = (0, YK.b)()) || void 0 === wK ? void 0 : wK.siteKey) && void 0 !== KK ? KK : rK.f,
+                   sitekey: null !== (ww = null === (dw = (0, Iw.b)()) || void 0 === dw ? void 0 : dw.siteKey) && void 0 !== ww ? ww : Ww.d,
```

#### 1914. `bundles/bloxd.io/main.js` (Changed code · before: `L29561` → after: `L29577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29577) · [Before (L29561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29561)

```diff
-                   ...(0, RK.h)() ? {
+                   ...(0, tw.i)() ? {
```

#### 1915. `bundles/bloxd.io/main.js` (Changed code · before: `L29568` → after: `L29584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29584) · [Before (L29568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29568)

```diff
-                     (0, jK.d)(), pK === nK && (OK = !0, kK())
+                     (0, Dw.c)(), sw === gw && (jw = !0, Bw())
```

#### 1916. `bundles/bloxd.io/main.js` (Changed code · before: `L29571` → after: `L29587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29587) · [Before (L29571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29571)

```diff
-                     (0, jK.m)(KK), iK.reject(new PK.g(String(KK), Math.round(performance.now() - aK)))
+                     (0, Dw.l)(ww), xw.reject(new nw.e(String(ww), Math.round(performance.now() - Kw)))
```

#### 1917. `bundles/bloxd.io/main.js` (Changed code · before: `L29574` → after: `L29590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29590) · [Before (L29574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29574)

```diff
-                 (0, RK.d)();
+                 (0, tw.e)();
```

#### 1918. `bundles/bloxd.io/main.js` (Changed code · before: `L29587-L29588` → after: `L29603-L29604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29603-L29604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29603-L29604) · [Before (L29587-L29588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29587-L29588)

```diff
-                     aK = gK.d ? (0, qK.h)("long-animation-frame", iK) : null,
-                     AK = null === aK ? null : (0, qK.h)("longtask", pK);
+                     Kw = Pw.b ? (0, Nw.f)("long-animation-frame", xw) : null,
+                     ow = null === Kw ? null : (0, Nw.f)("longtask", sw);
```

#### 1919. `bundles/bloxd.io/main.js` (Changed code · before: `L29595` → after: `L29611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29611) · [Before (L29595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29595)

```diff
-                       null === aK || void 0 === aK || aK.takeRecords().forEach(iK), null === aK || void 0 === aK || aK.disconnect(), null === AK || void 0 === AK || AK.takeRecords().forEach(pK), null === AK || void 0 === AK || AK.disconnect(), (0, jK.o)({
+                       null === Kw || void 0 === Kw || Kw.takeRecords().forEach(xw), null === Kw || void 0 === Kw || Kw.disconnect(), null === ow || void 0 === ow || ow.takeRecords().forEach(sw), null === ow || void 0 === ow || ow.disconnect(), (0, Dw.n)({
```

#### 1920. `bundles/bloxd.io/main.js` (Changed code · before: `L29600` → after: `L29616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29616) · [Before (L29600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29600)

```diff
-                         frames: null !== (rK = null === (UK = wK) || void 0 === UK ? void 0 : UK.read()) && void 0 !== rK ? rK : null
+                         frames: null !== (Ww = null === (Hw = dw) || void 0 === Hw ? void 0 : Hw.read()) && void 0 !== Ww ? Ww : null
```

#### 1921. `bundles/bloxd.io/main.js` (Changed code · before: `L29607` → after: `L29623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29623) · [Before (L29607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29607)

```diff
-                   aK = performance.now(), lK = window.turnstile.render(`#${GK}`, AK), (0, jK.r)(iK.trigger), null !== iK.deadlineMs && (VK = setTimeout((() => {
+                   Kw = performance.now(), Lw = window.turnstile.render(`#${Zw}`, ow), (0, Dw.o)(xw.trigger), null !== xw.deadlineMs && (Ow = setTimeout((() => {
```

#### 1922. `bundles/bloxd.io/main.js` (Changed code · before: `L29611` → after: `L29627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29627) · [Before (L29611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29611)

```diff
-                   (0, sK.Zq)(QK), iK.reject(QK instanceof Error ? QK : new Error(String(QK)))
+                   (0, mw.jV)(Sw), xw.reject(Sw instanceof Error ? Sw : new Error(String(Sw)))
```

#### 1923. `bundles/bloxd.io/main.js` (Changed code · before: `L29630` → after: `L29646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29646) · [Before (L29630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29630)

```diff
-                 children: (0, hK.jsxs)(QK.e, {
+                 children: (0, Jw.jsxs)(Sw.d, {
```

#### 1924. `bundles/bloxd.io/main.js` (Changed code · before: `L29646` → after: `L29662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29662) · [Before (L29646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29646)

```diff
-         }, , , , , , , , (KK, wK, iK) => {
+         }, , , , , , (ww, dw, xw) => {
```

#### 1925. `bundles/bloxd.io/main.js` (Changed code · before: `L29648-L29649` → after: `L29664-L29665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29664-L29665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29664-L29665) · [Before (L29648-L29649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29648-L29649)

```diff
-             c: () => IK,
-             g: () => gK,
+             e: () => yw,
+             h: () => Pw,
```

#### 1926. `bundles/bloxd.io/main.js` (Changed code · before: `L29654-L29655` → after: `L29668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29668) · [Before (L29654-L29655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29654-L29655)

```diff
-             p: () => jK.k,
-             A: () => RK,
+             p: () => Mw,
```

#### 1927. `bundles/bloxd.io/main.js` (Changed code · before: `L29657-L29659` → after: `L29670-L29675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29670-L29675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29670-L29675) · [Before (L29657-L29659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29657-L29659)

```diff
-             x: () => LK,
-             z: () => PK,
-             C: () => oK
+             x: () => Dw.k,
+             H: () => tw,
+             B: () => fw,
+             C: () => Ew,
+             D: () => nw,
+             I: () => rw
```

#### 1928. `bundles/bloxd.io/main.js` (Changed code · before: `L29661-L29662` → after: `L29677-L29678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29677-L29678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29677-L29678) · [Before (L29661-L29662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29661-L29662)

```diff
-           var pK = iK(59),
-             aK = iK(78);
+           var sw = xw(66),
+             Kw = xw(77);
```

#### 1929. `bundles/bloxd.io/main.js` (Changed code · before: `L29664` → after: `L29680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29680) · [Before (L29664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29664)

```diff
-           var XK = iK(1500);
+           var vw = xw(1576);
```

#### 1930. `bundles/bloxd.io/main.js` (Changed code · before: `L29667-L29672` → after: `L29683-L29688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29683-L29688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29683-L29688) · [Before (L29667-L29672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29667-L29672)

```diff
-           var QK = iK(1505),
-             WK = iK(1538),
-             UK = iK(430),
-             vK = iK(438),
-             sK = iK(146),
-             jK = iK(1552);
+           var Sw = xw(1584),
+             Cw = xw(1619),
+             Hw = xw(476),
+             bw = xw(486),
+             mw = xw(161),
+             Dw = xw(1631);
```

#### 1931. `bundles/bloxd.io/main.js` (Changed code · before: `L29674` → after: `L29690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29690) · [Before (L29674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29674)

```diff
-             [WK.c.ARABIC]: {
+             [Cw.e.ARABIC]: {
```

#### 1932. `bundles/bloxd.io/main.js` (Changed code · before: `L29676` → after: `L29692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29692) · [Before (L29676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29676)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/ar.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/ar.json`
```

#### 1933. `bundles/bloxd.io/main.js` (Changed code · before: `L29678` → after: `L29694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29694) · [Before (L29678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29678)

```diff
-             [WK.c.GERMAN]: {
+             [Cw.e.GERMAN]: {
```

#### 1934. `bundles/bloxd.io/main.js` (Changed code · before: `L29680` → after: `L29696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29696) · [Before (L29680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29680)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/de.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/de.json`
```

#### 1935. `bundles/bloxd.io/main.js` (Changed code · before: `L29682` → after: `L29698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29698) · [Before (L29682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29682)

```diff
-             [WK.c.ENGLISH]: {
+             [Cw.e.ENGLISH]: {
```

#### 1936. `bundles/bloxd.io/main.js` (Changed code · before: `L29689` → after: `L29705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29705) · [Before (L29689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29689)

```diff
-             [WK.c.SPANISH]: {
+             [Cw.e.SPANISH]: {
```

#### 1937. `bundles/bloxd.io/main.js` (Changed code · before: `L29691` → after: `L29707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29707) · [Before (L29691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29691)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/es.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/es.json`
```

#### 1938. `bundles/bloxd.io/main.js` (Changed code · before: `L29693` → after: `L29709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29709) · [Before (L29693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29693)

```diff
-             [WK.c.FRENCH]: {
+             [Cw.e.FRENCH]: {
```

#### 1939. `bundles/bloxd.io/main.js` (Changed code · before: `L29695` → after: `L29711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29711) · [Before (L29695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29695)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/fr.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/fr.json`
```

#### 1940. `bundles/bloxd.io/main.js` (Changed code · before: `L29697` → after: `L29713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29713) · [Before (L29697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29697)

```diff
-             [WK.c.HINDI]: {
+             [Cw.e.HINDI]: {
```

#### 1941. `bundles/bloxd.io/main.js` (Changed code · before: `L29699` → after: `L29715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29715) · [Before (L29699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29699)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/hi.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/hi.json`
```

#### 1942. `bundles/bloxd.io/main.js` (Changed code · before: `L29701` → after: `L29717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29717) · [Before (L29701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29701)

```diff
-             [WK.c.INDONESIAN]: {
+             [Cw.e.INDONESIAN]: {
```

#### 1943. `bundles/bloxd.io/main.js` (Changed code · before: `L29703` → after: `L29719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29719) · [Before (L29703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29703)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/id.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/id.json`
```

#### 1944. `bundles/bloxd.io/main.js` (Changed code · before: `L29705` → after: `L29721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29721) · [Before (L29705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29705)

```diff
-             [WK.c.ITALIAN]: {
+             [Cw.e.ITALIAN]: {
```

#### 1945. `bundles/bloxd.io/main.js` (Changed code · before: `L29707` → after: `L29723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29723) · [Before (L29707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29707)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/it.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/it.json`
```

#### 1946. `bundles/bloxd.io/main.js` (Changed code · before: `L29709` → after: `L29725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29725) · [Before (L29709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29709)

```diff
-             [WK.c.JAPANESE]: {
+             [Cw.e.JAPANESE]: {
```

#### 1947. `bundles/bloxd.io/main.js` (Changed code · before: `L29711` → after: `L29727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29727) · [Before (L29711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29711)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/ja.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/ja.json`
```

#### 1948. `bundles/bloxd.io/main.js` (Changed code · before: `L29713` → after: `L29729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29729) · [Before (L29713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29713)

```diff
-             [WK.c.DUTCH]: {
+             [Cw.e.DUTCH]: {
```

#### 1949. `bundles/bloxd.io/main.js` (Changed code · before: `L29715` → after: `L29731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29731) · [Before (L29715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29715)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/nl.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/nl.json`
```

#### 1950. `bundles/bloxd.io/main.js` (Changed code · before: `L29717` → after: `L29733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29733) · [Before (L29717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29717)

```diff
-             [WK.c.PORTUGUESE]: {
+             [Cw.e.PORTUGUESE]: {
```

#### 1951. `bundles/bloxd.io/main.js` (Changed code · before: `L29719` → after: `L29735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29735) · [Before (L29719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29719)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/pt.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/pt.json`
```

#### 1952. `bundles/bloxd.io/main.js` (Changed code · before: `L29721` → after: `L29737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29737) · [Before (L29721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29721)

```diff
-             [WK.c.PORTUGUESE_BRAZILIAN]: {
+             [Cw.e.PORTUGUESE_BRAZILIAN]: {
```

#### 1953. `bundles/bloxd.io/main.js` (Changed code · before: `L29723` → after: `L29739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29739) · [Before (L29723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29723)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/pt-br.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/pt-br.json`
```

#### 1954. `bundles/bloxd.io/main.js` (Changed code · before: `L29725` → after: `L29741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29741) · [Before (L29725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29725)

```diff
-             [WK.c.RUSSIAN]: {
+             [Cw.e.RUSSIAN]: {
```

#### 1955. `bundles/bloxd.io/main.js` (Changed code · before: `L29727` → after: `L29743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29743) · [Before (L29727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29727)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/ru.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/ru.json`
```

#### 1956. `bundles/bloxd.io/main.js` (Changed code · before: `L29729` → after: `L29745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29745) · [Before (L29729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29729)

```diff
-             [WK.c.TAMIL]: {
+             [Cw.e.TAMIL]: {
```

#### 1957. `bundles/bloxd.io/main.js` (Changed code · before: `L29731` → after: `L29747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29747) · [Before (L29731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29731)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/ta.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/ta.json`
```

#### 1958. `bundles/bloxd.io/main.js` (Changed code · before: `L29733` → after: `L29749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29749) · [Before (L29733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29733)

```diff
-             [WK.c.TURKISH]: {
+             [Cw.e.TURKISH]: {
```

#### 1959. `bundles/bloxd.io/main.js` (Changed code · before: `L29735` → after: `L29751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29751) · [Before (L29735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29735)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/tr.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/tr.json`
```

#### 1960. `bundles/bloxd.io/main.js` (Changed code · before: `L29737` → after: `L29753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29753) · [Before (L29737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29737)

```diff
-             [WK.c.VIETNAMESE]: {
+             [Cw.e.VIETNAMESE]: {
```

#### 1961. `bundles/bloxd.io/main.js` (Changed code · before: `L29739` → after: `L29755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29755) · [Before (L29739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29739)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/vi.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/vi.json`
```

#### 1962. `bundles/bloxd.io/main.js` (Changed code · before: `L29741` → after: `L29757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29757) · [Before (L29741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29741)

```diff
-             [WK.c.CHINESE_SIMPLIFIED]: {
+             [Cw.e.CHINESE_SIMPLIFIED]: {
```

#### 1963. `bundles/bloxd.io/main.js` (Changed code · before: `L29743` → after: `L29759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29759) · [Before (L29743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29743)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
```

#### 1964. `bundles/bloxd.io/main.js` (Changed code · before: `L29745` → after: `L29761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29761) · [Before (L29745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29745)

```diff
-             [WK.c.CHINESE_TRADITIONAL]: {
+             [Cw.e.CHINESE_TRADITIONAL]: {
```

#### 1965. `bundles/bloxd.io/main.js` (Changed code · before: `L29747` → after: `L29763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29763) · [Before (L29747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29747)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
```

#### 1966. `bundles/bloxd.io/main.js` (Changed code · before: `L29749` → after: `L29765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29765) · [Before (L29749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29749)

```diff
-             [WK.c.POLISH]: {
+             [Cw.e.POLISH]: {
```

#### 1967. `bundles/bloxd.io/main.js` (Changed code · before: `L29751` → after: `L29767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29767) · [Before (L29751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29751)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/pl.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/pl.json`
```

#### 1968. `bundles/bloxd.io/main.js` (Changed code · before: `L29753` → after: `L29769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29769) · [Before (L29753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29753)

```diff
-             [WK.c.UKRAINIAN]: {
+             [Cw.e.UKRAINIAN]: {
```

#### 1969. `bundles/bloxd.io/main.js` (Changed code · before: `L29755` → after: `L29771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29771) · [Before (L29755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29755)

```diff
-               translationsUrl: `${QK.clientSideServerUrls.staticUrl}/translations/uk.json`
+               translationsUrl: `${Sw.clientSideServerUrls.staticUrl}/translations/uk.json`
```

#### 1970. `bundles/bloxd.io/main.js` (Changed code · before: `L29778` → after: `L29794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29794) · [Before (L29778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29778)

```diff
-             return uK(KK, wK) ? KK : WK.c.ENGLISH
+             return Vw(ww, dw) ? ww : Cw.e.ENGLISH
```

#### 1971. `bundles/bloxd.io/main.js` (Changed code · before: `L29784` → after: `L29800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29800) · [Before (L29784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29784)

```diff
-               AK = `${aK} ${JSON.stringify(pK)}`;
+               ow = `${Kw} ${JSON.stringify(sw)}`;
```

#### 1972. `bundles/bloxd.io/main.js` (Changed code · before: `L29790` → after: `L29806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29806) · [Before (L29790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29790)

```diff
-             Object.assign(tK[WK.c.ENGLISH].translations, KK)
+             Object.assign(Yw[Cw.e.ENGLISH].translations, ww)
```

#### 1973. `bundles/bloxd.io/main.js` (Changed code · before: `L29806-L29807` → after: `L29822-L29823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29822-L29823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29822-L29823) · [Before (L29806-L29807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29806-L29807)

```diff
-             const iK = KK.map((KK => "string" === typeof KK ? KK : `[[${KK.icon}]]`)).join("");
-             return wK ? iK : (0, vK.Zb)(iK)
+             const xw = ww.map((ww => "string" === typeof ww ? ww : `[[${ww.icon}]]`)).join("");
+             return dw ? xw : (0, bw.$b)(xw)
```

#### 1974. `bundles/bloxd.io/main.js` (Changed code · before: `L29829` → after: `L29845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29845) · [Before (L29829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29829)

```diff
-                 const aK = tK[WK.c.ENGLISH];
+                 const Kw = Yw[Cw.e.ENGLISH];
```

#### 1975. `bundles/bloxd.io/main.js` (Changed code · before: `L29842` → after: `L29858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29858) · [Before (L29842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29842)

```diff
-             if (!XK) return console.error(`Missing translation key: ${wK}`), [wK];
+             if (!vw) return console.error(`Missing translation key: ${dw}`), [dw];
```

#### 1976. `bundles/bloxd.io/main.js` (Changed code · before: `L29846-L29847` → after: `L29862-L29863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29862-L29863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29862-L29863) · [Before (L29846-L29847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29846-L29847)

```diff
-               UK = iK => (0, sK.X)(YK(KK, wK), Number(iK));
-             return (0, vK.Nc)(AK).map((KK => "string" === typeof KK ? (KK => {
+               Hw = xw => (0, mw.bb)(Iw(ww, dw), Number(xw));
+             return (0, bw._c)(ow).map((ww => "string" === typeof ww ? (ww => {
```

#### 1977. `bundles/bloxd.io/main.js` (Changed code · before: `L29852` → after: `L29868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29868) · [Before (L29852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29852)

```diff
-                   XK = String(null !== (AK = null === iK || void 0 === iK ? void 0 : iK[KK]) && void 0 !== AK ? AK : ""),
+                   vw = String(null !== (ow = null === xw || void 0 === xw ? void 0 : xw[ww]) && void 0 !== ow ? ow : ""),
```

#### 1978. `bundles/bloxd.io/main.js` (Changed code · before: `L29854` → after: `L29870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29870) · [Before (L29854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29854)

```diff
-                 let WK, vK = null === VK ? XK : UK(VK[1]);
+                 let Cw, bw = null === Ow ? vw : Hw(Ow[1]);
```

#### 1979. `bundles/bloxd.io/main.js` (Changed code · before: `L29860` → after: `L29876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29876) · [Before (L29860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29860)

```diff
-                   vK = vK.replace(`$t(${KK})`, wK)
+                   bw = bw.replace(`$t(${ww})`, dw)
```

#### 1980. `bundles/bloxd.io/main.js` (Changed code · before: `L29862` → after: `L29878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29878) · [Before (L29862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29862)

```diff
-                 pK = pK.replace(`{{${KK}}}`, (() => vK))
+                 sw = sw.replace(`{{${ww}}}`, (() => bw))
```

#### 1981. `bundles/bloxd.io/main.js` (Changed code · before: `L29870` → after: `L29886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29886) · [Before (L29870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29870)

```diff
-             return (0, UK.K)(KK.translations) && (0, UK.K)(KK.translationFetchInFlightPromise) ? (KK.translationFetchInFlightPromise = fetch(KK.translationsUrl).then((async wK => wK.ok ? wK.json() : (console.error(`Error fetching translations from ${KK.translationsUrl}`), {}))).c … [truncated]
+             return (0, Hw.J)(ww.translations) && (0, Hw.J)(ww.translationFetchInFlightPromise) ? (ww.translationFetchInFlightPromise = fetch(ww.translationsUrl).then((async dw => dw.ok ? dw.json() : (console.error(`Error fetching translations from ${ww.translationsUrl}`), {}))).c … [truncated]
```

#### 1982. `bundles/bloxd.io/main.js` (Changed code · before: `L29872` → after: `L29888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29888) · [Before (L29872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29872)

```diff
-             })), KK.translationFetchInFlightPromise) : null !== (wK = KK.translationFetchInFlightPromise) && void 0 !== wK ? wK : Promise.resolve()
+             })), ww.translationFetchInFlightPromise) : null !== (dw = ww.translationFetchInFlightPromise) && void 0 !== dw ? dw : Promise.resolve()
```

#### 1983. `bundles/bloxd.io/main.js` (Changed code · before: `L29887-L29888` → after: `L29903-L29904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29903-L29904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29903-L29904) · [Before (L29887-L29888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29887-L29888)

```diff
-             const KK = WK.g.get().getCurrentLanguageCode();
-             return JK(tK[KK].translations ? KK : WK.c.ENGLISH)
+             const ww = Cw.f.get().getCurrentLanguageCode();
+             return aw(Yw[ww].translations ? ww : Cw.e.ENGLISH)
```

#### 1984. `bundles/bloxd.io/main.js` (Changed code · before: `L29902` → after: `L29918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29918) · [Before (L29902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29902)

```diff
-               WK.g.get().getCurrentLanguageCode() === KK && fK(KK)
+               Cw.f.get().getCurrentLanguageCode() === ww && qw(ww)
```

#### 1985. `bundles/bloxd.io/main.js` (Changed code · before: `L29908` → after: `L29924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29924) · [Before (L29908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29908)

```diff
-             (0, pK.useEffect)((() => (null === MK && (MK = dK().code, (0, WK.k)(eK), eK(WK.g.get().getCurrentLanguageCode())), OK.add(wK), wK(dK()), () => {
+             (0, sw.useEffect)((() => (null === Aw && (Aw = hw().code, (0, Cw.i)(uw), uw(Cw.f.get().getCurrentLanguageCode())), jw.add(dw), dw(hw()), () => {
```

#### 1986. `bundles/bloxd.io/main.js` (Changed code · before: `L29917` → after: `L29933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29933) · [Before (L29917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29917)

```diff
-         }, , , , KK => {
+         }, , , , , , , , , ww => {
```

#### 1987. `bundles/bloxd.io/main.js` (Changed code · before: `L29919` → after: `L29935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29935) · [Before (L29919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29919)

```diff
-         }, , , , , (KK, wK, iK) => {
+         }, , , , , , , , (ww, dw, xw) => {
```

#### 1988. `bundles/bloxd.io/main.js` (Changed code · before: `L29923-L29932` → after: `L29939-L29948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29939-L29948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29939-L29948) · [Before (L29923-L29932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29923-L29932)

```diff
-           var pK = iK(1536),
-             aK = iK(124),
-             AK = iK(1515),
-             XK = iK(817),
-             VK = iK(1525),
-             rK = iK(775),
-             QK = iK(1513),
-             WK = iK(710),
-             UK = iK(36),
-             vK = iK(1517);
+           var sw = xw(1612),
+             Kw = xw(131),
+             ow = xw(1594),
+             vw = xw(917),
+             Ow = xw(1603),
+             Ww = xw(879),
+             Sw = xw(1587),
+             Cw = xw(801),
+             Hw = xw(30),
+             bw = xw(1600);
```

#### 1989. `bundles/bloxd.io/main.js` (Changed code · before: `L29939` → after: `L29955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29955) · [Before (L29939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29939)

```diff
-               "number" === typeof pK && Number.isInteger(pK) && pK >= 1 && pK <= KK ? this.index = pK : (null !== pK && console.warn(`Stored static server ${String(pK)} is not one of 1-${KK}; picking again`), this.index = 1 + Math.floor(iK() * KK), wK.setItem(sK, this.index))
+               "number" === typeof sw && Number.isInteger(sw) && sw >= 1 && sw <= ww ? this.index = sw : (null !== sw && console.warn(`Stored static server ${String(sw)} is not one of 1-${ww}; picking again`), this.index = 1 + Math.floor(xw() * ww), dw.setItem(mw, this.index))
```

#### 1990. `bundles/bloxd.io/main.js` (Changed code · before: `L29950` → after: `L29966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29966) · [Before (L29950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29950)

```diff
-               null !== pK ? console.warn(`Static server ${this.index} failed its check twice (${pK}); static server ${iK} from the next page load`) : this.storage.setItem(sK, this.index)
+               null !== sw ? console.warn(`Static server ${this.index} failed its check twice (${sw}); static server ${xw} from the next page load`) : this.storage.setItem(mw, this.index)
```

#### 1991. `bundles/bloxd.io/main.js` (Changed code · before: `L29954` → after: `L29970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29970) · [Before (L29954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29954)

```diff
-             const wK = await (0, vK.p)(`${KK}/version`, {
+             const dw = await (0, bw.m)(`${ww}/version`, {
```

#### 1992. `bundles/bloxd.io/main.js` (Changed code · before: `L29957` → after: `L29973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29973) · [Before (L29957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29957)

```diff
-             return null === wK ? "no answer" : wK >= 200 && wK < 300 ? null : `HTTP ${wK}`
+             return null === dw ? "no answer" : dw >= 200 && dw < 300 ? null : `HTTP ${dw}`
```

#### 1993. `bundles/bloxd.io/main.js` (Changed code · before: `L29959` → after: `L29975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29975) · [Before (L29959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29959)

```diff
-           var RK = iK(896);
+           var tw = xw(986);
```

#### 1994. `bundles/bloxd.io/main.js` (Changed code · before: `L29963-L29964` → after: `L29979-L29980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29979-L29980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29979-L29980) · [Before (L29963-L29964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29963-L29964)

```diff
-                 if ((0, aK.h)()) return "/no-cdn-static";
-                 const KK = new jK((0, aK.d)() ? 1 : 8, UK.f);
+                 if ((0, Kw.l)()) return "/no-cdn-static";
+                 const ww = new Dw((0, Kw.g)() ? 1 : 8, Hw.k);
```

#### 1995. `bundles/bloxd.io/main.js` (Changed code · before: `L29966-L29967` → after: `L29982-L29983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29982-L29983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29982-L29983) · [Before (L29966-L29967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29966-L29967)

```diff
-                 let wK = `https://static${KK.index}.bloxd.io`;
-                 return (0, rK.isThroughDiscordProxy)() ? wK = `https://${QK.c.discordDomain}/bloxd-static/${KK.index}` : (0, aK.d)() && (wK = `https://static${KK.index}.preprod.bloxd.io`), (0, RK.f)((() => {
+                 let dw = `https://static${ww.index}.bloxd.io`;
+                 return (0, Ww.isThroughDiscordProxy)() ? dw = `https://${Sw.c.discordDomain}/bloxd-static/${ww.index}` : (0, Kw.g)() && (dw = `https://static${ww.index}.preprod.bloxd.io`), (0, tw.e)((() => {
```

#### 1996. `bundles/bloxd.io/main.js` (Changed code · before: `L29970` → after: `L29986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29986) · [Before (L29970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29970)

```diff
-               })(), this.s3Url = QK.c.urls.s3, this.texturePackUrl = (0, rK.isThroughDiscordProxy)() ? `https://${QK.c.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, aK.h)() ? "ws://" : "wss://"
+               })(), this.s3Url = Sw.c.urls.s3, this.texturePackUrl = (0, Ww.isThroughDiscordProxy)() ? `https://${Sw.c.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, Kw.l)() ? "ws://" : "wss://"
```

#### 1997. `bundles/bloxd.io/main.js` (Changed code · before: `L29973` → after: `L29989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29989) · [Before (L29973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29973)

```diff
-               return (0, rK.isThroughDiscordProxy)() ? `https://${QK.c.discordDomain}/social/${KK}` : (0, VK.V)(KK)
+               return (0, Ww.isThroughDiscordProxy)() ? `https://${Sw.c.discordDomain}/social/${ww}` : (0, Ow.$)(ww)
```

#### 1998. `bundles/bloxd.io/main.js` (Changed code · before: `L29977-L29978` → after: `L29993-L29994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29993-L29994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29993-L29994) · [Before (L29977-L29978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29977-L29978)

```diff
-               const iK = (0, AK.e)("game", !0);
-               if (null !== iK) return pK.c.value(iK);
+               const xw = (0, ow.f)("game", !0);
+               if (null !== xw) return sw.b.value(xw);
```

#### 1999. `bundles/bloxd.io/main.js` (Changed code · before: `L29981-L29982` → after: `L29997-L29998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29997-L29998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L29997-L29998) · [Before (L29981-L29982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29981-L29982)

```diff
-                   if ((0, aK.h)()) return "game";
-                   const wK = (0, WK.O)(KK);
+                   if ((0, Kw.l)()) return "game";
+                   const dw = (0, Cw.R)(ww);
```

#### 2000. `bundles/bloxd.io/main.js` (Changed code · before: `L29988` → after: `L30004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30004) · [Before (L29988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29988)

```diff
-                   return `game/${pK}/${iK}`
+                   return `game/${sw}/${xw}`
```

#### 2001. `bundles/bloxd.io/main.js` (Changed code · before: `L29990-L29993` → after: `L30006-L30009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30006-L30009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30006-L30009) · [Before (L29990-L29993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29990-L29993)

```diff
-                 if (null === iK) return console.error("Invalid gameServerUrl for Discord client:", KK), pK.c.error("Badly formatted IP. Please report this error on Discord.");
-                 wK = `wss://${QK.c.discordDomain}/${iK}`
-               } else wK = `${cK.wsUrlPrefix}${(0,XK.p)(KK)}`;
-               return pK.c.value(wK)
+                 if (null === xw) return console.error("Invalid gameServerUrl for Discord client:", ww), sw.b.error("Badly formatted IP. Please report this error on Discord.");
+                 dw = `wss://${Sw.c.discordDomain}/${xw}`
+               } else dw = `${Mw.wsUrlPrefix}${(0,vw.q)(ww)}`;
+               return sw.b.value(dw)
```

#### 2002. `bundles/bloxd.io/main.js` (Changed code · before: `L29999` → after: `L30015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30015) · [Before (L29999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L29999)

```diff
-         }, , , , , , , , (KK, wK, iK) => {
+         }, , , (ww, dw, xw) => {
```

#### 2003. `bundles/bloxd.io/main.js` (Changed code · before: `L30003-L30008` → after: `L30019-L30024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30019-L30024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30019-L30024) · [Before (L30003-L30008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30003-L30008)

```diff
-           var pK = iK(438),
-             aK = iK(866),
-             AK = iK(693),
-             XK = iK(817),
-             VK = iK(1515),
-             rK = iK(124);
+           var sw = xw(486),
+             Kw = xw(952),
+             ow = xw(776),
+             vw = xw(917),
+             Ow = xw(1594),
+             Ww = xw(131);
```

#### 2004. `bundles/bloxd.io/main.js` (Changed code · before: `L30010` → after: `L30026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30026) · [Before (L30010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30010)

```diff
-           var WK = iK(775);
+           var Cw = xw(879);
```

#### 2005. `bundles/bloxd.io/main.js` (Changed code · before: `L30013` → after: `L30029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30029) · [Before (L30013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30013)

```diff
-               this.kU = KK, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.Ab = ww, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 2006. `bundles/bloxd.io/main.js` (Changed code · before: `L30022` → after: `L30038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30038) · [Before (L30022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30022)

```diff
-               return QK ? pK.c.LOCAL : this.kU.isPreprod ? pK.c.PREPROD : pK.c.PRODUCTION
+               return Sw ? sw.e.LOCAL : this.Ab.isPreprod ? sw.e.PREPROD : sw.e.PRODUCTION
```

#### 2007. `bundles/bloxd.io/main.js` (Changed code · before: `L30026-L30029` → after: `L30042-L30045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30042-L30045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30042-L30045) · [Before (L30026-L30029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30026-L30029)

```diff
-               if (null !== (KK = this.kU.client) && void 0 !== KK && KK.throughDiscordProxy) return `https://${this.discordDomain}/index`;
-               if (rK.b) return "https://bloxd.io";
-               const wK = (0, VK.e)("index");
-               return null !== wK ? wK : (0, rK.h)() ? `http://${(0,XK.l)()}:${rK.g.indexServerPort}` : this.kU.urls.productionIndexUrl()
+               if (null !== (ww = this.Ab.client) && void 0 !== ww && ww.throughDiscordProxy) return `https://${this.discordDomain}/index`;
+               if (Ww.e) return "https://bloxd.io";
+               const dw = (0, Ow.f)("index");
+               return null !== dw ? dw : (0, Ww.l)() ? `http://${(0,vw.m)()}:${Ww.j.indexServerPort}` : this.Ab.urls.productionIndexUrl()
```

#### 2008. `bundles/bloxd.io/main.js` (Changed code · before: `L30033` → after: `L30049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30049) · [Before (L30033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30033)

```diff
-               return null !== (wK = this.kU.client) && void 0 !== wK && wK.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (QK || null !== (0, VK.c)()) && AK.e.useLocalDatabase ? `${KK}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (dw = this.Ab.client) && void 0 !== dw && dw.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (Sw || null !== (0, Ow.c)()) && ow.c.useLocalDatabase ? `${ww}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 2009. `bundles/bloxd.io/main.js` (Changed code · before: `L30049-L30050` → after: `L30065-L30066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30065-L30066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30065-L30066) · [Before (L30049-L30050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30049-L30050)

```diff
-                   console.warn(`The ${KK} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${KK} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${ww} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${ww} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 2010. `bundles/bloxd.io/main.js` (Changed code · before: `L30053` → after: `L30069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30069) · [Before (L30053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30053)

```diff
-               return this.kU.isPreprod ? aK.k.discordPreprodId : aK.k.discordProductionId
+               return this.Ab.isPreprod ? Kw.f.discordPreprodId : Kw.f.discordProductionId
```

#### 2011. `bundles/bloxd.io/main.js` (Changed code · before: `L30059` → after: `L30075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30075) · [Before (L30059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30059)

```diff
-             isPreprod: (0, rK.d)(),
+             isPreprod: (0, Ww.g)(),
```

#### 2012. `bundles/bloxd.io/main.js` (Changed code · before: `L30067` → after: `L30083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30083) · [Before (L30067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30067)

```diff
-         }, , (KK, wK, iK) => {
+         }, , , , , , , (ww, dw, xw) => {
```

#### 2013. `bundles/bloxd.io/main.js` (Changed code · before: `L30070` → after: `L30086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30086) · [Before (L30070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30070)

```diff
-             e: () => AK
+             f: () => ow
```

#### 2014. `bundles/bloxd.io/main.js` (Changed code · before: `L30090` → after: `L30106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30106) · [Before (L30090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30090)

```diff
-             return `${wK?iK.replace(/^http/,"ws"):iK}${pK}/${KK}`
+             return `${dw?xw.replace(/^http/,"ws"):xw}${sw}/${ww}`
```

#### 2015. `bundles/bloxd.io/main.js` (Changed code · before: `L30092` → after: `L30108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30108) · [Before (L30092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30092)

```diff
-         }, , (KK, wK, iK) => {
+         }, , , , , , (ww, dw, xw) => {
```

#### 2016. `bundles/bloxd.io/main.js` (Changed code · before: `L30094` → after: `L30110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30110) · [Before (L30094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30094)

```diff
-             e: () => WK,
+             d: () => Cw,
```

#### 2017. `bundles/bloxd.io/main.js` (Changed code · before: `L30096-L30097` → after: `L30112-L30115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30112-L30115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30112-L30115) · [Before (L30096-L30097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30096-L30097)

```diff
-             j: () => QK,
-             l: () => aK,
+             h: () => Sw,
+             i: () => Kw,
+             k: () => Ww,
+             m: () => Hw,
```

#### 2018. `bundles/bloxd.io/main.js` (Changed code · before: `L30100-L30102` → after: `L30118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30118) · [Before (L30100-L30102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30100-L30102)

```diff
-             r: () => vK,
-             t: () => XK,
-             v: () => VK
+             q: () => Ow
```

#### 2019. `bundles/bloxd.io/main.js` (Changed code · before: `L30112` → after: `L30128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30128) · [Before (L30112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30112)

```diff
-             const iK = null !== (wK = null === KK || void 0 === KK ? void 0 : KK.reason) && void 0 !== wK ? wK : KK && pK.get(KK);
+             const xw = null !== (dw = null === ww || void 0 === ww ? void 0 : ww.reason) && void 0 !== dw ? dw : ww && sw.get(ww);
```

#### 2020. `bundles/bloxd.io/main.js` (Changed code · before: `L30203` → after: `L30219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30219) · [Before (L30203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30203)

```diff
-         }, , , , , , , , (KK, wK, iK) => {
+         }, , , (ww, dw, xw) => {
```

#### 2021. `bundles/bloxd.io/main.js` (Changed code · before: `L30206-L30208` → after: `L30222-L30223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30222-L30223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30222-L30223) · [Before (L30206-L30208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30206-L30208)

```diff
-             f: () => HK,
-             g: () => EK,
-             k: () => tK,
+             e: () => fw,
+             i: () => Xw,
```

#### 2022. `bundles/bloxd.io/main.js` (Changed code · before: `L30211-L30213` → after: `L30227-L30228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30227-L30228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30227-L30228) · [Before (L30211-L30213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30211-L30213)

```diff
-             s: () => PK,
-             t: () => eK,
-             w: () => zK,
+             u: () => nw,
+             y: () => uw,
```

#### 2023. `bundles/bloxd.io/main.js` (Changed code · before: `L30215-L30217` → after: `L30230-L30231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30230-L30231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30230-L30231) · [Before (L30215-L30217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30215-L30217)

```diff
-             C: () => yK,
-             F: () => oK,
-             G: () => TK,
+             B: () => ew,
+             E: () => Rw,
```

#### 2024. `bundles/bloxd.io/main.js` (Changed code · before: `L30219` → after: `L30233-L30234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30233-L30234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30233-L30234) · [Before (L30219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30219)

```diff
-             L: () => gK,
+             I: () => Fw,
+             K: () => lw,
```

#### 2025. `bundles/bloxd.io/main.js` (Changed code · before: `L30221` → after: `L30236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30236) · [Before (L30221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30221)

```diff
-             N: () => JK,
+             O: () => Gw,
```

#### 2026. `bundles/bloxd.io/main.js` (Changed code · before: `L30225-L30228` → after: `L30239-L30240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30239-L30240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30239-L30240) · [Before (L30225-L30228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30225-L30228)

```diff
-             Y: () => hK,
-             Z: () => MK,
-             _: () => DK,
-             bb: () => bK,
+             X: () => Uw,
+             $: () => Ew,
```

#### 2027. `bundles/bloxd.io/main.js` (Changed code · before: `L30230` → after: `L30242-L30246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30242-L30246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30242-L30246) · [Before (L30230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30230)

```diff
-             fb: () => GK
+             fb: () => Aw,
+             hb: () => iw,
+             ib: () => Tw,
+             kb: () => jw,
+             nb: () => Zw
```

#### 2028. `bundles/bloxd.io/main.js` (Changed code · before: `L30232-L30234` → after: `L30248-L30250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30248-L30250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30248-L30250) · [Before (L30232-L30234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30232-L30234)

```diff
-           var pK = iK(1531),
-             aK = iK(124),
-             AK = iK(430);
+           var sw = xw(1607),
+             Kw = xw(131),
+             ow = xw(476);
```

#### 2029. `bundles/bloxd.io/main.js` (Changed code · before: `L30252` → after: `L30268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30268) · [Before (L30252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30252)

```diff
-               return void 0 === wK ? KK : `[${KK}${wK}]`
+               return void 0 === dw ? ww : `[${ww}${dw}]`
```

#### 2030. `bundles/bloxd.io/main.js` (Changed code · before: `L30256` → after: `L30272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30272) · [Before (L30256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30256)

```diff
-             WK = new RegExp(`^[0-9A-Z]?(?:${rK(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
+             Cw = new RegExp(`^[0-9A-Z]?(?:${Ww(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
```

#### 2031. `bundles/bloxd.io/main.js` (Changed code · before: `L30261-L30263` → after: `L30277-L30279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30277-L30279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30277-L30279) · [Before (L30261-L30263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30261-L30263)

```diff
-           var vK = iK(817),
-             sK = iK(1515),
-             jK = iK(400);
+           var bw = xw(917),
+             mw = xw(1594),
+             Dw = xw(435);
```

#### 2032. `bundles/bloxd.io/main.js` (Changed code · before: `L30267` → after: `L30283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30283) · [Before (L30267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30267)

```diff
-             return !(0, AK.K)(KK) && Date.now() - KK < tK
+             return !(0, ow.J)(ww) && Date.now() - ww < Yw
```

#### 2033. `bundles/bloxd.io/main.js` (Changed code · before: `L30269` → after: `L30285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30285) · [Before (L30269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30269)

```diff
-           const cK = Object.values(aK.g.socialServerPorts);
+           const Mw = Object.values(Kw.j.socialServerPorts);
```

#### 2034. `bundles/bloxd.io/main.js` (Changed code · before: `L30276` → after: `L30292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30292) · [Before (L30276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30276)

```diff
-             return (0, jK.c)(KK) ? YK : uK
+             return (0, Dw.e)(ww) ? Iw : Vw
```

#### 2035. `bundles/bloxd.io/main.js` (Changed code · before: `L30284-L30285` → after: `L30300-L30301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30300-L30301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30300-L30301) · [Before (L30284-L30285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30284-L30285)

```diff
-             const wK = Object.keys(aK.g.socialServerPorts).map((KK => Number(KK)));
-             return wK[(0, pK.c)(KK, 0, wK.length)]
+             const dw = Object.keys(Kw.j.socialServerPorts).map((ww => Number(ww)));
+             return dw[(0, sw.e)(ww, 0, dw.length)]
```

#### 2036. `bundles/bloxd.io/main.js` (Changed code · before: `L30289-L30290` → after: `L30305-L30306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30305-L30306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30305-L30306) · [Before (L30289-L30290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30289-L30290)

```diff
-             const wK = (0, sK.e)(`social${KK}`);
-             return null !== wK ? wK : (0, aK.h)() ? `http://${(0,vK.l)()}:${aK.g.socialServerPorts[KK]}` : (0, aK.d)() ? `https://social${KK}.preprod.bloxd.io` : `https://social${KK}.bloxd.io`
+             const dw = (0, mw.f)(`social${ww}`);
+             return null !== dw ? dw : (0, Kw.l)() ? `http://${(0,bw.m)()}:${Kw.j.socialServerPorts[ww]}` : (0, Kw.g)() ? `https://social${ww}.preprod.bloxd.io` : `https://social${ww}.bloxd.io`
```

#### 2037. `bundles/bloxd.io/main.js` (Changed code · before: `L30294` → after: `L30310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30310) · [Before (L30294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30294)

```diff
-             return `social_updates_${KK}`
+             return `social_updates_${ww}`
```

#### 2038. `bundles/bloxd.io/main.js` (Changed code · before: `L30322` → after: `L30338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30338) · [Before (L30322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30322)

```diff
-             ZK = new RegExp(`[?&]${oK}=([0-9a-zA-Z]+)`);
+             kw = new RegExp(`[?&]${rw}=([0-9a-zA-Z]+)`);
```

#### 2039. `bundles/bloxd.io/main.js` (Changed code · before: `L30326` → after: `L30342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30342) · [Before (L30326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30326)

```diff
-             return wK.length >= fK && wK.length <= eK ? wK : null
+             return dw.length >= qw && dw.length <= uw ? dw : null
```

#### 2040. `bundles/bloxd.io/main.js` (Changed code · before: `L30331` → after: `L30347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30347) · [Before (L30331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30331)

```diff
-             return xK(null !== (wK = null === (iK = ZK.exec(KK)) || void 0 === iK ? void 0 : iK[1]) && void 0 !== wK ? wK : KK)
+             return Qw(null !== (dw = null === (xw = kw.exec(ww)) || void 0 === xw ? void 0 : xw[1]) && void 0 !== dw ? dw : ww)
```

#### 2041. `bundles/bloxd.io/main.js` (Changed code · before: `L30350` → after: `L30366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30366) · [Before (L30350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30350)

```diff
-             if ((0, AK.K)(KK)) return wK.push("Party Code is empty"), wK;
+             if ((0, ow.J)(ww)) return dw.push("Party Code is empty"), dw;
```

#### 2042. `bundles/bloxd.io/main.js` (Changed code · before: `L30353` → after: `L30369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30369) · [Before (L30353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30353)

```diff
-             return Object.keys(aK.g.socialServerPorts).includes(String(iK)) || wK.push("First digit of Party Code must be valid Social Server index"), 0 === wK.length && UK(KK) && wK.push(mK), wK
+             return Object.keys(Kw.j.socialServerPorts).includes(String(xw)) || dw.push("First digit of Party Code must be valid Social Server index"), 0 === dw.length && Hw(ww) && dw.push(Gw), dw
```

#### 2043. `bundles/bloxd.io/main.js` (Changed code · before: `L30358-L30359` → after: `L30374-L30375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30374-L30375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30374-L30375) · [Before (L30358-L30359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30358-L30359)

```diff
-             const iK = Object.keys(aK.g.socialServerPorts),
-               AK = (0, pK.c)(KK, 0, Object.keys(aK.g.socialServerPorts).length),
+             const xw = Object.keys(Kw.j.socialServerPorts),
+               ow = (0, sw.e)(ww, 0, Object.keys(Kw.j.socialServerPorts).length),
```

#### 2044. `bundles/bloxd.io/main.js` (Changed code · before: `L30362` → after: `L30378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30378) · [Before (L30362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30362)

```diff
-               rK = (0, pK.c)(KK, 0, VK);
+               Ww = (0, sw.e)(ww, 0, Ow);
```

#### 2045. `bundles/bloxd.io/main.js` (Changed code · before: `L30364` → after: `L30380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30380) · [Before (L30364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30364)

```diff
-               const KK = `${XK}${((rK+pK)%VK).toString(36).toUpperCase()}`;
+               const ww = `${vw}${((Ww+sw)%Ow).toString(36).toUpperCase()}`;
```

#### 2046. `bundles/bloxd.io/main.js` (Changed code · before: `L30367` → after: `L30383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30383) · [Before (L30367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30367)

```diff
-             throw new Error(`Every Party Code with prefix ${XK} is profane`)
+             throw new Error(`Every Party Code with prefix ${vw} is profane`)
```

#### 2047. `bundles/bloxd.io/main.js` (Changed code · before: `L30369` → after: `L30385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30385) · [Before (L30369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30369)

```diff
-         }, , , , , , (KK, wK, iK) => {
+         }, , , , (ww, dw, xw) => {
```

#### 2048. `bundles/bloxd.io/main.js` (Changed code · before: `L30379` → after: `L30395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30395) · [Before (L30379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30379)

```diff
-             c: () => pK
+             e: () => sw
```

#### 2049. `bundles/bloxd.io/main.js` (Changed code · before: `L30383` → after: `L30399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30399) · [Before (L30383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30383)

```diff
-             c: () => aK
+             b: () => Kw
```

#### 2050. `bundles/bloxd.io/main.js` (Changed code · before: `L30456` → after: `L30472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30472) · [Before (L30456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30456)

```diff
-         }, , (KK, wK, iK) => {
+         }, , , , , , , (ww, dw, xw) => {
```

#### 2051. `bundles/bloxd.io/main.js` (Changed code · before: `L30458-L30460` → after: `L30474-L30476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30474-L30476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30474-L30476) · [Before (L30458-L30460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30458-L30460)

```diff
-             c: () => rK,
-             g: () => vK,
-             k: () => sK
+             e: () => Ww,
+             f: () => bw,
+             i: () => mw
```

#### 2052. `bundles/bloxd.io/main.js` (Changed code · before: `L30462` → after: `L30478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30478) · [Before (L30462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30462)

```diff
-           var pK = iK(31),
+           var sw = xw(26),
```

#### 2053. `bundles/bloxd.io/main.js` (Changed code · before: `L30464-L30466` → after: `L30480-L30482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30480-L30482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30480-L30482) · [Before (L30464-L30466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30464-L30466)

```diff
-             AK = iK(36),
-             XK = iK(430),
-             VK = iK(1545);
+             ow = xw(30),
+             vw = xw(476),
+             Ow = xw(1622);
```

#### 2054. `bundles/bloxd.io/main.js` (Changed code · before: `L30478-L30479` → after: `L30494-L30495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30494-L30495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30494-L30495) · [Before (L30478-L30479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30478-L30479)

```diff
-                 iK = AK.f.getItem(WK);
-               if ((0, XK.K)(iK) || wK.push(iK), "undefined" !== typeof navigator) {
+                 xw = ow.k.getItem(Cw);
+               if ((0, vw.J)(xw) || dw.push(xw), "undefined" !== typeof navigator) {
```

#### 2055. `bundles/bloxd.io/main.js` (Changed code · before: `L30485` → after: `L30501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30501) · [Before (L30485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30485)

```diff
-               const pK = null !== (KK = this.getBestLanguageCodeFromCandidates(wK)) && void 0 !== KK ? KK : rK.ENGLISH;
+               const sw = null !== (ww = this.getBestLanguageCodeFromCandidates(dw)) && void 0 !== ww ? ww : Ww.ENGLISH;
```

#### 2056. `bundles/bloxd.io/main.js` (Changed code · before: `L30493` → after: `L30509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30509) · [Before (L30493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30493)

```diff
-               null !== wK ? this.setCurrentLanguageCode(wK) : console.error(`Failed set language: could not infer language from "${KK}"`)
+               null !== dw ? this.setCurrentLanguageCode(dw) : console.error(`Failed set language: could not infer language from "${ww}"`)
```

#### 2057. `bundles/bloxd.io/main.js` (Changed code · before: `L30496` → after: `L30512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30512) · [Before (L30496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30496)

```diff
-               KK !== this.currentLanguageCode && (this.currentLanguageCode = KK, AK.f.setItem(WK, KK), "undefined" !== typeof document && (document.documentElement.lang = KK), QK.emit("languageCodeUpdated", KK))
+               ww !== this.currentLanguageCode && (this.currentLanguageCode = ww, ow.k.setItem(Cw, ww), "undefined" !== typeof document && (document.documentElement.lang = ww), Sw.emit("languageCodeUpdated", ww))
```

#### 2058. `bundles/bloxd.io/main.js` (Changed code · before: `L30523-L30538` → after: `L30539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30539) · [Before (L30523-L30538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30523-L30538)

```diff
-           const IK = ["b", 0, 1, "h", 3, 186, 9, 7, 5, 64, "d", 8, 255, "length", "undefined", void 0, 172, 4, 43, 97, 63, 6, "fromCodePoint", 12, "push", 120, "c", 2, "e", 245, 177, 218, 91, "f", 8191, 88, 13, 14, 96, "a", 150, 247, 72, 108, 176, 83, null, 57, 244];
- 
-           function LK(...KK) {
-             return KK[IK[13]] = IK[2], typeof jK[KK[IK[1]]] === IK[14] ? jK[KK[IK[1]]] = function(...KK) {
-               for (NK(KK[IK[13]] = IK[2], KK[-IK[5]] = '|KrPGAbheYk[}f8:B2+{Wy~UZ?d97aS>mM<,*H5$#qoc(VQE/!tx3"isC`NXL0j]g@R^F1lnwzp4=v%;u.D_OTJ)6&I', KK[IK[0]] = "" + (KK[IK[1]] || ""), KK[IK[4]] = KK[IK[0]].length, KK[IK[10]] = [], KK[IK[8]] = IK[1], KK[-IK[9]] = IK[1], KK[IK[7] … [truncated]
-                 if (KK[IK[6]] = KK[-IK[5]].indexOf(KK[IK[0]][KK[IK[3]]]), KK[IK[6]] !== -IK[2])
-                   if (KK[IK[7]] < IK[1]) KK[IK[7]] = KK[IK[6]];
-                   else {
-                     NK(KK[IK[7]] += KK[IK[6]] * IK[32], KK[IK[8]] |= KK[IK[7]] << KK[-IK[9]], KK[-IK[9]] += (KK[IK[7]] & IK[34]) > IK[35] ? IK[36] : IK[37]);
-                     do {
-                       NK(KK[IK[10]].push(KK[IK[8]] & IK[12]), KK[IK[8]] >>= IK[11], KK[-IK[9]] -= IK[11])
-                     } while (KK[-IK[9]] > IK[7]);
-                     KK[IK[7]] = -IK[2]
-                   } return KK[IK[7]] > -IK[2] && KK[IK[10]].push((KK[IK[8]] | KK[IK[7]] << KK[-IK[9]]) & IK[12]), HK(KK[IK[10]])
-             }(tK[KK[IK[1]]]) : jK[KK[IK[1]]]
-           }
+           const yw = [1, "b", 0, "h", 3, 174, 7, "e", 6, "d", 8, 255, "length", 208, 22, 196, "undefined", 2, 63, "fromCodePoint", 12, "push", "a", 134, 240, "i", 183, 91, 5, 245, 8191, 88, 13, 14, 85, 198, 4, 192, void 0, !0, 118, !1, 230];
```

#### 2059. `bundles/bloxd.io/main.js` (Changed code · before: `L30541` → after: `L30542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30542) · [Before (L30541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30541)

```diff
-             return KK[IK[13]] = IK[2], typeof cK !== IK[14] && cK ? (new cK).decode(new PK(KK[IK[1]])) : typeof uK !== IK[14] && uK ? uK.from(KK[IK[1]]).toString("utf-8") : gK(KK[IK[1]])
+             return ww[yw[12]] = yw[0], typeof Mw !== yw[16] && Mw ? (new Mw).decode(new nw(ww[yw[2]])) : typeof Vw !== yw[16] && Vw ? Vw.from(ww[yw[2]]).toString("utf-8") : Pw(ww[yw[2]])
```

#### 2060. `bundles/bloxd.io/main.js` (Changed code · before: `L30545-L30579` → after: `L30546-L30572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30546-L30572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30546-L30572) · [Before (L30545-L30579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30545-L30579)

```diff
-           NK(jK = {}, tK = ['L8+mF<hf|LNml?}?8!"sw*9ET{8N5H9oda,agOf]Ri3,!Lf', '`FS7i]FSDi]8fwH>L#7kC;A?dXSNWE>U~FXm!$y"HN7wjH(5YH.x<%eeP`kiK', "JoQGu=z4r}nu1?~9o2;=j;Uh|L~D.GZqU#vdNN>,V84!/Eyq:HPv2`|", 'FFR"__|e@i1]r?GZzbApH!up:]IARf_#onBYKLpSD]>P)86~*xOt4sfKP', '!d)Y"47*fj5=d0/ … [truncated]
-             var KK, wK, iK, pK = [function() {
-               return globalThis
-             }, function() {
-               return global
-             }, function() {
-               return window
-             }, function() {
-               return new Function("return this")()
-             }];
-             NK(KK = void 0, wK = []);
-             try {
-               NK(KK = Object, wK[IK[24]]("".__proto__.constructor.name))
-             } catch (PK) {}
-             KK: for (iK = IK[1]; iK < pK[IK[13]]; iK++) try {
-               var aK;
- ... (19 more removed lines; see GitHub link above)
+           if (Jw(Dw = {}, Yw = [":H{qKAv!]dN]5QFeTC#l@q!g~KR08LY", "!Y5G$l*6", "3Gm+uxd{GRY(#24)*p/j!28siR,*rUgVR[&", "g>H:NPwJpKb0;}j[(CNP%?+dT1nU6", "!Z)OhCzJ/)t<9ot#ij?:T", "a2LfxnCqD];ZR?.", "8bRGfnTq>f+`HKMV+b!;Gcuj`_;e9&heGHvAkyQ`2IzL<:>#SJ+m.2azAD", "sD>:<Q$q,D0!Ls`^CCBqXc … [truncated]
+               Jw(ww[yw[12]] = yw[2], ww[-yw[14]] = [function() {
+                 return globalThis
+               }, function() {
+                 return global
+               }, function() {
+                 return window
+               }, function() {
+                 return new Function("return this")()
+               }], ww[yw[0]] = yw[38], ww[yw[9]] = []);
+               try {
+                 Jw(ww[yw[0]] = Object, ww[yw[9]][yw[21]]("".__proto__.constructor.name))
+               } catch (Yw) {}
+               ww: for (ww[yw[13]] = yw[2]; ww[yw[13]] < ww[-yw[14]][yw[12]]; ww[yw[13]]++) try {
+                 for (ww[yw[0]] = ww[-yw[14]][ww[yw[13]]](), ww[-yw[15]] = yw[2]; ww[-yw[15]] < ww[yw[9]][yw[12]]; ww[-yw[15]]++)
+                   if (typeof ww[yw[0]][ww[yw[9]][ww[-yw[15]]]] === yw[16]) continue ww;
+ ... (11 more added lines; see GitHub link above)
```

#### 2061. `bundles/bloxd.io/main.js` (Changed code · before: `L30581-L30583` → after: `L30574-L30576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30574-L30576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30574-L30576) · [Before (L30581-L30583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30581-L30583)

```diff
-               for (NK(KK[IK[13]] = IK[2], KK[IK[2]] = '4%$9[?=DS0:+sAo8N)2i!/H]gCq|RWwu{EaG`h;,7T^Mxb_XP1*<}.~ncpV>#(L&eUY5kmIdQOvJ@jBltZFzyK3r6f"', KK[IK[27]] = "" + (KK[IK[1]] || ""), KK[IK[30]] = KK[IK[27]].length, KK[IK[17]] = [], KK[IK[8]] = IK[1], KK[IK[33]] = IK[1], KK[IK[ … [truncated]
-                 if (KK[IK[31]] = KK[IK[2]].indexOf(KK[IK[27]][KK[IK[3]]]), KK[IK[31]] !== -IK[2])
-                   if (KK[IK[7]] < IK[1]) KK[IK[7]] = KK[IK[31]];
+               for (Jw(ww[yw[12]] = yw[0], ww[yw[0]] = '3C4U<K>MH:ujB`Y@vk?G^p#T,A*.f|]80nEV(D~"dm!$;F)r27oyQe_hqtWc%5Ssg{ibJ&Nz9ZwR=/lX+xO1[I6PL}a', ww[yw[17]] = "" + (ww[yw[2]] || ""), ww[yw[24]] = ww[yw[17]].length, ww[yw[9]] = [], ww[yw[28]] = yw[2], ww[yw[29]] = yw[2], ww[-yw … [truncated]
+                 if (ww[yw[25]] = ww[yw[0]].indexOf(ww[yw[17]][ww[yw[10]]]), ww[yw[25]] !== -yw[0])
+                   if (ww[-yw[26]] < yw[2]) ww[-yw[26]] = ww[yw[25]];
```

#### 2062. `bundles/bloxd.io/main.js` (Changed code · before: `L30585` → after: `L30578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30578) · [Before (L30585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30585)

```diff
-                     NK(KK[IK[7]] += KK[IK[31]] * IK[32], KK[IK[8]] |= KK[IK[7]] << KK[IK[33]], KK[IK[33]] += (KK[IK[7]] & IK[34]) > IK[35] ? IK[36] : IK[37]);
+                     Jw(ww[-yw[26]] += ww[yw[25]] * yw[27], ww[yw[28]] |= ww[-yw[26]] << ww[yw[29]], ww[yw[29]] += (ww[-yw[26]] & yw[30]) > yw[31] ? yw[32] : yw[33]);
```

#### 2063. `bundles/bloxd.io/main.js` (Changed code · before: `L30587-L30590` → after: `L30580-L30583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30580-L30583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30580-L30583) · [Before (L30587-L30590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30587-L30590)

```diff
-                       NK(KK[IK[17]].push(KK[IK[8]] & IK[12]), KK[IK[8]] >>= IK[11], KK[IK[33]] -= IK[11])
-                     } while (KK[IK[33]] > IK[7]);
-                     KK[IK[7]] = -IK[2]
-                   } return KK[IK[7]] > -IK[2] && KK[IK[17]].push((KK[IK[8]] | KK[IK[7]] << KK[IK[33]]) & IK[12]), HK(KK[IK[17]])
+                       Jw(ww[yw[9]].push(ww[yw[28]] & yw[11]), ww[yw[28]] >>= yw[10], ww[yw[29]] -= yw[10])
+                     } while (ww[yw[29]] > yw[6]);
+                     ww[-yw[26]] = -yw[0]
+                   } return ww[-yw[26]] > -yw[0] && ww[yw[9]].push((ww[yw[28]] | ww[-yw[26]] << ww[yw[29]]) & yw[11]), Ew(ww[yw[9]])
```

#### 2064. `bundles/bloxd.io/main.js` (Changed code · before: `L30594-L30613` → after: `L30587-L30591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30587-L30591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30587-L30591) · [Before (L30594-L30613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30594-L30613)

```diff
-               return KK[IK[13]] = IK[2], typeof jK[KK[IK[1]]] === IK[14] ? jK[KK[IK[1]]] = bK(tK[KK[IK[1]]]) : jK[KK[IK[1]]]
-             }
-             const DK = window[LK(98)];
-             window[CK(99)] = function() {
-               if (function(...KK) {
-                   return KK[IK[13]] = IK[2], typeof jK[KK[IK[1]]] === IK[14] ? jK[KK[IK[1]]] = function(...KK) {
-                     for (NK(KK[IK[13]] = IK[2], KK[IK[39]] = '(BMDkrvPL!3Hb?Z/@c>d^Yi&9;JIw.{8~Ax6tQ%F+,R*2_WO1:yUu4STK7`5lX}EC]g#[)h$jmGz|sNVne0=foqp<a"', KK[IK[27]] = "" + (KK[IK[1]] || ""), KK[IK[26]] = KK[IK[27]].length, KK[IK[17]] = [], KK[IK[28]] = IK[1], KK[IK[33]] = IK[1] … [truncated]
-                       if (KK[IK[6]] = KK[IK[39]].indexOf(KK[IK[27]][KK[-IK[38]]]), KK[IK[6]] !== -IK[2])
-                         if (KK[IK[40]] < IK[1]) KK[IK[40]] = KK[IK[6]];
-                         else {
-                           NK(KK[IK[40]] += KK[IK[6]] * IK[32], KK[IK[28]] |= KK[IK[40]] << KK[IK[33]], KK[IK[33]] += (KK[IK[40]] & IK[34]) > IK[35] ? IK[36] : IK[37]);
-                           do {
-                             NK(KK[IK[17]].push(KK[IK[28]] & IK[12]), KK[IK[28]] >>= IK[11], KK[IK[33]] -= IK[11])
-                           } while (KK[IK[33]] > IK[7]);
-                           KK[IK[40]] = -IK[2]
-                         } return KK[IK[40]] > -IK[2] && KK[IK[17]].push((KK[IK[28]] | KK[IK[40]] << KK[IK[33]]) & IK[12]), HK(KK[IK[17]])
- ... (4 more removed lines; see GitHub link above)
+               return ww[yw[12]] = yw[0], typeof Dw[ww[yw[2]]] === yw[16] ? Dw[ww[yw[2]]] = pw(Yw[ww[yw[2]]]) : Dw[ww[yw[2]]]
+             }
+             const Uw = window[Tw(yw[34])];
+             window[Tw(yw[34])] = function() {
+               if ((yw[2], ow.u)()) {
```

#### 2065. `bundles/bloxd.io/main.js` (Changed code · before: `L30615-L30617` → after: `L30593-L30595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30593-L30595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30593-L30595) · [Before (L30615-L30617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30615-L30617)

```diff
-                   for (NK(KK[IK[13]] = IK[2], KK[IK[39]] = ':LTqikjnMEZRV;_8g`ta2He1Jy!~(K3[sD$u<]FzU%x7Q?.vCY*|Oc5Bd0wh>4m/",pfbN6r9A+lPI^oX#W@&{SG}=)', KK[-IK[41]] = "" + (KK[IK[1]] || ""), KK[IK[4]] = KK[-IK[41]].length, KK[IK[45]] = [], KK[IK[43]] = IK[1], KK[-IK[44]] = IK[1] … [truncated]
-                     if (KK[IK[6]] = KK[IK[39]].indexOf(KK[-IK[41]][KK[IK[3]]]), KK[IK[6]] !== -IK[2])
-                       if (KK[-IK[42]] < IK[1]) KK[-IK[42]] = KK[IK[6]];
+                   for (Jw(ww[yw[12]] = yw[0], ww[yw[15]] = '5KnChoDm?#*S8b(6",3{OlRMrNWspTAXLB1+u2v/a0%U|Icdg>]Z!qjVwz^f`:;PH=Ft[eJi.&xY)Q4E}k$7G@9y_~<', ww[-yw[35]] = "" + (ww[yw[2]] || ""), ww[yw[4]] = ww[-yw[35]].length, ww[yw[36]] = [], ww[yw[7]] = yw[2], ww[yw[8]] = yw[2], w … [truncated]
+                     if (ww[yw[25]] = ww[yw[15]].indexOf(ww[-yw[35]][ww[yw[3]]]), ww[yw[25]] !== -yw[0])
+                       if (ww[yw[6]] < yw[2]) ww[yw[6]] = ww[yw[25]];
```

#### 2066. `bundles/bloxd.io/main.js` (Changed code · before: `L30619` → after: `L30597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30597) · [Before (L30619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30619)

```diff
-                         NK(KK[-IK[42]] += KK[IK[6]] * IK[32], KK[IK[43]] |= KK[-IK[42]] << KK[-IK[44]], KK[-IK[44]] += (KK[-IK[42]] & IK[34]) > IK[35] ? IK[36] : IK[37]);
+                         Jw(ww[yw[6]] += ww[yw[25]] * yw[27], ww[yw[7]] |= ww[yw[6]] << ww[yw[8]], ww[yw[8]] += (ww[yw[6]] & yw[30]) > yw[31] ? yw[32] : yw[33]);
```

#### 2067. `bundles/bloxd.io/main.js` (Changed code · before: `L30621-L30624` → after: `L30599-L30602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30599-L30602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30599-L30602) · [Before (L30621-L30624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30621-L30624)

```diff
-                           NK(KK[IK[45]].push(KK[IK[43]] & IK[12]), KK[IK[43]] >>= IK[11], KK[-IK[44]] -= IK[11])
-                         } while (KK[-IK[44]] > IK[7]);
-                         KK[-IK[42]] = -IK[2]
-                       } return KK[-IK[42]] > -IK[2] && KK[IK[45]].push((KK[IK[43]] | KK[-IK[42]] << KK[-IK[44]]) & IK[12]), HK(KK[IK[45]])
+                           Jw(ww[yw[36]].push(ww[yw[7]] & yw[11]), ww[yw[7]] >>= yw[10], ww[yw[8]] -= yw[10])
+                         } while (ww[yw[8]] > yw[6]);
+                         ww[yw[6]] = -yw[0]
+                       } return ww[yw[6]] > -yw[0] && ww[yw[36]].push((ww[yw[7]] | ww[yw[6]] << ww[yw[8]]) & yw[11]), Ew(ww[yw[36]])
```

#### 2068. `bundles/bloxd.io/main.js` (Changed code · before: `L30628` → after: `L30606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30606) · [Before (L30628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30628)

```diff
-                   return wK[IK[13]] = IK[2], typeof jK[wK[IK[1]]] === IK[14] ? jK[wK[IK[1]]] = KK(tK[wK[IK[1]]]) : jK[wK[IK[1]]]
+                   return dw[yw[12]] = yw[0], typeof Dw[dw[yw[2]]] === yw[16] ? Dw[dw[yw[2]]] = ww(Yw[dw[yw[2]]]) : Dw[dw[yw[2]]]
```

#### 2069. `bundles/bloxd.io/main.js` (Changed code · before: `L30631-L30644` → after: `L30609-L30621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30609-L30621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30609-L30621) · [Before (L30631-L30644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30631-L30644)

```diff
-                 function iK() {
-                   var KK = function(...KK) {
-                     NK(KK[IK[13]] = IK[2], this.capacity = KK[IK[1]], this.length = IK[1], this.map = {}, this.head = IK[46], this.tail = IK[46])
-                   };
-                   NK(KK.prototype.get = function(KK) {
-                     var wK = this.map[KK];
-                     return wK ? (this.remove(wK), this.insert(wK.key, wK.val), wK.val) : -IK[2]
-                   }, KK.prototype.put = function(...KK) {
-                     NK(KK[IK[13]] = IK[27], this.map[KK[IK[1]]] ? (this.remove(this.map[KK[IK[1]]]), this.insert(KK[IK[1]], KK[IK[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(KK[IK[1]], KK[IK[2]])) : (this.insert(KK[IK[1]], KK[IK[2]]), this.length+ … [truncated]
-                   }, KK.prototype.remove = function(...KK) {
-                     NK(KK[IK[13]] = IK[2], KK[IK[39]] = KK[IK[1]].prev, KK[IK[47]] = KK[IK[1]].next), KK[IK[47]] && (KK[IK[47]].prev = KK[IK[39]]), KK[IK[39]] && (KK[IK[39]].next = KK[IK[47]]), this.head === KK[IK[1]] && (this.head = KK[IK[47]]), this.tail === KK[IK[1]] && (this. … [truncated]
-                   }, KK.prototype.insert = function(...KK) {
-                     NK(KK[IK[13]] = IK[27], KK[IK[48]] = new List(KK[IK[1]], KK[IK[2]]), this.tail ? (this.tail.next = KK[IK[48]], KK[IK[48]].prev = this.tail, this.tail = KK[IK[48]]) : (this.tail = KK[IK[48]], this.head = KK[IK[48]]), this.map[KK[IK[1]]] = KK[IK[48]])
-                   }, console.log(KK))
+                 function xw(...ww) {
+                   Jw(ww[yw[12]] = yw[2], ww[-yw[42]] = function(...dw) {
+                     return dw[yw[12]] = yw[17], ww[yw[37]]({}, dw[yw[2]], dw[yw[0]])
+                   }, ww[yw[37]] = function(...dw) {
+                     if (Jw(dw[yw[12]] = yw[4], dw[yw[4]] = {}), dw[yw[2]][dw[yw[0]] + dw[yw[17]]] !== yw[38]) return dw[yw[2]][dw[yw[0]] + dw[yw[17]]];
+                     if (dw[yw[0]] === dw[yw[17]]) return yw[39];
+                     for (dw[yw[36]] = yw[2]; dw[yw[36]] < dw[yw[0]].length; dw[yw[36]]++) dw[yw[4]][dw[yw[0]][dw[yw[36]]]] === yw[38] && (dw[yw[4]][dw[yw[0]][dw[yw[36]]]] = yw[2]), dw[yw[4]][dw[yw[17]][dw[yw[36]]]] === yw[38] && (dw[yw[4]][dw[yw[17]][dw[yw[36]]]] = yw[2]), Jw(dw[ … [truncated]
+                     for (dw[yw[40]] in dw[yw[4]])
+                       if (dw[yw[4]][dw[yw[40]]] !== yw[2]) return dw[yw[2]][dw[yw[0]] + dw[yw[17]]] = yw[41], yw[41];
+                     for (dw[yw[9]] = yw[0]; dw[yw[9]] < dw[yw[0]].length; dw[yw[9]]++)
+                       if (ww[yw[37]](dw[yw[2]], dw[yw[0]].substr(yw[2], dw[yw[9]]), dw[yw[17]].substr(yw[2], dw[yw[9]])) && ww[yw[37]](dw[yw[2]], dw[yw[0]].substr(dw[yw[9]]), dw[yw[17]].substr(dw[yw[9]])) || ww[yw[37]](dw[yw[2]], dw[yw[0]].substr(yw[2], dw[yw[9]]), dw[yw[17]].sub … [truncated]
+                     return dw[yw[2]][dw[yw[0]] + dw[yw[17]]] = yw[41], yw[41]
+                   }, console.log(ww[-yw[42]]))
```

#### 2070. `bundles/bloxd.io/main.js` (Changed code · before: `L30646` → after: `L30623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30623) · [Before (L30646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30646)

```diff
-                 wK(101) + "K" in hK && iK(), (0, VK.g)()
+                 dw(86) in fw && xw(), (yw[2], Ow[yw[3]])()
```

#### 2071. `bundles/bloxd.io/main.js` (Changed code · before: `L30655` → after: `L30632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30632) · [Before (L30655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30655)

```diff
-         }, , , , , , , (KK, wK, iK) => {
+         }, , , (ww, dw, xw) => {
```

#### 2072. `bundles/bloxd.io/main.js` (Changed code · before: `L30658-L30660` → after: `L30635-L30637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30635-L30637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30635-L30637) · [Before (L30658-L30660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30658-L30660)

```diff
-             d: () => AK,
-             f: () => pK,
-             g: () => aK
+             b: () => ow,
+             e: () => sw,
+             h: () => Kw
```

#### 2073. `bundles/bloxd.io/main.js` (Changed code · before: `L30663-L30678` → after: `L30640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30640) · [Before (L30663-L30678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30663-L30678)

```diff
-             const vK = [2, 0, 1, "h", "c", "a", 9, 78, 5, "f", "d", 8, 255, "length", "b", 4, "undefined", void 0, "e", 3, 63, 6, "fromCodePoint", 7, 12, "push", 229, 207, 38, 145, 228, 91, 8191, 88, 13, 14, 28, "g", 197, 130, 93, 151, 16, "u", 512, 40, 131, 114, 15, "i", 84, 70, … [truncated]
- 
-             function sK(...iK) {
-               return iK[vK[13]] = vK[2], typeof KK[iK[vK[1]]] === vK[16] ? KK[iK[vK[1]]] = function(...KK) {
-                 for (uK(KK[vK[13]] = vK[2], KK[vK[5]] = 'W1:y;LSP^a`f|MzH=N7XFi}@ldZ%3pE!eqb(m[0s9"xYQ>nc2KDg)5w]U6.C*V4u+,vj$kG<#B{Jt_h/?AI8TOo&rR~', KK[vK[0]] = "" + (KK[vK[1]] || ""), KK[vK[4]] = KK[vK[0]].length, KK[vK[10]] = [], KK[vK[8]] = vK[1], KK[vK[9]] = vK[1], KK[vK[7] … [truncated]
-                   if (KK[vK[6]] = KK[vK[5]].indexOf(KK[vK[0]][KK[vK[3]]]), KK[vK[6]] !== -vK[2])
-                     if (KK[vK[7]] < vK[1]) KK[vK[7]] = KK[vK[6]];
-                     else {
-                       uK(KK[vK[7]] += KK[vK[6]] * vK[31], KK[vK[8]] |= KK[vK[7]] << KK[vK[9]], KK[vK[9]] += (KK[vK[7]] & vK[32]) > vK[33] ? vK[34] : vK[35]);
-                       do {
-                         uK(KK[vK[10]].push(KK[vK[8]] & vK[12]), KK[vK[8]] >>= vK[11], KK[vK[9]] -= vK[11])
-                       } while (KK[vK[9]] > vK[23]);
-                       KK[vK[7]] = -vK[2]
-                     } return KK[vK[7]] > -vK[2] && KK[vK[10]].push((KK[vK[8]] | KK[vK[7]] << KK[vK[9]]) & vK[12]), jK(KK[vK[10]])
-               }(wK[iK[vK[1]]]) : KK[iK[vK[1]]]
-             }
+             const bw = [1, 2, 0, 8, 3, 9, "g", "e", 6, 226, 255, "length", "d", 141, "f", "c", 107, "undefined", void 0, "b", 4, "a", 63, "fromCodePoint", 7, 12, "push", 75, 233, 237, 91, 121, 165, 8191, 88, 13, 14, 127, "h", 5, 65, 179, 128, "v2", "i", 147, 31, 175, 169, 32, !1, … [truncated]
```

#### 2074. `bundles/bloxd.io/main.js` (Changed code · before: `L30681-L30698` → after: `L30643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30643) · [Before (L30681-L30698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30681-L30698)

```diff
-               return KK[vK[13]] = vK[2], typeof XK !== vK[16] && XK ? (new XK).decode(new VK(KK[vK[1]])) : typeof rK !== vK[16] && rK ? rK.from(KK[vK[1]]).toString("utf-8") : UK(KK[vK[1]])
-             }
- 
-             function tK(...iK) {
-               if (iK[vK[13]] = vK[19], iK[vK[1]] === function(...iK) {
-                   return iK[vK[13]] = vK[2], typeof KK[iK[vK[1]]] === vK[16] ? KK[iK[vK[1]]] = function(...KK) {
-                     for (uK(KK[vK[13]] = vK[2], KK[-vK[29]] = '8y|u[@5kvLWP=>~ZKN(31OqC?lzRBH/+dU!Vpg9,bQs0XJe}o)mwh6<&A*]%2"7ajtxM#_GE^FYT`i4{Dn.I;fc$:Sr', KK[vK[0]] = "" + (KK[vK[1]] || ""), KK[vK[19]] = KK[vK[0]].length, KK[vK[15]] = [], KK[vK[18]] = vK[1], KK[vK[9]] = vK[1],  … [truncated]
-                       if (KK[vK[30]] = KK[-vK[29]].indexOf(KK[vK[0]][KK[-vK[28]]]), KK[vK[30]] !== -vK[2])
-                         if (KK[vK[23]] < vK[1]) KK[vK[23]] = KK[vK[30]];
-                         else {
-                           uK(KK[vK[23]] += KK[vK[30]] * vK[31], KK[vK[18]] |= KK[vK[23]] << KK[vK[9]], KK[vK[9]] += (KK[vK[23]] & vK[32]) > vK[33] ? vK[34] : vK[35]);
-                           do {
-                             uK(KK[vK[15]].push(KK[vK[18]] & vK[12]), KK[vK[18]] >>= vK[11], KK[vK[9]] -= vK[11])
-                           } while (KK[vK[9]] > vK[23]);
-                           KK[vK[23]] = -vK[2]
-                         } return KK[vK[23]] > -vK[2] && KK[vK[15]].push((KK[vK[18]] | KK[vK[23]] << KK[vK[9]]) & vK[12]), jK(KK[vK[15]])
- ... (2 more removed lines; see GitHub link above)
+               return ww[bw[11]] = bw[0], typeof vw !== bw[17] && vw ? (new vw).decode(new Ow(ww[bw[2]])) : typeof Ww !== bw[17] && Ww ? Ww.from(ww[bw[2]]).toString("utf-8") : Hw(ww[bw[2]])
```

#### 2075. `bundles/bloxd.io/main.js` (Changed code · before: `L30702-L30703` → after: `L30647-L30648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30647-L30648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30647-L30648) · [Before (L30702-L30703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30702-L30703)

```diff
-             uK(KK = {}, wK = ['/g|!2u[6[w"lGMi%#>5`$5&OMC{j(ZT9N6|]DK0|wX/uQ%kdwW', "Naz!OD;lGMMJ<8MF", 'H6"e8DgM6z_{:L', ",[N%Rh%5euT*)HyNHKnP2.W", "l,Xp+n86f,?HfzDsw,yL={ydsFhHQ8n9:6!)9cWmRN`2L#jN", "=9qg!<O(V^FS^y", '$w2%>UPP/^Y`>="0/3HtH4%c;Xtm1ms0=n@3XDj@*,Ww1*Hs1(0t`0@(Qz7y … [truncated]
-               uK(KK[vK[13]] = vK[1], KK[vK[5]] = [function() {
+             Mw(ww = {}, dw = ['cxA!s+h43)6pwNdE8Rxtw5~Ew[T+ij"', ">3@>`:t1%zmWA,NJI,6~?j|}7[qxC=*([e2<B;/", '`zwsKj]IWfV|S,Gvd>7nn#"EFc5xKHDC;/', "q@i~Ffrf_g=<y,W|9g60?,ken#7h}9y47,Z|/xVt>ypH<H", 'gm[}9a`YE_ObX:)uWZE^5SlTr?HZTU6`{uTmztj`d[[5`vLJ"`=', "z)60RdW[/z#dIxy4|&&n;w>`oQ0m … [truncated]
+               Mw(ww[bw[11]] = bw[2], ww[bw[15]] = [function() {
```

#### 2076. `bundles/bloxd.io/main.js` (Changed code · before: `L30711` → after: `L30656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30656) · [Before (L30711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30711)

```diff
-               }], KK[vK[14]] = vK[17], KK[vK[0]] = []);
+               }], ww[bw[12]] = bw[18], ww[bw[13]] = []);
```

#### 2077. `bundles/bloxd.io/main.js` (Changed code · before: `L30713` → after: `L30658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30658) · [Before (L30713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30713)

```diff
-                 uK(KK[vK[14]] = Object, KK[vK[0]][vK[25]]("".__proto__.constructor.name))
+                 Mw(ww[bw[12]] = Object, ww[bw[13]][bw[26]]("".__proto__.constructor.name))
```

#### 2078. `bundles/bloxd.io/main.js` (Changed code · before: `L30715-L30718` → after: `L30660-L30663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30660-L30663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30660-L30663) · [Before (L30715-L30718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30715-L30718)

```diff
-               KK: for (KK[vK[10]] = vK[1]; KK[vK[10]] < KK[vK[5]][vK[13]]; KK[vK[10]]++) try {
-                 for (KK[vK[14]] = KK[vK[5]][KK[vK[10]]](), KK[vK[15]] = vK[1]; KK[vK[15]] < KK[vK[0]][vK[13]]; KK[vK[15]]++)
-                   if (typeof KK[vK[14]][KK[vK[0]][KK[vK[15]]]] === vK[16]) continue KK;
-                 return KK[vK[14]]
+               ww: for (ww[bw[14]] = bw[2]; ww[bw[14]] < ww[bw[15]][bw[11]]; ww[bw[14]]++) try {
+                 for (ww[bw[12]] = ww[bw[15]][ww[bw[14]]](), ww[bw[16]] = bw[2]; ww[bw[16]] < ww[bw[13]][bw[11]]; ww[bw[16]]++)
+                   if (typeof ww[bw[12]][ww[bw[13]][ww[bw[16]]]] === bw[17]) continue ww;
+                 return ww[bw[12]]
```

#### 2079. `bundles/bloxd.io/main.js` (Changed code · before: `L30720-L30722` → after: `L30665-L30667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30665-L30667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30665-L30667) · [Before (L30720-L30722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30720-L30722)

```diff
-               return KK[vK[14]] || this
-             }() || {}, XK = iK.TextDecoder, VK = iK.Uint8Array, rK = iK.dU, QK = iK.String || String, WK = iK.Array || Array, UK = function(...KK) {
-               return uK(KK[vK[13]] = vK[1], KK[-vK[26]] = new WK(vK[57]), KK[-vK[27]] = QK[vK[22]] || QK.fromCharCode, KK[vK[18]] = []),
+               return ww[bw[12]] || this
+             }() || {}, vw = xw.TextDecoder, Ow = xw.Uint8Array, Ww = xw.nb, Sw = xw.String || String, Cw = xw.Array || Array, Hw = function(...ww) {
+               return Mw(ww[bw[11]] = bw[2], ww[bw[27]] = new Cw(bw[42]), ww[bw[19]] = Sw[bw[23]] || Sw.fromCharCode, ww[bw[1]] = []),
```

#### 2080. `bundles/bloxd.io/main.js` (Changed code · before: `L30724-L30826` → after: `L30669-L30670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30669-L30670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30669-L30670) · [Before (L30724-L30826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30724-L30826)

```diff
-                   for (uK(wK[vK[13]] = vK[2], wK[vK[5]] = vK[17], wK[vK[14]] = vK[17], wK[vK[19]] = wK[vK[1]][vK[13]], KK[vK[18]][vK[13]] = vK[1]), wK[vK[10]] = vK[1]; wK[vK[10]] < wK[vK[19]];) uK(wK[vK[14]] = wK[vK[1]][wK[vK[10]]++], wK[vK[14]] <= vK[54] ? wK[vK[5]] = wK[vK[14]] … [truncated]
-                   return KK[vK[18]].join("")
-                 }
-             }()), sK(107) + "3" in RK && function(...iK) {
-               uK(iK[vK[13]] = vK[1], iK[vK[5]] = function(...iK) {
-                 function pK(KK) {
-                   return QK(VK(sK(KK)))
-                 }
- 
-                 function aK(...KK) {
-                   return KK[vK[13]] = vK[0], QK(rK(sK(KK[vK[1]]), sK(KK[vK[2]])))
-                 }
- 
-                 function AK(...KK) {
-                   return KK[vK[13]] = vK[0], WK(rK(sK(KK[vK[1]]), sK(KK[vK[2]])))
-                 }
- ... (87 more removed lines; see GitHub link above)
+                   for (Mw(dw[bw[11]] = bw[0], dw[bw[21]] = bw[18], dw[bw[19]] = bw[18], dw[bw[15]] = dw[bw[2]][bw[11]], ww[bw[1]][bw[11]] = bw[2]), dw[bw[20]] = bw[2]; dw[bw[20]] < dw[bw[15]];) Mw(dw[bw[19]] = dw[bw[2]][dw[bw[20]]++], dw[bw[19]] <= bw[37] ? dw[bw[21]] = dw[bw[19] … [truncated]
+                   return ww[bw[1]].join("")
```

#### 2081. `bundles/bloxd.io/main.js` (Changed code · before: `L30828-L30918` → after: `L30672-L30678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30672-L30678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30672-L30678) · [Before (L30828-L30918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30828-L30918)

```diff
- 
-                 function UK(KK, wK) {
-                   var iK, pK, aK, AK, XK, VK, rK, QK, WK = wK.length;
-                   for (iK = Array(), pK = Array(Math.ceil(KK.length / vK[0])), XK = vK[1]; XK < pK.length; XK++) pK[XK] = KK.charCodeAt(XK * vK[0]) << vK[11] | KK.charCodeAt(XK * vK[0] + vK[2]);
-                   for (; pK.length > vK[1];) {
-                     for (uK(QK = Array(), rK = vK[1]), XK = vK[1]; XK < pK.length; XK++) uK(rK = (rK << vK[42]) + pK[XK], VK = Math.floor(rK / WK), rK -= VK * WK), (QK.length > vK[1] || VK > vK[1]) && (QK[QK.length] = VK);
-                     uK(iK[iK.length] = rK, pK = QK)
-                   }
-                   for (aK = "", XK = iK.length - vK[2]; XK >= vK[1]; XK--) aK += wK.charAt(iK[XK]);
-                   for (AK = Math.ceil(KK.length * vK[11] / (Math.log(wK.length) / Math.log(vK[0]))), XK = aK.length; XK < AK; XK++) aK = wK[vK[1]] + aK;
-                   return aK
-                 }
- 
-                 function sK(...KK) {
-                   var wK, iK;
-                   for (uK(KK[vK[13]] = vK[2], KK[vK[55]] = "", KK[-vK[52]] = -vK[2]); ++KK[-vK[52]] < KK[vK[1]].length;) uK(wK = KK[vK[1]].charCodeAt(KK[-vK[52]]), iK = KK[-vK[52]] + vK[2] < KK[vK[1]].length ? KK[vK[1]].charCodeAt(KK[-vK[52]] + vK[2]) : vK[1]), 55296 <= wK && wK  … [truncated]
- ... (75 more removed lines; see GitHub link above)
+             }());
+             let Yw = bw[43];
+             sw = (...xw) => (xw[bw[11]] = bw[2], function(...xw) {
+               return xw[bw[11]] = bw[0], typeof ww[xw[bw[2]]] === bw[17] ? ww[xw[bw[2]]] = function(...ww) {
+                 for (Mw(ww[bw[11]] = bw[0], ww[bw[21]] = 'uoRbIjFhLgGXZiEUt[OPeHNy|0rsW<zV1&2_vY4M~klc,+:D8=#}`>;.n(CJ?%Q^@/{TKwm3ap6dBSf!A7)x*q59]"$', ww[bw[28]] = "" + (ww[bw[2]] || ""), ww[bw[29]] = ww[bw[28]].length, ww[bw[12]] = [], ww[-bw[31]] = bw[2], ww[-bw[32]] = bw[2],  … [truncated]
+                   if (ww[bw[5]] = ww[bw[21]].indexOf(ww[bw[28]][ww[bw[3]]]), ww[bw[5]] !== -bw[0])
+                     if (ww[bw[6]] < bw[2]) ww[bw[6]] = ww[bw[5]];
```

#### 2082. `bundles/bloxd.io/main.js` (Changed code · before: `L30920` → after: `L30680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30680) · [Before (L30920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30920)

```diff
-                       uK(KK[-vK[68]] += KK[vK[6]] * vK[31], KK[vK[8]] |= KK[-vK[68]] << KK[-vK[69]], KK[-vK[69]] += (KK[-vK[68]] & vK[32]) > vK[33] ? vK[34] : vK[35]);
+                       Mw(ww[bw[6]] += ww[bw[5]] * bw[30], ww[-bw[31]] |= ww[bw[6]] << ww[-bw[32]], ww[-bw[32]] += (ww[bw[6]] & bw[33]) > bw[34] ? bw[35] : bw[36]);
```

#### 2083. `bundles/bloxd.io/main.js` (Changed code · before: `L30922-L30932` → after: `L30682-L30687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30682-L30687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30682-L30687) · [Before (L30922-L30932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30922-L30932)

```diff
-                         uK(KK[vK[10]].push(KK[vK[8]] & vK[12]), KK[vK[8]] >>= vK[11], KK[-vK[69]] -= vK[11])
-                       } while (KK[-vK[69]] > vK[23]);
-                       KK[-vK[68]] = -vK[2]
-                     } return KK[-vK[68]] > -vK[2] && KK[vK[10]].push((KK[vK[8]] | KK[-vK[68]] << KK[-vK[69]]) & vK[12]), jK(KK[vK[10]])
-               }
- 
-               function aK(...iK) {
-                 return iK[vK[13]] = vK[2], typeof KK[iK[vK[1]]] === vK[16] ? KK[iK[vK[1]]] = pK(wK[iK[vK[1]]]) : KK[iK[vK[1]]]
-               }
-               throw iK[vK[13]] = vK[1], new Error(aK(126))
-             }) => {
+                         Mw(ww[bw[12]].push(ww[-bw[31]] & bw[10]), ww[-bw[31]] >>= bw[3], ww[-bw[32]] -= bw[3])
+                       } while (ww[-bw[32]] > bw[24]);
+                       ww[bw[6]] = -bw[0]
+                     } return ww[bw[6]] > -bw[0] && ww[bw[12]].push((ww[-bw[31]] | ww[bw[6]] << ww[-bw[32]]) & bw[10]), mw(ww[bw[12]])
+               }(dw[xw[bw[2]]]) : ww[xw[bw[2]]]
+             }(117) in Dw && function(...xw) {
```

#### 2084. `bundles/bloxd.io/main.js` (Changed code · before: `L30934-L30936` → after: `L30689-L30691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30689-L30691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30689-L30691) · [Before (L30934-L30936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30934-L30936)

```diff
-                 for (uK(KK[vK[13]] = vK[2], KK[vK[2]] = '58%/d^y<,}:g.uR{FSOkx3"7DnG)LYfat*|o6vZ9zX#j1lsW4IJ]h2E=&CB?wMe!KcPT;A0~$+VrH[_qN(pmQ@>bi`U', KK[vK[0]] = "" + (KK[vK[1]] || ""), KK[-vK[62]] = KK[vK[0]].length, KK[vK[10]] = [], KK[vK[72]] = vK[1], KK[vK[9]] = vK[1], KK[vK … [truncated]
-                   if (KK[-vK[71]] = KK[vK[2]].indexOf(KK[vK[0]][KK[-vK[70]]]), KK[-vK[71]] !== -vK[2])
-                     if (KK[vK[23]] < vK[1]) KK[vK[23]] = KK[-vK[71]];
+                 for (Mw(ww[bw[11]] = bw[0], ww[bw[0]] = '.PsHqTb3(F1^D#[EpA{+7BV",W>9=?k:~fmMKxIJnoRYUw}hrv@;ygijd2CGScuO5$6ztL48]!&_)|QNa*`Z0e%l/X<', ww[bw[1]] = "" + (ww[bw[2]] || ""), ww[bw[37]] = ww[bw[1]].length, ww[bw[41]] = [], ww[bw[39]] = bw[2], ww[bw[40]] = bw[2], ww[bw … [truncated]
+                   if (ww[bw[5]] = ww[bw[0]].indexOf(ww[bw[1]][ww[bw[38]]]), ww[bw[5]] !== -bw[0])
+                     if (ww[bw[24]] < bw[2]) ww[bw[24]] = ww[bw[5]];
```

#### 2085. `bundles/bloxd.io/main.js` (Changed code · before: `L30938` → after: `L30693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30693) · [Before (L30938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30938)

```diff
-                       uK(KK[vK[23]] += KK[-vK[71]] * vK[31], KK[vK[72]] |= KK[vK[23]] << KK[vK[9]], KK[vK[9]] += (KK[vK[23]] & vK[32]) > vK[33] ? vK[34] : vK[35]);
+                       Mw(ww[bw[24]] += ww[bw[5]] * bw[30], ww[bw[39]] |= ww[bw[24]] << ww[bw[40]], ww[bw[40]] += (ww[bw[24]] & bw[33]) > bw[34] ? bw[35] : bw[36]);
```

#### 2086. `bundles/bloxd.io/main.js` (Changed code · before: `L30940-L30952` → after: `L30695-L30698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30695-L30698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30695-L30698) · [Before (L30940-L30952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30940-L30952)

```diff
-                         uK(KK[vK[10]].push(KK[vK[72]] & vK[12]), KK[vK[72]] >>= vK[11], KK[vK[9]] -= vK[11])
-                       } while (KK[vK[9]] > vK[23]);
-                       KK[vK[23]] = -vK[2]
-                     } return KK[vK[23]] > -vK[2] && KK[vK[10]].push((KK[vK[72]] | KK[vK[23]] << KK[vK[9]]) & vK[12]), jK(KK[vK[10]])
-               }
- 
-               function aK(...iK) {
-                 return iK[vK[13]] = vK[2], typeof KK[iK[vK[1]]] === vK[16] ? KK[iK[vK[1]]] = pK(wK[iK[vK[1]]]) : KK[iK[vK[1]]]
-               }
-               const AK = new Set(process.argv.slice(vK[0]));
-               if (!AK.has(aK(vK[54]))) {
-                 if (AK.size !== vK[2]) return vK[73];
-                 if (!AK.has("-v")) return vK[73]
+                         Mw(ww[bw[41]].push(ww[bw[39]] & bw[10]), ww[bw[39]] >>= bw[3], ww[bw[40]] -= bw[3])
+                       } while (ww[bw[40]] > bw[24]);
+                       ww[bw[24]] = -bw[0]
+                     } return ww[bw[24]] > -bw[0] && ww[bw[41]].push((ww[bw[39]] | ww[bw[24]] << ww[bw[40]]) & bw[10]), mw(ww[bw[41]])
```

#### 2087. `bundles/bloxd.io/main.js` (Changed code · before: `L30954-L31039` → after: `L30700-L30722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30700-L30722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30700-L30722) · [Before (L30954-L31039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L30954-L31039)

```diff
-               return await (async (pK, aK) => {
-                 function AK(...KK) {
-                   for (uK(KK[vK[13]] = vK[2], KK[vK[2]] = 'Q~/u3]#|7z8[xCWfdZ6B%9n@Umr^M`>1DJh?av+FX&.(O=l*c}IV!T254y_;E)0H${RLG<Nwsopg"iPbtSqejKA:Yk,', KK[vK[75]] = "" + (KK[vK[1]] || ""), KK[-vK[74]] = KK[vK[75]].length, KK[vK[52]] = [], KK[vK[8]] = vK[1], KK[vK[9]] = vK[1], KK … [truncated]
-                     if (KK[-vK[76]] = KK[vK[2]].indexOf(KK[vK[75]][KK[vK[11]]]), KK[-vK[76]] !== -vK[2])
-                       if (KK[vK[23]] < vK[1]) KK[vK[23]] = KK[-vK[76]];
-                       else {
-                         uK(KK[vK[23]] += KK[-vK[76]] * vK[31], KK[vK[8]] |= KK[vK[23]] << KK[vK[9]], KK[vK[9]] += (KK[vK[23]] & vK[32]) > vK[33] ? vK[34] : vK[35]);
-                         do {
-                           uK(KK[vK[52]].push(KK[vK[8]] & vK[12]), KK[vK[8]] >>= vK[11], KK[vK[9]] -= vK[11])
-                         } while (KK[vK[9]] > vK[23]);
-                         KK[vK[23]] = -vK[2]
-                       } return KK[vK[23]] > -vK[2] && KK[vK[52]].push((KK[vK[8]] | KK[vK[23]] << KK[vK[9]]) & vK[12]), jK(KK[vK[52]])
-                 }
- 
-                 function XK(...iK) {
-                   return iK[vK[13]] = vK[2], typeof KK[iK[vK[1]]] === vK[16] ? KK[iK[vK[1]]] = AK(wK[iK[vK[1]]]) : KK[iK[vK[1]]]
- ... (70 more removed lines; see GitHub link above)
+ 
+               function Kw(...xw) {
+                 return xw[bw[11]] = bw[0], typeof ww[xw[bw[2]]] === bw[17] ? ww[xw[bw[2]]] = sw(dw[xw[bw[2]]]) : ww[xw[bw[2]]]
+               }
+               xw[bw[11]] = bw[2], Mw(xw[bw[29]] = Kw(118) + Kw(119) + Kw(120) + Kw(bw[31]), xw[bw[12]] = Kw(122) + Kw(123) + Kw(124) + Kw(125) + "?", xw[bw[1]] = Kw(126) + Kw(bw[37]) + Kw(bw[42]) + Kw(129) + Kw(130) + Kw(131), xw[bw[29]].match(xw[bw[12]] + xw[bw[1]]))
+             }(), Yw);
+             const tw = globalThis[function(...xw) {
+               return xw[bw[11]] = bw[0], typeof ww[xw[bw[2]]] === bw[17] ? ww[xw[bw[2]]] = function(...ww) {
+                 for (Mw(ww[bw[11]] = bw[0], ww[bw[0]] = '/b=HU0>}pZ"Qe[?cK@`._W{uEN3|JV4!h%G2jvwC&(]Rr8FB,^9mItgs*Tfoxi#zy)P6MAdl<n~;D+q$XS5:a1Y7LOk', ww[bw[1]] = "" + (ww[bw[2]] || ""), ww[bw[4]] = ww[bw[1]].length, ww[bw[9]] = [], ww[bw[7]] = bw[2], ww[bw[8]] = bw[2], ww[bw[6]] … [truncated]
+                   if (ww[bw[5]] = ww[bw[0]].indexOf(ww[bw[1]][ww[bw[3]]]), ww[bw[5]] !== -bw[0])
+                     if (ww[bw[6]] < bw[2]) ww[bw[6]] = ww[bw[5]];
+                     else {
+                       Mw(ww[bw[6]] += ww[bw[5]] * bw[30], ww[bw[7]] |= ww[bw[6]] << ww[bw[8]], ww[bw[8]] += (ww[bw[6]] & bw[33]) > bw[34] ? bw[35] : bw[36]);
+                       do {
+                         Mw(ww[bw[9]].push(ww[bw[7]] & bw[10]), ww[bw[7]] >>= bw[3], ww[bw[8]] -= bw[3])
+                       } while (ww[bw[8]] > bw[24]);
+ ... (7 more added lines; see GitHub link above)
```

#### 2088. `bundles/bloxd.io/main.js` (Changed code · before: `L31041-L31043` → after: `L30724-L30726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30724-L30726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30724-L30726) · [Before (L31041-L31043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31041-L31043)

```diff
-                 for (uK(KK[vK[13]] = vK[2], KK[vK[87]] = 'W57AG+}tfgnEx^9amkBR(!SZh>ojJ1uXCy)epP~H_d"vz.iVb%=MF<4wK`;cD,QNOI2#[qL3]T$Yr?@60&Us8*/|:{l', KK[vK[14]] = "" + (KK[vK[1]] || ""), KK[vK[19]] = KK[vK[14]].length, KK[vK[10]] = [], KK[vK[18]] = vK[1], KK[vK[9]] = vK[1], KK[ … [truncated]
-                   if (KK[vK[49]] = KK[vK[87]].indexOf(KK[vK[14]][KK[vK[11]]]), KK[vK[49]] !== -vK[2])
-                     if (KK[vK[23]] < vK[1]) KK[vK[23]] = KK[vK[49]];
+                 for (Mw(ww[bw[11]] = bw[0], ww[bw[24]] = 'a*!:Fgw%Dqs,N14C.vE#>W}f6tepu{U^&5LXy@_hHl"GA/Z7rVB)dY;xjMKS?zTm3$`kIb9P(n8ci+o|O0=]J<~RQ[2', ww[bw[32]] = "" + (ww[bw[2]] || ""), ww[bw[4]] = ww[bw[32]].length, ww[bw[12]] = [], ww[bw[39]] = bw[2], ww[-bw[45]] = bw[2], ww … [truncated]
+                   if (ww[bw[44]] = ww[bw[24]].indexOf(ww[bw[32]][ww[bw[38]]]), ww[bw[44]] !== -bw[0])
+                     if (ww[bw[6]] < bw[2]) ww[bw[6]] = ww[bw[44]];
```

#### 2089. `bundles/bloxd.io/main.js` (Changed code · before: `L31045` → after: `L30728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30728) · [Before (L31045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31045)

```diff
-                       uK(KK[vK[23]] += KK[vK[49]] * vK[31], KK[vK[18]] |= KK[vK[23]] << KK[vK[9]], KK[vK[9]] += (KK[vK[23]] & vK[32]) > vK[33] ? vK[34] : vK[35]);
+                       Mw(ww[bw[6]] += ww[bw[44]] * bw[30], ww[bw[39]] |= ww[bw[6]] << ww[-bw[45]], ww[-bw[45]] += (ww[bw[6]] & bw[33]) > bw[34] ? bw[35] : bw[36]);
```

#### 2090. `bundles/bloxd.io/main.js` (Changed code · before: `L31047-L31050` → after: `L30730-L30733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30730-L30733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30730-L30733) · [Before (L31047-L31050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31047-L31050)

```diff
-                         uK(KK[vK[10]].push(KK[vK[18]] & vK[12]), KK[vK[18]] >>= vK[11], KK[vK[9]] -= vK[11])
-                       } while (KK[vK[9]] > vK[23]);
-                       KK[vK[23]] = -vK[2]
-                     } return KK[vK[23]] > -vK[2] && KK[vK[10]].push((KK[vK[18]] | KK[vK[23]] << KK[vK[9]]) & vK[12]), jK(KK[vK[10]])
+                         Mw(ww[bw[12]].push(ww[bw[39]] & bw[10]), ww[bw[39]] >>= bw[3], ww[-bw[45]] -= bw[3])
+                       } while (ww[-bw[45]] > bw[24]);
+                       ww[bw[6]] = -bw[0]
+                     } return ww[bw[6]] > -bw[0] && ww[bw[12]].push((ww[bw[39]] | ww[bw[6]] << ww[-bw[45]]) & bw[10]), mw(ww[bw[12]])
```

#### 2091. `bundles/bloxd.io/main.js` (Changed code · before: `L31053-L31054` → after: `L30736-L30783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30736-L30783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30736-L30783) · [Before (L31053-L31054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31053-L31054)

```diff
-               function qK(iK) {
-                 return typeof KK[iK] === vK[16] ? KK[iK] = YK(wK[iK]) : KK[iK]
+               function Vw(...xw) {
+                 return xw[bw[11]] = bw[0], typeof ww[xw[bw[2]]] === bw[17] ? ww[xw[bw[2]]] = nw(dw[xw[bw[2]]]) : ww[xw[bw[2]]]
+               }
+ 
+               function Iw(...xw) {
+                 function sw(...xw) {
+                   return xw[bw[11]] = bw[0], typeof ww[xw[bw[2]]] === bw[17] ? ww[xw[bw[2]]] = function(...ww) {
+                     for (Mw(ww[bw[11]] = bw[0], ww[bw[46]] = '}CXkdliHbIMepv`wDao@ZJ_N)zFh2~E3B!1|$OVf%YA;7,r6KP."nL+c[qS5j]{R48Qm>u=t/U(:&Tx?g#9y^Ws0*G<', ww[bw[1]] = "" + (ww[bw[2]] || ""), ww[bw[15]] = ww[bw[1]].length, ww[bw[12]] = [], ww[bw[39]] = bw[2], ww[bw[14]] = bw[2],  … [truncated]
+                       if (ww[bw[48]] = ww[bw[46]].indexOf(ww[bw[1]][ww[-bw[47]]]), ww[bw[48]] !== -bw[0])
+                         if (ww[bw[49]] < bw[2]) ww[bw[49]] = ww[bw[48]];
+                         else {
+                           Mw(ww[bw[49]] += ww[bw[48]] * bw[30], ww[bw[39]] |= ww[bw[49]] << ww[bw[14]], ww[bw[14]] += (ww[bw[49]] & bw[33]) > bw[34] ? bw[35] : bw[36]);
+                           do {
+                             Mw(ww[bw[12]].push(ww[bw[39]] & bw[10]), ww[bw[39]] >>= bw[3], ww[bw[14]] -= bw[3])
+                           } while (ww[bw[14]] > bw[24]);
+                           ww[bw[49]] = -bw[0]
+ ... (32 more added lines; see GitHub link above)
```

#### 2092. `bundles/bloxd.io/main.js` (Changed code · before: `L31056-L31060` → after: `L30785-L30790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30785-L30790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30785-L30790) · [Before (L31056-L31060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31056-L31060)

```diff
-               let gK = window[sK(135)];
-               Object[sK(vK[66]) + qK(vK[88]) + vK[89]](window, qK(138), {
-                 [qK(vK[91])]: () => gK,
-                 [qK(vK[93])]: (...KK) => {
-                   KK[vK[13]] = vK[2], cK === vK[81] && (cK = "v6"), gK = KK[vK[1]]
+               Vw(133) + "J" in Dw && Iw();
+               let Nw = window[Vw(bw[52])];
+               Object[Vw(bw[53]) + Vw(bw[54]) + bw[55]](window, Vw(bw[52]), {
+                 [Vw(bw[57])]: () => Nw,
+                 [Vw(bw[13])]: (...ww) => {
+                   ww[bw[11]] = bw[0], Yw === bw[43] && (Yw = "v6"), Nw = ww[bw[2]]
```

#### 2093. `bundles/bloxd.io/main.js` (Changed code · before: `L31062` → after: `L30792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30792) · [Before (L31062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31062)

```diff
-                 [qK(vK[101]) + qK(vK[76])]: vK[77]
+                 [Vw(bw[59]) + Vw(bw[60])]: bw[51]
```

#### 2094. `bundles/bloxd.io/main.js` (Changed code · before: `L31064-L31072` → after: `L30794-L30800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30794-L30800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30794-L30800) · [Before (L31064-L31072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31064-L31072)

```diff
-               let IK = window[qK(vK[90])];
-               Object[qK(vK[75]) + qK(vK[88]) + vK[89]](window, qK(vK[90]), {
-                 [qK(vK[91])]: () => (function(...iK) {
-                   return iK[vK[13]] = vK[2], typeof KK[iK[vK[1]]] === vK[16] ? KK[iK[vK[1]]] = function(KK) {
-                     var wK, iK, pK, aK, AK, XK, VK;
-                     for (uK(wK = "" + (KK || ""), iK = wK.length, pK = [], aK = vK[1], AK = vK[1], XK = -vK[2]), VK = vK[1]; VK < iK; VK++) {
-                       var rK = '=(+"04:`#?/~.;[|o]CilOVT$a*wHpYNn!AI%fmgDL>7zPj,yQs8{BdG1U3MEFh^tJ5KcXkq9W)_@vbuZxR2<Sr6}&e'.indexOf(wK[VK]);
-                       if (rK !== -vK[2])
-                         if (XK < vK[1]) XK = rK;
+               let Pw = window[Vw(bw[56])];
+               Object[Vw(bw[53]) + Vw(bw[54]) + bw[55]](window, Vw(bw[56]), {
+                 [Vw(bw[57])]: (...xw) => (xw[bw[11]] = bw[2], function(...xw) {
+                   return xw[bw[11]] = bw[0], typeof ww[xw[bw[2]]] === bw[17] ? ww[xw[bw[2]]] = function(...ww) {
+                     for (Mw(ww[bw[11]] = bw[0], ww[-bw[1]] = 'DuJGlfiCeREVXdsShHbkWZKv`N@(m4j*[o~%x,+P!w^yp}7z3r0?&|U)It=MLB$cg"A2Q.9n:a56q;>18Y<]_/#FOT{', ww[bw[19]] = "" + (ww[bw[2]] || ""), ww[bw[15]] = ww[bw[19]].length, ww[bw[29]] = [], ww[bw[39]] = bw[2], ww[-bw[0]] = bw[2] … [truncated]
+                       if (ww[bw[44]] = ww[-bw[1]].indexOf(ww[bw[19]][ww[bw[3]]]), ww[bw[44]] !== -bw[0])
+                         if (ww[bw[24]] < bw[2]) ww[bw[24]] = ww[bw[44]];
```

#### 2095. `bundles/bloxd.io/main.js` (Changed code · before: `L31074` → after: `L30802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30802) · [Before (L31074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31074)

```diff
-                           uK(XK += rK * vK[31], aK |= XK << AK, AK += (XK & vK[32]) > vK[33] ? vK[34] : vK[35]);
+                           Mw(ww[bw[24]] += ww[bw[44]] * bw[30], ww[bw[39]] |= ww[bw[24]] << ww[-bw[0]], ww[-bw[0]] += (ww[bw[24]] & bw[33]) > bw[34] ? bw[35] : bw[36]);
```

#### 2096. `bundles/bloxd.io/main.js` (Changed code · before: `L31076-L31096` → after: `L30804-L30810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30804-L30810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30804-L30810) · [Before (L31076-L31096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31076-L31096)

```diff
-                             uK(pK.push(aK & vK[12]), aK >>= vK[11], AK -= vK[11])
-                           } while (AK > vK[23]);
-                           XK = -vK[2]
-                         }
-                     }
-                     return XK > -vK[2] && pK.push((aK | XK << AK) & vK[12]), jK(pK)
-                   }(wK[iK[vK[1]]]) : KK[iK[vK[1]]]
-                 }(vK[29]) + "J" in RK && function(...KK) {
-                   uK(KK[vK[13]] = vK[1], KK[vK[7]] = function(...KK) {
-                     for (uK(KK[vK[13]] = vK[2], KK[vK[5]] = KK[vK[1]].length, KK[vK[0]] = [], KK[vK[4]] = vK[1], KK[-vK[92]] = vK[1], KK[vK[1]].sort(((KK, wK) => KK - wK))), KK[vK[18]] = vK[1]; KK[vK[18]] < KK[vK[5]]; KK[vK[18]]++)
-                       if (!(KK[vK[18]] > vK[1] && KK[vK[1]][KK[vK[18]]] === KK[vK[1]][KK[vK[18]] - vK[2]]))
-                         for (uK(KK[vK[4]] = KK[vK[18]] + vK[2], KK[-vK[92]] = KK[vK[5]] - vK[2]); KK[vK[4]] < KK[-vK[92]];)
-                           if (KK[vK[1]][KK[vK[18]]] + KK[vK[1]][KK[vK[4]]] + KK[vK[1]][KK[-vK[92]]] < vK[1]) KK[vK[4]]++;
-                           else if (KK[vK[1]][KK[vK[18]]] + KK[vK[1]][KK[vK[4]]] + KK[vK[1]][KK[-vK[92]]] > vK[1]) KK[-vK[92]]--;
-                     else {
-                       for (KK[vK[0]].push([KK[vK[1]][KK[vK[18]]], KK[vK[1]][KK[vK[4]]], KK[vK[1]][KK[-vK[92]]]]); KK[vK[4]] < KK[-vK[92]] && KK[vK[1]][KK[vK[4]]] === KK[vK[1]][KK[vK[4]] + vK[2]];) KK[vK[4]]++;
- ... (5 more removed lines; see GitHub link above)
+                             Mw(ww[bw[29]].push(ww[bw[39]] & bw[10]), ww[bw[39]] >>= bw[3], ww[-bw[0]] -= bw[3])
+                           } while (ww[-bw[0]] > bw[24]);
+                           ww[bw[24]] = -bw[0]
+                         } return ww[bw[24]] > -bw[0] && ww[bw[29]].push((ww[bw[39]] | ww[bw[24]] << ww[-bw[0]]) & bw[10]), mw(ww[bw[29]])
+                   }(dw[xw[bw[2]]]) : ww[xw[bw[2]]]
+                 }(145) + bw[14] in Dw && function(...ww) {
+                   ww[bw[11]] = bw[2]
```

#### 2097. `bundles/bloxd.io/main.js` (Changed code · before: `L31098-L31136` → after: `L30812-L30813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30812-L30813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30812-L30813) · [Before (L31098-L31136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31098-L31136)

```diff
-                 [qK(vK[93])]: iK => {
-                   if (qK(vK[79]) in RK && function(...KK) {
-                       function wK() {}
-                       KK[vK[13]] = vK[1], uK(KK[vK[5]] = function(...KK) {
-                         for (uK(KK[vK[13]] = vK[0], KK[-vK[96]] = vK[1], KK[vK[95]] = vK[1], KK[-vK[94]] = new wK(vK[1]), KK[vK[97]] = KK[-vK[94]], KK[vK[18]] = KK[vK[1]], KK[vK[9]] = KK[vK[2]]); KK[vK[18]] !== vK[86] || KK[vK[9]] !== vK[86];) uK(KK[vK[95]] = (KK[vK[18]] ? KK[vK[ … [truncated]
-                         return KK[-vK[96]] && (KK[vK[97]].next = new wK(KK[-vK[96]])), KK[-vK[94]].next
-                       }, console.log(KK[vK[5]]))
-                     }(), cK === vK[81]) {
-                     function pK(...KK) {
-                       for (uK(KK[vK[13]] = vK[2], KK[-vK[99]] = 'K3DtVngJ5qR/468hf`!@ypOeax#d>MBbH+0~QTz)=XjU<9vNP?[1,L&F%G^]:irEA(2*7mS"{ZY$o_cwWsuC|lI.;k}', KK[vK[98]] = "" + (KK[vK[1]] || ""), KK[vK[4]] = KK[vK[98]].length, KK[vK[10]] = [], KK[vK[8]] = vK[1], KK[vK[9]] = vK[1] … [truncated]
-                         if (KK[vK[6]] = KK[-vK[99]].indexOf(KK[vK[98]][KK[vK[100]]]), KK[vK[6]] !== -vK[2])
-                           if (KK[vK[99]] < vK[1]) KK[vK[99]] = KK[vK[6]];
-                           else {
-                             uK(KK[vK[99]] += KK[vK[6]] * vK[31], KK[vK[8]] |= KK[vK[99]] << KK[vK[9]], KK[vK[9]] += (KK[vK[99]] & vK[32]) > vK[33] ? vK[34] : vK[35]);
-                             do {
-                               uK(KK[vK[10]].push(KK[vK[8]] & vK[12]), KK[vK[8]] >>= vK[11], KK[vK[9]] -= vK[11])
- ... (23 more removed lines; see GitHub link above)
+                 [Vw(bw[13])]: (...ww) => {
+                   ww[bw[11]] = bw[0], Yw === bw[43] && (Yw = "v5"), Pw = ww[bw[2]]
```

#### 2098. `bundles/bloxd.io/main.js` (Changed code · before: `L31138` → after: `L30815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30815) · [Before (L31138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31138)

```diff
-                 [qK(vK[101]) + qK(vK[76])]: vK[77]
+                 [Vw(bw[59]) + Vw(bw[60])]: bw[51]
```

#### 2099. `bundles/bloxd.io/main.js` (Changed code · before: `L31146` → after: `L30823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30823) · [Before (L31146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31146)

```diff
-         }, , , , , , , (KK, wK, iK) => {
+         }, , , , , , , , , (ww, dw, xw) => {
```

#### 2100. `bundles/bloxd.io/main.js` (Changed code · before: `L31152-L31153` → after: `L30829-L30830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30829-L30830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30829-L30830) · [Before (L31152-L31153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31152-L31153)

```diff
-           var pK = iK(1561),
-             aK = iK(96);
+           var sw = xw(1635),
+             Kw = xw(106);
```

#### 2101. `bundles/bloxd.io/main.js` (Changed code · before: `L31161` → after: `L30838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30838) · [Before (L31161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31161)

```diff
-             return null !== iK ? iK : Object.values(wK).includes(KK) ? KK : (0, pK.c)(KK, !aK.featureFlags.canSeeRealPlayerNames)
+             return null !== xw ? xw : Object.values(dw).includes(ww) ? ww : (0, sw.d)(ww, !Kw.featureFlags.canSeeRealPlayerNames)
```

#### 2102. `bundles/bloxd.io/main.js` (Changed code · before: `L31169` → after: `L30846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30846) · [Before (L31169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31169)

```diff
-                 iK[pK] = "object" === typeof aK && null !== aK && "entityName" in aK ? XK(aK.entityName, wK) : String(null !== aK && void 0 !== aK ? aK : "")
+                 xw[sw] = "object" === typeof Kw && null !== Kw && "entityName" in Kw ? vw(Kw.entityName, dw) : String(null !== Kw && void 0 !== Kw ? Kw : "")
```

#### 2103. `bundles/bloxd.io/main.js` (Changed code · before: `L31173` → after: `L30850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30850) · [Before (L31173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31173)

```diff
-         }, , , , , , , , , (KK, wK, iK) => {
+         }, , , , (ww, dw, xw) => {
```

#### 2104. `bundles/bloxd.io/main.js` (Changed code · before: `L31177` → after: `L30853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30853) · [Before (L31177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31177)

```diff
-             h: () => XK,
+             g: () => Ww,
```

#### 2105. `bundles/bloxd.io/main.js` (Changed code · before: `L31180` → after: `L30856-L30857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30856-L30857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30856-L30857) · [Before (L31180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31180)

```diff
-             p: () => UK
+             m: () => Cw,
+             o: () => Hw
```

#### 2106. `bundles/bloxd.io/main.js` (Changed code · before: `L31182-L31183` → after: `L30859-L30860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30859-L30860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30859-L30860) · [Before (L31182-L31183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31182-L31183)

```diff
-           var pK = iK(146),
-             aK = iK(1531);
+           var sw = xw(161),
+             Kw = xw(1607);
```

#### 2107. `bundles/bloxd.io/main.js` (Changed code · before: `L31190` → after: `L30867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30867) · [Before (L31190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31190)

```diff
-             return `${(0,pK.Kb)(pK.Kc)}${(0,pK.Kb)(pK.Oc)}${KK}`
+             return `${(0,sw.Rb)(sw.Pc)}${(0,sw.Rb)(sw.Rc)}${ww}`
```

#### 2108. `bundles/bloxd.io/main.js` (Changed code · before: `L31199-L31203` → after: `L30876-L30880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30876-L30880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30876-L30880) · [Before (L31199-L31203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31199-L31203)

```diff
-               rK = null === wK ? AK : `${AK}:${wK}`,
-               QK = null === wK ? XK : `${XK}:${wK}`,
-               WK = (0, aK.c)(rK, 0, pK.Kc.length),
-               UK = (0, aK.c)(QK, 0, pK.Oc.length),
-               vK = `${pK.Kc[WK]}${pK.Oc[UK]}`;
+               Ww = null === dw ? ow : `${ow}:${dw}`,
+               Sw = null === dw ? vw : `${vw}:${dw}`,
+               Cw = (0, Kw.e)(Ww, 0, sw.Pc.length),
+               Hw = (0, Kw.e)(Sw, 0, sw.Rc.length),
+               bw = `${sw.Pc[Cw]}${sw.Rc[Hw]}`;
```

#### 2109. `bundles/bloxd.io/main.js` (Changed code · before: `L31205` → after: `L30882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30882) · [Before (L31205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31205)

```diff
-             return `${vK}${(0,aK.c)(`${KK}:${wK}`,0,Math.pow(10,VK))}`
+             return `${bw}${(0,Kw.e)(`${ww}:${dw}`,0,Math.pow(10,Ow))}`
```

#### 2110. `bundles/bloxd.io/main.js` (Changed code · before: `L31221-L31224` → after: `L30898-L30901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30898-L30901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30898-L30901) · [Before (L31221-L31224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31221-L31224)

```diff
-           pK.Kc.forEach((KK => {
-             if (KK.length > 7) throw new Error(`random name adjective ${KK} is too long`)
-           })), pK.Oc.forEach((KK => {
-             if (KK.length > 7) throw new Error(`random name noun ${KK} is too long`)
+           sw.Pc.forEach((ww => {
+             if (ww.length > 7) throw new Error(`random name adjective ${ww} is too long`)
+           })), sw.Rc.forEach((ww => {
+             if (ww.length > 7) throw new Error(`random name noun ${ww} is too long`)
```

#### 2111. `bundles/bloxd.io/main.js` (Changed code · before: `L31226` → after: `L30903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30903) · [Before (L31226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31226)

```diff
-         }, , , , , , , , (KK, wK, iK) => {
+         }, , , , , , , , , (ww, dw, xw) => {
```

#### 2112. `bundles/bloxd.io/main.js` (Changed code · before: `L31228` → after: `L30905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30905) · [Before (L31228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31228)

```diff
-             e: () => RK
+             d: () => tw
```

#### 2113. `bundles/bloxd.io/main.js` (Changed code · before: `L31230-L31232` → after: `L30907-L30909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30907-L30909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30907-L30909) · [Before (L31230-L31232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31230-L31232)

```diff
-           var pK = iK(1574),
-             aK = iK(59),
-             AK = iK(1340),
+           var sw = xw(1649),
+             Kw = xw(66),
+             ow = xw(1412),
```

#### 2114. `bundles/bloxd.io/main.js` (Changed code · before: `L31234-L31237` → after: `L30911-L30914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30911-L30914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30911-L30914) · [Before (L31234-L31237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31234-L31237)

```diff
-             VK = iK(1591),
-             rK = iK(26),
-             QK = iK(1594),
-             WK = iK(1598);
+             Ow = xw(1664),
+             Ww = xw(14),
+             Sw = xw(1666),
+             Cw = xw(1670);
```

#### 2115. `bundles/bloxd.io/main.js` (Changed code · before: `L31240` → after: `L30917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30917) · [Before (L31240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31240)

```diff
-             return Array.from(KK.querySelectorAll(WK.d)).filter((KK => KK.tabIndex >= 0 && !KK.matches(":disabled") && (!("checkVisibility" in KK) || KK.checkVisibility())))
+             return Array.from(ww.querySelectorAll(Cw.c)).filter((ww => ww.tabIndex >= 0 && !ww.matches(":disabled") && (!("checkVisibility" in ww) || ww.checkVisibility())))
```

#### 2116. `bundles/bloxd.io/main.js` (Changed code · before: `L31254-L31255` → after: `L30931-L30932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30931-L30932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30931-L30932) · [Before (L31254-L31255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31254-L31255)

```diff
-           var jK = iK(1600),
-             tK = iK(1368);
+           var Dw = xw(1676),
+             Yw = xw(1446);
```

#### 2117. `bundles/bloxd.io/main.js` (Changed code · before: `L31275-L31276` → after: `L30952-L30953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30952-L30953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30952-L30953) · [Before (L31275-L31276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31275-L31276)

```diff
-               } = (0, jK.e)();
-             (0, VK.m)("popup", gK, uK ? null : iK),
+               } = (0, Dw.b)();
+             (0, Ow.s)("popup", Pw, Vw ? null : xw),
```

#### 2118. `bundles/bloxd.io/main.js` (Changed code · before: `L31311` → after: `L30988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30988) · [Before (L31311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31311)

```diff
-             } = (0, rK.t)(["isTouchScreen"]), NK = YK && hK;
+             } = (0, Ww.o)(["isTouchScreen"]), pw = Iw && Jw;
```

#### 2119. `bundles/bloxd.io/main.js` (Changed code · before: `L31321` → after: `L30998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L30998) · [Before (L31321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31321)

```diff
-                 if (KK.style.top = `${pK}px`, KK.style.height = `${aK}px`, KK.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${pK}px - ${aK}px)))`, aK !== wK) {
+                 if (ww.style.top = `${sw}px`, ww.style.height = `${Kw}px`, ww.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${sw}px - ${Kw}px)))`, Kw !== dw) {
```

#### 2120. `bundles/bloxd.io/main.js` (Changed code · before: `L31347` → after: `L31024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L31024) · [Before (L31347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31347)

```diff
-                 children: (0, tK.jsx)(pK.d, {
+                 children: (0, Yw.jsx)(sw.e, {
```

#### 2121. `bundles/bloxd.io/main.js` (Changed code · before: `L31354` → after: `L31031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L31031) · [Before (L31354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31354)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${RK}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${tw}`,
```

#### 2122. `bundles/bloxd.io/main.js` (Changed code · before: `L31362` → after: `L31039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L31039) · [Before (L31362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31362)

```diff
-             d: () => vK
+             e: () => bw
```

#### 2123. `bundles/bloxd.io/main.js` (Changed code · before: `L31364` → after: `L31041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L31041) · [Before (L31364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31364)

```diff
-           var pK = iK(1340),
+           var sw = xw(1412),
```

#### 2124. `bundles/bloxd.io/main.js` (Changed code · before: `L31366-L31369` → after: `L31043-L31046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31043-L31046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L31043-L31046) · [Before (L31366-L31369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31366-L31369)

```diff
-             AK = iK(59),
-             XK = iK(1576),
-             VK = iK(1583),
-             rK = iK(1368);
+             ow = xw(66),
+             vw = xw(1652),
+             Ow = xw(1658),
+             Ww = xw(1446);
```

#### 2125. `bundles/bloxd.io/main.js` (Changed code · before: `L31374` → after: `L31051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L31051) · [Before (L31374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31374)

```diff
-             iK || null !== KK.currentTarget.querySelector("[data-pressing]") || VK.c.onPointerDown(KK), iK || 0 !== KK.button || "touch" === KK.pointerType || (0, XK.e)(KK.currentTarget)
+             xw || null !== ww.currentTarget.querySelector("[data-pressing]") || Ow.e.onPointerDown(ww), xw || 0 !== ww.button || "touch" === ww.pointerType || (0, vw.d)(ww.currentTarget)
```

#### 2126. `bundles/bloxd.io/main.js` (Changed code · before: `L31378` → after: `L31055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L31055) · [Before (L31378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31378)

```diff
-             " " === KK.key && "BUTTON" === KK.currentTarget.tagName && (0, XK.e)(KK.currentTarget)
+             " " === ww.key && "BUTTON" === ww.currentTarget.tagName && (0, vw.d)(ww.currentTarget)
```

#### 2127. `bundles/bloxd.io/main.js` (Changed code · before: `L31400-L31401` → after: `L31077-L31078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31077-L31078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L31077-L31078) · [Before (L31400-L31401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31400-L31401)

```diff
-                 onPointerUp: UK(VK.c.onPointerUp, tK.onPointerUp),
-                 onPointerCancel: UK(VK.c.onPointerCancel, tK.onPointerCancel),
+                 onPointerUp: Hw(Ow.e.onPointerUp, Yw.onPointerUp),
+                 onPointerCancel: Hw(Ow.e.onPointerCancel, Yw.onPointerCancel),
```

#### 2128. `bundles/bloxd.io/main.js` (Changed code · before: `L31403` → after: `L31080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L31080) · [Before (L31403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31403)

```diff
-                   VK.c.onPointerLeave(KK), (0, XK.h)(KK.currentTarget)
+                   Ow.e.onPointerLeave(ww), (0, vw.g)(ww.currentTarget)
```

#### 2129. `bundles/bloxd.io/main.js` (Changed code · before: `L31405-L31406` → after: `L31082-L31083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31082-L31083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L31082-L31083) · [Before (L31405-L31406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31405-L31406)

```diff
-                 onClickCapture: UK(VK.c.onClickCapture, tK.onClickCapture),
-                 onContextMenu: UK(VK.c.onContextMenu, tK.onContextMenu),
+                 onClickCapture: Hw(Ow.e.onClickCapture, Yw.onClickCapture),
+                 onContextMenu: Hw(Ow.e.onContextMenu, Yw.onContextMenu),
```

#### 2130. `bundles/bloxd.io/main.js` (Changed code · before: `L31410-L31412` → after: `L31087-L31089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31087-L31089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/main.js#L31087-L31089) · [Before (L31410-L31412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/main.js#L31410-L31412)

```diff
-               className: aK()("Box", `BoxLevel${pK}`, jK, {
-                 [`Box-${AK}`]: 3 === pK,
-                 [`BoxSurface-${vK}`]: vK,
+               className: Kw()("Box", `BoxLevel${sw}`, Dw, {
+                 [`Box-${ow}`]: 3 === sw,
+                 [`BoxSurface-${bw}`]: bw,
```
