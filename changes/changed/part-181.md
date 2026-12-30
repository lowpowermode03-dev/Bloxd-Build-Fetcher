# Changed — Bundle Modifications Report (Part 181 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `181 / 182` (**366** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 180](part-180.md) · [Part 182 →](part-182.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (2245 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1710. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27790` → after: `L27926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L27926) · [Before (L27790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27790)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, Kh.i.OW("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, Pm.k.LK("userContextIsUpdating"))
```

#### 1711. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27806` → after: `L27942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L27942) · [Before (L27806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27806)

```diff
-               return await this.synchronize((async () => this.currentUserContextType !== Zh.c.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesToken ? (console.log("CrazyGames login on C … [truncated]
+               return await this.synchronize((async () => this.currentUserContextType !== Ym.b.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesToken ? (console.log("CrazyGames login on C … [truncated]
```

#### 1712. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27812` → after: `L27948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L27948) · [Before (L27812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27812)

```diff
-                 throw console.error(`Failed to set current user context to ${hh}:`, bh.message), Bh !== KB.LINK && eh.e.reloadIfScheduled(), this.currentUserContextType === hh ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), bh
+                 throw console.error(`Failed to set current user context to ${mm}:`, xm.message), Qm !== tQ.LINK && im.h.reloadIfScheduled(), this.currentUserContextType === mm ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), xm
```

#### 1713. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27822` → after: `L27958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L27958) · [Before (L27822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27822)

```diff
-                 null === this.tryGetUserContext(Zh.c.ANONYMOUS) && await this.createUserContext(Zh.c.ANONYMOUS, KB.LOGIN, !1, !1, !0)
+                 null === this.tryGetUserContext(Ym.b.ANONYMOUS) && await this.createUserContext(Ym.b.ANONYMOUS, tQ.LOGIN, !1, !1, !0)
```

#### 1714. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27831-L27832` → after: `L27967-L27969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27967-L27969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L27967-L27969) · [Before (L27831-L27832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27831-L27832)

```diff
-                 if (xh && this.onCurrentUserContextIsUpdating(), bh || (0, Ph.e)() !== hh || await (0, Uh.s)(), !xh) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (Vh = this.userContexts.get(Zh.c.ANONYMO … [truncated]
-                 await this.setCurrentUserContextNow(Zh.c.ANONYMOUS, !0, KB.LOGIN, !1), this.userContexts.get(Zh.c.ANONYMOUS).hasLogin() && (await (0, Uh.s)(), await this.setCurrentUserContextNow(Zh.c.ANONYMOUS, !0, KB.LOGIN, !1))
+                 if (am && this.onCurrentUserContextIsUpdating(), xm || (0, zm.d)() !== mm ? xm || null === mm || (0, Cm.p)(mm) : await (0, Cm.n)(), !am) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (Xm  … [truncated]
+                 await this.setCurrentUserContextNow(Ym.b.ANONYMOUS, !0, tQ.LOGIN, !1);
+                 for (let mm = 0; mm < 2 && this.userContexts.get(Ym.b.ANONYMOUS).hasLogin(); mm++) await (0, Cm.n)(), await this.setCurrentUserContextNow(Ym.b.ANONYMOUS, !0, tQ.LOGIN, !1)
```

#### 1715. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27836-L27837` → after: `L27973-L27974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27973-L27974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L27973-L27974) · [Before (L27836-L27837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27836-L27837)

```diff
-               const hh = this.userContexts.get(Zh.c.ANONYMOUS);
-               return (null === hh || void 0 === hh ? void 0 : hh.whamm) === (0, Ph.e)() && hh.whamm !== this.currentAccountId() && !hh.hasLogin()
+               const mm = this.userContexts.get(Ym.b.ANONYMOUS);
+               return (null === mm || void 0 === mm ? void 0 : mm.whamm) === (0, zm.d)() && mm.whamm !== this.currentAccountId() && !mm.hasLogin()
```

#### 1716. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27841` → after: `L27978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L27978) · [Before (L27841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27841)

```diff
-               return null !== (hh = null === (bh = this.userContexts.get(this.currentUserContextType)) || void 0 === bh ? void 0 : bh.whamm) && void 0 !== hh ? hh : null
+               return null !== (mm = null === (xm = this.userContexts.get(this.currentUserContextType)) || void 0 === xm ? void 0 : xm.whamm) && void 0 !== mm ? mm : null
```

#### 1717. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27847` → after: `L27984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L27984) · [Before (L27847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27847)

```diff
-               null !== bh && (0, Rh.c)(bh) && await zB().refresh.refreshIfDue(bh, this.userContexts.get(bh));
+               null !== xm && (0, cm.e)(xm) && await pQ().refresh.refreshIfDue(xm, this.userContexts.get(xm));
```

#### 1718. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27850` → after: `L27987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L27987) · [Before (L27850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27850)

```diff
-                 if ((0, Rh.c)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
+                 if ((0, cm.e)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
```

#### 1719. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27856` → after: `L27993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L27993) · [Before (L27856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27856)

```diff
-                   throw console.error("Failed to get current user context:", hh.message), eh.e.reloadIfScheduled(), this.updateCurrentUserContext(null), hh
+                   throw console.error("Failed to get current user context:", mm.message), im.h.reloadIfScheduled(), this.updateCurrentUserContext(null), mm
```

#### 1720. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27884` → after: `L28021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28021) · [Before (L27884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27884)

```diff
-               return null !== (hh = this.peekCurrentUserContext()) && void 0 !== hh ? hh : Bh
+               return null !== (mm = this.peekCurrentUserContext()) && void 0 !== mm ? mm : Qm
```

#### 1721. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27891` → after: `L28028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28028) · [Before (L27891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27891)

```diff
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (hh = this.userContexts.get(this.currentUserContextType)) && void 0 !== hh ? hh : null
+               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (mm = this.userContexts.get(this.currentUserContextType)) && void 0 !== mm ? mm : null
```

#### 1722. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27906` → after: `L28043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28043) · [Before (L27906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27906)

```diff
-               return null !== (Bh = this.tryGetUserContext(hh)) && void 0 !== Bh ? Bh : await this.createUserContext(hh, bh, xh)
+               return null !== (Qm = this.tryGetUserContext(mm)) && void 0 !== Qm ? Qm : await this.createUserContext(mm, xm, am)
```

#### 1723. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27910` → after: `L28047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28047) · [Before (L27910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27910)

```diff
-               return bh && !((0, Rh.c)(hh) ? bh.isPastHardExpiry() : bh.hasExpired()) ? bh : null
+               return xm && !((0, cm.e)(mm) ? xm.isPastHardExpiry() : xm.hasExpired()) ? xm : null
```

#### 1724. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27916-L27917` → after: `L28053-L28054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28053-L28054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28053-L28054) · [Before (L27916-L27917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27916-L27917)

```diff
-               if (bh === KB.LINK && hh === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${hh}`);
-               if ((0, Rh.c)(hh)) throw new Error(`${hh} logs in only through GameAccountLogin`);
+               if (xm === tQ.LINK && mm === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${mm}`);
+               if ((0, cm.e)(mm)) throw new Error(`${mm} logs in only through GameAccountLogin`);
```

#### 1725. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27921` → after: `L28058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28058) · [Before (L27921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27921)

```diff
-                     return this.getOrCreateUserContext(Zh.c.ANONYMOUS, bh);
+                     return this.getOrCreateUserContext(Ym.b.ANONYMOUS, xm);
```

#### 1726. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27928` → after: `L28065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28065) · [Before (L27928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27928)

```diff
-                   case Zh.c.ANONYMOUS:
+                   case Ym.b.ANONYMOUS:
```

#### 1727. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27933-L27935` → after: `L28070-L28072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28070-L28072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28070-L28072) · [Before (L27933-L27935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27933-L27935)

```diff
-                   case Zh.c.GOOGLE:
-                   case Zh.c.APPLE:
-                   case Zh.c.MICROSOFT: {
+                   case Ym.b.GOOGLE:
+                   case Ym.b.APPLE:
+                   case Ym.b.MICROSOFT: {
```

#### 1728. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27956` → after: `L28093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28093) · [Before (L27956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27956)

```diff
-                           return xh ? "auth/popup-closed-by-user" === Bh.code || "auth/cancelled-popup-request" === Bh.code ? (Oh = !1, Vh = Bh.code, vh = "sign_in_closed") : (Vh = (0, Fb.l)(Bh.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === Bh.code ? vh … [truncated]
+                           return am ? "auth/popup-closed-by-user" === Qm.code || "auth/cancelled-popup-request" === Qm.code ? (nm = !1, Xm = Qm.code, gm = "sign_in_closed") : (Xm = (0, Ix.k)(Qm.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === Qm.code ? gm … [truncated]
```

#### 1729. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27971` → after: `L28108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28108) · [Before (L27971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27971)

```diff
-                     return await xx(hh, new TB.c(vh), Oh, bh)
+                     return await Oa(mm, new bQ.d(gm), nm, xm)
```

#### 1730. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27973` → after: `L28110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28110) · [Before (L27973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27973)

```diff
-                   case Zh.c.DISCORD: {
+                   case Ym.b.DISCORD: {
```

#### 1731. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27976` → after: `L28113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28113) · [Before (L27976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27976)

```diff
-                       const xh = (0, Mb.g)(hh, Bh).then((async Bh => {
+                       const am = (0, Hx.e)(mm, Qm).then((async Qm => {
```

#### 1732. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27992` → after: `L28129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28129) · [Before (L27992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L27992)

```diff
-                           if ((0, Ab.e)(hh)) throw new EB(Zh.c.DISCORD, Zh.d, {
+                           if ((0, Rx.c)(mm)) throw new ma(Ym.b.DISCORD, Ym.f, {
```

#### 1733. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28009-L28010` → after: `L28146-L28147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28146-L28147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28146-L28147) · [Before (L28009-L28010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28009-L28010)

```diff
-                           bh = (0, Ab.e)(Oh);
-                         throw new EB(Zh.c.DISCORD, bh ? Zh.d : null !== (kh = null === Oh || void 0 === Oh ? void 0 : Oh.error) && void 0 !== kh ? kh : null === Oh || void 0 === Oh ? void 0 : Oh.message, {
+                           xm = (0, Rx.c)(nm);
+                         throw new ma(Ym.b.DISCORD, xm ? Ym.f : null !== (Om = null === nm || void 0 === nm ? void 0 : nm.error) && void 0 !== Om ? Om : null === nm || void 0 === nm ? void 0 : nm.message, {
```

#### 1734. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28023` → after: `L28160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28160) · [Before (L28023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28023)

```diff
-                   case Zh.c.CRAZY_GAMES: {
+                   case Ym.b.CRAZY_GAMES: {
```

#### 1735. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28027` → after: `L28164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28164) · [Before (L28027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28027)

```diff
-                     if (null === Bh) throw (0, ub.n)(null !== (Oh = sh.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== Oh ? Oh : "unknown", !hh);
+                     if (null === Qm) throw (0, xQ.q)(null !== (nm = Im.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== nm ? nm : "unknown", !mm);
```

#### 1736. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28031-L28032` → after: `L28168-L28169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28168-L28169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28168-L28169) · [Before (L28031-L28032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28031-L28032)

```diff
-                       if (!hh) throw new EB(Zh.c.CRAZY_GAMES, "No CrazyGames token");
-                       return await Rx(Zh.c.CRAZY_GAMES, "/index/crazy-games/context", {
+                       if (!mm) throw new ma(Ym.b.CRAZY_GAMES, "No CrazyGames token");
+                       return await Ka(Ym.b.CRAZY_GAMES, "/index/crazy-games/context", {
```

#### 1737. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28035` → after: `L28172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28172) · [Before (L28035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28035)

```diff
-                     }(Vh, vh), nh = Rh.includes(Zh.c.ANONYMOUS), oh = vh.availableUserContextTypes.includes(Zh.c.CRAZY_GAMES), Wh = !nh && oh, Th = xh ? null === (0, Uh.g)() : await Uh.l;
+                     }(Xm, gm), Km = cm.includes(Ym.b.ANONYMOUS), ym = gm.availableUserContextTypes.includes(Ym.b.CRAZY_GAMES), em = !Km && ym, Fm = am ? null === (0, Cm.e)() : await Cm.i;
```

#### 1738. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28037` → after: `L28174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28174) · [Before (L28037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28037)

```diff
-                     if (Th ? (console.log("CrazyGames user type: first time"), Hh = !0) : nh || oh ? (console.log("CrazyGames user type: automatic tie required"), Hh = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), Hh = await Bh.doesUserWant … [truncated]
+                     if (Fm ? (console.log("CrazyGames user type: first time"), bm = !0) : Km || ym ? (console.log("CrazyGames user type: automatic tie required"), bm = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), bm = await Qm.doesUserWant … [truncated]
```

#### 1739. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28042-L28043` → after: `L28179-L28180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28179-L28180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28179-L28180) · [Before (L28042-L28043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28042-L28043)

```diff
-                         if (!hh) throw new EB(Zh.c.CRAZY_GAMES, "No CrazyGames token");
-                         return await nx(Zh.c.CRAZY_GAMES, "/index/crazy-games/login", {
+                         if (!mm) throw new ma(Ym.b.CRAZY_GAMES, "No CrazyGames token");
+                         return await ya(Ym.b.CRAZY_GAMES, "/index/crazy-games/login", {
```

#### 1740. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28056` → after: `L28193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28193) · [Before (L28056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28056)

```diff
-                     })), fh
+                     })), Dm
```

#### 1741. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28058` → after: `L28195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28195) · [Before (L28058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28058)

```diff
-                   case Zh.c.MSN: {
+                   case Ym.b.MSN: {
```

#### 1742. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28062-L28063` → after: `L28199-L28200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28199-L28200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28199-L28200) · [Before (L28062-L28063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28062-L28063)

```diff
-                     }, Oh = (await Rx(Zh.c.MSN, "/index/msn/context", Vh, xh)).includes(Zh.c.ANONYMOUS);
-                     return await nx(Zh.c.MSN, "/index/msn/login", {
+                     }, nm = (await Ka(Ym.b.MSN, "/index/msn/context", Xm, am)).includes(Ym.b.ANONYMOUS);
+                     return await ya(Ym.b.MSN, "/index/msn/login", {
```

#### 1743. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28065` → after: `L28202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28202) · [Before (L28065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28065)

```diff
-                       preferMsnName: await Uh.l && !Oh,
+                       preferMsnName: await Cm.i && !nm,
```

#### 1744. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28070` → after: `L28207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28207) · [Before (L28070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28070)

```diff
-                     throw new Error(`Unknown user context type: ${hh}`)
+                     throw new Error(`Unknown user context type: ${mm}`)
```

#### 1745. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28072-L28073` → after: `L28209-L28210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28209-L28210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28209-L28210) · [Before (L28072-L28073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28072-L28073)

```diff
-               })().then((bh => (this.userContexts.set(hh, bh), dh.e.setItem("recentlyPlayedGames", bh.getRecentlyPlayedGames()), this.onFirstUserContext(bh), bh))).catch((bh => {
-                 throw this.userContexts.delete(hh), new Error(`Failed to create ${hh} user context: ${bh.message}`, {
+               })().then((xm => (this.userContexts.set(mm, xm), dm.f.setItem("recentlyPlayedGames", xm.getRecentlyPlayedGames()), this.onFirstUserContext(xm), xm))).catch((xm => {
+                 throw this.userContexts.delete(mm), new Error(`Failed to create ${mm} user context: ${xm.message}`, {
```

#### 1746. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28081` → after: `L28218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28218) · [Before (L28081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28081)

```diff
-             return sB ??= new oB((hh => qB.runLoginJob(hh)), ob.appBridge, rb.b, (0, hB.d)(hB.p)), sB
+             return EQ ??= new eQ((mm => BQ.runLoginJob(mm)), ex.appBridge, Lx.d, (0, QQ.b)(QQ.n)), EQ
```

#### 1747. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28086-L28087` → after: `L28223-L28224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28223-L28224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28223-L28224) · [Before (L28086-L28087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28086-L28087)

```diff
-             const hh = Kh.i.subscribe("userContextUpdated", (bh => {
-               null !== bh.type && (Kh.i.unsubscribe(hh), console.log(`Boot login: ${bh.type}, set ${Math.round(performance.now())} ms after page start`))
+             const mm = Pm.k.subscribe("userContextUpdated", (xm => {
+               null !== xm.type && (Pm.k.unsubscribe(mm), console.log(`Boot login: ${xm.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1748. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28091` → after: `L28228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28228) · [Before (L28091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28091)

```diff
-             if (window.location.pathname.startsWith(Sb.d)) return;
+             if (window.location.pathname.startsWith(hx.b)) return;
```

#### 1749. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28093-L28094` → after: `L28230-L28231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28230-L28231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28230-L28231) · [Before (L28093-L28094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28093-L28094)

```diff
-               if (null !== hb || hh || (0, rh.isMobileApp)() || (0, yh.isDiscordClient)() || !(0, ah.k)()) return;
-               const bh = (0, Uh.i)((0, Uh.n)());
+               if (null !== Qx || mm || (0, Lm.isMobileApp)() || (0, jm.isDiscordClient)() || !(0, hm.h)()) return;
+               const xm = (0, Cm.f)((0, Cm.j)());
```

#### 1750. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28100` → after: `L28237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28237) · [Before (L28100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28100)

```diff
-                   token: Nh.m.whenTurnstileLoaded().then((() => (0, ah.r)() ? Nh.m.getTurnstileToken(bh, "boot", Bh.signal, gh.d) : Nh.m.getTurnstileToken(bh, "boot", Bh.signal))).then((hh => (xh.issuedAt = Date.now(), hh))),
+                   token: Um.m.whenTurnstileLoaded().then((() => (0, hm.q)() ? Um.m.getTurnstileToken(xm, "boot", Qm.signal, Nm.b) : Um.m.getTurnstileToken(xm, "boot", Qm.signal))).then((mm => (am.issuedAt = Date.now(), mm))),
```

#### 1751. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28105-L28106` → after: `L28242-L28243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28242-L28243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28242-L28243) · [Before (L28105-L28106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28105-L28106)

```diff
-                 xh.timedOut = (0, Nh.g)(hh)
-               })), (0, uh.g)("a"), hb = xh
+                 am.timedOut = (0, Um.e)(mm)
+               })), (0, xx.i)("a"), Qx = am
```

#### 1752. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28115-L28117` → after: `L28252-L28254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28252-L28254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28252-L28254) · [Before (L28115-L28117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28115-L28117)

```diff
-             null !== (null !== (hh = await (null === vh || void 0 === vh ? void 0 : vh.getCurrentUser(Zh.c.GOOGLE))) && void 0 !== hh ? hh : null) && kh.push(Zh.c.GOOGLE);
-             null !== (null !== (bh = await (null === vh || void 0 === vh ? void 0 : vh.getCurrentUser(Zh.c.APPLE))) && void 0 !== bh ? bh : null) && kh.push(Zh.c.APPLE);
-             null !== (null !== (Bh = await (null === vh || void 0 === vh ? void 0 : vh.getCurrentUser(Zh.c.MICROSOFT))) && void 0 !== Bh ? Bh : null) && kh.push(Zh.c.MICROSOFT);
+             null !== (null !== (mm = await (null === gm || void 0 === gm ? void 0 : gm.getCurrentUser(Ym.b.GOOGLE))) && void 0 !== mm ? mm : null) && Om.push(Ym.b.GOOGLE);
+             null !== (null !== (xm = await (null === gm || void 0 === gm ? void 0 : gm.getCurrentUser(Ym.b.APPLE))) && void 0 !== xm ? xm : null) && Om.push(Ym.b.APPLE);
+             null !== (null !== (Qm = await (null === gm || void 0 === gm ? void 0 : gm.getCurrentUser(Ym.b.MICROSOFT))) && void 0 !== Qm ? Qm : null) && Om.push(Ym.b.MICROSOFT);
```

#### 1753. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28122` → after: `L28259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28259) · [Before (L28122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28122)

```diff
-               Oh = (0, ub.n)(null !== (nh = sh.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== nh ? nh : "unknown", !1)
+               nm = (0, xQ.q)(null !== (Km = Im.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== Km ? Km : "unknown", !1)
```

#### 1754. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28124` → after: `L28261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28261) · [Before (L28124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28124)

```diff
-             null !== (null !== (xh = await (null === Rh || void 0 === Rh ? void 0 : Rh.getCurrentUser().catch((hh => (console.error("Failed to get the current CrazyGames user:", hh), Oh = (0, ub.l)("user", hh), null))))) && void 0 !== xh ? xh : null) && kh.push(Zh.c.CRAZY_GAMES);
+             null !== (null !== (am = await (null === cm || void 0 === cm ? void 0 : cm.getCurrentUser().catch((mm => (console.error("Failed to get the current CrazyGames user:", mm), nm = (0, xQ.l)("user", mm), null))))) && void 0 !== am ? am : null) && Om.push(Ym.b.CRAZY_GAMES);
```

#### 1755. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28126` → after: `L28263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28263) · [Before (L28126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28126)

```diff
-             if (null !== oh)(0, Eb.k)(oh), kh.push(Zh.c.DISCORD), (0, Mb.l)(oh);
+             if (null !== ym)(0, mQ.k)(ym), Om.push(Ym.b.DISCORD), (0, Hx.j)(ym);
```

#### 1756. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28128` → after: `L28265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28265) · [Before (L28128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28128)

```diff
-               (await sh.bloxdSdkManager.discord()).hasCurrentUser() && kh.push(Zh.c.DISCORD)
+               (await Im.bloxdSdkManager.discord()).hasCurrentUser() && Om.push(Ym.b.DISCORD)
```

#### 1757. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28131` → after: `L28268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28268) · [Before (L28131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28131)

```diff
-             null !== (null !== (Vh = await (null === Wh || void 0 === Wh ? void 0 : Wh.getSignedInUser())) && void 0 !== Vh ? Vh : null) && kh.push(Zh.c.MSN);
+             null !== (null !== (Xm = await (null === em || void 0 === em ? void 0 : em.getSignedInUser())) && void 0 !== Xm ? Xm : null) && Om.push(Ym.b.MSN);
```

#### 1758. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28134` → after: `L28271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28271) · [Before (L28134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28134)

```diff
-               return await qB.setCurrentUserContext(Hh, !0, KB.LOGIN), void qB.getCurrentUserContext().then((hh => zB().silentLink.attempt(hh))).catch((hh => {
+               return await BQ.setCurrentUserContext(bm, !0, tQ.LOGIN), void BQ.getCurrentUserContext().then((mm => ((0, Lm.isMobileApp)() && mm.isLoggedIn() && (0, nQ.e)() && (0, qm.e)(mm.whamm), pQ().silentLink.attempt(mm)))).catch((mm => {
```

#### 1759. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28138` → after: `L28275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28275) · [Before (L28138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28138)

```diff
-               console.error(`Failed to set initial user context to ${Hh}:`, Th), Hh === Zh.c.CRAZY_GAMES && (Oh = Th)
+               console.error(`Failed to set initial user context to ${bm}:`, Fm), bm === Ym.b.CRAZY_GAMES && (nm = Fm)
```

#### 1760. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28141` → after: `L28278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28278) · [Before (L28141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28141)

```diff
-             null !== Oh && (Th = Oh, "sign_in_closed" !== (0, ub.B)(Th) && (0, HB.reportAnalyticsClick)({
+             null !== nm && (Fm = nm, "sign_in_closed" !== (0, xQ.E)(Fm) && (0, VQ.reportAnalyticsClick)({
```

#### 1761. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28143` → after: `L28280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28280) · [Before (L28143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28143)

```diff
-               value: (0, ub.x)(`${Zh.c.CRAZY_GAMES}:launch`, Th)
+               value: (0, xQ.D)(`${Ym.b.CRAZY_GAMES}:launch`, Fm)
```

#### 1762. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28149` → after: `L28286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28286) · [Before (L28149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28149)

```diff
-           const jB = Kh.i.WK("bloxdRequiresUpdate", (() => {
+           const iQ = Pm.k.yV("bloxdRequiresUpdate", (() => {
```

#### 1763. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28157` → after: `L28294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28294) · [Before (L28157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28157)

```diff
-               Kh.i.WK("updateBloxd", (() => {
+               Pm.k.yV("updateBloxd", (() => {
```

#### 1764. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28165` → after: `L28302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28302) · [Before (L28165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28165)

```diff
-               [Oh.tb]: yh.subsiteUsed
+               [nm.qb]: jm.subsiteUsed
```

#### 1765. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28174` → after: `L28311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28311) · [Before (L28174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28174)

```diff
-             const kh = await (0, Uh.v)(),
+             const Om = await (0, Cm.q)(),
```

#### 1766. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28178` → after: `L28315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28315) · [Before (L28178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28178)

```diff
-                 return (0, dh.n)(bh) ? bh : Oh[hh.replaceAll("_", "").replace("Secure-", "")]
+                 return (0, dm.m)(xm) ? xm : nm[mm.replaceAll("_", "").replace("Secure-", "")]
```

#### 1767. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28189` → after: `L28326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28326) · [Before (L28189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28189)

```diff
-             nh["3PSIDMCSP"] === Oh["3PSIDMCSP"] && (nh["3PSIDMCSP"] = (0, xh.e)((0, qh.c)(vh.c))), (0, Uh.B)(nh["3PSIDMC"], {
+             Km["3PSIDMCSP"] === nm["3PSIDMCSP"] && (Km["3PSIDMCSP"] = (0, am.c)((0, Em.e)(gm.c))), (0, Cm.x)(Km["3PSIDMC"], {
```

#### 1768. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28191-L28192` → after: `L28328-L28329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28328-L28329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28328-L28329) · [Before (L28191-L28192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28191-L28192)

```diff
-             }), bh || sb.c.markHomepageLoadEnd(), DB && (await GB, DB = !1), Kh.i.unsubscribe(jB);
-             const Wh = await vb((() => Mh.post(nh["3PSIDMC"], ((hh, Bh) => (nh["3PSIDMC"] = hh, fx(`${ch.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === yB ? {} : {
+             }), xm || Ex.c.markHomepageLoadEnd(), MQ && (await jQ, MQ = !1), Pm.k.unsubscribe(iQ);
+             const em = await vx((() => Hm.post(Km["3PSIDMC"], ((mm, Qm) => (Km["3PSIDMC"] = mm, ua(`${pm.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === qQ ? {} : {
```

#### 1769. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28196` → after: `L28333-L28334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28333-L28334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28333-L28334) · [Before (L28196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28196)

```diff
-                 onFailedAttempt: Bh
+                 onFailedAttempt: Qm,
+                 retryDroppedConnection: !0
```

#### 1770. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28198` → after: `L28336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28336) · [Before (L28198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28198)

```diff
-                 nh["3PSIDMC"] = (0, Uh.D)()
+                 Km["3PSIDMC"] = (0, Cm.A)()
```

#### 1771. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28223` → after: `L28361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28361) · [Before (L28223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28223)

```diff
-             return nh["3PSIDMCPP"] = Xh, (0, Eh.e)(!0 === ah), new dB(Zh.c.ANONYMOUS, null, Th, Hh, th, nh, null, fh, hh, mh, null !== lh && void 0 !== lh ? lh : [], null !== Ch && void 0 !== Ch ? Ch : null, null !== Lh && void 0 !== Lh ? Lh : null, null !== ph && void 0 !== ph ? … [truncated]
+             return Km["3PSIDMCPP"] = um, (0, mx.h)(!0 === hm), new sQ(Ym.b.ANONYMOUS, null, Fm, bm, Vm, Km, null, Dm, mm, tm, null !== Am && void 0 !== Am ? Am : [], null !== Zm && void 0 !== Zm ? Zm : null, null !== Tm && void 0 !== Tm ? Tm : null, null !== rm && void 0 !== rm ? … [truncated]
```

#### 1772. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28240` → after: `L28378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28378) · [Before (L28240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28240)

```diff
-               super(`Failed to log in with ${hh}: ${bh}`, null !== (Bh = xh.failure) && void 0 !== Bh ? Bh : "failed", bh, xh.providerCode), this.told = Vh
+               super(`Failed to log in with ${mm}: ${xm}`, null !== (Qm = am.failure) && void 0 !== Qm ? Qm : "failed", xm, am.providerCode), this.told = Xm
```

#### 1773. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28246-L28247` → after: `L28384-L28385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28384-L28385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28384-L28385) · [Before (L28246-L28247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28246-L28247)

```diff
-             if (xh === KB.LINK && Bh.type === Zh.c.ANONYMOUS && "linkedElsewhere" === (null === (Vh = (0, Ub.q)(bh)) || void 0 === Vh ? void 0 : Vh.errorCode)) throw new EB(hh, "its login is on another account", {
-               forceSignOut: !(0, Rh.c)(hh),
+             if (am === tQ.LINK && Qm.type === Ym.b.ANONYMOUS && "linkedElsewhere" === (null === (Xm = (0, Cx.y)(xm)) || void 0 === Xm ? void 0 : Xm.errorCode)) throw new ma(mm, "its login is on another account", {
+               forceSignOut: !(0, cm.e)(mm),
```

#### 1774. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28258` → after: `L28396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28396) · [Before (L28258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28258)

```diff
-             const xh = Zh.f[hh];
+             const am = Ym.j[mm];
```

#### 1775. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28275` → after: `L28413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28413) · [Before (L28275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28275)

```diff
-             const kh = (0, Rh.c)(hh);
+             const Om = (0, cm.e)(mm);
```

#### 1776. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28277` → after: `L28415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28415) · [Before (L28277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28277)

```diff
-             const vh = await vb((() => fx(`${ch.clientSideServerUrls.indexUrl}${FB[hh]}`, (async () => ({
+             const gm = await vx((() => ua(`${pm.clientSideServerUrls.indexUrl}${IQ[mm]}`, (async () => ({
```

#### 1777. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28279` → after: `L28417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28417) · [Before (L28279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28279)

```diff
-                 throw Oh = new(ph().AbortError)(hh instanceof Error ? hh : String(hh)), Oh
+                 throw nm = new(rm().AbortError)(mm instanceof Error ? mm : String(mm)), nm
```

#### 1778. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28286` → after: `L28424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28424) · [Before (L28286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28286)

```diff
-                 if (hh === Zh.c.GAME_CENTER && (0, Ub.k)(bh)) throw bh
+                 if (mm === Ym.b.GAME_CENTER && (0, Cx.t)(xm)) throw xm
```

#### 1779. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28289` → after: `L28427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28427) · [Before (L28289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28289)

```diff
-               if (hh !== Zh.c.GAME_CENTER) throw gB[hh](), new ub.d(hh)
+               if (mm !== Ym.b.GAME_CENTER) throw wQ[mm](), new xQ.e(mm)
```

#### 1780. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28293-L28294` → after: `L28431-L28432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28431-L28432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28431-L28432) · [Before (L28293-L28294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28293-L28294)

```diff
-               return console.error(`Bad response from the server when trying to login with ${hh} Firebase:`, bh), {
-                 error: (0, Ub.o)(bh, (0, ub.K)(`on ${hh} login`))
+               return console.error(`Bad response from the server when trying to login with ${mm} Firebase:`, xm), {
+                 error: (0, Cx.x)(xm, (0, xQ.cb)(`on ${mm} login`))
```

#### 1781. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28297` → after: `L28435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28435) · [Before (L28297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28297)

```diff
-             if (vh.error && kh) throw new Ub.h(`The index server refused the ${hh} credential: ${vh.error}`);
+             if (gm.error && Om) throw new Cx.i(`The index server refused the ${mm} credential: ${gm.error}`);
```

#### 1782. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28328` → after: `L28466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28466) · [Before (L28328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28328)

```diff
-             console.log(`Successfully logged in with ${hh}:`, bh.accountId);
+             console.log(`Successfully logged in with ${mm}:`, xm.accountId);
```

#### 1783. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28331-L28332` → after: `L28469-L28470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28469-L28470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28469-L28470) · [Before (L28331-L28332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28331-L28332)

```diff
-               authProvider: Zh.f[hh]
-             }, kh, Oh, Wh, Lh, nh, vh, !0, Th, null !== th && void 0 !== th ? th : [], null !== fh && void 0 !== fh ? fh : null, null !== lh && void 0 !== lh ? lh : null, null !== Ch && void 0 !== Ch ? Ch : [], null !== ih && void 0 !== ih ? ih : 0, null !== Yh && void 0 !== Yh ? … [truncated]
+               authProvider: Ym.j[mm]
+             }, Om, nm, em, Tm, Km, gm, !0, Fm, null !== Vm && void 0 !== Vm ? Vm : [], null !== Dm && void 0 !== Dm ? Dm : null, null !== Am && void 0 !== Am ? Am : null, null !== Zm && void 0 !== Zm ? Zm : [], null !== km && void 0 !== km ? km : 0, null !== om && void 0 !== om ? … [truncated]
```

#### 1784. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28335` → after: `L28473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28473) · [Before (L28335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28335)

```diff
-             if (!hh) throw new EB(Zh.c.DISCORD, "No Discord token");
+             if (!mm) throw new ma(Ym.b.DISCORD, "No Discord token");
```

#### 1785. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28361` → after: `L28499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28499) · [Before (L28361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28361)

```diff
-             } = await vb((() => fx(`${ch.clientSideServerUrls.indexUrl}/index/discord/login`, {
+             } = await vx((() => ua(`${pm.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1786. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28370-L28371` → after: `L28508-L28509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28508-L28509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28508-L28509) · [Before (L28370-L28371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28370-L28371)

```diff
-               uB(Zh.c.DISCORD, hh, bh, xh), console.error("Bad response from the server when trying to login with Discord:", hh), vh = hh instanceof Oh.d && 401 === hh.httpCode;
-               const Vh = null === (Bh = (0, Ub.q)(hh)) || void 0 === Bh ? void 0 : Bh.errorCode;
+               xa(Ym.b.DISCORD, mm, xm, am), console.error("Bad response from the server when trying to login with Discord:", mm), gm = mm instanceof nm.d && 401 === mm.httpCode;
+               const Xm = null === (Qm = (0, Cx.y)(mm)) || void 0 === Qm ? void 0 : Qm.errorCode;
```

#### 1787. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28375` → after: `L28513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28513) · [Before (L28375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28375)

```diff
-                 error: (0, Ub.o)(hh, (0, yh.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
+                 error: (0, Cx.x)(mm, (0, jm.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
```

#### 1788. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28378` → after: `L28516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28516) · [Before (L28378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28378)

```diff
-             if (Kh) throw new EB(Zh.c.DISCORD, Kh, {
+             if (Pm) throw new ma(Ym.b.DISCORD, Pm, {
```

#### 1789. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28383-L28385` → after: `L28521-L28523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28521-L28523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28521-L28523) · [Before (L28383-L28385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28383-L28385)

```diff
-             return (0, yh.isDiscordClient)() && (await (0, Mb.k)(hh, th), Wb.d.holdWebGpuForAccountLoss(Jh)), console.log("Successfully logged in with Discord!"), kh["3PSIDMCPP"] = fh, (0, WB.c)(Xh, !0 === Yh), new dB(Zh.c.DISCORD, {
-               authProvider: Zh.f.DISCORD
-             }, nh, Wh, Th, kh, Xh, Hh, !(0, yh.isDiscordClient)(), mh, null !== lh && void 0 !== lh ? lh : [], null !== Ch && void 0 !== Ch ? Ch : null, null !== ph && void 0 !== ph ? ph : null, null !== dh && void 0 !== dh ? dh : [], null !== Ih && void 0 !== Ih ? Ih : 0, null ! … [truncated]
+             return (0, jm.isDiscordClient)() && (await (0, Hx.g)(mm, Vm), Fx.e.holdWebGpuForAccountLoss(Gm)), console.log("Successfully logged in with Discord!"), Om["3PSIDMCPP"] = Dm, (0, FQ.c)(um, !0 === om), new sQ(Ym.b.DISCORD, {
+               authProvider: Ym.j.DISCORD
+             }, Km, em, Fm, Om, um, bm, !(0, jm.isDiscordClient)(), tm, null !== Am && void 0 !== Am ? Am : [], null !== Zm && void 0 !== Zm ? Zm : null, null !== rm && void 0 !== rm ? rm : null, null !== dm && void 0 !== dm ? dm : [], null !== sm && void 0 !== sm ? sm : 0, null ! … [truncated]
```

#### 1790. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28397-L28399` → after: `L28535-L28537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28535-L28537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28535-L28537) · [Before (L28397-L28399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28397-L28399)

```diff
-                   if ((0, ub.t)(bh)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
-                   const hh = (0, ub.J)(bh);
-                   throw new EB(Zh.c.CRAZY_GAMES, null !== hh ? bh.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
+                   if ((0, xQ.v)(xm)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
+                   const mm = (0, xQ.W)(xm);
+                   throw new ma(Ym.b.CRAZY_GAMES, null !== mm ? xm.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
```

#### 1791. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28402` → after: `L28540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28540) · [Before (L28402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28402)

```diff
-                     failure: null !== hh && void 0 !== hh ? hh : "failed",
+                     failure: null !== mm && void 0 !== mm ? mm : "failed",
```

#### 1792. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28409` → after: `L28547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28547) · [Before (L28409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28409)

```diff
-                 return Bh || (console.warn("Asking for the CrazyGames token once more"), await (0, Dh.P)(kx), await (0, ab.k)(hh.getCurrentUserToken(), Ox, "No answer to the second request for the CrazyGames token").catch((hh => (console.warn("CrazyGames gave no token again:", hh … [truncated]
+                 return Qm || (console.warn("Asking for the CrazyGames token once more"), await (0, lm.J)(ga), await (0, Ux.m)(mm.getCurrentUserToken(), Ya, "No answer to the second request for the CrazyGames token").catch((mm => (console.warn("CrazyGames gave no token again:", mm … [truncated]
```

#### 1793. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28413` → after: `L28551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28551) · [Before (L28413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28413)

```diff
-             if (!Vh) throw new EB(Zh.c.CRAZY_GAMES, "No CrazyGames token", {
+             if (!Xm) throw new ma(Ym.b.CRAZY_GAMES, "No CrazyGames token", {
```

#### 1794. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28415` → after: `L28553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28553) · [Before (L28415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28415)

```diff
-                 code: ub.i
+                 code: xQ.j
```

#### 1795. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28422` → after: `L28560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28560) · [Before (L28422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28422)

```diff
-             if (null === bh) throw Error("MSN Play SDK is not available.");
+             if (null === xm) throw new xQ.h("MSN Play SDK is not available.", "failed", void 0, xQ.$);
```

#### 1796. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28425` → after: `L28563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28563) · [Before (L28425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28425)

```diff
-             if (!hh) throw new EB(Zh.c.MSN, "Not signed in to MSN Play");
+             if (!mm) throw new ma(Ym.b.MSN, "Not signed in to MSN Play");
```

#### 1797. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28430-L28431` → after: `L28568-L28569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28568-L28569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28568-L28569) · [Before (L28430-L28431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28430-L28431)

```diff
-               const hh = "SERVICE_REQUEST_FAILED" === (null === Vh || void 0 === Vh ? void 0 : Vh.code);
-               throw new EB(Zh.c.MSN, hh ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (xh = null === Vh || void 0 === Vh ? void 0 : Vh.message) && void 0 !== xh ? xh : Vh), {
+               const mm = (null === Xm || void 0 === Xm ? void 0 : Xm.code) === xQ.O;
+               throw new ma(Ym.b.MSN, mm ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (am = null === Xm || void 0 === Xm ? void 0 : Xm.message) && void 0 !== am ? am : Xm), {
```

#### 1798. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28433` → after: `L28571-L28572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28571-L28572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28571-L28572) · [Before (L28433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28433)

```diff
-                 failure: void 0 === (null === Vh || void 0 === Vh ? void 0 : Vh.code) ? "sign_in_closed" : "failed"
+                 failure: (0, xQ.R)(Xm),
+                 providerCode: (0, xQ.N)(Xm)
```

#### 1799. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28438` → after: `L28577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28577) · [Before (L28438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28438)

```diff
-             const Vh = Zh.f[hh],
+             const Xm = Ym.j[mm],
```

#### 1800. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28443` → after: `L28582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28582) · [Before (L28443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28443)

```diff
-               } = await fx(`${ch.clientSideServerUrls.indexUrl}${bh}`, Bh, {
+               } = await ua(`${pm.clientSideServerUrls.indexUrl}${xm}`, Qm, {
```

#### 1801. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28445-L28446` → after: `L28584-L28585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28584-L28585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28584-L28585) · [Before (L28445-L28446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28445-L28446)

```diff
-               }, kh).catch((hh => (console.error(`Bad response from the server when trying to get ${Vh} context:`, hh), {
-                 error: (0, ub.K)(`when logging in with ${Vh}`)
+               }, Om).catch((mm => (console.error(`Bad response from the server when trying to get ${Xm} context:`, mm), {
+                 error: (0, xQ.cb)(`when logging in with ${Xm}`)
```

#### 1802. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28455` → after: `L28594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28594) · [Before (L28455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28455)

```diff
-             const kh = Zh.f[hh],
+             const Om = Ym.j[mm],
```

#### 1803. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28478` → after: `L28617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28617) · [Before (L28478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28478)

```diff
-               } = await vb((() => fx(`${ch.clientSideServerUrls.indexUrl}${bh}`, Bh, {
+               } = await vx((() => ua(`${pm.clientSideServerUrls.indexUrl}${xm}`, Qm, {
```

#### 1804. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28480-L28481` → after: `L28619-L28620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28619-L28620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28619-L28620) · [Before (L28480-L28481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28480-L28481)

```diff
-               }, Oh, PB()))).catch((bh => (uB(hh, bh, xh, Vh), console.error(`Bad response from the server when trying to login with ${kh}:`, bh), {
-                 error: (0, Ub.o)(bh, (0, ub.K)(`when logging in with ${kh}`))
+               }, nm, zQ()))).catch((xm => (xa(mm, xm, am, Xm), console.error(`Bad response from the server when trying to login with ${Om}:`, xm), {
+                 error: (0, Cx.x)(xm, (0, xQ.cb)(`when logging in with ${Om}`))
```

#### 1805. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28488` → after: `L28627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28627) · [Before (L28488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28488)

```diff
-             return console.log(`Successfully logged in with ${kh}!`), void 0 !== ph && Wb.d.holdWebGpuForAccountLoss(ph), Oh["3PSIDMCPP"] = Th, (0, WB.c)(Hh, !0 === lh), new dB(hh, {
+             return console.log(`Successfully logged in with ${Om}!`), void 0 !== rm && Fx.e.holdWebGpuForAccountLoss(rm), nm["3PSIDMCPP"] = Fm, (0, FQ.c)(bm, !0 === Am), new sQ(mm, {
```

#### 1806. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28490` → after: `L28629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28629) · [Before (L28490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28490)

```diff
-             }, vh, Rh, nh, Oh, Hh, Wh, !0, fh, null !== Kh && void 0 !== Kh ? Kh : [], null !== mh && void 0 !== mh ? mh : null, null !== Yh && void 0 !== Yh ? Yh : null, null !== Qh && void 0 !== Qh ? Qh : [], null !== Lh && void 0 !== Lh ? Lh : 0, null !== dh && void 0 !== dh ? … [truncated]
+             }, gm, cm, Km, nm, bm, em, !0, Dm, null !== Pm && void 0 !== Pm ? Pm : [], null !== tm && void 0 !== tm ? tm : null, null !== om && void 0 !== om ? om : null, null !== Sm && void 0 !== Sm ? Sm : [], null !== Tm && void 0 !== Tm ? Tm : 0, null !== dm && void 0 !== dm ? … [truncated]
```

#### 1807. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28494` → after: `L28633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28633) · [Before (L28494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28494)

```diff
-             return qB.setCurrentUserContext(Zh.c.ANONYMOUS, hh, KB.LOGIN).catch(Tx)
+             return BQ.setCurrentUserContext(Ym.b.ANONYMOUS, mm, tQ.LOGIN).catch(ba)
```

#### 1808. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28502` → after: `L28642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28642) · [Before (L28502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28502)

```diff
-               if (!bh || !(0, Rh.c)(xh)) try {
+               if (!xm || !(0, cm.e)(am)) try {
```

#### 1809. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28510` → after: `L28650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28650) · [Before (L28510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28510)

```diff
-             console.error("Failed to set current user context to anonymous:", hh.message), eh.e.isReloading || Kh.i.OW("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
+             console.error("Failed to set current user context to anonymous:", mm.message), im.h.isReloading || Pm.k.LK("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
```

#### 1810. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28525-L28526` → after: `L28665-L28666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28665-L28666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28665-L28666) · [Before (L28525-L28526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28525-L28526)

```diff
-               Wh = new Vb.c,
-               Th = await ph()((async () => {
+               em = new nx.d,
+               Fm = async () => {
```

#### 1811. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28539` → after: `L28679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28679) · [Before (L28539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28539)

```diff
-                 if (Vh === Hx.json) Th = async () => (0, Bb.f)(hh, await Rh(), Zh, xh);
+                 if (Xm === Va.json) Fm = async () => (0, Xx.g)(mm, await cm(), Ym, am);
```

#### 1812. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28543-L28544` → after: `L28683-L28684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28683-L28684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28683-L28684) · [Before (L28543-L28544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28543-L28544)

```diff
-                   } = await Bh.e(214).then((() => Bh(10988))), xh = bh(await Rh()).toString("base64");
-                   Th = () => (0, Bb.d)(hh, xh, Zh)
+                   } = await Qm.e(215).then((() => Qm(11170))), am = xm(await cm()).toString("base64");
+                   Fm = () => (0, Xx.e)(mm, am, Ym)
```

#### 1813. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28554-L28555` → after: `L28694-L28695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28694-L28695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28694-L28695) · [Before (L28554-L28555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28554-L28555)

```diff
-                     eh.e.schedule();
-                     const hh = (0, Gh.w)(jh.f.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     im.h.schedule();
+                     const mm = (0, Wm.u)(Mm.g.get().getCurrentLanguageCode(), "general:updatedReloading");
```

#### 1814. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28561` → after: `L28701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28701) · [Before (L28561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28561)

```diff
-                     return new Oh.d(Hh.status, Hh.status.toString(), null !== (th = hh.errorMessageForUser) && void 0 !== th ? th : null, null !== (fh = hh.errorMessageTranslationParams) && void 0 !== fh ? fh : null, hh)
+                     return new nm.d(bm.status, bm.status.toString(), null !== (Vm = mm.errorMessageForUser) && void 0 !== Vm ? Vm : null, null !== (Dm = mm.errorMessageTranslationParams) && void 0 !== Dm ? Dm : null, mm)
```

#### 1815. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28564-L28565` → after: `L28704-L28709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28704-L28709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28704-L28709) · [Before (L28564-L28565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28564-L28565)

```diff
-                 throw new Oh.d(Hh.status, `${Hh.status} ${new URL(hh,location.href).pathname}`, null, null, null, (0, Vb.f)(Hh))
-               }), Rh);
+                 throw new nm.d(bm.status, `${bm.status} ${new URL(mm,location.href).pathname}`, null, null, null, (0, nx.e)(bm))
+               }, bm = await rm()(am.retryDroppedConnection ? () => Fm().catch((mm => {
+                 throw (0, Ox.b)(mm) ? new Error(mm.message, {
+                   cause: mm
+                 }) : mm
+               })) : Fm, cm);
```

#### 1816. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28584` → after: `L28728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28728) · [Before (L28584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28584)

```diff
-         }, , , hh => {
+         }, , mm => {
```

#### 1817. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28610` → after: `L28754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28754) · [Before (L28610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28610)

```diff
-         }, , , , , , hh => {
+         }, , , , , , , , mm => {
```

#### 1818. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28623` → after: `L28767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28767) · [Before (L28623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28623)

```diff
-               Zh = Bh ? Bh + bh : bh;
+               Ym = Qm ? Qm + xm : xm;
```

#### 1819. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28628` → after: `L28772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28772) · [Before (L28628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28628)

```diff
-             0 === --hh._eventsCount ? hh._events = new xh : delete hh._events[bh]
+             0 === --mm._eventsCount ? mm._events = new am : delete mm._events[xm]
```

#### 1820. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28640` → after: `L28784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28784) · [Before (L28640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28640)

```diff
-             var bh = Bh ? Bh + hh : hh,
+             var xm = Qm ? Qm + mm : mm,
```

#### 1821. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28647` → after: `L28791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28791) · [Before (L28647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28647)

```diff
-             var bh = Bh ? Bh + hh : hh,
+             var xm = Qm ? Qm + mm : mm,
```

#### 1822. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28651` → after: `L28795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28795) · [Before (L28651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28651)

```diff
-             var vh = Bh ? Bh + hh : hh;
+             var gm = Qm ? Qm + mm : mm;
```

#### 1823. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28699` → after: `L28843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28843) · [Before (L28699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28699)

```diff
-             var kh = Bh ? Bh + hh : hh;
+             var Om = Qm ? Qm + mm : mm;
```

#### 1824. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28706` → after: `L28850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28850) · [Before (L28706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28706)

```diff
-               Rh.length ? this._events[kh] = 1 === Rh.length ? Rh[0] : Rh : Oh(this, kh)
+               cm.length ? this._events[Om] = 1 === cm.length ? cm[0] : cm : nm(this, Om)
```

#### 1825. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28709` → after: `L28853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28853) · [Before (L28709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28709)

```diff
-           }, vh.prototype.GW = function(hh) {
+           }, gm.prototype.Wy = function(mm) {
```

#### 1826. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28711` → after: `L28855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28855) · [Before (L28711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28711)

```diff
-             return hh ? (bh = Bh ? Bh + hh : hh, this._events[bh] && Oh(this, bh)) : (this._events = new xh, this._eventsCount = 0), this
+             return mm ? (xm = Qm ? Qm + mm : mm, this._events[xm] && nm(this, xm)) : (this._events = new am, this._eventsCount = 0), this
```

#### 1827. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28713-L28714` → after: `L28857-L28858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28857-L28858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28857-L28858) · [Before (L28713-L28714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28713-L28714)

```diff
-         }, , , (hh, bh, Bh) => {
-           const xh = Bh(1409),
+         }, , , , , , , , , (mm, xm, Qm) => {
+           const am = Qm(1418),
```

#### 1828. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28734` → after: `L28878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28878) · [Before (L28734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28734)

```diff
-                 if (!(Rh instanceof Error)) return void Oh(new TypeError(`Non-error was thrown: "${Rh}". You should only throw errors.`));
+                 if (!(cm instanceof Error)) return void nm(new TypeError(`Non-error was thrown: "${cm}". You should only throw errors.`));
```

#### 1829. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28754-L28756` → after: `L28898-L28900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28898-L28900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28898-L28900) · [Before (L28754-L28756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28754-L28756)

```diff
-         }, , , , , , (hh, bh, Bh) => {
-           hh.exports = Bh(1418)
-         }, , , , , , , , , (hh, bh, Bh) => {
+         }, , (mm, xm, Qm) => {
+           mm.exports = Qm(1420)
+         }, , (mm, xm, Qm) => {
```

#### 1830. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28802` → after: `L28946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28946) · [Before (L28802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28802)

```diff
-         }, , , , , , hh => {
+         }, , , , mm => {
```

#### 1831. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28852` → after: `L28996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L28996) · [Before (L28852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28852)

```diff
-         }, , , , (hh, bh, Bh) => {
+         }, , , (mm, xm, Qm) => {
```

#### 1832. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28856` → after: `L29000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29000) · [Before (L28856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28856)

```diff
-           var xh = Bh(34);
+           var am = Qm(32);
```

#### 1833. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28874` → after: `L29018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29018) · [Before (L28874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28874)

```diff
-         }, , (hh, bh, Bh) => {
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 1834. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28878-L28879` → after: `L29022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29022) · [Before (L28878-L28879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28878-L28879)

```diff
-           var xh = Bh(87),
-             Vh = Bh(1436),
+           var am = Qm(89),
```

#### 1835. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28881` → after: `L29024-L29025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29024-L29025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29024-L29025) · [Before (L28881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28881)

```diff
-             Oh = Bh(1445);
+             Om = Qm(1440),
+             nm = Qm(1448);
```

#### 1836. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28903` → after: `L29047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29047) · [Before (L28903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28903)

```diff
-                   of hh.reverse()) Bh.insertBefore(bh, null !== xh && xh.parentNode === Bh ? xh : null);
+                   of mm.reverse()) Qm.insertBefore(xm, null !== am && am.parentNode === Qm ? am : null);
```

#### 1837. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28914` → after: `L29058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29058) · [Before (L28914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28914)

```diff
-             const Bh = null !== (hh = (new Error).stack) && void 0 !== hh ? hh : "";
+             const Qm = null !== (mm = (new Error).stack) && void 0 !== mm ? mm : "";
```

#### 1838. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28990` → after: `L29134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29134) · [Before (L28990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28990)

```diff
-                   }), 0)))), fh.call(this, hh, null !== (Vh = kh) && void 0 !== Vh ? Vh : bh, Bh)
+                   }), 0)))), Dm.call(this, mm, null !== (Xm = Om) && void 0 !== Xm ? Xm : xm, Qm)
```

#### 1839. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28995` → after: `L29139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29139) · [Before (L28995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L28995)

```diff
-                   }(hh, bh)) && void 0 !== xh ? xh : bh, Bh)
+                   }(mm, xm)) && void 0 !== am ? am : xm, Qm)
```

#### 1840. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29066` → after: `L29210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29210) · [Before (L29066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29066)

```diff
-                 window.onRecaptchaLoaded = hh, (0, Vh.c)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${Wh}`, {}, !1).catch((hh => {
+                 window.onRecaptchaLoaded = mm, (0, Xm.d)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${em}`, {}, !1).catch((mm => {
```

#### 1841. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29079` → after: `L29223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29223) · [Before (L29079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29079)

```diff
-                 Vh(new Error(`Recaptcha didn't ${Bh} within ${bh} ms`))
+                 Xm(new Error(`Recaptcha didn't ${Qm} within ${xm} ms`))
```

#### 1842. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29094-L29096` → after: `L29238-L29240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29238-L29240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29238-L29240) · [Before (L29094-L29096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29094-L29096)

```diff
-                     const xh = null !== hh && hh > 0 ? hh : bh ? 16e3 : null;
-                     return null === xh ? Bh : Math.max(Bh, Math.ceil(37e7 / (.25 * xh)))
-                   }((0, kh.b)(), (0, Oh.b)(), 15e3), "load"), await Th.whenReady(1e4), await fh(window.grecaptcha.execute(Wh, {
+                     const am = null !== mm && mm > 0 ? mm : xm ? 16e3 : null;
+                     return null === am ? Qm : Math.max(Qm, Math.ceil(37e7 / (.25 * am)))
+                   }((0, Om.b)(), (0, nm.d)(), 15e3), "load"), await Fm.whenReady(1e4), await Dm(window.grecaptcha.execute(em, {
```

#### 1843. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29107` → after: `L29251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29251) · [Before (L29107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29107)

```diff
-             Kh = xh.featureFlags.useRecaptcha ? Xh : {
+             Pm = am.featureFlags.useRecaptcha ? um : {
```

#### 1844. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29112` → after: `L29256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29256) · [Before (L29112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29112)

```diff
-         }, , , , , , (hh, bh, Bh) => {
+         }, , , , (mm, xm, Qm) => {
```

#### 1845. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29114` → after: `L29258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29258) · [Before (L29114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29114)

```diff
-             c: () => kh
+             d: () => Om
```

#### 1846. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29117` → after: `L29261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29261) · [Before (L29117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29117)

```diff
-             Vh = Bh(19);
+             Xm = Qm(16);
```

#### 1847. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29126` → after: `L29270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29270) · [Before (L29126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29126)

```diff
-                   Oh(new Error(`Failed to load script ${hh}`, {
+                   nm(new Error(`Failed to load script ${mm}`, {
```

#### 1848. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29133` → after: `L29277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29277) · [Before (L29133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29133)

```diff
-               !Bh || Vh.d.get("requiredLibrariesLoaded") ? vh() : xh.i.subscribe("requiredLibrariesLoaded", (() => {
+               !Qm || Xm.e.get("requiredLibrariesLoaded") ? gm() : am.k.subscribe("requiredLibrariesLoaded", (() => {
```

#### 1849. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29141` → after: `L29285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29285) · [Before (L29141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29141)

```diff
-             c: () => kh
+             e: () => Om
```

#### 1850. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29143` → after: `L29287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29287) · [Before (L29143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29143)

```diff
-           var xh = Bh(1445);
+           var am = Qm(1448);
```

#### 1851. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29147` → after: `L29291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29291) · [Before (L29147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29147)

```diff
-               return (0, xh.k)(performance.getEntriesByType("resource"))
+               return (0, am.n)(performance.getEntriesByType("resource"))
```

#### 1852. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29154` → after: `L29298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29298) · [Before (L29154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29154)

```diff
-             return (0, xh.c)(Vh(), navigator.connection)
+             return (0, am.g)(Xm(), navigator.connection)
```

#### 1853. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29156` → after: `L29300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29300) · [Before (L29156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29156)

```diff
-         }, , , , , , , (hh, bh, Bh) => {
+         }, , , , , , , , (mm, xm, Qm) => {
```

#### 1854. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29162` → after: `L29304-L29305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29304-L29305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29304-L29305) · [Before (L29162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29162)

```diff
-             k: () => nh,
+             j: () => gm,
+             m: () => em,
```

#### 1855. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29225` → after: `L29369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29369) · [Before (L29225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29225)

```diff
-         }, , , , , , , (hh, bh, Bh) => {
+         }, , , , , , , , (mm, xm, Qm) => {
```

#### 1856. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29228-L29234` → after: `L29373-L29378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29373-L29378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29373-L29378) · [Before (L29228-L29234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29228-L29234)

```diff
-             e: () => Zh,
-             i: () => vh,
-             k: () => mh,
-             l: () => Kh,
-             m: () => th,
-             q: () => oh,
-             r: () => Xh
+             g: () => gm,
+             h: () => tm,
+             j: () => Pm,
+             l: () => Vm,
+             n: () => ym,
+             q: () => um
```

#### 1857. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29236-L29238` → after: `L29380-L29382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29380-L29382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29380-L29382) · [Before (L29236-L29238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29236-L29238)

```diff
-           var xh = Bh(1167),
-             Vh = Bh(34),
-             kh = Bh(87);
+           var am = Qm(1165),
+             Xm = Qm(32),
+             Om = Qm(89);
```

#### 1858. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29251` → after: `L29395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29395) · [Before (L29251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29251)

```diff
-             return `_${btoa(hh)}`
+             return `_${btoa(mm)}`
```

#### 1859. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29255` → after: `L29399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29399) · [Before (L29255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29255)

```diff
-             return `${Rh}${btoa(hh)}${nh(bh)}`
+             return `${cm}${btoa(mm)}${Km(xm)}`
```

#### 1860. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29260` → after: `L29404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29404) · [Before (L29260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29260)

```diff
-             const bh = nh(xh.c.ANONYMOUS);
+             const xm = Km(am.b.ANONYMOUS);
```

#### 1861. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29267` → after: `L29411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29411) · [Before (L29267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29267)

```diff
-             Vh.e.setItem(Th, (Date.now() + Hh).toString())
+             Xm.f.setItem(Fm, (Date.now() + bm).toString())
```

#### 1862. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29273` → after: `L29417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29417) · [Before (L29273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29273)

```diff
-               bh = Number(Vh.e.getItem(fh));
+               xm = Number(Xm.f.getItem(Dm));
```

#### 1863. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29278` → after: `L29422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29422) · [Before (L29278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29278)

```diff
-             Vh.e.setItem(fh, Date.now().toString())
+             Xm.f.setItem(Dm, Date.now().toString())
```

#### 1864. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29283` → after: `L29427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29427) · [Before (L29283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29283)

```diff
-             const hh = Vh.e.getItem(Th);
+             const mm = Xm.f.getItem(Fm);
```

#### 1865. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29290` → after: `L29434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29434) · [Before (L29290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29290)

```diff
-         }, , , , , , , , , (hh, bh, Bh) => {
+         }, , , , (mm, xm, Qm) => {
```

#### 1866. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29295` → after: `L29439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29439) · [Before (L29295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29295)

```diff
-             k: () => ph
+             i: () => rm
```

#### 1867. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29297-L29307` → after: `L29441-L29452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29441-L29452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29441-L29452) · [Before (L29297-L29307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29297-L29307)

```diff
-           var xh = Bh(52),
-             Vh = Bh(87),
-             kh = Bh(1467),
-             Oh = Bh(1731),
-             vh = Bh(1736),
-             Zh = Bh(1723),
-             Rh = Bh(1543),
-             nh = Bh(1569),
-             oh = Bh(1578),
-             Wh = Bh(1436),
-             Th = Bh(1600),
+           var am = Qm(54),
+             Xm = Qm(89),
+             Om = Qm(1469),
+             nm = Qm(1724),
+             gm = Qm(1567),
+             Ym = Qm(1715),
+             cm = Qm(1520),
+             Km = Qm(1577),
+             ym = Qm(1582),
+             em = Qm(1438),
+             Fm = Qm(1595),
+             bm = Qm(1685),
```

#### 1868. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29309-L29316` → after: `L29454-L29460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29454-L29460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29454-L29460) · [Before (L29309-L29316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29309-L29316)

```diff
-             th = Bh(1692),
-             fh = Bh(1694),
-             Xh = Bh(1452),
-             Kh = Bh(1701),
-             mh = Bh(1710),
-             wh = Bh(1718),
-             lh = Bh(1681),
-             Ch = Bh(1729);
+             Dm = Qm(1695),
+             um = Qm(1456),
+             Pm = Qm(1698),
+             tm = Qm(1700),
+             Jm = Qm(1711),
+             Am = Qm(1680),
+             Zm = Qm(1717);
```

#### 1869. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29333` → after: `L29477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29477) · [Before (L29333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29333)

```diff
-                 const Vh = null !== (bh = null === (Bh = hh.attribution) || void 0 === Bh || null === (xh = Bh[0]) || void 0 === xh ? void 0 : xh.containerSrc) && void 0 !== bh ? bh : "";
+                 const Xm = null !== (xm = null === (Qm = mm.attribution) || void 0 === Qm || null === (am = Qm[0]) || void 0 === am ? void 0 : am.containerSrc) && void 0 !== xm ? xm : "";
```

#### 1870. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29348` → after: `L29492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29492) · [Before (L29348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29348)

```diff
-           var Lh = Bh(1364);
+           var Tm = Qm(1375);
```

#### 1871. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29365` → after: `L29509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29509) · [Before (L29365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29365)

```diff
-           const Ih = new Oh.e;
+           const sm = new nm.b;
```

#### 1872. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29413` → after: `L29557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29557) · [Before (L29413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29413)

```diff
-             return (0, mh.p)(vh.Eb).then((xh => {
+             return (0, tm.o)(gm.Mb).then((am => {
```

#### 1873. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29422` → after: `L29566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29566) · [Before (L29422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29422)

```diff
-             }), Th.hC), () => {
+             }), Fm.zD), () => {
```

#### 1874. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29444` → after: `L29588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29588) · [Before (L29444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29444)

```diff
-                       return await (0, Wh.c)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void hh()
+                       return await (0, em.d)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void mm()
```

#### 1875. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29454` → after: `L29598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29598) · [Before (L29454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29454)

```diff
-                     console.error(hh), (0, Th.hC)(hh), Bh && xh && (0, Xh.m)(), Vh(hh)
+                     console.error(mm), (0, Fm.zD)(mm), Qm && am && (0, um.l)(), Xm(mm)
```

#### 1876. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29461` → after: `L29605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29605) · [Before (L29461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29461)

```diff
-                     console.error(bh), (0, Th.hC)(bh), (0, Hh.h)(hh), kh(bh)
+                     console.error(xm), (0, Fm.zD)(xm), (0, bm.k)(mm), Om(xm)
```

#### 1877. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29471` → after: `L29615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29615) · [Before (L29471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29471)

```diff
-                 whenTurnstileLoaded: () => bh ? Vh : (xh = !0, kh),
+                 whenTurnstileLoaded: () => xm ? Xm : (am = !0, Om),
```

#### 1878. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29474` → after: `L29618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29618) · [Before (L29474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29474)

```diff
-                   const Oh = new dh(Vh, kh, hh, bh, null !== xh && void 0 !== xh ? xh : null);
+                   const nm = new dm(Xm, Om, mm, xm, null !== am && void 0 !== am ? am : null);
```

#### 1879. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29494` → after: `L29638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29638) · [Before (L29494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29494)

```diff
-             Jh ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === Uh ? bh = "silent" : "shown" !== Uh ? hh ? bh = Nh ? "shown" : "silent" : "hidden" === Uh && (0, fh.g)() && (bh = "silent") : !hh && zh && (bh = "silent") : bh = "hidden", bh !== Uh && … [truncated]
+             Gm ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === Lm ? xm = "silent" : "shown" !== Lm ? mm ? xm = Um ? "shown" : "silent" : "hidden" === Lm && (0, Dm.e)() && (xm = "silent") : !mm && Bm && (xm = "silent") : xm = "hidden", xm !== Lm && … [truncated]
```

#### 1880. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29506` → after: `L29650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29650) · [Before (L29506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29506)

```diff
-                   }(hh, (0, fh.g)());
+                   }(mm, (0, Dm.e)());
```

#### 1881. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29508` → after: `L29652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29652) · [Before (L29508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29508)

```diff
-                   "silent" === hh ? bh.setAttribute("inert", "") : bh.removeAttribute("inert"), "shown" === hh && (0, Hh.e)()
+                   "silent" === mm ? xm.setAttribute("inert", "") : xm.removeAttribute("inert"), "shown" === mm && (0, bm.f)()
```

#### 1882. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29510` → after: `L29654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29654) · [Before (L29510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29510)

```diff
-                 "shown" === hh ? (0, oh.C)(ph) : (0, oh.y)(ph)
+                 "shown" === mm ? (0, ym.D)(rm) : (0, ym.B)(rm)
```

#### 1883. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29514` → after: `L29658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29658) · [Before (L29514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29514)

```diff
-                 hh && (hh.style.visibility = "silent" === Uh && (0, fh.g)() && !Nh ? "visible" : "")
+                 mm && (mm.style.visibility = "silent" === Lm && (0, Dm.e)() && !Um ? "visible" : "")
```

#### 1884. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29533` → after: `L29677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29677) · [Before (L29533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29533)

```diff
-               } = (0, kh.D)(), bh = async () => {
+               } = (0, Om.A)(), xm = async () => {
```

#### 1885. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29541` → after: `L29685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29685) · [Before (L29541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29541)

```diff
-                   sitekey: null !== (hh = null === (bh = (0, wh.c)()) || void 0 === bh ? void 0 : bh.siteKey) && void 0 !== hh ? hh : Zh.d,
+                   sitekey: null !== (mm = null === (xm = (0, Jm.c)()) || void 0 === xm ? void 0 : xm.siteKey) && void 0 !== mm ? mm : Ym.g,
```

#### 1886. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29547` → after: `L29691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29691) · [Before (L29547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29547)

```diff
-                   ...(0, fh.g)() ? {
+                   ...(0, Dm.e)() ? {
```

#### 1887. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29554` → after: `L29698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29698) · [Before (L29554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29554)

```diff
-                     (0, Hh.c)(), xh === Eh && (Nh = !0, Ah())
+                     (0, bm.e)(), am === Hm && (Um = !0, Cm())
```

#### 1888. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29557` → after: `L29701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29701) · [Before (L29557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29557)

```diff
-                     (0, Hh.k)(hh), Bh.reject(new Kh.f(String(hh), Math.round(performance.now() - Vh)))
+                     (0, bm.o)(mm), Qm.reject(new Pm.f(String(mm), Math.round(performance.now() - Xm)))
```

#### 1889. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29560` → after: `L29704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29704) · [Before (L29560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29560)

```diff
-                 (0, fh.c)();
+                 (0, Dm.d)();
```

#### 1890. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29573-L29574` → after: `L29717-L29718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29717-L29718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29717-L29718) · [Before (L29573-L29574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29573-L29574)

```diff
-                     Vh = Ch.d ? (0, lh.e)("long-animation-frame", Bh) : null,
-                     kh = null === Vh ? null : (0, lh.e)("longtask", xh);
+                     Xm = Zm.e ? (0, Am.f)("long-animation-frame", Qm) : null,
+                     Om = null === Xm ? null : (0, Am.f)("longtask", am);
```

#### 1891. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29581` → after: `L29725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29725) · [Before (L29581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29581)

```diff
-                       null === Vh || void 0 === Vh || Vh.takeRecords().forEach(Bh), null === Vh || void 0 === Vh || Vh.disconnect(), null === kh || void 0 === kh || kh.takeRecords().forEach(xh), null === kh || void 0 === kh || kh.disconnect(), (0, Hh.l)({
+                       null === Xm || void 0 === Xm || Xm.takeRecords().forEach(Qm), null === Xm || void 0 === Xm || Xm.disconnect(), null === Om || void 0 === Om || Om.takeRecords().forEach(am), null === Om || void 0 === Om || Om.disconnect(), (0, bm.r)({
```

#### 1892. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29586` → after: `L29730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29730) · [Before (L29586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29586)

```diff
-                         frames: null !== (Zh = null === (oh = bh) || void 0 === oh ? void 0 : oh.read()) && void 0 !== Zh ? Zh : null
+                         frames: null !== (Ym = null === (ym = xm) || void 0 === ym ? void 0 : ym.read()) && void 0 !== Ym ? Ym : null
```

#### 1893. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29593` → after: `L29737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29737) · [Before (L29593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29593)

```diff
-                   Vh = performance.now(), Mh = window.turnstile.render(`#${rh}`, kh), (0, Hh.m)(Bh.trigger), null !== Bh.deadlineMs && (vh = setTimeout((() => {
+                   Xm = performance.now(), Rm = window.turnstile.render(`#${zm}`, Om), (0, bm.t)(Qm.trigger), null !== Qm.deadlineMs && (gm = setTimeout((() => {
```

#### 1894. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29597` → after: `L29741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29741) · [Before (L29597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29597)

```diff
-                   (0, Th.hC)(Rh), Bh.reject(Rh instanceof Error ? Rh : new Error(String(Rh)))
+                   (0, Fm.zD)(cm), Qm.reject(cm instanceof Error ? cm : new Error(String(cm)))
```

#### 1895. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29620` → after: `L29764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29764) · [Before (L29620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29620)

```diff
-                   children: [(0, Lh.jsx)(nh.e, {
+                   children: [(0, Tm.jsx)(Km.c, {
```

#### 1896. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29632` → after: `L29776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29776) · [Before (L29632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29632)

```diff
-         }, , , , , , (hh, bh, Bh) => {
+         }, , , , , , , , , (mm, xm, Qm) => {
```

#### 1897. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29635` → after: `L29779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29779) · [Before (L29635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29635)

```diff
-             g: () => Ch,
+             f: () => Zm,
```

#### 1898. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29637-L29641` → after: `L29781-L29787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29781-L29787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29781-L29787) · [Before (L29637-L29641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29637-L29641)

```diff
-             k: () => th,
-             o: () => Xh,
-             p: () => wh,
-             t: () => Hh.i,
-             A: () => fh,
+             j: () => Vm,
+             m: () => um,
+             n: () => Jm,
+             q: () => bm.k,
+             y: () => Dm,
+             s: () => Sm,
+             t: () => om,
```

#### 1899. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29643-L29645` → after: `L29789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29789) · [Before (L29643-L29645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29643-L29645)

```diff
-             v: () => Yh,
-             w: () => Kh,
-             D: () => qh
+             A: () => Em
```

#### 1900. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29647-L29650` → after: `L29791-L29794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29791-L29794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29791-L29794) · [Before (L29647-L29650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29647-L29650)

```diff
-           var xh = Bh(52),
-             Vh = Bh(66);
-           const kh = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
-           var Oh = Bh(1469);
+           var am = Qm(54),
+             Xm = Qm(63);
+           const Om = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
+           var nm = Qm(1476);
```

#### 1901. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29653-L29658` → after: `L29797-L29802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29797-L29802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29797-L29802) · [Before (L29653-L29658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29653-L29658)

```diff
-           var Rh = Bh(1473),
-             nh = Bh(1514),
-             oh = Bh(419),
-             Wh = Bh(429),
-             Th = Bh(133),
-             Hh = Bh(1526);
+           var cm = Qm(1485),
+             Km = Qm(1501),
+             ym = Qm(447),
+             em = Qm(454),
+             Fm = Qm(135),
+             bm = Qm(1513);
```

#### 1902. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29660` → after: `L29804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29804) · [Before (L29660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29660)

```diff
-             [nh.b.ARABIC]: {
+             [Km.d.ARABIC]: {
```

#### 1903. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29662` → after: `L29806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29806) · [Before (L29662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29662)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/ar.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/ar.json`
```

#### 1904. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29664` → after: `L29808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29808) · [Before (L29664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29664)

```diff
-             [nh.b.GERMAN]: {
+             [Km.d.GERMAN]: {
```

#### 1905. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29666` → after: `L29810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29810) · [Before (L29666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29666)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/de.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/de.json`
```

#### 1906. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29668` → after: `L29812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29812) · [Before (L29668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29668)

```diff
-             [nh.b.ENGLISH]: {
+             [Km.d.ENGLISH]: {
```

#### 1907. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29675` → after: `L29819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29819) · [Before (L29675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29675)

```diff
-             [nh.b.SPANISH]: {
+             [Km.d.SPANISH]: {
```

#### 1908. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29677` → after: `L29821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29821) · [Before (L29677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29677)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/es.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/es.json`
```

#### 1909. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29679` → after: `L29823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29823) · [Before (L29679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29679)

```diff
-             [nh.b.FRENCH]: {
+             [Km.d.FRENCH]: {
```

#### 1910. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29681` → after: `L29825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29825) · [Before (L29681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29681)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/fr.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/fr.json`
```

#### 1911. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29683` → after: `L29827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29827) · [Before (L29683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29683)

```diff
-             [nh.b.HINDI]: {
+             [Km.d.HINDI]: {
```

#### 1912. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29685` → after: `L29829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29829) · [Before (L29685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29685)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/hi.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/hi.json`
```

#### 1913. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29687` → after: `L29831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29831) · [Before (L29687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29687)

```diff
-             [nh.b.INDONESIAN]: {
+             [Km.d.INDONESIAN]: {
```

#### 1914. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29689` → after: `L29833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29833) · [Before (L29689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29689)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/id.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/id.json`
```

#### 1915. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29691` → after: `L29835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29835) · [Before (L29691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29691)

```diff
-             [nh.b.ITALIAN]: {
+             [Km.d.ITALIAN]: {
```

#### 1916. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29693` → after: `L29837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29837) · [Before (L29693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29693)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/it.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/it.json`
```

#### 1917. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29695` → after: `L29839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29839) · [Before (L29695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29695)

```diff
-             [nh.b.JAPANESE]: {
+             [Km.d.JAPANESE]: {
```

#### 1918. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29697` → after: `L29841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29841) · [Before (L29697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29697)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/ja.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/ja.json`
```

#### 1919. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29699` → after: `L29843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29843) · [Before (L29699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29699)

```diff
-             [nh.b.DUTCH]: {
+             [Km.d.DUTCH]: {
```

#### 1920. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29701` → after: `L29845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29845) · [Before (L29701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29701)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/nl.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/nl.json`
```

#### 1921. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29703` → after: `L29847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29847) · [Before (L29703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29703)

```diff
-             [nh.b.PORTUGUESE]: {
+             [Km.d.PORTUGUESE]: {
```

#### 1922. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29705` → after: `L29849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29849) · [Before (L29705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29705)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/pt.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/pt.json`
```

#### 1923. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29707` → after: `L29851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29851) · [Before (L29707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29707)

```diff
-             [nh.b.PORTUGUESE_BRAZILIAN]: {
+             [Km.d.PORTUGUESE_BRAZILIAN]: {
```

#### 1924. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29709` → after: `L29853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29853) · [Before (L29709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29709)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/pt-br.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/pt-br.json`
```

#### 1925. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29711` → after: `L29855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29855) · [Before (L29711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29711)

```diff
-             [nh.b.RUSSIAN]: {
+             [Km.d.RUSSIAN]: {
```

#### 1926. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29713` → after: `L29857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29857) · [Before (L29713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29713)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/ru.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/ru.json`
```

#### 1927. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29715` → after: `L29859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29859) · [Before (L29715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29715)

```diff
-             [nh.b.TAMIL]: {
+             [Km.d.TAMIL]: {
```

#### 1928. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29717` → after: `L29861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29861) · [Before (L29717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29717)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/ta.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/ta.json`
```

#### 1929. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29719` → after: `L29863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29863) · [Before (L29719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29719)

```diff
-             [nh.b.TURKISH]: {
+             [Km.d.TURKISH]: {
```

#### 1930. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29721` → after: `L29865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29865) · [Before (L29721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29721)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/tr.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/tr.json`
```

#### 1931. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29723` → after: `L29867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29867) · [Before (L29723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29723)

```diff
-             [nh.b.VIETNAMESE]: {
+             [Km.d.VIETNAMESE]: {
```

#### 1932. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29725` → after: `L29869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29869) · [Before (L29725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29725)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/vi.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/vi.json`
```

#### 1933. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29727` → after: `L29871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29871) · [Before (L29727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29727)

```diff
-             [nh.b.CHINESE_SIMPLIFIED]: {
+             [Km.d.CHINESE_SIMPLIFIED]: {
```

#### 1934. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29729` → after: `L29873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29873) · [Before (L29729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29729)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
```

#### 1935. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29731` → after: `L29875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29875) · [Before (L29731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29731)

```diff
-             [nh.b.CHINESE_TRADITIONAL]: {
+             [Km.d.CHINESE_TRADITIONAL]: {
```

#### 1936. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29733` → after: `L29877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29877) · [Before (L29733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29733)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
```

#### 1937. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29735` → after: `L29879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29879) · [Before (L29735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29735)

```diff
-             [nh.b.POLISH]: {
+             [Km.d.POLISH]: {
```

#### 1938. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29737` → after: `L29881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29881) · [Before (L29737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29737)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/pl.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/pl.json`
```

#### 1939. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29739` → after: `L29883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29883) · [Before (L29739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29739)

```diff
-             [nh.b.UKRAINIAN]: {
+             [Km.d.UKRAINIAN]: {
```

#### 1940. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29741` → after: `L29885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29885) · [Before (L29741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29741)

```diff
-               translationsUrl: `${Rh.clientSideServerUrls.staticUrl}/translations/uk.json`
+               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/uk.json`
```

#### 1941. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29764` → after: `L29908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29908) · [Before (L29764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29764)

```diff
-             return mh(hh, bh) ? hh : nh.b.ENGLISH
+             return tm(mm, xm) ? mm : Km.d.ENGLISH
```

#### 1942. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29770` → after: `L29914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29914) · [Before (L29770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29770)

```diff
-               kh = `${Vh} ${JSON.stringify(xh)}`;
+               Om = `${Xm} ${JSON.stringify(am)}`;
```

#### 1943. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29776` → after: `L29920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29920) · [Before (L29776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29776)

```diff
-             Object.assign(th[nh.b.ENGLISH].translations, hh)
+             Object.assign(Vm[Km.d.ENGLISH].translations, mm)
```

#### 1944. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29792-L29793` → after: `L29936-L29937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29936-L29937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29936-L29937) · [Before (L29792-L29793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29792-L29793)

```diff
-             const Bh = hh.map((hh => "string" === typeof hh ? hh : `[[${hh.icon}]]`)).join("");
-             return bh ? Bh : (0, Wh.Wb)(Bh)
+             const Qm = mm.map((mm => "string" === typeof mm ? mm : `[[${mm.icon}]]`)).join("");
+             return xm ? Qm : (0, em.Qb)(Qm)
```

#### 1945. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29815` → after: `L29959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29959) · [Before (L29815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29815)

```diff
-                 const Vh = th[nh.b.ENGLISH];
+                 const Xm = Vm[Km.d.ENGLISH];
```

#### 1946. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29828` → after: `L29972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29972) · [Before (L29828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29828)

```diff
-             if (!Oh) return console.error(`Missing translation key: ${bh}`), [bh];
+             if (!nm) return console.error(`Missing translation key: ${xm}`), [xm];
```

#### 1947. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29832-L29833` → after: `L29976-L29977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29976-L29977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29976-L29977) · [Before (L29832-L29833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29832-L29833)

```diff
-               oh = Bh => (0, Th.Y)(wh(hh, bh), Number(Bh));
-             return (0, Wh.Hc)(kh).map((hh => "string" === typeof hh ? (hh => {
+               ym = Qm => (0, Fm.S)(Jm(mm, xm), Number(Qm));
+             return (0, em.Nc)(Om).map((mm => "string" === typeof mm ? (mm => {
```

#### 1948. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29838` → after: `L29982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29982) · [Before (L29838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29838)

```diff
-                   Oh = String(null !== (kh = null === Bh || void 0 === Bh ? void 0 : Bh[hh]) && void 0 !== kh ? kh : ""),
+                   nm = String(null !== (Om = null === Qm || void 0 === Qm ? void 0 : Qm[mm]) && void 0 !== Om ? Om : ""),
```

#### 1949. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29840` → after: `L29984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29984) · [Before (L29840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29840)

```diff
-                 let nh, Wh = null === vh ? Oh : oh(vh[1]);
+                 let Km, em = null === gm ? nm : ym(gm[1]);
```

#### 1950. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29846` → after: `L29990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29990) · [Before (L29846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29846)

```diff
-                   Wh = Wh.replace(`$t(${hh})`, bh)
+                   em = em.replace(`$t(${mm})`, xm)
```

#### 1951. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29848` → after: `L29992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L29992) · [Before (L29848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29848)

```diff
-                 xh = xh.replace(`{{${hh}}}`, (() => Wh))
+                 am = am.replace(`{{${mm}}}`, (() => em))
```

#### 1952. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29856` → after: `L30000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30000) · [Before (L29856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29856)

```diff
-             return (0, oh.K)(hh.translations) && (0, oh.K)(hh.translationFetchInFlightPromise) ? (hh.translationFetchInFlightPromise = fetch(hh.translationsUrl).then((async bh => bh.ok ? bh.json() : (console.error(`Error fetching translations from ${hh.translationsUrl}`), {}))).c … [truncated]
+             return (0, ym.F)(mm.translations) && (0, ym.F)(mm.translationFetchInFlightPromise) ? (mm.translationFetchInFlightPromise = fetch(mm.translationsUrl).then((async xm => xm.ok ? xm.json() : (console.error(`Error fetching translations from ${mm.translationsUrl}`), {}))).c … [truncated]
```

#### 1953. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29858` → after: `L30002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30002) · [Before (L29858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29858)

```diff
-             })), hh.translationFetchInFlightPromise) : null !== (bh = hh.translationFetchInFlightPromise) && void 0 !== bh ? bh : Promise.resolve()
+             })), mm.translationFetchInFlightPromise) : null !== (xm = mm.translationFetchInFlightPromise) && void 0 !== xm ? xm : Promise.resolve()
```

#### 1954. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29873-L29874` → after: `L30017-L30018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30017-L30018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30017-L30018) · [Before (L29873-L29874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29873-L29874)

```diff
-             const hh = nh.f.get().getCurrentLanguageCode();
-             return Sh(th[hh].translations ? hh : nh.b.ENGLISH)
+             const mm = Km.g.get().getCurrentLanguageCode();
+             return fm(Vm[mm].translations ? mm : Km.d.ENGLISH)
```

#### 1955. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29888` → after: `L30032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30032) · [Before (L29888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29888)

```diff
-               nh.f.get().getCurrentLanguageCode() === hh && Fh(hh)
+               Km.g.get().getCurrentLanguageCode() === mm && wm(mm)
```

#### 1956. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29894` → after: `L30038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30038) · [Before (L29894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29894)

```diff
-             (0, xh.useEffect)((() => (null === ah && (ah = gh().code, (0, nh.i)(sh), sh(nh.f.get().getCurrentLanguageCode())), Nh.add(bh), bh(gh()), () => {
+             (0, am.useEffect)((() => (null === hm && (hm = Nm().code, (0, Km.h)(Im), Im(Km.g.get().getCurrentLanguageCode())), Um.add(xm), xm(Nm()), () => {
```

#### 1957. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29903-L29905` → after: `L30047-L30049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30047-L30049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30047-L30049) · [Before (L29903-L29905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29903-L29905)

```diff
-         }, , hh => {
-           hh.exports = JSON.parse('{"inGameLogin":{"linked":"Logged in with {{authProvider}}","linkFailed":"Couldn\'t log in with {{authProvider}}. Try again.","portalLinkedElsewhere":"This {{authProvider}} account has its own Bloxd account. Leave this game to use it."},"saveProm … [truncated]
-         }, , , , (hh, bh, Bh) => {
+         }, , , , , , , mm => {
+           mm.exports = JSON.parse('{"inGameLogin":{"linked":"Logged in with {{authProvider}}","linkFailed":"Couldn\'t log in with {{authProvider}}. Try again.","portalLinkedElsewhere":"This {{authProvider}} account has its own Bloxd account. Leave this game to use it."},"saveProm … [truncated]
+         }, , , , , , , , , (mm, xm, Qm) => {
```

#### 1958. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29909-L29917` → after: `L30053-L30061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30053-L30061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30053-L30061) · [Before (L29909-L29917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29909-L29917)

```diff
-           var xh = Bh(1508),
-             Vh = Bh(109),
-             kh = Bh(1486),
-             Oh = Bh(850),
-             vh = Bh(1500),
-             Zh = Bh(810),
-             Rh = Bh(1480),
-             nh = Bh(734),
-             oh = Bh(34),
+           var am = Qm(1497),
+             Xm = Qm(118),
+             Om = Qm(760),
+             nm = Qm(758),
+             gm = Qm(742),
+             Ym = Qm(822),
+             cm = Qm(1490),
+             Km = Qm(715),
+             ym = Qm(32),
```

#### 1959. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29925` → after: `L30069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30069) · [Before (L29925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29925)

```diff
-               "number" === typeof xh && Number.isInteger(xh) && xh >= 1 && xh <= hh ? this.index = xh : (null !== xh && console.warn(`Stored static server ${String(xh)} is not one of 1-${hh}; picking again`), this.index = 1 + Math.floor(Bh() * hh), bh.setItem(Th, this.index))
+               "number" === typeof am && Number.isInteger(am) && am >= 1 && am <= mm ? this.index = am : (null !== am && console.warn(`Stored static server ${String(am)} is not one of 1-${mm}; picking again`), this.index = 1 + Math.floor(Qm() * mm), xm.setItem(Fm, this.index))
```

#### 1960. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29936` → after: `L30080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30080) · [Before (L29936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29936)

```diff
-               null !== xh ? console.warn(`Static server ${this.index} failed its check twice (${xh}); static server ${Bh} from the next page load`) : this.storage.setItem(Th, this.index)
+               null !== am ? console.warn(`Static server ${this.index} failed its check twice (${am}); static server ${Qm} from the next page load`) : this.storage.setItem(Fm, this.index)
```

#### 1961. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29940` → after: `L30084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30084) · [Before (L29940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29940)

```diff
-             const bh = await (0, Wh.q)(`${hh}/version`, {
+             const xm = await (0, em.p)(`${mm}/version`, {
```

#### 1962. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29943` → after: `L30087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30087) · [Before (L29943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29943)

```diff
-             return null === bh ? "no answer" : bh >= 200 && bh < 300 ? null : `HTTP ${bh}`
+             return null === xm ? "no answer" : xm >= 200 && xm < 300 ? null : `HTTP ${xm}`
```

#### 1963. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29945` → after: `L30089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30089) · [Before (L29945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29945)

```diff
-           var fh = Bh(913);
+           var Dm = Qm(922);
```

#### 1964. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29948-L29950` → after: `L30092-L30094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30092-L30094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30092-L30094) · [Before (L29948-L29950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29948-L29950)

```diff
-               this.indexUrl = Rh.e.urls.index, this.staticUrl = (() => {
-                 if ((0, Vh.l)()) return "/no-cdn-static";
-                 const hh = new Hh((0, Vh.h)() ? 1 : 8, oh.e);
+               this.indexUrl = cm.b.urls.index, this.staticUrl = (() => {
+                 if ((0, Xm.i)()) return "/no-cdn-static";
+                 const mm = new bm((0, Xm.e)() ? 1 : 8, ym.f);
```

#### 1965. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29952-L29953` → after: `L30096-L30097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30096-L30097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30096-L30097) · [Before (L29952-L29953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29952-L29953)

```diff
-                 let bh = `https://static${hh.index}.bloxd.io`;
-                 return (0, Zh.isThroughDiscordProxy)() ? bh = `https://${Rh.e.discordDomain}/bloxd-static/${hh.index}` : (0, Vh.h)() && (bh = `https://static${hh.index}.preprod.bloxd.io`), (0, fh.h)((() => {
+                 let xm = `https://static${mm.index}.bloxd.io`;
+                 return (0, Ym.isThroughDiscordProxy)() ? xm = `https://${cm.b.discordDomain}/bloxd-static/${mm.index}` : (0, Xm.e)() && (xm = `https://static${mm.index}.preprod.bloxd.io`), (0, Dm.d)((() => {
```

#### 1966. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29956` → after: `L30100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30100) · [Before (L29956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29956)

```diff
-               })(), this.s3Url = Rh.e.urls.s3, this.texturePackUrl = (0, Zh.isThroughDiscordProxy)() ? `https://${Rh.e.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, Vh.l)() ? "ws://" : "wss://"
+               })(), this.s3Url = cm.b.urls.s3, this.texturePackUrl = (0, Ym.isThroughDiscordProxy)() ? `https://${cm.b.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, Xm.i)() ? "ws://" : "wss://"
```

#### 1967. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29959` → after: `L30103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30103) · [Before (L29959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29959)

```diff
-               return (0, Zh.isThroughDiscordProxy)() ? `https://${Rh.e.discordDomain}/social/${hh}` : (0, vh.T)(hh)
+               return (0, Ym.isThroughDiscordProxy)() ? `https://${cm.b.discordDomain}/social/${mm}` : (0, gm.X)(mm)
```

#### 1968. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29964` → after: `L30108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30108) · [Before (L29964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29964)

```diff
-               if (null !== Bh) return xh.c.value(Bh);
+               if (null !== Qm) return am.b.value(Qm);
```

#### 1969. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29967-L29968` → after: `L30111-L30112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30111-L30112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30111-L30112) · [Before (L29967-L29968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29967-L29968)

```diff
-                   if ((0, Vh.l)()) return "game";
-                   const bh = (0, nh.L)(hh);
+                   if ((0, Xm.i)()) return "game";
+                   const xm = (0, Km.Q)(mm);
```

#### 1970. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29974` → after: `L30118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30118) · [Before (L29974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29974)

```diff
-                   return `game/${xh}/${Bh}`
+                   return `game/${am}/${Qm}`
```

#### 1971. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29976-L29979` → after: `L30120-L30123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30120-L30123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30120-L30123) · [Before (L29976-L29979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29976-L29979)

```diff
-                 if (null === Bh) return console.error("Invalid gameServerUrl for Discord client:", hh), xh.c.error("Badly formatted IP. Please report this error on Discord.");
-                 bh = `wss://${Rh.e.discordDomain}/${Bh}`
-               } else bh = `${Xh.wsUrlPrefix}${(0,Oh.v)(hh)}`;
-               return xh.c.value(bh)
+                 if (null === Qm) return console.error("Invalid gameServerUrl for Discord client:", mm), am.b.error("Badly formatted IP. Please report this error on Discord.");
+                 xm = `wss://${cm.b.discordDomain}/${Qm}`
+               } else xm = `${um.wsUrlPrefix}${(0,nm.o)(mm)}`;
+               return am.b.value(xm)
```

#### 1972. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29985` → after: `L30129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30129) · [Before (L29985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29985)

```diff
-         }, , , , , , , (hh, bh, Bh) => {
+         }, , , , , (mm, xm, Qm) => {
```

#### 1973. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29987` → after: `L30131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30131) · [Before (L29987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29987)

```diff
-             e: () => oh
+             b: () => ym
```

#### 1974. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29989-L29994` → after: `L30133-L30138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30133-L30138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30133-L30138) · [Before (L29989-L29994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29989-L29994)

```diff
-           var xh = Bh(429),
-             Vh = Bh(889),
-             kh = Bh(712),
-             Oh = Bh(850),
-             vh = Bh(1486),
-             Zh = Bh(109);
+           var am = Qm(454),
+             Xm = Qm(898),
+             Om = Qm(701),
+             nm = Qm(758),
+             gm = Qm(760),
+             Ym = Qm(118);
```

#### 1975. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29996` → after: `L30140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30140) · [Before (L29996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29996)

```diff
-           var nh = Bh(810);
+           var Km = Qm(822);
```

#### 1976. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29999` → after: `L30143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30143) · [Before (L29999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L29999)

```diff
-               this.lW = hh, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.ey = mm, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 1977. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30008` → after: `L30152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30152) · [Before (L30008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30008)

```diff
-               return Rh ? xh.b.LOCAL : this.lW.isPreprod ? xh.b.PREPROD : xh.b.PRODUCTION
+               return cm ? am.e.LOCAL : this.ey.isPreprod ? am.e.PREPROD : am.e.PRODUCTION
```

#### 1978. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30012-L30013` → after: `L30156-L30157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30156-L30157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30156-L30157) · [Before (L30012-L30013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30012-L30013)

```diff
-               if (null !== (hh = this.lW.client) && void 0 !== hh && hh.throughDiscordProxy) return `https://${this.discordDomain}/index`;
-               if (Zh.e) return "https://bloxd.io";
+               if (null !== (mm = this.ey.client) && void 0 !== mm && mm.throughDiscordProxy) return `https://${this.discordDomain}/index`;
+               if (Ym.c) return "https://bloxd.io";
```

#### 1979. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30015` → after: `L30159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30159) · [Before (L30015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30015)

```diff
-               return null !== bh ? bh : (0, Zh.l)() ? `http://${(0,Oh.t)()}:${Zh.i.indexServerPort}` : this.lW.urls.productionIndexUrl()
+               return null !== xm ? xm : (0, Ym.i)() ? `http://${(0,nm.l)()}:${Ym.f.indexServerPort}` : this.ey.urls.productionIndexUrl()
```

#### 1980. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30019` → after: `L30163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30163) · [Before (L30019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30019)

```diff
-               return null !== (bh = this.lW.client) && void 0 !== bh && bh.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (Rh || null !== (0, vh.d)()) && kh.b.useLocalDatabase ? `${hh}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (xm = this.ey.client) && void 0 !== xm && xm.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (cm || null !== (0, gm.e)()) && Om.d.useLocalDatabase ? `${mm}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 1981. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30035-L30036` → after: `L30179-L30180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30179-L30180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30179-L30180) · [Before (L30035-L30036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30035-L30036)

```diff
-                   console.warn(`The ${hh} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${hh} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${mm} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${mm} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 1982. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30039` → after: `L30183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30183) · [Before (L30039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30039)

```diff
-               return this.lW.isPreprod ? Vh.l.discordPreprodId : Vh.l.discordProductionId
+               return this.ey.isPreprod ? Xm.g.discordPreprodId : Xm.g.discordProductionId
```

#### 1983. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30045` → after: `L30189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30189) · [Before (L30045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30045)

```diff
-             isPreprod: (0, Zh.h)(),
+             isPreprod: (0, Ym.e)(),
```

#### 1984. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30053-L30078` → after: `L30197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30197) · [Before (L30053-L30078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30053-L30078)

```diff
-         }, , , , , , (hh, bh, Bh) => {
-           Bh.d(bh, {
-             d: () => Vh,
-             g: () => kh
-           });
-           const xh = "/_svc";
- 
-           function Vh() {
-             return "true" !== {
-               NODE_ENV: "production",
-               PUBLIC_URL: "",
-               WDS_SOCKET_HOST: void 0,
-               WDS_SOCKET_PATH: void 0,
-               WDS_SOCKET_PORT: void 0,
-               FAST_REFRESH: !0,
-               REACT_APP_DEV_URLS: "false"
- ... (10 more removed lines; see GitHub link above)
+         }, , , (mm, xm, Qm) => {
```

#### 1985. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30082-L30083` → after: `L30202-L30203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30202-L30203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30202-L30203) · [Before (L30082-L30083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30082-L30083)

```diff
-             k: () => Rh,
-             m: () => Vh,
+             l: () => Xm,
+             o: () => Ym,
```

#### 1986. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30085-L30088` → after: `L30205-L30207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30205-L30207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30205-L30207) · [Before (L30085-L30088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30085-L30088)

```diff
-             q: () => oh,
-             s: () => Wh,
-             w: () => Oh,
-             z: () => vh
+             t: () => em,
+             u: () => nm,
+             y: () => gm
```

#### 1987. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30098` → after: `L30217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30217) · [Before (L30098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30098)

```diff
-             const Bh = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.reason) && void 0 !== bh ? bh : hh && xh.get(hh);
+             const Qm = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.reason) && void 0 !== xm ? xm : mm && am.get(mm);
```

#### 1988. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30189-L30363` → after: `L30308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30308) · [Before (L30189-L30363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30189-L30363)

```diff
-         }, , , , , , , (hh, bh, Bh) => {
-           Bh.d(bh, {
-             c: () => lh,
-             e: () => Qh,
-             g: () => Uh,
-             h: () => th,
-             i: () => fh,
-             m: () => gh,
-             p: () => Kh,
-             s: () => sh,
-             t: () => eh,
-             x: () => Gh,
-             B: () => jh,
-             C: () => qh,
-             E: () => Ph,
-             I: () => zh,
- ... (159 more removed lines; see GitHub link above)
+         }, , , , (mm, xm, Qm) => {
```

#### 1989. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30442` → after: `L30383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30383) · [Before (L30442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30442)

```diff
-         }, , , , , , (hh, bh, Bh) => {
+         }, , , , (mm, xm, Qm) => {
```

#### 1990. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30444-L30446` → after: `L30385-L30387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30385-L30387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30385-L30387) · [Before (L30444-L30446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30444-L30446)

```diff
-             b: () => Zh,
-             f: () => Wh,
-             i: () => Th
+             d: () => Ym,
+             g: () => em,
+             h: () => Fm
```

#### 1991. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30450-L30452` → after: `L30391-L30393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30391-L30393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30391-L30393) · [Before (L30450-L30452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30450-L30452)

```diff
-             kh = Bh(34),
-             Oh = Bh(419),
-             vh = Bh(1519);
+             Om = Qm(32),
+             nm = Qm(447),
+             gm = Qm(1508);
```

#### 1992. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30464-L30465` → after: `L30405-L30406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30405-L30406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30405-L30406) · [Before (L30464-L30465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30464-L30465)

```diff
-                 Bh = kh.e.getItem(nh);
-               if ((0, Oh.K)(Bh) || bh.push(Bh), "undefined" !== typeof navigator) {
+                 Qm = Om.f.getItem(Km);
+               if ((0, nm.F)(Qm) || xm.push(Qm), "undefined" !== typeof navigator) {
```

#### 1993. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30471` → after: `L30412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30412) · [Before (L30471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30471)

```diff
-               const xh = null !== (hh = this.getBestLanguageCodeFromCandidates(bh)) && void 0 !== hh ? hh : Zh.ENGLISH;
+               const am = null !== (mm = this.getBestLanguageCodeFromCandidates(xm)) && void 0 !== mm ? mm : Ym.ENGLISH;
```

#### 1994. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30479` → after: `L30420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30420) · [Before (L30479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30479)

```diff
-               null !== bh ? this.setCurrentLanguageCode(bh) : console.error(`Failed set language: could not infer language from "${hh}"`)
+               null !== xm ? this.setCurrentLanguageCode(xm) : console.error(`Failed set language: could not infer language from "${mm}"`)
```

#### 1995. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30482` → after: `L30423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30423) · [Before (L30482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30482)

```diff
-               hh !== this.currentLanguageCode && (this.currentLanguageCode = hh, kh.e.setItem(nh, hh), "undefined" !== typeof document && (document.documentElement.lang = hh), Rh.emit("languageCodeUpdated", hh))
+               mm !== this.currentLanguageCode && (this.currentLanguageCode = mm, Om.f.setItem(Km, mm), "undefined" !== typeof document && (document.documentElement.lang = mm), cm.emit("languageCodeUpdated", mm))
```

#### 1996. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30509` → after: `L30450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30450) · [Before (L30509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30509)

```diff
-           const ih = ["b", 0, 1, 8, 3, "a", 9, "g", "e", "f", "d", 255, "length", 56, 2, "undefined", 14, void 0, 4, 140, 63, 6, "fromCodePoint", 7, 12, "push", 78, 20, !1, !0, 212, 122, 53, 73, 91, 167, 8191, 88, 13, "h", 51, 82];
+           const km = [2, 0, 1, 8, 186, 197, "i", 7, 96, "f", 184, 255, "length", "undefined", void 0, "c", 98, 3, 63, 6, "fromCodePoint", 12, "push", "a", 30, 219, "h", "g", 91, 5, 8191, 88, 13, 14, 4, "b", 245, 174, 37, 9, 66, 198, "e", "d", !1, !0, 94, 33554432, 67108864];
```

#### 1997. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30511-L30513` → after: `L30452-L30454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30452-L30454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30452-L30454) · [Before (L30511-L30513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30511-L30513)

```diff
-           function Yh(hh) {
-             return typeof Hh[hh] === ih[15] ? Hh[hh] = function(...hh) {
-               for (ph(hh[ih[12]] = ih[2], hh[ih[5]] = 'E9x|LU{S/7?8HWI;d_)ZgwAyOnFql<6}fM%v34>cukhBR,&Qasm*r$251Gj:P^e[DX(t"0+`zJC]@!ip~#.bT=VKNYo', hh[ih[0]] = "" + (hh[ih[1]] || ""), hh[ih[4]] = hh[ih[0]].length, hh[ih[10]] = [], hh[ih[8]] = ih[1], hh[ih[9]] = ih[1], hh[ih[7]]  … [truncated]
+           function om(...mm) {
+             return mm[km[12]] = km[2], typeof bm[mm[km[1]]] === km[13] ? bm[mm[km[1]]] = function(...mm) {
+               for (rm(mm[km[12]] = km[2], mm[km[5]] = '1eIdhGaAnQLtu=2;Hq~_%g*$}x`kEy3]?(zMovbOrBY,!9>5|/RC@:Tl[U#J^S{X6Dws8c7fp)4FPj.0NimV+Z"&K<W', mm[km[0]] = "" + (mm[km[1]] || ""), mm[km[4]] = mm[km[0]].length, mm[-km[10]] = [], mm[km[8]] = km[1], mm[km[9]] = km[1], mm[km[7]] … [truncated]
```

#### 1998. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30517` → after: `L30458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30458) · [Before (L30517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30517)

```diff
-                     ph(hh[ih[7]] += hh[ih[6]] * ih[34], hh[ih[8]] |= hh[ih[7]] << hh[ih[9]], hh[ih[9]] += (hh[ih[7]] & ih[36]) > ih[37] ? ih[38] : ih[16]);
+                     rm(mm[km[7]] += mm[km[6]] * km[28], mm[km[8]] |= mm[km[7]] << mm[km[9]], mm[km[9]] += (mm[km[7]] & km[30]) > km[31] ? km[32] : km[33]);
```

#### 1999. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30519-L30520` → after: `L30460-L30461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30460-L30461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30460-L30461) · [Before (L30519-L30520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30519-L30520)

```diff
-                       ph(hh[ih[10]].push(hh[ih[8]] & ih[11]), hh[ih[8]] >>= ih[3], hh[ih[9]] -= ih[3])
-                     } while (hh[ih[9]] > ih[23]);
+                       rm(mm[-km[10]].push(mm[km[8]] & km[11]), mm[km[8]] >>= km[3], mm[km[9]] -= km[3])
+                     } while (mm[km[9]] > km[7]);
```

#### 2000. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30522-L30523` → after: `L30463-L30464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30463-L30464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30463-L30464) · [Before (L30522-L30523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30522-L30523)

```diff
-                   } return hh[ih[7]] > -ih[2] && hh[ih[10]].push((hh[ih[8]] | hh[ih[7]] << hh[ih[9]]) & ih[11]), Qh(hh[ih[10]])
-             }(th[hh]) : Hh[hh]
+                   } return mm[km[7]] > -km[2] && mm[-km[10]].push((mm[km[8]] | mm[km[7]] << mm[km[9]]) & km[11]), Sm(mm[-km[10]])
+             }(Vm[mm[km[1]]]) : bm[mm[km[1]]]
```

#### 2001. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30527` → after: `L30468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30468) · [Before (L30527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30527)

```diff
-             return hh[ih[12]] = ih[2], typeof Xh !== ih[15] && Xh ? (new Xh).decode(new Kh(hh[ih[1]])) : typeof mh !== ih[15] && mh ? mh.from(hh[ih[1]]).toString("utf-8") : Ch(hh[ih[1]])
+             return mm[km[12]] = km[2], typeof um !== km[13] && um ? (new um).decode(new Pm(mm[km[1]])) : typeof tm !== km[13] && tm ? tm.from(mm[km[1]]).toString("utf-8") : Zm(mm[km[1]])
```

#### 2002. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30531-L30532` → after: `L30472-L30473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30472-L30473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30472-L30473) · [Before (L30531-L30532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30531-L30532)

```diff
-           if (ph(Hh = {}, th = ["c`yMXPGy,I86kd36maL?", "+4mf>=#SEw++2nCn,`pJZefC4ZNnonuni,(UM:Gycg&0n#VlQ`_iejG[:_", "du(fqu<k6w,:_z/}Z*8f^T,ZvDf", "6CVSb0]G:e<0nsUB@152?V`9)[(I[+K<m,x", 'oc0}k"(6VWUQf`$kg[)faj,Sv7', "sF5LN>9v~[$SXOx4<4`J^z2rf))z)U", "_HLCK`{Or2qp?FL>_*y26Q6)f[c … [truncated]
-               ph(hh[ih[12]] = ih[1], hh[ih[5]] = [function() {
+           if (rm(bm = {}, Vm = ["XvyLtULoP2}Dud", "DEBa~V`nDX:w^;v}K%iah0n>$%)sMmVkE%?Q", "+OcA!Mw3DT[N!Hzq9UCjn|cy)q/[9p6$fq.]icro6~7N1", "Fvuj,[rr+=ZxGHz~D|^]3rQ:|~#@KJc]F%I", '[DaQ*@%#w;CP;V6$WYA(elvc"#_FO5ev,U]TQUCy!gBP1', "?;Cj2Pk:LqozQ^33uXzC}@tBRuLv]2sxzd(a`J<Ac#4j~2wo@dsj … [truncated]
+               var mm, xm, Qm, am = [function() {
```

#### 2003. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30540` → after: `L30481-L30482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30481-L30482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30481-L30482) · [Before (L30540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30540)

```diff
-               }], hh[ih[13]] = ih[17], hh[ih[14]] = []);
+               }];
+               rm(mm = void 0, xm = []);
```

#### 2004. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30542` → after: `L30484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30484) · [Before (L30542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30542)

```diff
-                 ph(hh[ih[13]] = Object, hh[ih[14]][ih[25]]("".__proto__.constructor.name))
+                 rm(mm = Object, xm[km[22]]("".__proto__.constructor.name))
```

#### 2005. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30544-L30547` → after: `L30486-L30490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30486-L30490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30486-L30490) · [Before (L30544-L30547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30544-L30547)

```diff
-               hh: for (hh[ih[10]] = ih[1]; hh[ih[10]] < hh[ih[5]][ih[12]]; hh[ih[10]]++) try {
-                 for (hh[ih[13]] = hh[ih[5]][hh[ih[10]]](), hh[ih[8]] = ih[1]; hh[ih[8]] < hh[ih[14]][ih[12]]; hh[ih[8]]++)
-                   if (typeof hh[ih[13]][hh[ih[14]][hh[ih[8]]]] === ih[15]) continue hh;
-                 return hh[ih[13]]
+               mm: for (Qm = km[1]; Qm < am[km[12]]; Qm++) try {
+                 var Xm;
+                 for (mm = am[Qm](), Xm = km[1]; Xm < xm[km[12]]; Xm++)
+                   if (typeof mm[xm[Xm]] === km[13]) continue mm;
+                 return mm
```

#### 2006. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30549-L30551` → after: `L30492-L30494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30492-L30494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30492-L30494) · [Before (L30549-L30551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30549-L30551)

```diff
-               return hh[ih[13]] || this
-             }() || {}, Xh = fh.TextDecoder, Kh = fh.Uint8Array, mh = fh.vW, wh = fh.String || String, lh = fh.Array || Array, Ch = function(...hh) {
-               return ph(hh[ih[12]] = ih[1], hh[ih[5]] = new lh(128), hh[ih[16]] = wh[ih[22]] || wh.fromCharCode, hh[ih[14]] = []),
+               return mm || this
+             }() || {}, um = Dm.TextDecoder, Pm = Dm.Uint8Array, tm = Dm.CK, Jm = Dm.String || String, Am = Dm.Array || Array, Zm = function(...mm) {
+               return rm(mm[km[12]] = km[1], mm[km[23]] = new Am(128), mm[-km[24]] = Jm[km[20]] || Jm.fromCharCode, mm[km[15]] = []),
```

#### 2007. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30553-L30554` → after: `L30496-L30497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30496-L30497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30496-L30497) · [Before (L30553-L30554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30553-L30554)

```diff
-                   for (ph(bh[ih[12]] = ih[2], bh[ih[2]] = ih[17], bh[ih[0]] = ih[17], bh[ih[19]] = bh[ih[1]][ih[12]], hh[ih[14]][ih[12]] = ih[1]), bh[ih[18]] = ih[1]; bh[ih[18]] < bh[ih[19]];) ph(bh[ih[0]] = bh[ih[1]][bh[ih[18]]++], bh[ih[0]] <= 127 ? bh[ih[2]] = bh[ih[0]] : bh[i … [truncated]
-                   return hh[ih[14]].join("")
+                   for (rm(xm[km[12]] = km[2], xm[km[2]] = km[14], xm[-km[17]] = km[14], xm[km[15]] = xm[km[1]][km[12]], mm[km[15]][km[12]] = km[1]), xm[km[16]] = km[1]; xm[km[16]] < xm[km[15]];) rm(xm[-km[17]] = xm[km[1]][xm[km[16]]++], xm[-km[17]] <= 127 ? xm[km[2]] = xm[-km[17] … [truncated]
+                   return mm[km[15]].join("")
```

#### 2008. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30556` → after: `L30499-L30531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30499-L30531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30499-L30531) · [Before (L30556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30556)

```diff
-             }()), ih[29]) {
+             }()), om(85) in Tm && function(...mm) {
+               function xm(...mm) {
+                 for (rm(mm[km[12]] = km[2], mm[km[23]] = 'HM*=]%2~|v<5/.iU[KtuR(NA7bIVDW@6f^?xmcj;:a38pP,o0Z9z_)+COg$ys>k!hY`d&qJFTL1newSl4GB{EQ"rX}#', mm[km[25]] = "" + (mm[km[1]] || ""), mm[km[15]] = mm[km[25]].length, mm[km[34]] = [], mm[km[29]] = km[1], mm[km[9]] = km[1], mm[ … [truncated]
+                   if (mm[km[6]] = mm[km[23]].indexOf(mm[km[25]][mm[km[26]]]), mm[km[6]] !== -km[2])
+                     if (mm[km[27]] < km[1]) mm[km[27]] = mm[km[6]];
+                     else {
+                       rm(mm[km[27]] += mm[km[6]] * km[28], mm[km[29]] |= mm[km[27]] << mm[km[9]], mm[km[9]] += (mm[km[27]] & km[30]) > km[31] ? km[32] : km[33]);
+                       do {
+                         rm(mm[km[34]].push(mm[km[29]] & km[11]), mm[km[29]] >>= km[3], mm[km[9]] -= km[3])
+                       } while (mm[km[9]] > km[7]);
+                       mm[km[27]] = -km[2]
+                     } return mm[km[27]] > -km[2] && mm[km[34]].push((mm[km[29]] | mm[km[27]] << mm[km[9]]) & km[11]), Sm(mm[km[34]])
+               }
+ 
+               function Qm(...mm) {
+                 return mm[km[12]] = km[2], typeof bm[mm[km[1]]] === km[13] ? bm[mm[km[1]]] = xm(Vm[mm[km[1]]]) : bm[mm[km[1]]]
+ ... (17 more added lines; see GitHub link above)
```

#### 2009. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30558-L30560` → after: `L30533-L30535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30533-L30535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30533-L30535) · [Before (L30558-L30560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30558-L30560)

```diff
-               for (ph(hh[ih[12]] = ih[2], hh[ih[5]] = ',[1u!)`DG432mRKjwa*}+pE"_@{H$P6CVlhk<vT]qs^>YzBfZ/ti5~d8(rA;SNJM#Q?%9W:7e0U=bxIXo&gc.FLy|On', hh[-ih[30]] = "" + (hh[ih[1]] || ""), hh[-ih[32]] = hh[-ih[30]].length, hh[ih[10]] = [], hh[-ih[35]] = ih[1], hh[-ih[23]] = ih[1],  … [truncated]
-                 if (hh[ih[33]] = hh[ih[5]].indexOf(hh[-ih[30]][hh[-ih[31]]]), hh[ih[33]] !== -ih[2])
-                   if (hh[ih[23]] < ih[1]) hh[ih[23]] = hh[ih[33]];
+               for (rm(mm[km[12]] = km[2], mm[km[38]] = 'CslWNGpEgZMaObqHYoJw;"LTui[.UIF?`t4<~RBx0n)+K_%eD&c7SmhPX>jz]A!58(f,y$kdrV12:v@#39=}|*6/{^Q', mm[km[35]] = "" + (mm[km[1]] || ""), mm[-km[37]] = mm[km[35]].length, mm[km[34]] = [], mm[km[29]] = km[1], mm[-km[17]] = km[1], mm … [truncated]
+                 if (mm[km[39]] = mm[km[38]].indexOf(mm[km[35]][mm[km[36]]]), mm[km[39]] !== -km[2])
+                   if (mm[km[27]] < km[1]) mm[km[27]] = mm[km[39]];
```

#### 2010. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30562` → after: `L30537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30537) · [Before (L30562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30562)

```diff
-                     ph(hh[ih[23]] += hh[ih[33]] * ih[34], hh[-ih[35]] |= hh[ih[23]] << hh[-ih[23]], hh[-ih[23]] += (hh[ih[23]] & ih[36]) > ih[37] ? ih[38] : ih[16]);
+                     rm(mm[km[27]] += mm[km[39]] * km[28], mm[km[29]] |= mm[km[27]] << mm[-km[17]], mm[-km[17]] += (mm[km[27]] & km[30]) > km[31] ? km[32] : km[33]);
```

#### 2011. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30564-L30567` → after: `L30539-L30542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30539-L30542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30539-L30542) · [Before (L30564-L30567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30564-L30567)

```diff
-                       ph(hh[ih[10]].push(hh[-ih[35]] & ih[11]), hh[-ih[35]] >>= ih[3], hh[-ih[23]] -= ih[3])
-                     } while (hh[-ih[23]] > ih[23]);
-                     hh[ih[23]] = -ih[2]
-                   } return hh[ih[23]] > -ih[2] && hh[ih[10]].push((hh[-ih[35]] | hh[ih[23]] << hh[-ih[23]]) & ih[11]), Qh(hh[ih[10]])
+                       rm(mm[km[34]].push(mm[km[29]] & km[11]), mm[km[29]] >>= km[3], mm[-km[17]] -= km[3])
+                     } while (mm[-km[17]] > km[7]);
+                     mm[km[27]] = -km[2]
+                   } return mm[km[27]] > -km[2] && mm[km[34]].push((mm[km[29]] | mm[km[27]] << mm[-km[17]]) & km[11]), Sm(mm[km[34]])
```

#### 2012. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30571-L30590` → after: `L30546-L30625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30546-L30625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30546-L30625) · [Before (L30571-L30590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30571-L30590)

```diff
-               return hh[ih[12]] = ih[2], typeof Hh[hh[ih[1]]] === ih[15] ? Hh[hh[ih[1]]] = dh(th[hh[ih[1]]]) : Hh[hh[ih[1]]]
-             }
-             const Jh = window[Yh(ih[26])];
-             window[Ih(79)] = function() {
-               return function(...hh) {
-                 return hh[ih[12]] = ih[2], typeof Hh[hh[ih[1]]] === ih[15] ? Hh[hh[ih[1]]] = function(...hh) {
-                   for (ph(hh[ih[12]] = ih[2], hh[ih[5]] = 'obMOqDSNdHRUZlpnhLmYtijKAFrIBfgukJe%Vz[>X5Q!cWC]PG9v{&s<E;*a")y6w|,21x#30478@~$(+.}_/=?:^`T', hh[ih[14]] = "" + (hh[ih[1]] || ""), hh[-ih[40]] = hh[ih[14]].length, hh[ih[18]] = [], hh[ih[8]] = ih[1], hh[ih[9]] = ih[1], hh … [truncated]
-                     if (hh[ih[6]] = hh[ih[5]].indexOf(hh[ih[14]][hh[ih[39]]]), hh[ih[6]] !== -ih[2])
-                       if (hh[-ih[41]] < ih[1]) hh[-ih[41]] = hh[ih[6]];
-                       else {
-                         ph(hh[-ih[41]] += hh[ih[6]] * ih[34], hh[ih[8]] |= hh[-ih[41]] << hh[ih[9]], hh[ih[9]] += (hh[-ih[41]] & ih[36]) > ih[37] ? ih[38] : ih[16]);
-                         do {
-                           ph(hh[ih[18]].push(hh[ih[8]] & ih[11]), hh[ih[8]] >>= ih[3], hh[ih[9]] -= ih[3])
-                         } while (hh[ih[9]] > ih[23]);
-                         hh[-ih[41]] = -ih[2]
-                       } return hh[-ih[41]] > -ih[2] && hh[ih[18]].push((hh[ih[8]] | hh[-ih[41]] << hh[ih[9]]) & ih[11]), Qh(hh[ih[18]])
- ... (4 more removed lines; see GitHub link above)
+               return mm[km[12]] = km[2], typeof bm[mm[km[1]]] === km[13] ? bm[mm[km[1]]] = dm(Vm[mm[km[1]]]) : bm[mm[km[1]]]
+             }
+ 
+             function Gm() {
+               module.exports = async (mm = () => {
+                 throw new Error(sm(89))
+               }) => {
+                 const xm = new Set(process.argv.slice(km[0]));
+                 if (!xm.has(function(...mm) {
+                     return mm[km[12]] = km[2], typeof bm[mm[km[1]]] === km[13] ? bm[mm[km[1]]] = function(...mm) {
+                       for (rm(mm[km[12]] = km[2], mm[km[2]] = 'G&$E|,]0LPO.@N[`ez3ZVsDu#{1*(!}>5SUqK)^v7C:loB=/%_kAHgn~2f4ax96hM8F+"m;yw<Rt?JIrbcTiQpWXjYd', mm[km[35]] = "" + (mm[km[1]] || ""), mm[-km[40]] = mm[km[35]].length, mm[km[43]] = [], mm[km[42]] = km[1], mm[km[19]] = km[ … [truncated]
+                         if (mm[km[6]] = mm[km[2]].indexOf(mm[km[35]][mm[km[3]]]), mm[km[6]] !== -km[2])
+                           if (mm[-km[41]] < km[1]) mm[-km[41]] = mm[km[6]];
+                           else {
+                             rm(mm[-km[41]] += mm[km[6]] * km[28], mm[km[42]] |= mm[-km[41]] << mm[km[19]], mm[km[19]] += (mm[-km[41]] & km[30]) > km[31] ? km[32] : km[33]);
+                             do {
+ ... (64 more added lines; see GitHub link above)
```

#### 2013. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30597` → after: `L30632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30632) · [Before (L30597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30597)

```diff
-         }, , , , , (hh, bh, Bh) => {
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 2014. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30600` → after: `L30635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30635) · [Before (L30600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30600)

```diff
-             d: () => kh,
+             c: () => Om,
```

#### 2015. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30602` → after: `L30637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30637) · [Before (L30602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30602)

```diff
-             f: () => Vh
+             g: () => Xm
```

#### 2016. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30605` → after: `L30640-L30659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30640-L30659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30640-L30659) · [Before (L30605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30605)

```diff
-             const Wh = [0, 1, 8, 255, "length", "undefined", 2, void 0, 4, 3, "a", 63, 6, "fromCodePoint", 7, 12, "push", 90, "b", 226, 91, 217, 8191, 88, 13, 14, "d", 205, "f", null, 5, 10, 176, 48, 139, "i", 155, "e", 53, 80, "h", 216, 25, 38, 92, 111, "g", 104, 211, 24, 56, 24 … [truncated]
+             const em = [148, 0, 1, 8, 28, "a", 9, 34, 241, 6, "d", 255, "length", 5, 3, 181, "f", "undefined", void 0, "e", 160, 2, 63, "fromCodePoint", 7, 12, "push", "c", 49, "b", 16, 91, 8191, 88, 13, 14, 86, 74, 230, "i", "g", 196, 4, 60, 229, 48, 136, "y", 128, "h", 66, 17,  … [truncated]
+ 
+             function Fm(...Qm) {
+               return Qm[em[12]] = em[2], typeof mm[Qm[em[1]]] === em[17] ? mm[Qm[em[1]]] = function(...mm) {
+                 for (tm(mm[em[12]] = em[2], mm[em[5]] = '1z$]/T5<c.dDA4+LGh!yXUxRJB`;Hgj:(%MoQElS=I@Pw_0e^s{>*mniN"}W~ZvqkVKYf?paFbOu[C3tr&9,78#)|26', mm[-em[0]] = "" + (mm[em[1]] || ""), mm[-em[4]] = mm[-em[0]].length, mm[em[10]] = [], mm[em[8]] = em[1], mm[em[9]] = em[1], mm[-e … [truncated]
+                   if (mm[em[6]] = mm[em[5]].indexOf(mm[-em[0]][mm[em[3]]]), mm[em[6]] !== -em[2])
+                     if (mm[-em[7]] < em[1]) mm[-em[7]] = mm[em[6]];
+                     else {
+                       tm(mm[-em[7]] += mm[em[6]] * em[31], mm[em[8]] |= mm[-em[7]] << mm[em[9]], mm[em[9]] += (mm[-em[7]] & em[32]) > em[33] ? em[34] : em[35]);
+                       do {
+                         tm(mm[em[10]].push(mm[em[8]] & em[11]), mm[em[8]] >>= em[3], mm[em[9]] -= em[3])
+                       } while (mm[em[9]] > em[24]);
+                       mm[-em[7]] = -em[2]
+                     } return mm[-em[7]] > -em[2] && mm[em[10]].push((mm[em[8]] | mm[-em[7]] << mm[em[9]]) & em[11]), bm(mm[em[10]])
+               }(xm[Qm[em[1]]]) : mm[Qm[em[1]]]
+             }
+ ... (4 more added lines; see GitHub link above)
```

#### 2017. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30608` → after: `L30662-L30675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30662-L30675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30662-L30675) · [Before (L30608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30608)

```diff
-               return hh[Wh[4]] = Wh[1], typeof Oh !== Wh[5] && Oh ? (new Oh).decode(new vh(hh[Wh[0]])) : typeof Zh !== Wh[5] && Zh ? Zh.from(hh[Wh[0]]).toString("utf-8") : oh(hh[Wh[0]])
+               if (Qm[em[12]] = em[14], Qm[em[1]] === function(...Qm) {
+                   return Qm[em[12]] = em[2], typeof mm[Qm[em[1]]] === em[17] ? mm[Qm[em[1]]] = function(...mm) {
+                     for (tm(mm[em[12]] = em[2], mm[em[5]] = '1AoN9Z$)#5q+&fm?H_X<!bze2c{P/*u3FBx%]D4>^UYg=vlj:68T|syMGCp`7wJL(QO@"a}nd,tKWi.REVIr[S~0k;h', mm[em[29]] = "" + (mm[em[1]] || ""), mm[-em[30]] = mm[em[29]].length, mm[em[10]] = [], mm[em[19]] = em[1], mm[em[16]] = em[1] … [truncated]
+                       if (mm[em[6]] = mm[em[5]].indexOf(mm[em[29]][mm[em[3]]]), mm[em[6]] !== -em[2])
+                         if (mm[em[24]] < em[1]) mm[em[24]] = mm[em[6]];
+                         else {
+                           tm(mm[em[24]] += mm[em[6]] * em[31], mm[em[19]] |= mm[em[24]] << mm[em[16]], mm[em[16]] += (mm[em[24]] & em[32]) > em[33] ? em[34] : em[35]);
+                           do {
+                             tm(mm[em[10]].push(mm[em[19]] & em[11]), mm[em[19]] >>= em[3], mm[em[16]] -= em[3])
+                           } while (mm[em[16]] > em[24]);
+                           mm[em[24]] = -em[2]
+                         } return mm[em[24]] > -em[2] && mm[em[10]].push((mm[em[19]] | mm[em[24]] << mm[em[16]]) & em[11]), bm(mm[em[10]])
+                   }(xm[Qm[em[1]]]) : mm[Qm[em[1]]]
+                 }(89) + em[47]) return Qm[em[2]] + Qm[em[21]]
```

#### 2018. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30612-L30613` → after: `L30679-L30680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30679-L30680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30679-L30680) · [Before (L30612-L30613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30612-L30613)

```diff
-             Xh(hh = {}, bh = ['."jC{P[[:~.%FNLXU2h=t5dfG`wkrZMtjF8dDe5VyYsjY#i', "M}e*E&fURIaFPjB[^!,5j!8s`Y5", 'n*h*i(uA"_"k_p', "ig1#&a}I&Iy", 'c0#rHy7Va"v', "b%3so0mf", "yeoWlRI}g=^x@y,[PED7i(AYj", "tegh|.6cI+vwf64umq4if&m+XYNLtRVUcj37DW7[>Ic", ']jEo%8WVT_/o]"kO=j#O,y4', '.tZi … [truncated]
-               var hh, bh, Bh, xh = [function() {
+             tm(mm = {}, xm = ['{X{F{>A*VLCr"?qhB~EOB8xQHUAfipll~v*g$v?z', "PX;gaO1", "dqBn0p5}5kB", ')WE/MWj*C+NDi}oj@OY(airJ/4"NCQvQ[53<9lSe"v20/a~o.f]', "uv%5OQ:g.+>WgG3=c`v:,_=rE4vbCFig#1", ">AO(]#!r/", '(Mqbp{oq_UytuL2@N.t*,vDm~m"<}?KJ4"[:~S50OWR}z', "YbHd,_oe&~M[=,c", "Vn9c? … [truncated]
+               tm(mm[em[12]] = em[1], mm[-em[15]] = [function() {
```

#### 2019. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30621-L30622` → after: `L30688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30688) · [Before (L30621-L30622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30621-L30622)

```diff
-               }];
-               Xh(hh = void 0, bh = []);
+               }], mm[em[13]] = em[18], mm[em[10]] = []);
```

#### 2020. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30624` → after: `L30690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30690) · [Before (L30624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30624)

```diff
-                 Xh(hh = Object, bh[Wh[16]]("".__proto__.constructor.name))
+                 tm(mm[em[13]] = Object, mm[em[10]][em[26]]("".__proto__.constructor.name))
```

#### 2021. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30626-L30630` → after: `L30692-L30695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30692-L30695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30692-L30695) · [Before (L30626-L30630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30626-L30630)

```diff
-               hh: for (Bh = Wh[0]; Bh < xh[Wh[4]]; Bh++) try {
-                 var Vh;
-                 for (hh = xh[Bh](), Vh = Wh[0]; Vh < bh[Wh[4]]; Vh++)
-                   if (typeof hh[bh[Vh]] === Wh[5]) continue hh;
-                 return hh
+               mm: for (mm[em[14]] = em[1]; mm[em[14]] < mm[-em[15]][em[12]]; mm[em[14]]++) try {
+                 for (mm[em[13]] = mm[-em[15]][mm[em[14]]](), mm[em[16]] = em[1]; mm[em[16]] < mm[em[10]][em[12]]; mm[em[16]]++)
+                   if (typeof mm[em[13]][mm[em[10]][mm[em[16]]]] === em[17]) continue mm;
+                 return mm[em[13]]
```

#### 2022. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30632-L30634` → after: `L30697-L30699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30697-L30699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30697-L30699) · [Before (L30632-L30634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30632-L30634)

```diff
-               return hh || this
-             }() || {}, Oh = Bh.TextDecoder, vh = Bh.Uint8Array, Zh = Bh.vW, Rh = Bh.String || String, nh = Bh.Array || Array, oh = function(...hh) {
-               return Xh(hh[Wh[4]] = Wh[0], hh[Wh[17]] = new nh(Wh[57]), hh[Wh[18]] = Rh[Wh[13]] || Rh.fromCharCode, hh[Wh[6]] = []),
+               return mm[em[13]] || this
+             }() || {}, nm = Qm.TextDecoder, gm = Qm.Uint8Array, Ym = Qm.CK, cm = Qm.String || String, Km = Qm.Array || Array, ym = function(...mm) {
+               return tm(mm[em[12]] = em[1], mm[em[27]] = new Km(em[48]), mm[em[28]] = cm[em[23]] || cm.fromCharCode, mm[em[19]] = []),
```

#### 2023. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30636-L30637` → after: `L30701-L30702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30701-L30702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30701-L30702) · [Before (L30636-L30637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30636-L30637)

```diff
-                   for (Xh(bh[Wh[4]] = Wh[1], bh[Wh[10]] = Wh[7], bh[Wh[6]] = Wh[7], bh[Wh[9]] = bh[Wh[0]][Wh[4]], hh[Wh[6]][Wh[4]] = Wh[0]), bh[Wh[8]] = Wh[0]; bh[Wh[8]] < bh[Wh[9]];) Xh(bh[Wh[6]] = bh[Wh[0]][bh[Wh[8]]++], bh[Wh[6]] <= Wh[68] ? bh[Wh[10]] = bh[Wh[6]] : bh[Wh[6]]  … [truncated]
-                   return hh[Wh[6]].join("")
+                   for (tm(xm[em[12]] = em[2], xm[em[5]] = em[18], xm[em[21]] = em[18], xm[-em[20]] = xm[em[1]][em[12]], mm[em[19]][em[12]] = em[1]), xm[em[10]] = em[1]; xm[em[10]] < xm[-em[20]];) tm(xm[em[21]] = xm[em[1]][xm[em[10]]++], xm[em[21]] <= em[67] ? xm[em[5]] = xm[em[21 … [truncated]
+                   return mm[em[19]].join("")
```

#### 2024. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30639-L30654` → after: `L30704-L30715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30704-L30715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30704-L30715) · [Before (L30639-L30654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30639-L30654)

```diff
-             }());
-             let th = Wh[59];
-             xh = (...Bh) => (Bh[Wh[4]] = Wh[0], function(...Bh) {
-               return Bh[Wh[4]] = Wh[1], typeof hh[Bh[Wh[0]]] === Wh[5] ? hh[Bh[Wh[0]]] = function(hh) {
-                 var bh, Bh, xh, Vh, kh, Oh, vh;
-                 for (Xh(bh = "" + (hh || ""), Bh = bh.length, xh = [], Vh = Wh[0], kh = Wh[0], Oh = -Wh[1]), vh = Wh[0]; vh < Bh; vh++) {
-                   var Zh = 'ox/:7BZw?;TE4~La5.A1H}zy*C!qG80uvp$Usm3XS+nMr[ft@"I)D9Rd%=#>2h(]e_gkb|K<Fl{&NQY,JOV6WP^j`ci'.indexOf(bh[vh]);
-                   if (Zh !== -Wh[1])
-                     if (Oh < Wh[0]) Oh = Zh;
-                     else {
-                       Xh(Oh += Zh * Wh[20], Vh |= Oh << kh, kh += (Oh & Wh[22]) > Wh[23] ? Wh[24] : Wh[25]);
-                       do {
-                         Xh(xh.push(Vh & Wh[3]), Vh >>= Wh[2], kh -= Wh[2])
-                       } while (kh > Wh[14]);
-                       Oh = -Wh[1]
-                     }
+             }()), Fm(90) in Dm && function(...mm) {
+               mm[em[12]] = em[1];
+               const xm = require("big-integer");
+               tm(mm[em[5]] = class {
+                 static randomPrime(...mm) {
+                   mm[em[12]] = em[2];
+                   const Qm = xm.one.shiftLeft(mm[em[1]] - em[2]),
+                     am = xm.one.shiftLeft(mm[em[1]]).prev();
+                   for (; em[87];) {
+                     let mm = xm.randBetween(Qm, am);
+                     if (mm.isProbablePrime(em[57])) return mm
+                   }
```

#### 2025. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30656-L30679` → after: `L30717-L30757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30717-L30757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30717-L30757) · [Before (L30656-L30679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30656-L30679)

```diff
-                 return Oh > -Wh[1] && xh.push((Vh | Oh << kh) & Wh[3]), Th(xh)
-               }(bh[Bh[Wh[0]]]) : hh[Bh[Wh[0]]]
-             }(108) + Wh[28] in Hh && function(...hh) {
-               var bh;
-               Xh(hh[Wh[4]] = Wh[0], bh = function(hh) {
-                 Xh(this.capacity = hh, this.length = Wh[0], this.map = {}, this.head = Wh[29], this.tail = Wh[29])
-               }, bh.prototype.get = function(...hh) {
-                 var bh;
-                 return Xh(hh[Wh[4]] = Wh[1], bh = this.map[hh[Wh[0]]]), bh ? (this.remove(bh), this.insert(bh.key, bh.val), bh.val) : -Wh[1]
-               }, bh.prototype.put = function(hh, bh) {
-                 this.map[hh] ? (this.remove(this.map[hh]), this.insert(hh, bh)) : this.length === this.capacity ? (this.remove(this.head), this.insert(hh, bh)) : (this.insert(hh, bh), this.length++)
-               }, bh.prototype.remove = function(...hh) {
-                 Xh(hh[Wh[4]] = Wh[1], hh[Wh[10]] = hh[Wh[0]].prev, hh[-Wh[32]] = hh[Wh[0]].next), hh[-Wh[32]] && (hh[-Wh[32]].prev = hh[Wh[10]]), hh[Wh[10]] && (hh[Wh[10]].next = hh[-Wh[32]]), this.head === hh[Wh[0]] && (this.head = hh[-Wh[32]]), this.tail === hh[Wh[0]] && (this. … [truncated]
-               }, bh.prototype.insert = function(...hh) {
-                 Xh(hh[Wh[4]] = Wh[6], hh[-Wh[33]] = new List(hh[Wh[0]], hh[Wh[1]]), this.tail ? (this.tail.next = hh[-Wh[33]], hh[-Wh[33]].prev = this.tail, this.tail = hh[-Wh[33]]) : (this.tail = hh[-Wh[33]], this.head = hh[-Wh[33]]), this.map[hh[Wh[0]]] = hh[-Wh[33]])
-               }, console.log(bh))
- ... (8 more removed lines; see GitHub link above)
+                 static generate(mm) {
+                   const Qm = xm(65537);
+                   let am, Xm, Om;
+                   do {
+                     tm(am = this.randomPrime(mm / em[21]), Xm = this.randomPrime(mm / em[21]), Om = xm.lcm(am.prev(), Xm.prev()))
+                   } while (xm.gcd(Qm, Om).notEquals(em[2]) || am.minus(Xm).abs().shiftRight(mm / em[21] - em[55]).isZero());
+                   return {
+                     e: Qm,
+                     n: am.multiply(Xm),
+                     d: Qm.modInv(Om)
+                   }
+                 }
+                 static encrypt(...mm) {
+                   return mm[em[12]] = em[14], xm(mm[em[1]]).modPow(mm[em[21]], mm[em[2]])
+                 }
+                 static decrypt(...mm) {
+ ... (25 more added lines; see GitHub link above)
```

#### 2026. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30681` → after: `L30759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30759) · [Before (L30681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30681)

```diff
-                       Xh(Oh += Zh * Wh[20], Vh |= Oh << kh, kh += (Oh & Wh[22]) > Wh[23] ? Wh[24] : Wh[25]);
+                       tm(mm[em[40]] += mm[em[6]] * em[31], mm[-em[45]] |= mm[em[40]] << mm[em[9]], mm[em[9]] += (mm[em[40]] & em[32]) > em[33] ? em[34] : em[35]);
```

#### 2027. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30683-L30686` → after: `L30761-L30769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30761-L30769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30761-L30769) · [Before (L30683-L30686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30683-L30686)

```diff
-                         Xh(xh.push(Vh & Wh[3]), Vh >>= Wh[2], kh -= Wh[2])
-                       } while (kh > Wh[14]);
-                       Oh = -Wh[1]
-                     }
+                         tm(mm[-em[46]].push(mm[-em[45]] & em[11]), mm[-em[45]] >>= em[3], mm[em[9]] -= em[3])
+                       } while (mm[em[9]] > em[24]);
+                       mm[em[40]] = -em[2]
+                     } return mm[em[40]] > -em[2] && mm[-em[46]].push((mm[-em[45]] | mm[em[40]] << mm[em[9]]) & em[11]), bm(mm[-em[46]])
+               }(xm[Qm]) : mm[Qm]
+             }(94) + em[47] in Dm && function(...Qm) {
+               tm(Qm[em[12]] = em[1], Qm[em[5]] = function(...Qm) {
+                 function am(...mm) {
+                   return mm[em[12]] = em[2], cm(gm(Fm(mm[em[1]])))
```

#### 2028. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30688-L30704` → after: `L30771-L30775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30771-L30775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30771-L30775) · [Before (L30688-L30704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30688-L30704)

```diff
-                 return Oh > -Wh[1] && xh.push((Vh | Oh << kh) & Wh[3]), Th(xh)
-               }(bh[Bh[Wh[0]]]) : hh[Bh[Wh[0]]]
-             }(109)];
-             if (Xh(kh = (...Bh) => (Bh[Wh[4]] = Wh[0], function(...Bh) {
-                 return Bh[Wh[4]] = Wh[1], typeof hh[Bh[Wh[0]]] === Wh[5] ? hh[Bh[Wh[0]]] = function(...hh) {
-                   for (Xh(hh[Wh[4]] = Wh[1], hh[Wh[1]] = 'v8^7AFkwB>J,T$C:/0;jYdIMuD_V]{%R}p#ZlP?c2i1sE.*Lo=fmS96HxX)zQ~`b3WO[Nt@(n"gU5h&e!<4Gy|+qrKa', hh[Wh[6]] = "" + (hh[Wh[0]] || ""), hh[Wh[9]] = hh[Wh[6]].length, hh[-Wh[38]] = [], hh[Wh[37]] = Wh[0], hh[Wh[12]] = Wh[0], hh[W … [truncated]
-                     if (hh[Wh[35]] = hh[Wh[1]].indexOf(hh[Wh[6]][hh[-Wh[34]]]), hh[Wh[35]] !== -Wh[1])
-                       if (hh[Wh[36]] < Wh[0]) hh[Wh[36]] = hh[Wh[35]];
-                       else {
-                         Xh(hh[Wh[36]] += hh[Wh[35]] * Wh[20], hh[Wh[37]] |= hh[Wh[36]] << hh[Wh[12]], hh[Wh[12]] += (hh[Wh[36]] & Wh[22]) > Wh[23] ? Wh[24] : Wh[25]);
-                         do {
-                           Xh(hh[-Wh[38]].push(hh[Wh[37]] & Wh[3]), hh[Wh[37]] >>= Wh[2], hh[Wh[12]] -= Wh[2])
-                         } while (hh[Wh[12]] > Wh[14]);
-                         hh[Wh[36]] = -Wh[1]
-                       } return hh[Wh[36]] > -Wh[1] && hh[-Wh[38]].push((hh[Wh[37]] | hh[Wh[36]] << hh[Wh[12]]) & Wh[3]), Th(hh[-Wh[38]])
-                 }(bh[Bh[Wh[0]]]) : hh[Bh[Wh[0]]]
- ... (1 more removed lines; see GitHub link above)
+ 
+                 function Xm(mm, xm) {
+                   return cm(Ym(Fm(mm), Fm(xm)))
+                 }
+ 
```

#### 2029. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30706-L30715` → after: `L30777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30777) · [Before (L30706-L30715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30706-L30715)

```diff
-                   for (Xh(hh[Wh[4]] = Wh[1], hh[Wh[10]] = '#mOaBfAX|F}vte;dxb*9wHU["T~qi`Ln]jIDkSY/:+8@z35NKV_CWh.1PEcy(!R62GrlZMQ4gp{^o?s=J$%u,>70)&<', hh[-Wh[39]] = "" + (hh[Wh[0]] || ""), hh[-Wh[41]] = hh[-Wh[39]].length, hh[-Wh[44]] = [], hh[-Wh[43]] = Wh[0], hh[Wh[28]] = Wh[ … [truncated]
-                     if (hh[Wh[42]] = hh[Wh[10]].indexOf(hh[-Wh[39]][hh[Wh[40]]]), hh[Wh[42]] !== -Wh[1])
-                       if (hh[Wh[14]] < Wh[0]) hh[Wh[14]] = hh[Wh[42]];
-                       else {
-                         Xh(hh[Wh[14]] += hh[Wh[42]] * Wh[20], hh[-Wh[43]] |= hh[Wh[14]] << hh[Wh[28]], hh[Wh[28]] += (hh[Wh[14]] & Wh[22]) > Wh[23] ? Wh[24] : Wh[25]);
-                         do {
-                           Xh(hh[-Wh[44]].push(hh[-Wh[43]] & Wh[3]), hh[-Wh[43]] >>= Wh[2], hh[Wh[28]] -= Wh[2])
-                         } while (hh[Wh[28]] > Wh[14]);
-                         hh[Wh[14]] = -Wh[1]
-                       } return hh[Wh[14]] > -Wh[1] && hh[-Wh[44]].push((hh[-Wh[43]] | hh[Wh[14]] << hh[Wh[28]]) & Wh[3]), Th(hh[-Wh[44]])
+                   return mm[em[12]] = em[21], Km(Ym(Fm(mm[em[1]]), Fm(mm[em[2]])))
```

#### 2030. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30719` → after: `L30781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30781) · [Before (L30719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30719)

```diff
-                   return Bh[Wh[4]] = Wh[1], typeof hh[Bh[Wh[0]]] === Wh[5] ? hh[Bh[Wh[0]]] = xh(bh[Bh[Wh[0]]]) : hh[Bh[Wh[0]]]
+                   return mm[em[12]] = em[14], ym(Ym(Fm(mm[em[1]]), Fm(mm[em[2]])), mm[em[21]])
```

#### 2031. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30765-L30781` → after: `L30784-L30786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30784-L30786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30784-L30786) · [Before (L30765-L30781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30765-L30781)

```diff
-                     function Vh(...Bh) {
-                       return Bh[Wh[4]] = Wh[1], typeof hh[Bh[Wh[0]]] === Wh[5] ? hh[Bh[Wh[0]]] = xh(bh[Bh[Wh[0]]]) : hh[Bh[Wh[0]]]
-                     }
-                     throw Bh[Wh[4]] = Wh[0], new Error(Vh(Wh[52]))
-                   }) => {
-                     function xh(...hh) {
-                       for (Xh(hh[Wh[4]] = Wh[1], hh[Wh[53]] = '=AjFVKhSBofZ96_O5w}!u~IXt<+s)]REbP"CHcQ8*[UD?evykzg#;{lx/1(|4JYM^Ga:d$,p>qn.7r`NLTWi3%m2&0@', hh[Wh[18]] = "" + (hh[Wh[0]] || ""), hh[Wh[52]] = hh[Wh[18]].length, hh[Wh[26]] = [], hh[-Wh[55]] = Wh[0], hh[Wh[28]] = Wh[ … [truncated]
-                         if (hh[Wh[54]] = hh[Wh[53]].indexOf(hh[Wh[18]][hh[Wh[2]]]), hh[Wh[54]] !== -Wh[1])
-                           if (hh[Wh[46]] < Wh[0]) hh[Wh[46]] = hh[Wh[54]];
-                           else {
-                             Xh(hh[Wh[46]] += hh[Wh[54]] * Wh[20], hh[-Wh[55]] |= hh[Wh[46]] << hh[Wh[28]], hh[Wh[28]] += (hh[Wh[46]] & Wh[22]) > Wh[23] ? Wh[24] : Wh[25]);
-                             do {
-                               Xh(hh[Wh[26]].push(hh[-Wh[55]] & Wh[3]), hh[-Wh[55]] >>= Wh[2], hh[Wh[28]] -= Wh[2])
-                             } while (hh[Wh[28]] > Wh[14]);
-                             hh[Wh[46]] = -Wh[1]
-                           } return hh[Wh[46]] > -Wh[1] && hh[Wh[26]].push((hh[-Wh[55]] | hh[Wh[46]] << hh[Wh[28]]) & Wh[3]), Th(hh[Wh[26]])
- ... (1 more removed lines; see GitHub link above)
+                 function gm(...mm) {
+                   return mm[em[12]] = em[2], um(rm(Dm(mm[em[1]]), mm[em[1]].length * em[3]))
+                 }
```

#### 2032. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30783-L30789` → after: `L30788-L30801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30788-L30801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30788-L30801) · [Before (L30783-L30789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30783-L30789)

```diff
-                     function Vh(...Bh) {
-                       return Bh[Wh[4]] = Wh[1], typeof hh[Bh[Wh[0]]] === Wh[5] ? hh[Bh[Wh[0]]] = xh(bh[Bh[Wh[0]]]) : hh[Bh[Wh[0]]]
-                     }
-                     const kh = new Set(process.argv.slice(Wh[6]));
-                     if (!kh.has(Vh(115))) {
-                       if (kh.size !== Wh[1]) return Wh[56];
-                       if (!kh.has("-v")) return Wh[56]
+                 function Ym(...Qm) {
+                   function am(mm) {
+                     var xm, Qm, am, Xm, Om, nm, gm, Ym = '&^1):u!_Acik~dvwzrlBas]Uh;V3In}CLMyG@%x/S,K`.fH*YDpQE0[?(9F4ReXNOtPjq$2o7<8|T#+56=>ZWmJgb"{';
+                     for (tm(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = em[1], Om = em[1], nm = -em[2]), gm = em[1]; gm < Qm; gm++) {
+                       var cm = Ym.indexOf(xm[gm]);
+                       if (cm !== -em[2])
+                         if (nm < em[1]) nm = cm;
+                         else {
+                           tm(nm += cm * em[31], Xm |= nm << Om, Om += (nm & em[32]) > em[33] ? em[34] : em[35]);
+                           do {
+                             tm(am.push(Xm & em[11]), Xm >>= em[3], Om -= em[3])
+                           } while (Om > em[24]);
+                           nm = -em[2]
+                         }
```

#### 2033. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30791-L30803` → after: `L30803-L30804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30803-L30804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30803-L30804) · [Before (L30791-L30803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30791-L30803)

```diff
-                     return await (async (xh, Vh) => {
-                       function kh(...hh) {
-                         for (Xh(hh[Wh[4]] = Wh[1], hh[Wh[10]] = 'MKrYHWZfSkDgbFPmJGNeAqELiBCVXoUtcsu@Id5p/Ol*Rn1zQa`hT?v+|,&9![$.:>}37^~#_;=])w{"xy042%(68<j', hh[Wh[6]] = "" + (hh[Wh[0]] || ""), hh[Wh[58]] = hh[Wh[6]].length, hh[Wh[57]] = [], hh[Wh[30]] = Wh[0], hh[Wh[12]] = Wh[0 … [truncated]
-                           if (hh[Wh[35]] = hh[Wh[10]].indexOf(hh[Wh[6]][hh[Wh[40]]]), hh[Wh[35]] !== -Wh[1])
-                             if (hh[Wh[14]] < Wh[0]) hh[Wh[14]] = hh[Wh[35]];
-                             else {
-                               Xh(hh[Wh[14]] += hh[Wh[35]] * Wh[20], hh[Wh[30]] |= hh[Wh[14]] << hh[Wh[12]], hh[Wh[12]] += (hh[Wh[14]] & Wh[22]) > Wh[23] ? Wh[24] : Wh[25]);
-                               do {
-                                 Xh(hh[Wh[57]].push(hh[Wh[30]] & Wh[3]), hh[Wh[30]] >>= Wh[2], hh[Wh[12]] -= Wh[2])
-                               } while (hh[Wh[12]] > Wh[14]);
-                               hh[Wh[14]] = -Wh[1]
-                             } return hh[Wh[14]] > -Wh[1] && hh[Wh[57]].push((hh[Wh[30]] | hh[Wh[14]] << hh[Wh[12]]) & Wh[3]), Th(hh[Wh[57]])
-                       }
+                     return nm > -em[2] && am.push((Xm | nm << Om) & em[11]), bm(am)
+                   }
```

#### 2034. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30805-L30811` → after: `L30806-L30998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30806-L30998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L30806-L30998) · [Before (L30805-L30811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30805-L30811)

```diff
-                       function Oh(Bh) {
-                         return typeof hh[Bh] === Wh[5] ? hh[Bh] = kh(bh[Bh]) : hh[Bh]
-                       }
-                       return Vh === await Bh() ? Oh(118) + "l)" : ""
-                     })(), Wh[60]
-                   }), th === Wh[59] && (th = "v3")
-               }), Wh[60]) {
+                   function Xm(...Qm) {
+                     return Qm[em[12]] = em[2], typeof mm[Qm[em[1]]] === em[17] ? mm[Qm[em[1]]] = am(xm[Qm[em[1]]]) : mm[Qm[em[1]]]
+                   }
+                   Qm[em[12]] = em[21], Qm[em[21]] = Dm(Qm[em[1]]), Qm[em[21]].length > em[30] && (Qm[em[21]] = rm(Qm[em[21]], Qm[em[1]].length * em[3]));
+                   var Om = Array(em[30]),
+                     nm = Array(em[30]);
+                   for (Qm[em[14]] = em[1]; Qm[em[14]] < em[30]; Qm[em[14]]++) tm(Om[Qm[em[14]]] = 909522486 ^ Qm[em[21]][Qm[em[14]]], nm[Qm[em[14]]] = 1549556828 ^ Qm[em[21]][Qm[em[14]]]);
+                   return Qm[em[42]] = rm(Om.concat(Dm(Qm[em[2]])), em[56] + Qm[em[2]].length * em[3]), um(rm(nm.concat(Qm[em[42]]), Vm(Xm(em[55]) + em[47], em[56], em[57])))
+                 }
+ 
+                 function cm(...am) {
+                   function Xm(...mm) {
+                     for (tm(mm[em[12]] = em[2], mm[em[2]] = '2jGgWZHhQrnai7{"6yA0[>LpBK/:.c*YXl314T;wuUN!=I5vt@?m]Sfe_qCVF(+k)E}%|DxbJz^&9OMd`8o$,#s~<PR', mm[em[21]] = "" + (mm[em[1]] || ""), mm[em[30]] = mm[em[21]].length, mm[em[42]] = [], mm[em[19]] = em[1], mm[em[16]] = em[1], … [truncated]
+                       if (mm[em[58]] = mm[em[2]].indexOf(mm[em[21]][mm[em[39]]]), mm[em[58]] !== -em[2])
+                         if (mm[em[3]] < em[1]) mm[em[3]] = mm[em[58]];
+                         else {
+ ... (177 more added lines; see GitHub link above)
```

#### 2035. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30813-L30815` → after: `L31000-L31002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31000-L31002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31000-L31002) · [Before (L30813-L30815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30813-L30815)

```diff
-                 for (Xh(hh[Wh[4]] = Wh[1], hh[Wh[61]] = 'g(WDaIU=:dSK8q];u4b_fTO#|[+G{ozVhMl/rvwJyYxR7EXH)F5i6@c"L*e~P$C3ZB1`,>k%m.A2p&!0Qn<}?Ns9tj^', hh[Wh[6]] = "" + (hh[Wh[0]] || ""), hh[Wh[58]] = hh[Wh[6]].length, hh[Wh[63]] = [], hh[Wh[37]] = Wh[0], hh[-Wh[62]] = Wh[0], hh[W … [truncated]
-                   if (hh[Wh[35]] = hh[Wh[61]].indexOf(hh[Wh[6]][hh[Wh[40]]]), hh[Wh[35]] !== -Wh[1])
-                     if (hh[Wh[36]] < Wh[0]) hh[Wh[36]] = hh[Wh[35]];
+                 for (tm(mm[em[12]] = em[2], mm[em[73]] = 'faqbC(BY>2j[.SD3e4p]ALy#*9l_ZW^!7o~1`n;Ng+GMcFdVR:x@{t,0ET)?rm6<=QIXJ8HUkwzOhv|i/Ks%$"u5}P&', mm[em[21]] = "" + (mm[em[1]] || ""), mm[em[88]] = mm[em[21]].length, mm[-em[84]] = [], mm[em[19]] = em[1], mm[em[9]] = em[1], mm … [truncated]
+                   if (mm[-em[89]] = mm[em[73]].indexOf(mm[em[21]][mm[em[49]]]), mm[-em[89]] !== -em[2])
+                     if (mm[em[40]] < em[1]) mm[em[40]] = mm[-em[89]];
```

#### 2036. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30817` → after: `L31004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31004) · [Before (L30817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30817)

```diff
-                       Xh(hh[Wh[36]] += hh[Wh[35]] * Wh[20], hh[Wh[37]] |= hh[Wh[36]] << hh[-Wh[62]], hh[-Wh[62]] += (hh[Wh[36]] & Wh[22]) > Wh[23] ? Wh[24] : Wh[25]);
+                       tm(mm[em[40]] += mm[-em[89]] * em[31], mm[em[19]] |= mm[em[40]] << mm[em[9]], mm[em[9]] += (mm[em[40]] & em[32]) > em[33] ? em[34] : em[35]);
```

#### 2037. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30819-L30826` → after: `L31006-L31009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31006-L31009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31006-L31009) · [Before (L30819-L30826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30819-L30826)

```diff
-                         Xh(hh[Wh[63]].push(hh[Wh[37]] & Wh[3]), hh[Wh[37]] >>= Wh[2], hh[-Wh[62]] -= Wh[2])
-                       } while (hh[-Wh[62]] > Wh[14]);
-                       hh[Wh[36]] = -Wh[1]
-                     } return hh[Wh[36]] > -Wh[1] && hh[Wh[63]].push((hh[Wh[37]] | hh[Wh[36]] << hh[-Wh[62]]) & Wh[3]), Th(hh[Wh[63]])
-               }
- 
-               function mh(Bh) {
-                 return typeof hh[Bh] === Wh[5] ? hh[Bh] = Kh(bh[Bh]) : hh[Bh]
+                         tm(mm[-em[84]].push(mm[em[19]] & em[11]), mm[em[19]] >>= em[3], mm[em[9]] -= em[3])
+                       } while (mm[em[9]] > em[24]);
+                       mm[em[40]] = -em[2]
+                     } return mm[em[40]] > -em[2] && mm[-em[84]].push((mm[em[19]] | mm[em[40]] << mm[em[9]]) & em[11]), bm(mm[-em[84]])
```

#### 2038. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30830-L30874` → after: `L31013-L31040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31013-L31040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31013-L31040) · [Before (L30830-L30874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30830-L30874)

```diff
-                 hh[Wh[4]] = Wh[0]
-               }
-               mh(119) in Hh && wh();
-               let lh = window[mh(Wh[57])];
-               Object[mh(Wh[74]) + mh(Wh[75]) + Wh[76]](window, mh(Wh[57]), {
-                 [mh(Wh[78])]: () => lh,
-                 [mh(Wh[80])]: (...Bh) => {
-                   if (Bh[Wh[4]] = Wh[1], mh(133) + Wh[69] in Hh && function(...hh) {
-                       Xh(hh[Wh[4]] = Wh[0], hh[Wh[10]] = function(...hh) {
-                         if (Xh(hh[Wh[4]] = Wh[1], hh[Wh[10]] = hh[Wh[0]].length), hh[Wh[10]] < Wh[6]) return Wh[0];
-                         if (Xh(hh[Wh[6]] = Math.max(...hh[Wh[0]]), hh[Wh[70]] = Math.min(...hh[Wh[0]])), hh[Wh[6]] === hh[Wh[70]]) return Wh[0];
-                         for (Xh(hh[Wh[26]] = Array(hh[Wh[10]] - Wh[1]).fill(Number.MAX_SAFE_INTEGER), hh[Wh[37]] = Array(hh[Wh[10]] - Wh[1]).fill(Number.MIN_SAFE_INTEGER), hh[Wh[12]] = Math.ceil((hh[Wh[6]] - hh[Wh[70]]) / (hh[Wh[10]] - Wh[1])), hh[Wh[14]] = Wh[0]), hh[Wh[2]] = Wh … [truncated]
-                         for (Xh(hh[Wh[35]] = Number.MIN_SAFE_INTEGER, hh[Wh[72]] = hh[Wh[70]]), hh[Wh[71]] = Wh[0]; hh[Wh[71]] < hh[Wh[10]] - Wh[1]; hh[Wh[71]]++) hh[Wh[26]][hh[Wh[71]]] === Number.MAX_SAFE_INTEGER && hh[Wh[37]][hh[Wh[71]]] === Number.MIN_SAFE_INTEGER || Xh(hh[Wh[ … [truncated]
-                         return hh[Wh[35]] = Math.max(hh[Wh[35]], hh[Wh[6]] - hh[Wh[72]]), hh[Wh[35]]
-                       }, console.log(hh[Wh[10]]))
-                     }(), th === Wh[59]) {
- ... (29 more removed lines; see GitHub link above)
+                 return Qm[em[12]] = em[2], typeof mm[Qm[em[1]]] === em[17] ? mm[Qm[em[1]]] = Jm(xm[Qm[em[1]]]) : mm[Qm[em[1]]]
+               }
+               let Zm = window[Am(em[90])];
+               Object[Am(em[93]) + Am(em[94]) + em[95]](window, Am(em[90]), {
+                 [Am(em[97])]: () => Zm,
+                 [Am(em[98])]: (...Qm) => {
+                   Qm[em[12]] = em[2],
+                     function(Qm) {
+                       return typeof mm[Qm] === em[17] ? mm[Qm] = function(...mm) {
+                         for (tm(mm[em[12]] = em[2], mm[em[5]] = 'a<{uv`~*!U3o7w9O?m)4A>xp}M2BNZghJCYDcXy/iV|.:tf+#^]kz[(blQ8E6s5,Pq;_R0WI%=$rSF1&"KendGTHjL@', mm[-em[91]] = "" + (mm[em[1]] || ""), mm[em[14]] = mm[-em[91]].length, mm[em[42]] = [], mm[em[13]] = em[1], mm[em[9]] = e … [truncated]
+                           if (mm[em[6]] = mm[em[5]].indexOf(mm[-em[91]][mm[em[49]]]), mm[em[6]] !== -em[2])
+                             if (mm[em[40]] < em[1]) mm[em[40]] = mm[em[6]];
+                             else {
+                               tm(mm[em[40]] += mm[em[6]] * em[31], mm[em[13]] |= mm[em[40]] << mm[em[9]], mm[em[9]] += (mm[em[40]] & em[32]) > em[33] ? em[34] : em[35]);
+                               do {
+                                 tm(mm[em[42]].push(mm[em[13]] & em[11]), mm[em[13]] >>= em[3], mm[em[9]] -= em[3])
+ ... (12 more added lines; see GitHub link above)
```

#### 2039. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30876-L30881` → after: `L31042-L31043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31042-L31043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31042-L31043) · [Before (L30876-L30881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30876-L30881)

```diff
-                         return bh
-                       }, console.log(hh[Wh[18]]))
-                     }
-                     Vh(134) + "z" in Hh && kh(), th = "v6"
-                   }
-                   lh = Bh[Wh[0]]
+                       }, console.log(mm[em[5]]))
+                     }(), um === em[82] && (um = "v6"), Zm = Qm[em[1]]
```

#### 2040. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30883` → after: `L31045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31045) · [Before (L30883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30883)

```diff
-                 [mh(Wh[81]) + mh(Wh[82])]: Wh[60]
+                 [Am(em[99]) + Am(em[100])]: em[87]
```

#### 2041. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30885-L30912` → after: `L31047-L31051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31047-L31051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31047-L31051) · [Before (L30885-L30912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30885-L30912)

```diff
-               let Ch = window[mh(Wh[77])];
-               Object[mh(Wh[74]) + mh(Wh[75]) + Wh[76]](window, mh(Wh[77]), {
-                 [mh(Wh[78])]: () => (function(...Bh) {
-                   return Bh[Wh[4]] = Wh[1], typeof hh[Bh[Wh[0]]] === Wh[5] ? hh[Bh[Wh[0]]] = function(...hh) {
-                     for (Xh(hh[Wh[4]] = Wh[1], hh[Wh[10]] = 'A3yz>{:}u&*)_$75BRjKC/e;@]9?OYDXLIfUgsT0Q^,6pEiPhG(v8mZ2<H~kVc1rlq`xF=b.n4![+oJt"%SwNMa#Wd|', hh[Wh[18]] = "" + (hh[Wh[0]] || ""), hh[Wh[58]] = hh[Wh[18]].length, hh[Wh[8]] = [], hh[Wh[30]] = Wh[0], hh[Wh[79]] = Wh[0],  … [truncated]
-                       if (hh[Wh[68]] = hh[Wh[10]].indexOf(hh[Wh[18]][hh[Wh[40]]]), hh[Wh[68]] !== -Wh[1])
-                         if (hh[Wh[14]] < Wh[0]) hh[Wh[14]] = hh[Wh[68]];
-                         else {
-                           Xh(hh[Wh[14]] += hh[Wh[68]] * Wh[20], hh[Wh[30]] |= hh[Wh[14]] << hh[Wh[79]], hh[Wh[79]] += (hh[Wh[14]] & Wh[22]) > Wh[23] ? Wh[24] : Wh[25]);
-                           do {
-                             Xh(hh[Wh[8]].push(hh[Wh[30]] & Wh[3]), hh[Wh[30]] >>= Wh[2], hh[Wh[79]] -= Wh[2])
-                           } while (hh[Wh[79]] > Wh[14]);
-                           hh[Wh[14]] = -Wh[1]
-                         } return hh[Wh[14]] > -Wh[1] && hh[Wh[8]].push((hh[Wh[30]] | hh[Wh[14]] << hh[Wh[79]]) & Wh[3]), Th(hh[Wh[8]])
-                   }(bh[Bh[Wh[0]]]) : hh[Bh[Wh[0]]]
-                 }(Wh[53]) in Hh && function() {
- ... (12 more removed lines; see GitHub link above)
+               let km = window[Am(em[96])];
+               Object[Am(em[93]) + Am(em[94]) + em[95]](window, Am(em[96]), {
+                 [Am(em[97])]: () => km,
+                 [Am(em[98])]: (...mm) => {
+                   mm[em[12]] = em[2], um === em[82] && (um = "v5"), km = mm[em[1]]
```

#### 2042. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30914` → after: `L31053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31053) · [Before (L30914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30914)

```diff
-                 [mh(Wh[81]) + mh(Wh[82])]: Wh[60]
+                 [Am(em[99]) + Am(em[100])]: em[87]
```

#### 2043. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30922` → after: `L31061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31061) · [Before (L30922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30922)

```diff
-         }, , , , , , , (hh, bh, Bh) => {
+         }, , , , , (mm, xm, Qm) => {
```

#### 2044. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30924-L30926` → after: `L31063-L31065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31063-L31065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31063-L31065) · [Before (L30924-L30926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30924-L30926)

```diff
-             e: () => kh,
-             f: () => Oh,
-             i: () => vh
+             d: () => Om,
+             h: () => nm,
+             k: () => gm
```

#### 2045. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30928-L30929` → after: `L31067-L31068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31067-L31068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31067-L31068) · [Before (L30928-L30929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30928-L30929)

```diff
-           var xh = Bh(1535),
-             Vh = Bh(87);
+           var am = Qm(1518),
+             Xm = Qm(89);
```

#### 2046. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30937` → after: `L31076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31076) · [Before (L30937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30937)

```diff
-             return null !== Bh ? Bh : Object.values(bh).includes(hh) ? hh : (0, xh.c)(hh, !Vh.featureFlags.canSeeRealPlayerNames)
+             return null !== Qm ? Qm : Object.values(xm).includes(mm) ? mm : (0, am.b)(mm, !Xm.featureFlags.canSeeRealPlayerNames)
```

#### 2047. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30945` → after: `L31084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31084) · [Before (L30945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30945)

```diff
-                 Bh[xh] = "object" === typeof Vh && null !== Vh && "entityName" in Vh ? Oh(Vh.entityName, bh) : String(null !== Vh && void 0 !== Vh ? Vh : "")
+                 Qm[am] = "object" === typeof Xm && null !== Xm && "entityName" in Xm ? nm(Xm.entityName, xm) : String(null !== Xm && void 0 !== Xm ? Xm : "")
```

#### 2048. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30949` → after: `L31088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31088) · [Before (L30949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30949)

```diff
-         }, , , , , , , , , (hh, bh, Bh) => {
+         }, , , , , (mm, xm, Qm) => {
```

#### 2049. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30951-L30956` → after: `L31090-L31095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31090-L31095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31090-L31095) · [Before (L30951-L30956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30951-L30956)

```diff
-             c: () => Wh,
-             e: () => Zh,
-             h: () => Oh,
-             l: () => kh,
-             p: () => nh,
-             t: () => oh
+             b: () => em,
+             f: () => Ym,
+             g: () => nm,
+             j: () => Om,
+             n: () => Km,
+             o: () => ym
```

#### 2050. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30958-L30959` → after: `L31097-L31098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31097-L31098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31097-L31098) · [Before (L30958-L30959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30958-L30959)

```diff
-           var xh = Bh(133),
-             Vh = Bh(1506);
+           var am = Qm(135),
+             Xm = Qm(749);
```

#### 2051. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30966` → after: `L31105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31105) · [Before (L30966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30966)

```diff
-             return `${(0,xh.Hb)(xh.Hc)}${(0,xh.Hb)(xh.Lc)}${hh}`
+             return `${(0,am.Jb)(am.Rc)}${(0,am.Jb)(am.Sc)}${mm}`
```

#### 2052. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30975-L30979` → after: `L31114-L31118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31114-L31118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31114-L31118) · [Before (L30975-L30979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30975-L30979)

```diff
-               Zh = null === bh ? kh : `${kh}:${bh}`,
-               Rh = null === bh ? Oh : `${Oh}:${bh}`,
-               nh = (0, Vh.b)(Zh, 0, xh.Hc.length),
-               oh = (0, Vh.b)(Rh, 0, xh.Lc.length),
-               Wh = `${xh.Hc[nh]}${xh.Lc[oh]}`;
+               Ym = null === xm ? Om : `${Om}:${xm}`,
+               cm = null === xm ? nm : `${nm}:${xm}`,
+               Km = (0, Xm.b)(Ym, 0, am.Rc.length),
+               ym = (0, Xm.b)(cm, 0, am.Sc.length),
+               em = `${am.Rc[Km]}${am.Sc[ym]}`;
```

#### 2053. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30981` → after: `L31120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31120) · [Before (L30981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30981)

```diff
-             return `${Wh}${(0,Vh.b)(`${hh}:${bh}`,0,Math.pow(10,vh))}`
+             return `${em}${(0,Xm.b)(`${mm}:${xm}`,0,Math.pow(10,gm))}`
```

#### 2054. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30997-L31000` → after: `L31136-L31139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31136-L31139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31136-L31139) · [Before (L30997-L31000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L30997-L31000)

```diff
-           xh.Hc.forEach((hh => {
-             if (hh.length > 7) throw new Error(`random name adjective ${hh} is too long`)
-           })), xh.Lc.forEach((hh => {
-             if (hh.length > 7) throw new Error(`random name noun ${hh} is too long`)
+           am.Rc.forEach((mm => {
+             if (mm.length > 7) throw new Error(`random name adjective ${mm} is too long`)
+           })), am.Sc.forEach((mm => {
+             if (mm.length > 7) throw new Error(`random name noun ${mm} is too long`)
```

#### 2055. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31002` → after: `L31141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31141) · [Before (L31002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31002)

```diff
-         }, , , , , , , , (hh, bh, Bh) => {
+         }, , (mm, xm, Qm) => {
```

#### 2056. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31006-L31008` → after: `L31145-L31147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31145-L31147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31145-L31147) · [Before (L31006-L31008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31006-L31008)

```diff
-           var xh = Bh(1546),
-             Vh = Bh(52),
-             kh = Bh(1326),
+           var am = Qm(1523),
+             Xm = Qm(54),
+             Om = Qm(1349),
```

#### 2057. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31010-L31013` → after: `L31149-L31153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31149-L31153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31149-L31153) · [Before (L31010-L31013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31010-L31013)

```diff
-             vh = Bh(1559),
-             Zh = Bh(19),
-             Rh = Bh(1561),
-             nh = Bh(1564);
+             gm = Qm(1541),
+             Ym = Qm(16),
+             cm = Qm(1546),
+             Km = Qm(1550),
+             ym = Qm(1557);
```

#### 2058. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31016` → after: `L31156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31156) · [Before (L31016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31016)

```diff
-             return Array.from(hh.querySelectorAll(nh.d)).filter((hh => hh.tabIndex >= 0 && !hh.matches(":disabled") && (!("checkVisibility" in hh) || hh.checkVisibility())))
+             return Array.from(mm.querySelectorAll(Km.c)).filter((mm => mm.tabIndex >= 0 && !mm.matches(":disabled") && (!("checkVisibility" in mm) || mm.checkVisibility())))
```

#### 2059. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31030-L31031` → after: `L31170-L31171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31170-L31171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31170-L31171) · [Before (L31030-L31031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31030-L31031)

```diff
-           var Hh = Bh(1567),
-             th = Bh(1364);
+           var Vm = Qm(1572),
+             Dm = Qm(1375);
```

#### 2060. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31052` → after: `L31192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31192) · [Before (L31052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31052)

```diff
-             (0, vh.t)("popup", Ch, mh ? null : Bh),
+             (0, gm.w)("popup", km, Jm ? null : Qm),
```

#### 2061. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31059` → after: `L31199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31199) · [Before (L31059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31059)

```diff
-                     if ("Tab" !== Vh.key || Vh.altKey || Vh.ctrlKey || Vh.metaKey) return;
+                     if ("Tab" !== Xm.key || Xm.altKey || Xm.ctrlKey || Xm.metaKey || (0, ym.e)(Xm)) return;
```

#### 2062. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31071` → after: `L31211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31211) · [Before (L31071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31071)

```diff
-                     if ("Tab" !== Bh.key || Bh.altKey || Bh.ctrlKey || Bh.metaKey || Bh.defaultPrevented) return;
+                     if ("Tab" !== Qm.key || Qm.altKey || Qm.ctrlKey || Qm.metaKey || Qm.defaultPrevented || (0, ym.e)(Qm)) return;
```

#### 2063. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31087` → after: `L31227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31227) · [Before (L31087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31087)

```diff
-             } = (0, Zh.m)(["isTouchScreen"]), ph = wh && Lh;
+             } = (0, Ym.s)(["isTouchScreen"]), dm = Am && rm;
```

#### 2064. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31092` → after: `L31232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31232) · [Before (L31092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31092)

```diff
-               const Bh = (0, Rh.e)((Bh => {
+               const Qm = (0, cm.b)((Qm => {
```

#### 2065. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31097` → after: `L31237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31237) · [Before (L31097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31097)

```diff
-                 if (hh.style.top = `${xh}px`, hh.style.height = `${Vh}px`, hh.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${xh}px - ${Vh}px)))`, Vh !== bh) {
+                 if (mm.style.top = `${am}px`, mm.style.height = `${Xm}px`, mm.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${am}px - ${Xm}px)))`, Xm !== xm) {
```

#### 2066. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31123` → after: `L31263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31263) · [Before (L31123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31123)

```diff
-                 children: (0, th.jsx)(xh.c, {
+                 children: (0, Dm.jsx)(am.e, {
```

#### 2067. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31130` → after: `L31270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31270) · [Before (L31130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31130)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${fh}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${um}`,
```

#### 2068. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31138` → after: `L31278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31278) · [Before (L31138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31138)

```diff
-             c: () => Wh
+             e: () => em
```

#### 2069. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31140` → after: `L31280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31280) · [Before (L31140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31140)

```diff
-           var xh = Bh(1326),
+           var am = Qm(1349),
```

#### 2070. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31142-L31145` → after: `L31282-L31285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31282-L31285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31282-L31285) · [Before (L31142-L31145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31142-L31145)

```diff
-             kh = Bh(52),
-             Oh = Bh(1550),
-             vh = Bh(1552),
-             Zh = Bh(1364);
+             Om = Qm(54),
+             nm = Qm(1528),
+             gm = Qm(1534),
+             Ym = Qm(1375);
```

#### 2071. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31150` → after: `L31290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31290) · [Before (L31150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31150)

```diff
-             Bh || null !== hh.currentTarget.querySelector("[data-pressing]") || vh.e.onPointerDown(hh), Bh || 0 !== hh.button || "touch" === hh.pointerType || (0, Oh.e)(hh.currentTarget)
+             Qm || null !== mm.currentTarget.querySelector("[data-pressing]") || gm.f.onPointerDown(mm), Qm || 0 !== mm.button || "touch" === mm.pointerType || (0, nm.d)(mm.currentTarget)
```

#### 2072. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31154` → after: `L31294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31294) · [Before (L31154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31154)

```diff
-             " " === hh.key && "BUTTON" === hh.currentTarget.tagName && (0, Oh.e)(hh.currentTarget)
+             " " === mm.key && "BUTTON" === mm.currentTarget.tagName && (0, nm.d)(mm.currentTarget)
```

#### 2073. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31176-L31177` → after: `L31316-L31317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31316-L31317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31316-L31317) · [Before (L31176-L31177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31176-L31177)

```diff
-                 onPointerUp: oh(vh.e.onPointerUp, th.onPointerUp),
-                 onPointerCancel: oh(vh.e.onPointerCancel, th.onPointerCancel),
+                 onPointerUp: ym(gm.f.onPointerUp, Vm.onPointerUp),
+                 onPointerCancel: ym(gm.f.onPointerCancel, Vm.onPointerCancel),
```

#### 2074. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31179` → after: `L31319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31319) · [Before (L31179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31179)

```diff
-                   vh.e.onPointerLeave(hh), (0, Oh.f)(hh.currentTarget)
+                   gm.f.onPointerLeave(mm), (0, nm.e)(mm.currentTarget)
```

#### 2075. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31181-L31182` → after: `L31321-L31322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31321-L31322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/main.js#L31321-L31322) · [Before (L31181-L31182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/main.js#L31181-L31182)

```diff
-                 onClickCapture: oh(vh.e.onClickCapture, th.onClickCapture),
-                 onContextMenu: oh(vh.e.onContextMenu, th.onContextMenu),
+                 onClickCapture: ym(gm.f.onClickCapture, Vm.onClickCapture),
+                 onContextMenu: ym(gm.f.onContextMenu, Vm.onContextMenu),
```
