# Changed — Bundle Modifications Report (Part 130 / 139)

- **Updated at**: `2026-12-23T05:01 JST`
- **Part**: `130 / 139` (**397** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 129](part-129.md) · [Part 131 →](part-131.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (txy4so.c1788b14 → 72s1ex.6adffc56 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1173 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 1066. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10872-L10873` → after: `L10307-L10308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10307-L10308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10307-L10308) · [Before (L10872-L10873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10872-L10873)

```diff
-       const UF = null !== (LF = null === (yF = (0, AF.d)()) || void 0 === yF ? void 0 : yF.endedAt) && void 0 !== LF ? LF : null,
-         ZF = (0, AF.g)() ? "showing" : null !== UF && UF >= EF - VF.waitedMs ? "shown" : "none";
+       const aI = null !== (LI = null === (eI = (0, TI.c)()) || void 0 === eI ? void 0 : eI.endedAt) && void 0 !== LI ? LI : null,
+         KI = (0, TI.d)() ? "showing" : null !== aI && aI >= AI - XI.waitedMs ? "shown" : "none";
```

#### 1067. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10876` → after: `L10311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10311) · [Before (L10876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10876)

```diff
-         pack: (0, eF.c)(),
+         pack: (0, JI.e)(),
```

#### 1068. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10878` → after: `L10313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10313) · [Before (L10878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10878)

```diff
-       }, LN), "hidden" !== FF && "pagehide" !== FF || (0, OE.flushCrashReports)(wL.c)
+       }, eu), "hidden" !== II && "pagehide" !== II || (0, qA.flushCrashReports)(dL.d)
```

#### 1069. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10890-L10891` → after: `L10325-L10326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10325-L10326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10325-L10326) · [Before (L10890-L10891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10890-L10891)

```diff
-       const LF = (0, FL.h)(),
-         yF = (0, FL.x)(),
+       const LI = (0, IL.l)(),
+         eI = (0, IL.u)(),
```

#### 1070. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10893` → after: `L10328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10328) · [Before (L10893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10893)

```diff
-         VF = FF.headerWord(UE.M.LoadSteps);
+         XI = II.headerWord(aA.R.LoadSteps);
```

#### 1071. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10895` → after: `L10330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10330) · [Before (L10895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10895)

```diff
-         cause: (0, JV.m)(VF, EF),
+         cause: (0, vX.j)(XI, AI),
```

#### 1072. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10913` → after: `L10348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10348) · [Before (L10913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10913)

```diff
-         return 0 !== (FF & UE.V[yF])
+         return 0 !== (II & aA.bb[eI])
```

#### 1073. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10926` → after: `L10361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10361) · [Before (L10926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10926)

```diff
-           EF = NA.take(FF.headerWord(UE.M.LoadSteps), {
+           AI = yT.take(II.headerWord(aA.R.LoadSteps), {
```

#### 1074. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10933` → after: `L10368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10368) · [Before (L10933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10933)

```diff
-         for (const UF of OJ(EF))(0, GF.D)(UF, VF)
+         for (const aI of tv(AI))(0, cI.G)(aI, XI)
```

#### 1075. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10935-L10936` → after: `L10370-L10371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10370-L10371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10370-L10371) · [Before (L10935-L10936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10935-L10936)

```diff
-       if (null === rA && xJ() && (rA = performance.now()), null === Hr || 0 === (FF.headerWord(UE.M.LoadSteps) & UE.S.PlayerBound) ? CA = null : CA ??= performance.now(), null === rr && null === Hr) return;
-       null === rA || AA || (AA = !0, (0, GF.Q)("wasm_startup_loaded", rA));
+       if (null === TT && bv() && (TT = performance.now()), null === uy || 0 === (II.headerWord(aA.R.LoadSteps) & aA.$.PlayerBound) ? vT = null : vT ??= performance.now(), null === Ty && null === uy) return;
+       null === TT || HT || (HT = !0, (0, cI.S)("wasm_startup_loaded", TT));
```

#### 1076. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10938-L10939` → after: `L10373-L10374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10373-L10374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10373-L10374) · [Before (L10938-L10939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10938-L10939)

```diff
-       null !== Hr ? yF = -1 : !0 === (null === (LF = Xr) || void 0 === LF ? void 0 : LF.activated) && (yF = ~UE.V.TerrainDrawn);
-       const EF = FF.headerWord(UE.M.LoadSteps) & yF & ~HA;
+       null !== uy ? eI = -1 : !0 === (null === (LI = ly) || void 0 === LI ? void 0 : LI.activated) && (eI = ~aA.bb.TerrainDrawn);
+       const AI = II.headerWord(aA.R.LoadSteps) & eI & ~uT;
```

#### 1077. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10943-L10944` → after: `L10378-L10379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10378-L10379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10378-L10379) · [Before (L10943-L10944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10943-L10944)

```diff
-       0 !== (EF & UE.V.PlayerChunk) && (eA.done(), GA.playerChunk(VF, document.hidden), QA = hJ(), (0, OE.warmCrashCounts)());
-       for (const UF of OJ(EF))(0, GF.Q)(UF, VF)
+       0 !== (AI & aA.bb.PlayerChunk) && (BT.done(), JT.playerChunk(XI, document.hidden), zT = Vv(), (0, qA.warmCrashCounts)());
+       for (const aI of tv(AI))(0, cI.S)(aI, XI)
```

#### 1078. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10977` → after: `L10412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10412) · [Before (L10977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10977)

```diff
-       KA = !0, fA.stop(), gA.end(), (0, fp.endLookDebugTake)(), jp = null, SC(), (0, dF.N)().unlockPointer(), (0, dF.K)(null), null === (FF = RN) || void 0 === FF || FF(), RN = null, null === (LF = (0, FL.x)()) || void 0 === LF || LF.followCursorAim(null), (0, My.M)(), (0, FL.f)( … [truncated]
+       jT = !0, WT.stop(), sT.end(), (0, US.endLookDebugTake)(), qS = null, RH(), (0, oI.L)().unlockPointer(), (0, oI.J)(null), null === (II = mu) || void 0 === II || II(), mu = null, null === (LI = (0, IL.u)()) || void 0 === LI || LI.followCursorAim(null), (0, ze.F)(), (0, IL.h)( … [truncated]
```

#### 1079. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10985-L10986` → after: `L10420-L10421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10420-L10421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10420-L10421) · [Before (L10985-L10986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10985-L10986)

```diff
-         console.warn(`${wH} the sky's images didn't release`, wF)
-       }(0, JZ.k)(null), null === (vF = jH) || void 0 === vF || vF.pagePreviews().endSession(null === (0, sL.n)())
+         console.warn(`${CG} the sky's images didn't release`, dI)
+       }(0, vK.g)(null), null === (hI = gG) || void 0 === hI || hI.pagePreviews().endSession(null === (0, YL.m)())
```

#### 1080. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10990` → after: `L10425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10425) · [Before (L10990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10990)

```diff
-       if (!(0, HF.e)() || null !== BA) return;
+       if (!(0, GI.d)() || null !== xT) return;
```

#### 1081. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10998` → after: `L10433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10433) · [Before (L10998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L10998)

```diff
-           EF = !0, VF || (0, gZ.e)().releaseHeld(), null !== LF && (clearTimeout(LF), LF = null), null === (FF = yF) || void 0 === FF || FF(), yF = null, BA === UF && (BA = null)
+           AI = !0, XI || (0, UK.c)().releaseHeld(), null !== LI && (clearTimeout(LI), LI = null), null === (II = eI) || void 0 === II || II(), eI = null, xT === aI && (xT = null)
```

#### 1082. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11013` → after: `L10448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10448) · [Before (L11013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11013)

```diff
-               on: (0, HF.e)(),
+               on: (0, GI.d)(),
```

#### 1083. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11023` → after: `L10458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10458) · [Before (L11023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11023)

```diff
-               loaderCan: (0, SL.d)()
+               loaderCan: (0, rL.c)()
```

#### 1084. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11068` → after: `L10503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10503) · [Before (L11068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11068)

```diff
-               NF = (0, sL.p)()
+               uI = (0, YL.o)()
```

#### 1085. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11075` → after: `L10510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10510) · [Before (L11075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11075)

```diff
-             null === (EF = mA) || void 0 === EF || null === (VF = EF.__destroy_into_raw) || void 0 === VF || VF.call(EF), mA = null, xH = null, yN = null, BH = null, oH = null, mr = !1, or = null, (0, ay.h)(null), hr = null, ir = null, IN = null, nN = !1, dA.forgetInstance(), nul … [truncated]
+             null === (AI = iT) || void 0 === AI || null === (XI = AI.__destroy_into_raw) || void 0 === XI || XI.call(AI), iT = null, bG = null, Au = null, xG = null, YG = null, iy = !1, Yy = null, (0, Ce.g)(null), Vy = null, oy = null, Mu = null, Ou = !1, IH.forgetInstance(), nul … [truncated]
```

#### 1086. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11082` → after: `L10517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10517) · [Before (L11082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11082)

```diff
-               console.warn(`${wH} the old core's memory would not detach its views`, GF)
+               console.warn(`${CG} the old core's memory would not detach its views`, cI)
```

#### 1087. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11084-L11085` → after: `L10519-L10520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10519-L10520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10519-L10520) · [Before (L11084-L11085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11084-L11085)

```diff
-             if ((0, Up.k)(), !(0, SL.s)()) return void UJ("the loader kept the core's instance as it recycled");
-             NF = null, EN = !1, ZN = UN(), KA = !1, zA = !0, oA++, FN.resume(), (0, hZ.b)(), globalThis.__bloxdCoreRecycles = oA, console.info(`${wH} core recycled: ${rF.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-HF)} ms`)
+             if ((0, aS.l)(), !(0, rL.o)()) return void Kv("the loader kept the core's instance as it recycled");
+             uI = null, Xu = !1, Su = Ku(), jT = !1, ET = !0, YT++, Lu.resume(), (0, iK.d)(), globalThis.__bloxdCoreRecycles = YT, console.info(`${CG} core recycled: ${yI.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-GI)} ms`)
```

#### 1088. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11087-L11088` → after: `L10522-L10523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10522-L10523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10522-L10523) · [Before (L11087-L11088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11087-L11088)

```diff
-           const CF = null !== (uF = null === (NF = jH) || void 0 === NF ? void 0 : NF.pagePreviews()) && void 0 !== uF ? uF : null;
-           if ("previews" !== rF.wait || null === CF) return "poll" !== rF.wait || performance.now() - ZF >= 15e3 ? (UF.cancel(), void console.info(`${wH} core kept: ${rF.reason}`)) : void pF();
+           const HI = null !== (fI = null === (uI = gG) || void 0 === uI ? void 0 : uI.pagePreviews()) && void 0 !== fI ? fI : null;
+           if ("previews" !== yI.wait || null === HI) return "poll" !== yI.wait || performance.now() - KI >= 15e3 ? (aI.cancel(), void console.info(`${CG} core kept: ${yI.reason}`)) : void SI();
```

#### 1089. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11093` → after: `L10528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10528) · [Before (L11093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11093)

```diff
-       (0, HF.d)().then((FF => {
+       (0, GI.b)().then((II => {
```

#### 1090. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11095` → after: `L10530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10530) · [Before (L11095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11095)

```diff
-           if (null !== FF) return UF.cancel(), void console.info(`${wH} core kept: ${FF}`);
+           if (null !== II) return aI.cancel(), void console.info(`${CG} core kept: ${II}`);
```

#### 1091. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11111` → after: `L10546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10546) · [Before (L11111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11111)

```diff
-         console.info(`${wH} core rebooted after recycle ${oA}: ${null===FF?"failed":"running"} in ${Math.round(performance.now()-LF)} ms`)
+         console.info(`${CG} core rebooted after recycle ${YT}: ${null===II?"failed":"running"} in ${Math.round(performance.now()-LI)} ms`)
```

#### 1092. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11117-L11122` → after: `L10552-L10557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10552-L10557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10552-L10557) · [Before (L11117-L11122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11117-L11122)

```diff
-       const VF = null !== (yF = null === (EF = bN) || void 0 === EF ? void 0 : EF.details()) && void 0 !== yF ? yF : {},
-         UF = FF.site === RH || FF.site === qH || FF.site === OE.RENDER_RELOAD_SITE || FF.site === gH ? FF.error instanceof WebAssembly.RuntimeError || FF.error instanceof JE.c : !(0, vE.S)(FF.error) && (0, aE.L)(FF);
-       UF && FF.error instanceof Error && (0, sL.R)(FF.error);
-       const ZF = UF || FF.site === aE.y ? (0, OE.readTrap)(FF.error) : null,
-         pF = null !== ZF && (0, uE.e)(ZF.kind, ZF.refusedBytes) ? ZF.refusedBytes : 0,
-         uF = (0, oE.k)(),
+       const XI = null !== (eI = null === (AI = hu) || void 0 === AI ? void 0 : AI.details()) && void 0 !== eI ? eI : {},
+         aI = II.site === mG || II.site === UG || II.site === qA.RENDER_RELOAD_SITE || II.site === sG ? II.error instanceof WebAssembly.RuntimeError || II.error instanceof vA.d : !(0, hA.J)(II.error) && (0, CA.M)(II);
+       aI && II.error instanceof Error && (0, YL.E)(II.error);
+       const KI = aI || II.site === CA.z ? (0, qA.readTrap)(II.error) : null,
+         SI = null !== KI && (0, fA.i)(KI.kind, KI.refusedBytes) ? KI.refusedBytes : 0,
+         fI = (0, xA.q)(),
```

#### 1093. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11125` → after: `L10560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10560) · [Before (L11125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11125)

```diff
-             return (0, sL.p)().buffer.byteLength
+             return (0, YL.o)().buffer.byteLength
```

#### 1094. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11130` → after: `L10565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10565) · [Before (L11130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11130)

```diff
-         NF = pF > 0 && !HF && ZJ() && !(0, hZ.c)() ? (0, oE.l)() : void 0;
+         uI = SI > 0 && !GI && Sv() && !(0, iK.h)() ? (0, xA.u)() : void 0;
```

#### 1095. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11132` → after: `L10567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10567) · [Before (L11132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11132)

```diff
-       if (LG(), (0, hZ.c)()) return XA.releaseNow(), console.warn(`${wH} the session stopped at ${FF.site} as the page reloads`, FF.error), void((0, vE.S)(FF.error) || (null === (rF = FF.header) || void 0 === rF ? void 0 : rF.lastError) === VE.Y.CoreBusy || (0, OE.reportStoppedCo … [truncated]
+       if (ec(), (0, iK.h)()) return lT.releaseNow(), console.warn(`${CG} the session stopped at ${II.site} as the page reloads`, II.error), void((0, hA.J)(II.error) || (null === (yI = II.header) || void 0 === yI ? void 0 : yI.lastError) === XA.W.CoreBusy || (0, qA.reportStoppedCo … [truncated]
```

#### 1096. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11150-L11151` → after: `L10585-L10586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10585-L10586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10585-L10586) · [Before (L11150-L11151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11150-L11151)

```diff
-       WA = !0, eA.done(), (0, dE.xb)(), null === (LF = nr) || void 0 === LF || LF.abort(), nr = null, aZ.c.release();
-       const ZF = kA ? null !== (yF = EF.cancel) && void 0 !== yF ? yF : "general:back" : null;
+       ZT = !0, BT.done(), (0, oA.ab)(), null === (LI = Oy) || void 0 === LI || LI.abort(), Oy = null, CK.c.release();
+       const KI = nT ? null !== (eI = AI.cancel) && void 0 !== eI ? eI : "general:back" : null;
```

#### 1097. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11155` → after: `L10590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10590) · [Before (L11155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11155)

```diff
-           if (null === yF || Py(!1) || Py(!0)) return void(0, wL.i)();
+           if (null === eI || ne(!1) || ne(!0)) return void(0, dL.h)();
```

#### 1098. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11158` → after: `L10593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10593) · [Before (L11158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11158)

```diff
-         kA && (0, wL.g)("/")
+         nT && (0, dL.f)("/")
```

#### 1099. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11170` → after: `L10605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10605) · [Before (L11170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11170)

```diff
-       return !(yF - Er[FF] < KH) && (Er[FF] = yF, console.warn(`${wH} ${LF}`), !0)
+       return !(eI - Xy[II] < jG) && (Xy[II] = eI, console.warn(`${CG} ${LI}`), !0)
```

#### 1100. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11179` → after: `L10614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10614) · [Before (L11179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11179)

```diff
-       UF !== Vr && pG("dropped", `${UF} records dropped so far (input ${LF.dropped}, options ${VF}, net ${yF.dropped}, worker ${EF.dropped}, net-out ${Ur})`) && (Vr = UF)
+       aI !== ay && fc("dropped", `${aI} records dropped so far (input ${LI.dropped}, options ${XI}, net ${eI.dropped}, worker ${AI.dropped}, net-out ${Ky})`) && (ay = aI)
```

#### 1101. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11184` → after: `L10619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10619) · [Before (L11184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11184)

```diff
-       const yF = (0, iE.f)();
+       const eI = (0, kA.d)();
```

#### 1102. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11186` → after: `L10621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10621) · [Before (L11186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11186)

```diff
-       const EF = (0, qZ.j)((0, AV.f)(yF), (0, gZ.e)().distanceCeiling());
+       const AI = (0, mK.g)((0, TX.g)(eI), (0, UK.c)().distanceCeiling());
```

#### 1103. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11189` → after: `L10624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10624) · [Before (L11189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11189)

```diff
-         horizontal: Math.min(EF.horizontal, null !== (FF = null === (LF = bN) || void 0 === LF ? void 0 : LF.shedDistanceInUse()) && void 0 !== FF ? FF : 1 / 0)
+         horizontal: Math.min(AI.horizontal, null !== (II = null === (LI = hu) || void 0 === LI ? void 0 : LI.shedDistanceInUse()) && void 0 !== II ? II : 1 / 0)
```

#### 1104. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11202` → after: `L10637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10637) · [Before (L11202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11202)

```diff
-         samples: mr ? Tr : null,
+         samples: iy ? ky : null,
```

#### 1105. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11204` → after: `L10639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10639) · [Before (L11204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11204)

```diff
-         renderDistance: null !== (LF = null === (yF = HG()) || void 0 === yF ? void 0 : yF.horizontal) && void 0 !== LF ? LF : null
+         renderDistance: null !== (LI = null === (eI = uc()) || void 0 === eI ? void 0 : eI.horizontal) && void 0 !== LI ? LI : null
```

#### 1106. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11209` → after: `L10644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10644) · [Before (L11209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11209)

```diff
-       Ar = FF, (0, dE.jb)()
+       Hy = II, (0, oA.N)()
```

#### 1107. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11217-L11218` → after: `L10652-L10653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10652-L10653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10652-L10653) · [Before (L11217-L11218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11217-L11218)

```diff
-         renderDistance: null !== (LF = null === EF || void 0 === EF ? void 0 : EF.horizontal) && void 0 !== LF ? LF : null,
-         renderDistanceVertical: null !== (yF = null === EF || void 0 === EF ? void 0 : EF.vertical) && void 0 !== yF ? yF : null,
+         renderDistance: null !== (LI = null === AI || void 0 === AI ? void 0 : AI.horizontal) && void 0 !== LI ? LI : null,
+         renderDistanceVertical: null !== (eI = null === AI || void 0 === AI ? void 0 : AI.vertical) && void 0 !== eI ? eI : null,
```

#### 1108. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11221` → after: `L10656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10656) · [Before (L11221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11221)

```diff
-         renderBackend: (0, hZ.N)(),
+         renderBackend: (0, iK.I)(),
```

#### 1109. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11223` → after: `L10658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10658) · [Before (L11223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11223)

```diff
-         ...(0, gZ.e)().snapshot(),
+         ...(0, UK.c)().snapshot(),
```

#### 1110. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11227-L11228` → after: `L10662-L10663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10662-L10663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10662-L10663) · [Before (L11227-L11228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11227-L11228)

```diff
-         ...(0, TF.j)(),
-         ...(0, Lp.g)(),
+         ...(0, bI.f)(),
+         ...(0, LS.d)(),
```

#### 1111. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11236` → after: `L10671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10671) · [Before (L11236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11236)

```diff
-         const FF = new Ap.b(null, {
+         const II = new yS.e(null, {
```

#### 1112. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11239-L11240` → after: `L10674-L10675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10674-L10675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10674-L10675) · [Before (L11239-L11240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11239-L11240)

```diff
-             jsHeapBytes: Ap.f,
-             jsHeapFloorBytes: (0, Ap.d)((0, EV.e)())
+             jsHeapBytes: yS.l,
+             jsHeapFloorBytes: (0, yS.j)((0, AX.b)())
```

#### 1113. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11242` → after: `L10677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10677) · [Before (L11242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11242)

```diff
-           LF = (0, sL.N)() ? (0, sL.p)().buffer.byteLength : 0;
+           LI = (0, YL.B)() ? (0, YL.o)().buffer.byteLength : 0;
```

#### 1114. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11248` → after: `L10683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10683) · [Before (L11248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11248)

```diff
-           renderBackend: (0, hZ.N)(),
+           renderBackend: (0, iK.I)(),
```

#### 1115. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11252` → after: `L10687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10687) · [Before (L11252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11252)

```diff
-       const VF = null !== (FF = null === (LF = ir) || void 0 === LF ? void 0 : LF.canvas) && void 0 !== FF ? FF : null;
+       const XI = null !== (II = null === (LI = oy) || void 0 === LI ? void 0 : LI.canvas) && void 0 !== II ? II : null;
```

#### 1116. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11255-L11257` → after: `L10690-L10692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10690-L10692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10690-L10692) · [Before (L11255-L11257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11255-L11257)

```diff
-         renderBackend: (0, hZ.N)(),
-         canvasW: null !== (yF = null === VF || void 0 === VF ? void 0 : VF.width) && void 0 !== yF ? yF : null,
-         canvasH: null !== (EF = null === VF || void 0 === VF ? void 0 : VF.height) && void 0 !== EF ? EF : null,
+         renderBackend: (0, iK.I)(),
+         canvasW: null !== (eI = null === XI || void 0 === XI ? void 0 : XI.width) && void 0 !== eI ? eI : null,
+         canvasH: null !== (AI = null === XI || void 0 === XI ? void 0 : XI.height) && void 0 !== AI ? AI : null,
```

#### 1117. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11269` → after: `L10704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10704) · [Before (L11269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11269)

```diff
-       console.info(`${wH} wasm memory at the session's end`, FF.details());
+       console.info(`${CG} wasm memory at the session's end`, II.details());
```

#### 1118. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11281` → after: `L10716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10716) · [Before (L11281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11281)

```diff
-         renderBackend: null !== (LF = (0, hZ.N)()) && void 0 !== LF ? LF : "none",
+         renderBackend: null !== (LI = (0, iK.I)()) && void 0 !== LI ? LI : "none",
```

#### 1119. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11283` → after: `L10718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10718) · [Before (L11283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11283)

```diff
-         deviceMemory: String(null !== UF && void 0 !== UF ? UF : "unreported")
+         deviceMemory: String(null !== aI && void 0 !== aI ? aI : "unreported")
```

#### 1120. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11295` → after: `L10730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10730) · [Before (L11295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11295)

```diff
-         FF.crash(aE.C, yF)
+         II.crash(CA.D, eI)
```

#### 1121. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11300` → after: `L10735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10735) · [Before (L11300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11300)

```diff
-       return CN ??= yF.e(97).then((() => yF(55425))).catch((FF => {
+       return vu ??= eI.e(97).then((() => eI(55528))).catch((II => {
```

#### 1122. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11352` → after: `L10787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10787) · [Before (L11352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11352)

```diff
-             EF(), await Promise.all([(0, OE.flushCrashReports)(wL.c), null === UF || void 0 === UF ? void 0 : UF()])
+             AI(), await Promise.all([(0, qA.flushCrashReports)(dL.d), null === aI || void 0 === aI ? void 0 : aI()])
```

#### 1123. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11354` → after: `L10789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10789) · [Before (L11354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11354)

```diff
-           reload: wL.i
+           reload: dL.h
```

#### 1124. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11368` → after: `L10803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10803) · [Before (L11368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11368)

```diff
-         } = await yF.e(157).then((() => yF(44473)));
+         } = await eI.e(157).then((() => eI(44331)));
```

#### 1125. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11396` → after: `L10831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10831) · [Before (L11396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11396)

```diff
-       PG || (PG = !0, KL = (FF, LF) => (0, fL.A)(tL.f.get().getCurrentLanguageCode(), FF, LF), xA("play", QL), (0, CF.t)(new YG), pF.gameBridge.attach(uL), BG().catch((() => {})), (0, FL.A)((FF => {
+       Dc || (Dc = !0, ZL = (II, LI) => (0, sL.y)(WL.i.get().getCurrentLanguageCode(), II, LI), bT("play", pL), (0, HI.n)(new Pc), SI.gameBridge.attach(fL), xc().catch((() => {})), (0, IL.w)((II => {
```

#### 1126. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11406-L11408` → after: `L10841-L10843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10841-L10843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10841-L10843) · [Before (L11406-L11408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11406-L11408)

```diff
-       booted: UF.q.INITIALISE_NOA,
-       texturesIn: UF.q.REGISTRATION,
-       modelsIn: UF.q.SETUP_LIFEFORMS
+       booted: aI.o.INITIALISE_NOA,
+       texturesIn: aI.o.REGISTRATION,
+       modelsIn: aI.o.SETUP_LIFEFORMS
```

#### 1127. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11412` → after: `L10847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10847) · [Before (L11412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11412)

```diff
-       uF.j.Hr("matchmakeAndPlayStepCompleted", {
+       fI.i.zy("matchmakeAndPlayStepCompleted", {
```

#### 1128. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11423-L11425` → after: `L10858-L10860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10858-L10860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10858-L10860) · [Before (L11423-L11425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11423-L11425)

```diff
-       } = (0, CF.b)();
-       if (FF.code === EF.e.serverUpdating.code && !(0, CF.m)()) return (new YG).leaveLive(), void zG(LF, yF);
-       OF.b.leftGame(LF, FF.code), uF.j.Hr("unwantedLeftGame", {
+       } = (0, HI.d)();
+       if (II.code === AI.e.serverUpdating.code && !(0, HI.k)()) return (new Pc).leaveLive(), void Ec(LI, eI);
+       qI.b.leftGame(LI, II.code), fI.i.zy("unwantedLeftGame", {
```

#### 1129. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11440` → after: `L10875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10875) · [Before (L11440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11440)

```diff
-       } : "gameOrPluginKick" === FF.name ? (0, hL.b)(FF.reason) : `You have disconnected from the server.\n${FF.reason}`
+       } : "gameOrPluginKick" === II.name ? (0, iL.d)(II.reason) : `You have disconnected from the server.\n${II.reason}`
```

#### 1130. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11445` → after: `L10880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10880) · [Before (L11445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11445)

```diff
-       EF = (0, NF.z)(FF, LF), Promise.resolve().then((() => yF(2001))).then((FF => {
+       AI = (0, uI.E)(II, LI), Promise.resolve().then((() => eI(1921))).then((II => {
```

#### 1131. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11451` → after: `L10886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10886) · [Before (L11451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11451)

```diff
-         console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", FF), (0, wL.g)(EF)
+         console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", II), (0, dL.f)(AI)
```

#### 1132. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11456` → after: `L10891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10891) · [Before (L11456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11456)

```diff
-       return nG ??= Promise.all([yF.e(100), yF.e(102), yF.e(101), yF.e(103), yF.e(99), yF.e(119), yF.e(343), yF.e(344), yF.e(109), yF.e(331), yF.e(311), yF.e(302), yF.e(121), yF.e(63)]).then((() => yF(44397))).then((FF => {
+       return Oc ??= Promise.all([eI.e(100), eI.e(102), eI.e(101), eI.e(103), eI.e(99), eI.e(119), eI.e(343), eI.e(344), eI.e(109), eI.e(331), eI.e(311), eI.e(302), eI.e(121), eI.e(63)]).then((() => eI(44269))).then((II => {
```

#### 1133. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11463` → after: `L10898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10898) · [Before (L11463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11463)

```diff
-                 null === LF || LF.isStopped || KA ? console.warn(`${wH} the play sources threw as they attached, after the client stopped`, FF) : UG({
+                 null === LI || LI.isStopped || jT ? console.warn(`${CG} the play sources threw as they attached, after the client stopped`, II) : Kc({
```

#### 1134. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11472` → after: `L10907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10907) · [Before (L11472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11472)

```diff
-         throw nG = null, new FL.d(FF)
+         throw Oc = null, new IL.e(II)
```

#### 1135. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11478` → after: `L10913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10913) · [Before (L11478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11478)

```diff
-         throw new FL.d(FF)
+         throw new IL.e(II)
```

#### 1136. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11489` → after: `L10924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10924) · [Before (L11489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11489)

```diff
-       const pF = (0, AF.g)();
+       const SI = (0, TI.d)();
```

#### 1137. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11502` → after: `L10937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10937) · [Before (L11502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11502)

```diff
-           ZF = LF.place.gameNameWithVariation, await (0, eF.e)();
+           KI = LI.place.gameNameWithVariation, await (0, JI.g)();
```

#### 1138. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11504` → after: `L10939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10939) · [Before (L11504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11504)

```diff
-             target: await (0, CL.h)(FF.userContext, LF.place, JJ(), pF),
+             target: await (0, HL.d)(II.userContext, LI.place, cv(), SI),
```

#### 1139. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11506` → after: `L10941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10941) · [Before (L11506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11506)

```diff
-             freshMs: CL.e
+             freshMs: HL.c
```

#### 1140. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11531-L11532` → after: `L10966-L10967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10966-L10967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10966-L10967) · [Before (L11531-L11532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11531-L11532)

```diff
-             (0, AF.u)((() => {
-               FF.endJoinAd() && ((0, GF.C)(), zF.adEnded())
+             (0, TI.n)((() => {
+               II.endJoinAd() && ((0, cI.D)(), VI.adEnded())
```

#### 1141. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11535` → after: `L10970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10970) · [Before (L11535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11535)

```diff
-           return DG || (DG = !0, SF.g.setItem(oF.Zb, SF.g.getItem(oF.Zb) + 1), (0, sF.is99NightsCrazyGamesBundle)() && SF.g.setItem(oF.Xb, SF.g.getItem(oF.Xb) + 1)), IG ? (cG(UF.q.CONNECT_TO_GAME_SERVER), cG(UF.q.SHADER_PACK), function() {
+           return Nc || (Nc = !0, rI.g.setItem(xI.oc, rI.g.getItem(xI.oc) + 1), (0, YI.is99NightsCrazyGamesBundle)() && rI.g.setItem(xI.kc, rI.g.getItem(xI.kc) + 1)), Mc ? (Qc(aI.o.CONNECT_TO_GAME_SERVER), Qc(aI.o.SHADER_PACK), function() {
```

#### 1142. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11543` → after: `L10978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10978) · [Before (L11543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11543)

```diff
-               return null !== (FF = null === (LF = IN) || void 0 === LF ? void 0 : LF.couldntRunInJoinedGame()) && void 0 !== FF ? FF : null
+               return null !== (II = null === (LI = Mu) || void 0 === LI ? void 0 : LI.couldntRunInJoinedGame()) && void 0 !== II ? II : null
```

#### 1143. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11546` → after: `L10981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10981) · [Before (L11546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11546)

```diff
-           }(), VF.d.value(void 0)) : jG("The server ended the game as it joined");
+           }(), XI.c.value(void 0)) : gc("The server ended the game as it joined");
```

#### 1144. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11550` → after: `L10985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10985) · [Before (L11550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11550)

```diff
-             if ((HF.error instanceof rL.n || HF.error instanceof rL.e) && HF.error.code === EF.e.serverUpdating.code) {
+             if ((GI.error instanceof yL.n || GI.error instanceof yL.d) && GI.error.code === AI.e.serverUpdating.code) {
```

#### 1145. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11555` → after: `L10990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10990) · [Before (L11555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11555)

```diff
-               } = (0, CF.b)();
+               } = (0, HI.d)();
```

#### 1146. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11558` → after: `L10993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10993) · [Before (L11558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11558)

```diff
-             return HF.error instanceof ML.d ? VF.d.errorWithCode(HF.error.messageKey, UF.q.SHADER_PACK, {
+             return GI.error instanceof zL.d ? XI.c.errorWithCode(GI.error.messageKey, aI.o.SHADER_PACK, {
```

#### 1147. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11560-L11564` → after: `L10995-L10999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR10995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L10995-L10999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L10995-L10999) · [Before (L11560-L11564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11560-L11564)

```diff
-             }) : VF.d.errorWithCode(function(FF) {
-               if (FF instanceof rL.y || FF instanceof xF.g) return FF.message;
-               if (SG(FF)) return (0, HL.i)(FF.code, FF.serverText);
-               return HL.e
-             }(HF.error), UF.q.CONNECT_TO_GAME_SERVER, {
+             }) : XI.c.errorWithCode(function(II) {
+               if (II instanceof yL.z || II instanceof PI.i) return II.message;
+               if (Rc(II)) return (0, GL.g)(II.code, II.serverText);
+               return GL.c
+             }(GI.error), aI.o.CONNECT_TO_GAME_SERVER, {
```

#### 1148. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11567-L11568` → after: `L11002-L11003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11002-L11003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11002-L11003) · [Before (L11567-L11568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11567-L11568)

```diff
-               gameServerUnreachable: (0, AL.c)(HF.error),
-               joinFailure: (0, AL.h)(HF.error),
+               gameServerUnreachable: (0, TL.b)(GI.error),
+               joinFailure: (0, TL.e)(GI.error),
```

#### 1149. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11576` → after: `L11011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11011) · [Before (L11576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11576)

```diff
-         case "hL":
+         case "VL":
```

#### 1150. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11582` → after: `L11017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11017) · [Before (L11582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11582)

```diff
-       return FF instanceof rL.n || FF instanceof rL.e && "attach" !== FF.stage
+       return II instanceof yL.n || II instanceof yL.d && "attach" !== II.stage
```

#### 1151. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11586` → after: `L11021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11021) · [Before (L11586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11586)

```diff
-       return !(FF instanceof rL.y) && !SG(FF) && void 0 === (0, AL.c)(FF)
+       return !(II instanceof yL.z) && !Rc(II) && void 0 === (0, TL.b)(II)
```

#### 1152. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11590` → after: `L11025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11025) · [Before (L11590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11590)

```diff
-       return SG(FF) ? FF instanceof rL.e && (0, HL.h)(FF.code).requiresRefresh ? "medium" : "low" : lG(FF) || FF instanceof rL.y ? "medium" : "low"
+       return Rc(II) ? II instanceof yL.d && (0, GL.e)(II.code).requiresRefresh ? "medium" : "low" : qc(II) || II instanceof yL.z ? "medium" : "low"
```

#### 1153. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11594` → after: `L11029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11029) · [Before (L11594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11594)

```diff
-       return VF.d.errorWithCode(FF, UF.q.CONNECT_TO_GAME_SERVER, {
+       return XI.c.errorWithCode(II, aI.o.CONNECT_TO_GAME_SERVER, {
```

#### 1154. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11596` → after: `L11031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11031) · [Before (L11596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11596)

```diff
-         hL: !0
+         VL: !0
```

#### 1155. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11601` → after: `L11036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11036) · [Before (L11601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11601)

```diff
-         if ((0, TF.b)()) {
+         if ((0, bI.c)()) {
```

#### 1156. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11603-L11604` → after: `L11038-L11039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11038-L11039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11038-L11039) · [Before (L11603-L11604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11603-L11604)

```diff
-           if ((0, ZF.b)()) return;
-           (0, JF.b)(!0 === (null === (LF = (0, TF.p)()) || void 0 === LF || null === (yF = LF.currentViewer) || void 0 === yF ? void 0 : yF.unsavedChanges), FF)
+           if ((0, KI.c)()) return;
+           (0, vI.b)(!0 === (null === (LI = (0, bI.o)()) || void 0 === LI || null === (eI = LI.currentViewer) || void 0 === eI ? void 0 : eI.unsavedChanges), II)
```

#### 1157. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11611` → after: `L11046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11046) · [Before (L11611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11611)

```diff
-         IG = !1, (0, lF.e)();
+         Mc = !1, (0, RI.f)();
```

#### 1158. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11614` → after: `L11049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11049) · [Before (L11614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11614)

```diff
-           null === (LF = (0, FL.x)()) || void 0 === LF || LF.clearWasmCameraScreen()
+           null === (LI = (0, IL.u)()) || void 0 === LI || LI.clearWasmCameraScreen()
```

#### 1159. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11620` → after: `L11055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11055) · [Before (L11620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11620)

```diff
-         } = (0, CF.b)();
+         } = (0, HI.d)();
```

#### 1160. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11622` → after: `L11057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11057) · [Before (L11622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11622)

```diff
-           vC((0, HF.e)())
+           pH((0, GI.d)())
```

#### 1161. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11624` → after: `L11059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11059) · [Before (L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11624)

```diff
-           (0, CF.x)({
+           (0, HI.p)({
```

#### 1162. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11626` → after: `L11061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11061) · [Before (L11626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11626)

```diff
-           }), uF.j.Hr("leaveGame", {
+           }), fI.i.zy("leaveGame", {
```

#### 1163. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11628` → after: `L11063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11063) · [Before (L11628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11628)

```diff
-           }), (0, rF.Y)(), yG(TF.b)
+           }), (0, yI.cb)(), Ac(bI.c)
```

#### 1164. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11632` → after: `L11067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11067) · [Before (L11632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11632)

```diff
-         return (0, TF.b)()
+         return (0, bI.c)()
```

#### 1165. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11636` → after: `L11071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11071) · [Before (L11636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11636)

```diff
-   44290: (FF, LF, yF) => {
+   44153: (II, LI, eI) => {
```

#### 1166. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11641` → after: `L11075-L11076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11075-L11076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11075-L11076) · [Before (L11641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11641)

```diff
-       m: () => ZF
+       m: () => SI,
+       q: () => KI
```

#### 1167. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11653` → after: `L11088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11088) · [Before (L11653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11653)

```diff
-       return `it sent no start within ${Math.round(FF)} ms`
+       return `it sent no start within ${Math.round(II)} ms`
```

#### 1168. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11696` → after: `L11131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11131) · [Before (L11696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11696)

```diff
-   39052: (FF, LF, yF) => {
+   38975: (II, LI, eI) => {
```

#### 1169. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11698` → after: `L11133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11133) · [Before (L11698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11698)

```diff
-       d: () => VF
+       b: () => XI
```

#### 1170. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11700` → after: `L11135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11135) · [Before (L11700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11700)

```diff
-     var EF = yF(870);
+     var AI = eI(896);
```

#### 1171. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11703` → after: `L11138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11138) · [Before (L11703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11703)

```diff
-       return [Math.max(EF.g.maxChunkHorizAddDistance, FF[0]), Math.max(EF.g.maxChunkVertAddDistance, FF[1])]
+       return [Math.max(AI.i.maxChunkHorizAddDistance, II[0]), Math.max(AI.i.maxChunkVertAddDistance, II[1])]
```

#### 1172. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11706` → after: `L11141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11141) · [Before (L11706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11706)

```diff
-   44213: (FF, LF, yF) => {
+   44069: (II, LI, eI) => {
```

#### 1173. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L11708` → after: `L11143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR11143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L11143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmPlay.js#L11143) · [Before (L11708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmPlay.js#L11708)

```diff
-       b: () => EF
+       c: () => AI
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmRecorder.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/wasmRecorder.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864)

#### 1. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L4-L5)

```diff
-   65294: (FF, LF, yF) => {
-     FF.exports = yF.p + "static/media/bloxd_wasm_recorder_bg.2619352e6c139ceacffd.wasm"
+   65384: (II, LI, eI) => {
+     II.exports = eI.p + "static/media/bloxd_wasm_recorder_bg.d485df8f5d4c6ce76628.wasm"
```

#### 2. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L7) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L7)

```diff
-   65289: (FF, LF, yF) => {
+   65382: (II, LI, eI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L19-L21` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L19-L21) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L19-L21)

```diff
-       dLF: () => VF,
-       wC: () => IF,
-       sy: () => UF,
+       BLI: () => XI,
+       dH: () => OI,
+       ve: () => aI,
```

#### 4. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L24-L26` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L24-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L24-L26) · [Before (L24-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L24-L26)

```diff
-       HE: () => ZF,
-       QFF: () => pF,
-       TLF: () => uF
+       we: () => KI,
+       j_: () => SI,
+       cLI: () => fI
```

#### 5. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L30)

```diff
-         this.__wbg_generation !== NF && AF("dLF");
+         this.__wbg_generation !== uI && TI("BLI");
```

#### 6. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L37) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L37)

```diff
-         tF.k9c7(FF, 0)
+         WI.etWt(II, 0)
```

#### 7. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L40-L41) · [Before (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L40-L41)

```diff
-         this.__wbg_generation !== NF && AF("dLF");
-         return 0 !== tF.WCWu(this.__wbg_ptr)
+         this.__wbg_generation !== uI && TI("BLI");
+         return 0 !== WI.F7pp(this.__wbg_ptr)
```

#### 8. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L44-L68` → after: `L44-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L44-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L44-L68) · [Before (L44-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L44-L68)

```diff
-         this.__wbg_generation !== NF && AF("dLF");
-         return 0 !== tF.EALV(this.__wbg_ptr, FF, LF)
-       }
-       iLF(FF) {
-         this.__wbg_generation !== NF && AF("dLF");
-         return tF.GLxb(this.__wbg_ptr, FF) >>> 0
-       }
-       xLF() {
-         this.__wbg_generation !== NF && AF("dLF"), tF.z4Eu(this.__wbg_ptr)
-       }
-       YLF() {
-         this.__wbg_generation !== NF && AF("dLF");
-         return tF.oxYB(this.__wbg_ptr) >>> 0
-       }
-       jLF() {
-         this.__wbg_generation !== NF && AF("dLF");
- ... (9 more removed lines; see GitHub link above)
+         this.__wbg_generation !== uI && TI("BLI");
+         return 0 !== WI.NTOi(this.__wbg_ptr, II, LI)
+       }
+       JLI(II) {
+         this.__wbg_generation !== uI && TI("BLI");
+         return WI.TDLF(this.__wbg_ptr, II) >>> 0
+       }
+       vLI() {
+         this.__wbg_generation !== uI && TI("BLI"), WI.Vmrx(this.__wbg_ptr)
+       }
+       HLI() {
+         this.__wbg_generation !== uI && TI("BLI");
+         return WI.wFPc(this.__wbg_ptr) >>> 0
+       }
+       TLI() {
+         this.__wbg_generation !== uI && TI("BLI");
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L71-L72` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L71-L72) · [Before (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L71-L72)

```diff
-         this.__wbg_generation !== NF && AF("dLF");
-         return tF.RqkS(this.__wbg_ptr, FF) >>> 0
+         this.__wbg_generation !== uI && TI("BLI");
+         return WI.wXZN(this.__wbg_ptr, II) >>> 0
```

#### 10. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L75)

```diff
-         const FF = tF.d2Pg();
+         const II = WI.yqV6();
```

#### 11. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L78-L88` → after: `L78-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L78-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L78-L88) · [Before (L78-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L78-L88)

```diff
-       FyF() {
-         this.__wbg_generation !== NF && AF("dLF");
-         return tF.ffZ8(this.__wbg_ptr) >>> 0
-       }
-       jyF() {
-         this.__wbg_generation !== NF && AF("dLF");
-         return tF.v25g(this.__wbg_ptr) >>> 0
-       }
-       OLF(FF, LF, yF) {
-         this.__wbg_generation !== NF && AF("dLF");
-         return 0 !== tF.Q3qh(this.__wbg_ptr, FF, LF, yF)
+       hLI() {
+         this.__wbg_generation !== uI && TI("BLI");
+         return WI.RNyx(this.__wbg_ptr) >>> 0
+       }
+       HeI() {
+         this.__wbg_generation !== uI && TI("BLI");
+         return WI.xFS0(this.__wbg_ptr) >>> 0
+       }
+       yLI(II, LI, eI) {
+         this.__wbg_generation !== uI && TI("BLI");
+         return 0 !== WI.o84T(this.__wbg_ptr, II, LI, eI)
```

#### 12. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L91-L92` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L91-L92) · [Before (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L91-L92)

```diff
-         this.__wbg_generation !== NF && AF("dLF");
-         return tF.PJbt(this.__wbg_ptr, FF) >>> 0
+         this.__wbg_generation !== uI && TI("BLI");
+         return WI.MFfb(this.__wbg_ptr, II) >>> 0
```

#### 13. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L95-L96` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L95-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L95-L96) · [Before (L95-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L95-L96)

```diff
-         this.__wbg_generation !== NF && AF("dLF");
-         return tF.yylj(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== uI && TI("BLI");
+         return WI.b4da(this.__wbg_ptr) >>> 0
```

#### 14. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L122) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L122)

```diff
-         }(FF, tF.ZG5M, tF.wr9i),
+         }(II, WI.FQFQ, WI.n9Kt),
```

#### 15. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L124) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L124)

```diff
-         VF = tF.Wv14(yF, EF, LF);
+         XI = WI.Ri7V(eI, AI, LI);
```

#### 16. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L129-L137` → after: `L129-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L129-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L129-L137) · [Before (L129-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L129-L137)

```diff
-       tF.jBBZ()
-     }
- 
-     function pF() {
-       return tF.hmLp() >>> 0
-     }
- 
-     function uF() {
-       return MF(tF.wxhP())
+       WI.ZVHt()
+     }
+ 
+     function SI() {
+       return WI.DGI7() >>> 0
+     }
+ 
+     function fI() {
+       return zI(WI.giSc())
```

#### 17. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L143) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L143)

```diff
-         tIe5: {
+         TjGE: {
```

#### 18. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L145) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L145)

```diff
-           gdeD: function(FF, LF) {
+           uvUH: function(II, LI) {
```

#### 19. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L148) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L148)

```diff
-           iqoF: function() {
+           Ry4t: function() {
```

#### 20. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L151) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L151)

```diff
-           CThA: function(FF, LF) {
+           QLu5: function(II, LI) {
```

#### 21. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L154) · [Before (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L154)

```diff
-           AC3S: function(FF, LF) {
+           TTdl: function(II, LI) {
```

#### 22. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L157) · [Before (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L157)

```diff
-           K1zM: function() {
+           HXKw: function() {
```

#### 23. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L178-L180` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L178-L180) · [Before (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L178-L180)

```diff
-       throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${FF} was used after its instance was recycled (__wbg_reset)`)
-     }
-     let CF = rF((FF => tF.k9c7(FF, 1)));
+       throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${II} was used after its instance was recycled (__wbg_reset)`)
+     }
+     let HI = yI((II => WI.etWt(II, 1)));
```

#### 24. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L232) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L232)

```diff
-       return fF = FF, tF = FF.exports, gF = LF, eF = null, tF.Yuj2(), tF
+       return sI = II, WI = II.exports, UI = LI, JI = null, WI.ioaA(), WI
```

#### 25. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L256) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L256)

```diff
-           if (!FF.ok) throw new Error(`failed to fetch Wasm: ${FF.status} ${FF.statusText} fetching '${FF.url}'`);
+           if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
```

#### 26. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L285-L288` → after: `L285-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L285-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L285-L288) · [Before (L285-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L285-L288)

```diff
-       tF = void 0, fF = void 0, eF = null, vF = new Array(1024).fill(void 0), vF.push(void 0, null, !0, !1), QF = vF.length, NF++, CF = rF((FF => tF.k9c7(FF, 1)))
-     }
-     var DF = yF(3371),
-       WF = yF(10305);
+       WI = void 0, sI = void 0, JI = null, hI = new Array(1024).fill(void 0), hI.push(void 0, null, !0, !1), pI = hI.length, uI++, HI = yI((II => WI.etWt(II, 1)))
+     }
+     var MI = eI(3263),
+       NI = eI(10110);
```

#### 27. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L307) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L307)

```diff
-           return yF = LF ??= (0, DF.z)(FF.url(), (0, WF.d)(FF.name, "optional")), await yF
+           return eI = LI ??= (0, MI.z)(II.url(), (0, NI.b)(II.name, "optional")), await eI
```

#### 28. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L309) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L309)

```diff
-           throw LF === yF && (LF = null), FF.error((0, DF.E)(EF), EF)
+           throw LI === eI && (LI = null), II.error((0, MI.B)(AI), AI)
```

#### 29. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L343) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L343)

```diff
-       url: () => new yF.U(yF(65294)),
+       url: () => new eI.U(eI(65384)),
```

#### 30. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L376` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L376) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L376)

```diff
-   10305: (FF, LF, yF) => {
+   10110: (II, LI, eI) => {
```

#### 31. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L378-L380` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L378-L380) · [Before (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L378-L380)

```diff
-       d: () => ZF
-     });
-     var EF = yF(3371);
+       b: () => KI
+     });
+     var AI = eI(3263);
```

#### 32. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L382-L393` → after: `L382-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L382-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L382-L393) · [Before (L382-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L382-L393)

```diff
-       bloxd_wasm: () => "3285a8eb0912c0076a6b42ffc998734a03d9b682521224b02e367a1f45824a1f",
-       bloxd_wasm_client: () => "c56eaebf766e69fb08c622498d93dfc0a51d5a4cad10d7f6f375945ddb4e8da9",
-       bloxd_wasm_workers: () => "c3113c3804619866e2b76efaebc42a3c82984faa1767cc3ccdb59a2c06bd87cd",
-       bloxd_wasm_models: () => "4b31569f6dbd2b5943fd5e05124366f0410883f025c46c8162faad0a6fe8a536",
-       bloxd_wasm_webgpu: () => "8963a5ae4256c1f8dd56c2d4d3de6c17fd41ba27d78224149eddda88bf661fcd",
-       bloxd_wasm_webgl: () => "acd870c5ded36570958ed231bdb3a6ca6064b7545cdb3887c44bb15c44aef927",
-       bloxd_wasm_webgl1: () => "a2005c5d2d56906c1ef0563aca9603c399fad972282492ca73293ea4d3edcb94",
-       bloxd_wasm_replay: () => "ec97a06b4c2e50b42f466cfb4069260e106813bd266cdc5541a5b26d5e0c0270",
-       bloxd_wasm_recorder: () => "44e7f0c496bf317caaa447449accdaec783812f89e5e5bccc212a4831cd0849a",
-       bloxd_wasm_anim: () => "fa3f3e3dc0dfab9cf9ee49fc2bdbda1451fed373597c3f276615d2bca7279064",
-       bloxd_wasm_textures: () => "6cee8e6e845176daeb89a8446ec0cf8f225d55bff57c7d50d4a9612da2244cb6",
-       bloxd_wasm_shader_pack: () => "12fdc2a2dfbb1b95c79f2bd3255c979bd287ec8e04cc57a80553f995bf325942"
+       bloxd_wasm: () => "41ae748d997eb95d68b16644fe095d771e5af79406b90bcfbe0c7739217aadea",
+       bloxd_wasm_client: () => "4f05507a3163c9064c5390a99f1eed9c8e3ed6cad54e97c8366cbe58ef8eefc7",
+       bloxd_wasm_workers: () => "216cb6ea49d65edf1573b2acb70e83ac98f4893ec6d868f83766d49b97b514bc",
+       bloxd_wasm_models: () => "ce3f20827477061bd38e91919f31f69ddf5f63954c1bb5a71862be113d24ca48",
+       bloxd_wasm_webgpu: () => "215b9fce81f96f024a3e02e474d85a82191dc3d53b0a04c05587d30973d69c5e",
+       bloxd_wasm_webgl: () => "aa9b1155bcfef1821d46a4c5ed09c54531e8ce0f35fa697681ac06e0069e9498",
+       bloxd_wasm_webgl1: () => "1d97cb9a46c78d80f3988de9e33db874bbd2f7cd537f2b9410e45296355854e4",
+       bloxd_wasm_replay: () => "d5a85dd719e2785bcaba0f10922dd299af9daf6a6b09b2f1bb256d398ae4063b",
+       bloxd_wasm_recorder: () => "9d99761186d18cc043e759de6804b6dc855cb707add0965578ad185706893632",
+       bloxd_wasm_anim: () => "6f849d9c182c0faa0be396880417f5e7c4a2bfce458771d023d8e2f35abddcd6",
+       bloxd_wasm_textures: () => "b6a16d90710ed98f0b18fdc4649b0217140e4edf8c7ece8b5e55185a590f7024",
+       bloxd_wasm_shader_pack: () => "80947b7b0efa3c4d5c4968979c77c82288f6c3c1804f29e66d000b365e44bb13"
```

#### 33. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L395) · [Before (L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L395)

```diff
-     var UF = yF(7578);
+     var aI = eI(7475);
```

#### 34. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L402) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L402)

```diff
-           (0, UF.p)(FF, LF)
+           (0, aI.o)(II, LI)
```

#### 35. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L405) · [Before (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L405)

```diff
-           (0, UF.p)(FF, "reload")
+           (0, aI.o)(II, "reload")
```

#### 36. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmRecorder.js#L408) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmRecorder.js#L408)

```diff
-       throw new EF.h(`${FF} has no release digest, so this build refuses it`)
+       throw new AI.j(`${II} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmReplay.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/wasmReplay.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581)

#### 1. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L4-L5)

```diff
-   65301: (FF, LF, yF) => {
-     FF.exports = yF.p + "static/media/bloxd_wasm_replay_bg.ad6af10c0bdcd3491fc0.wasm"
+   65397: (II, LI, eI) => {
+     II.exports = eI.p + "static/media/bloxd_wasm_replay_bg.7fe94c3dc0fb27a1229d.wasm"
```

#### 2. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L7) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L7)

```diff
-   10305: (FF, LF, yF) => {
+   10110: (II, LI, eI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L9)

```diff
-       d: () => ZF
+       b: () => KI
```

#### 4. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L11)

```diff
-     var EF = yF(3371);
+     var AI = eI(3263);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L13-L24` → after: `L13-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L13-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L13-L24) · [Before (L13-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L13-L24)

```diff
-       bloxd_wasm: () => "3285a8eb0912c0076a6b42ffc998734a03d9b682521224b02e367a1f45824a1f",
-       bloxd_wasm_client: () => "c56eaebf766e69fb08c622498d93dfc0a51d5a4cad10d7f6f375945ddb4e8da9",
-       bloxd_wasm_workers: () => "c3113c3804619866e2b76efaebc42a3c82984faa1767cc3ccdb59a2c06bd87cd",
-       bloxd_wasm_models: () => "4b31569f6dbd2b5943fd5e05124366f0410883f025c46c8162faad0a6fe8a536",
-       bloxd_wasm_webgpu: () => "8963a5ae4256c1f8dd56c2d4d3de6c17fd41ba27d78224149eddda88bf661fcd",
-       bloxd_wasm_webgl: () => "acd870c5ded36570958ed231bdb3a6ca6064b7545cdb3887c44bb15c44aef927",
-       bloxd_wasm_webgl1: () => "a2005c5d2d56906c1ef0563aca9603c399fad972282492ca73293ea4d3edcb94",
-       bloxd_wasm_replay: () => "ec97a06b4c2e50b42f466cfb4069260e106813bd266cdc5541a5b26d5e0c0270",
-       bloxd_wasm_recorder: () => "44e7f0c496bf317caaa447449accdaec783812f89e5e5bccc212a4831cd0849a",
-       bloxd_wasm_anim: () => "fa3f3e3dc0dfab9cf9ee49fc2bdbda1451fed373597c3f276615d2bca7279064",
-       bloxd_wasm_textures: () => "6cee8e6e845176daeb89a8446ec0cf8f225d55bff57c7d50d4a9612da2244cb6",
-       bloxd_wasm_shader_pack: () => "12fdc2a2dfbb1b95c79f2bd3255c979bd287ec8e04cc57a80553f995bf325942"
+       bloxd_wasm: () => "41ae748d997eb95d68b16644fe095d771e5af79406b90bcfbe0c7739217aadea",
+       bloxd_wasm_client: () => "4f05507a3163c9064c5390a99f1eed9c8e3ed6cad54e97c8366cbe58ef8eefc7",
+       bloxd_wasm_workers: () => "216cb6ea49d65edf1573b2acb70e83ac98f4893ec6d868f83766d49b97b514bc",
+       bloxd_wasm_models: () => "ce3f20827477061bd38e91919f31f69ddf5f63954c1bb5a71862be113d24ca48",
+       bloxd_wasm_webgpu: () => "215b9fce81f96f024a3e02e474d85a82191dc3d53b0a04c05587d30973d69c5e",
+       bloxd_wasm_webgl: () => "aa9b1155bcfef1821d46a4c5ed09c54531e8ce0f35fa697681ac06e0069e9498",
+       bloxd_wasm_webgl1: () => "1d97cb9a46c78d80f3988de9e33db874bbd2f7cd537f2b9410e45296355854e4",
+       bloxd_wasm_replay: () => "d5a85dd719e2785bcaba0f10922dd299af9daf6a6b09b2f1bb256d398ae4063b",
+       bloxd_wasm_recorder: () => "9d99761186d18cc043e759de6804b6dc855cb707add0965578ad185706893632",
+       bloxd_wasm_anim: () => "6f849d9c182c0faa0be396880417f5e7c4a2bfce458771d023d8e2f35abddcd6",
+       bloxd_wasm_textures: () => "b6a16d90710ed98f0b18fdc4649b0217140e4edf8c7ece8b5e55185a590f7024",
+       bloxd_wasm_shader_pack: () => "80947b7b0efa3c4d5c4968979c77c82288f6c3c1804f29e66d000b365e44bb13"
```

#### 6. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L26)

```diff
-     var UF = yF(7578);
+     var aI = eI(7475);
```

#### 7. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L33) · [Before (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L33)

```diff
-           (0, UF.p)(FF, LF)
+           (0, aI.o)(II, LI)
```

#### 8. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L36)

```diff
-           (0, UF.p)(FF, "reload")
+           (0, aI.o)(II, "reload")
```

#### 9. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L39) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L39)

```diff
-       throw new EF.h(`${FF} has no release digest, so this build refuses it`)
+       throw new AI.j(`${II} has no release digest, so this build refuses it`)
```

#### 10. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L42) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L42)

```diff
-   65297: (FF, LF, yF) => {
+   65390: (II, LI, eI) => {
```

#### 11. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L52-L54` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L52-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L52-L54) · [Before (L52-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L52-L54)

```diff
-       EyF: () => VF,
-       wC: () => WF,
-       sy: () => UF,
+       dLI: () => XI,
+       dH: () => NI,
+       ve: () => aI,
```

#### 12. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L57-L59` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L57-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L57-L59) · [Before (L57-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L57-L59)

```diff
-       HE: () => ZF,
-       QFF: () => pF,
-       VyF: () => uF
+       we: () => KI,
+       j_: () => SI,
+       wLI: () => fI
```

#### 13. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L63) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L63)

```diff
-         this.__wbg_generation !== NF && AF("EyF");
+         this.__wbg_generation !== uI && TI("dLI");
```

#### 14. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L70-L73` → after: `L70-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L70-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L70-L73) · [Before (L70-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L70-L73)

```diff
-         kF.ahbG(FF, 0)
-       }
-       pyF(FF, LF, yF, EF, VF, UF) {
-         this.__wbg_generation !== NF && AF("EyF"), kF.tQqz(this.__wbg_ptr, FF, LF, yF, EF, VF, UF)
+         lI.JSgT(II, 0)
+       }
+       sLI(II, LI, eI, AI, XI, aI) {
+         this.__wbg_generation !== uI && TI("dLI"), lI.BRe7(this.__wbg_ptr, II, LI, eI, AI, XI, aI)
```

#### 15. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L76) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L76)

```diff
-         this.__wbg_generation !== NF && AF("EyF"), kF.oRyM(this.__wbg_ptr)
+         this.__wbg_generation !== uI && TI("dLI"), lI.fraV(this.__wbg_ptr)
```

#### 16. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L79-L101` → after: `L79-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L79-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L79-L101) · [Before (L79-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L79-L101)

```diff
-         this.__wbg_generation !== NF && AF("EyF"), kF.KOYX(this.__wbg_ptr, FF, LF)
-       }
-       NyF(FF, LF) {
-         this.__wbg_generation !== NF && AF("EyF"), kF.MBky(this.__wbg_ptr, FF, LF)
-       }
-       CyF() {
-         this.__wbg_generation !== NF && AF("EyF");
-         return kF.NUOr(this.__wbg_ptr) >>> 0
-       }
-       AyF() {
-         this.__wbg_generation !== NF && AF("EyF");
-         return kF.enMe(this.__wbg_ptr) >>> 0
-       }
-       JyF() {
-         this.__wbg_generation !== NF && AF("EyF");
-         return kF.Eko3(this.__wbg_ptr) >>> 0
- ... (7 more removed lines; see GitHub link above)
+         this.__wbg_generation !== uI && TI("dLI"), lI.YOUA(this.__wbg_ptr, II, LI)
+       }
+       lLI(II, LI) {
+         this.__wbg_generation !== uI && TI("dLI"), lI.Tm8U(this.__wbg_ptr, II, LI)
+       }
+       DLI() {
+         this.__wbg_generation !== uI && TI("dLI");
+         return lI.z9jr(this.__wbg_ptr) >>> 0
+       }
+       nLI() {
+         this.__wbg_generation !== uI && TI("dLI");
+         return lI.ra3j(this.__wbg_ptr) >>> 0
+       }
+       OLI() {
+         this.__wbg_generation !== uI && TI("dLI");
+         return lI.qHEc(this.__wbg_ptr) >>> 0
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L104) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L104)

```diff
-         const FF = kF.CWuG();
+         const II = lI.agBl();
```

#### 18. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L108-L112` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L108-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L108-L112) · [Before (L108-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L108-L112)

```diff
-         this.__wbg_generation !== NF && AF("EyF"), kF.chVn(this.__wbg_ptr)
-       }
-       FyF() {
-         this.__wbg_generation !== NF && AF("EyF");
-         return kF.HH25(this.__wbg_ptr) >>> 0
+         this.__wbg_generation !== uI && TI("dLI"), lI.Cdye(this.__wbg_ptr)
+       }
+       hLI() {
+         this.__wbg_generation !== uI && TI("dLI");
+         return lI.WmGV(this.__wbg_ptr) >>> 0
```

#### 19. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L115)

```diff
-         this.__wbg_generation !== NF && AF("EyF"), kF.pETj(this.__wbg_ptr)
+         this.__wbg_generation !== uI && TI("dLI"), lI.xt1r(this.__wbg_ptr)
```

#### 20. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L118) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L118)

```diff
-         this.__wbg_generation !== NF && AF("EyF"), kF.v3yb(this.__wbg_ptr)
+         this.__wbg_generation !== uI && TI("dLI"), lI.RmP4(this.__wbg_ptr)
```

#### 21. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L121-L125` → after: `L121-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L121-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L121-L125) · [Before (L121-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L121-L125)

```diff
-         this.__wbg_generation !== NF && AF("EyF");
-         return kF.H26e(this.__wbg_ptr) >>> 0
-       }
-       eyF() {
-         this.__wbg_generation !== NF && AF("EyF"), kF.x1zI(this.__wbg_ptr)
+         this.__wbg_generation !== uI && TI("dLI");
+         return lI.dcvK(this.__wbg_ptr) >>> 0
+       }
+       NLI() {
+         this.__wbg_generation !== uI && TI("dLI"), lI.D30B(this.__wbg_ptr)
```

#### 22. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L128-L135` → after: `L128-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L128-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L128-L135) · [Before (L128-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L128-L135)

```diff
-         this.__wbg_generation !== NF && AF("EyF"), kF.jlhb(this.__wbg_ptr, FF, LF)
-       }
-       vyF(FF) {
-         this.__wbg_generation !== NF && AF("EyF"), kF.HZiP(this.__wbg_ptr, FF)
-       }
-       UyF(FF) {
-         this.__wbg_generation !== NF && AF("EyF");
-         const LF = wF(FF, kF.kDBL, kF.SBOe),
+         this.__wbg_generation !== uI && TI("dLI"), lI.B92C(this.__wbg_ptr, II, LI)
+       }
+       jLI(II) {
+         this.__wbg_generation !== uI && TI("dLI"), lI.Q1lu(this.__wbg_ptr, II)
+       }
+       mLI(II) {
+         this.__wbg_generation !== uI && TI("dLI");
+         const LI = dI(II, lI.HFYu, lI.UQSk),
```

#### 23. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L137-L140` → after: `L137-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L137-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L137-L140) · [Before (L137-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L137-L140)

```diff
-         kF.Cd8E(this.__wbg_ptr, LF, yF)
-       }
-       uyF(FF, LF) {
-         this.__wbg_generation !== NF && AF("EyF");
+         lI.gLbw(this.__wbg_ptr, LI, eI)
+       }
+       WLI(II, LI) {
+         this.__wbg_generation !== uI && TI("dLI");
```

#### 24. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L147) · [Before (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L147)

```diff
-           }(LF, kF.kDBL),
+           }(LI, lI.HFYu),
```

#### 25. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L149-L155` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L149-L155) · [Before (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L149-L155)

```diff
-         kF.atW5(this.__wbg_ptr, FF, yF, EF)
-       }
-       ZyF(FF, LF) {
-         this.__wbg_generation !== NF && AF("EyF"), kF.HdZK(this.__wbg_ptr, FF, LF)
-       }
-       byF(FF) {
-         this.__wbg_generation !== NF && AF("EyF"), kF.r6rg(this.__wbg_ptr, FF)
+         lI.ZZCg(this.__wbg_ptr, II, eI, AI)
+       }
+       ULI(II, LI) {
+         this.__wbg_generation !== uI && TI("dLI"), lI.WasC(this.__wbg_ptr, II, LI)
+       }
+       ZLI(II) {
+         this.__wbg_generation !== uI && TI("dLI"), lI.gxt0(this.__wbg_ptr, II)
```

#### 26. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L158-L159` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L158-L159) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L158-L159)

```diff
-         this.__wbg_generation !== NF && AF("EyF");
-         return kF.DO8f(this.__wbg_ptr, FF) >>> 0
+         this.__wbg_generation !== uI && TI("dLI");
+         return lI.S7bW(this.__wbg_ptr, II) >>> 0
```

#### 27. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L162-L163` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L162-L163) · [Before (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L162-L163)

```diff
-         this.__wbg_generation !== NF && AF("EyF");
-         return kF.rork(this.__wbg_ptr, FF, LF) >>> 0
+         this.__wbg_generation !== uI && TI("dLI");
+         return lI.T3uT(this.__wbg_ptr, II, LI) >>> 0
```

#### 28. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L168)

```diff
-       const yF = wF(FF, kF.kDBL, kF.SBOe),
+       const eI = dI(II, lI.HFYu, lI.UQSk),
```

#### 29. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L170) · [Before (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L170)

```diff
-         VF = kF.rIpx(yF, EF, LF);
+         XI = lI.oUdd(eI, AI, LI);
```

#### 30. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L175-L183` → after: `L175-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L175-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L175-L183) · [Before (L175-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L175-L183)

```diff
-       kF.OrHg()
-     }
- 
-     function pF() {
-       return kF.l3BG() >>> 0
-     }
- 
-     function uF() {
-       return aF(kF.PzwN())
+       lI.f0oY()
+     }
+ 
+     function SI() {
+       return lI.xBRW() >>> 0
+     }
+ 
+     function fI() {
+       return CI(lI.Ko6J())
```

#### 31. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L189) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L189)

```diff
-         wXiD: {
+         dus6: {
```

#### 32. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L191) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L191)

```diff
-           vQR0: function(FF, LF) {
+           Zrlp: function(II, LI) {
```

#### 33. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L194) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L194)

```diff
-           fOXQ: function() {
+           w1QZ: function() {
```

#### 34. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L197) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L197)

```diff
-           P8vq: function(FF, LF) {
+           keMu: function(II, LI) {
```

#### 35. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L200) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L200)

```diff
-           CKrL: function(FF, LF) {
+           rGpG: function(II, LI) {
```

#### 36. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L203) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L203)

```diff
-           s39o: function() {
+           W0J2: function() {
```

#### 37. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L224-L226` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L224-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L224-L226) · [Before (L224-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L224-L226)

```diff
-       throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${FF} was used after its instance was recycled (__wbg_reset)`)
-     }
-     let CF = rF((FF => kF.ahbG(FF, 1)));
+       throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${II} was used after its instance was recycled (__wbg_reset)`)
+     }
+     let HI = yI((II => lI.JSgT(II, 1)));
```

#### 38. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L302) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L302)

```diff
-       return XF = FF, kF = FF.exports, tF = LF, GF = null, bF = null, kF.Nyx6(), kF
+       return FI = II, lI = II.exports, WI = LI, cI = null, BI = null, lI.cNOq(), lI
```

#### 39. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L326) · [Before (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L326)

```diff
-           if (!FF.ok) throw new Error(`failed to fetch Wasm: ${FF.status} ${FF.statusText} fetching '${FF.url}'`);
+           if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
```

#### 40. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L355-L358` → after: `L355-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L355-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L355-L358) · [Before (L355-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L355-L358)

```diff
-       kF = void 0, XF = void 0, GF = null, bF = null, QF = new Array(1024).fill(void 0), QF.push(void 0, null, !0, !1), MF = QF.length, NF++, CF = rF((FF => kF.ahbG(FF, 1)))
-     }
-     var KF = yF(3371),
-       cF = yF(10305);
+       lI = void 0, FI = void 0, cI = null, BI = null, pI = new Array(1024).fill(void 0), pI.push(void 0, null, !0, !1), zI = pI.length, uI++, HI = yI((II => lI.JSgT(II, 1)))
+     }
+     var ZI = eI(3263),
+       jI = eI(10110);
```

#### 41. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L381) · [Before (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L381)

```diff
-           await LF, hF ??= (0, KF.z)(new yF.U(yF(65301)), (0, cF.d)("bloxd_wasm_replay", "optional"));
+           await LI, iI ??= (0, ZI.z)(new eI.U(eI(65397)), (0, jI.b)("bloxd_wasm_replay", "optional"));
```

#### 42. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplay.js#L385) · [Before (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplay.js#L385)

```diff
-             throw hF = null, new mF((0, KF.E)(UF), UF)
+             throw iI = null, new QI((0, ZI.B)(aI), aI)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (96 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d)

#### 1. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L4)

```diff
-   39257: (FF, LF, yF) => {
+   39161: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L9-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L8-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L9-L10)

```diff
-       k: () => HF,
-       m: () => pF
+       i: () => fI,
+       l: () => GI,
+       o: () => SI
```

#### 3. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L12-L13` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L12-L13) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L12-L13)

```diff
-     var EF = yF(104),
-       VF = yF(2389);
+     var AI = eI(121),
+       XI = eI(2303);
```

#### 4. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L18) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L18)

```diff
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${UF}`
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${aI}`
```

#### 5. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L27)

```diff
-       return (0, VF.b)(new Blob([FF], {
+       return (0, XI.e)(new Blob([II], {
```

#### 6. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L32)

```diff
-   42780: (FF, LF, yF) => {
+   42675: (II, LI, eI) => {
```

#### 7. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L35)

```diff
-       g: () => AF
+       h: () => TI
```

#### 8. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L37-L39` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L37-L39) · [Before (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L37-L39)

```diff
-     var EF = yF(698),
-       VF = yF(36),
-       UF = yF(10131);
+     var AI = eI(725),
+       XI = eI(42),
+       aI = eI(9938);
```

#### 9. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L52)

```diff
-         HF = await Promise.race([(async () => await VF.f.setItem(pF, yF) && VF.f.setItem(ZF, UF))(), (0, EF.M)(NF).then((() => !1))]);
+         GI = await Promise.race([(async () => await XI.d.setItem(SI, eI) && XI.d.setItem(KI, aI))(), (0, AI.L)(uI).then((() => !1))]);
```

#### 10. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L56) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L56)

```diff
-         Ar: HF
+         my: GI
```

#### 11. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L65) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L65)

```diff
-         EF = await VF.f.getItem(pF),
+         AI = await XI.d.getItem(SI),
```

#### 12. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L69)

```diff
-       if (null !== EF && (rF || ("number" !== typeof EF || yF - EF > HF)) && (AF = NF && rF && LF.Ar ? await VF.f.getItem(ZF) : null, await Promise.all([VF.f.removeItem(pF), VF.f.removeItem(ZF)])), !NF) return null;
+       if (null !== AI && (yI || ("number" !== typeof AI || eI - AI > GI)) && (TI = uI && yI && LI.my ? await XI.d.getItem(KI) : null, await Promise.all([XI.d.removeItem(SI), XI.d.removeItem(KI)])), !uI) return null;
```

#### 13. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L77)

```diff
-   42773: (FF, LF, yF) => {
+   42667: (II, LI, eI) => {
```

#### 14. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L79) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L79)

```diff
-       c: () => EF,
+       b: () => AI,
```

#### 15. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L81) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L81)

```diff
-       j: () => VF
+       g: () => XI
```

#### 16. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L93) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L93)

```diff
-   10131: (FF, LF, yF) => {
+   9938: (II, LI, eI) => {
```

#### 17. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L97-L98) · [Before (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L97-L98)

```diff
-       g: () => NF,
-       j: () => uF
+       f: () => uI,
+       h: () => fI
```

#### 18. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L100) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L100)

```diff
-     var EF = yF(22);
+     var AI = eI(29);
```

#### 19. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L219) · [Before (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L219)

```diff
-       EF.j.Hr("hideBottomMessage", FF.text)
+       AI.i.zy("hideBottomMessage", II.text)
```

#### 20. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L224-L225) · [Before (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L224-L225)

```diff
-       const yF = null !== (LF = FF.timeoutMs) && void 0 !== LF ? LF : "Error" === FF.type ? VF : UF;
-       EF.j.Hr("showBottomMessage", {
+       const eI = null !== (LI = II.timeoutMs) && void 0 !== LI ? LI : "Error" === II.type ? XI : aI;
+       AI.i.zy("showBottomMessage", {
```

#### 21. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L232) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L232)

```diff
-   7838: (FF, LF, yF) => {
+   7735: (II, LI, eI) => {
```

#### 22. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L243-L245` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L243-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L243-L245) · [Before (L243-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L243-L245)

```diff
-     var EF, VF = yF(7840),
-       UF = yF(1084),
-       ZF = yF(7188);
+     var AI, XI = eI(7740),
+       aI = eI(1119),
+       KI = eI(7046);
```

#### 23. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L251) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L251)

```diff
-       if (pF.ctx || !pF.usingWebAudio || "undefined" === typeof AudioContext || !(0, ZF.j)()) return;
+       if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
```

#### 24. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L263) · [Before (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L263)

```diff
-       VF.gain.setValueAtTime(pF._muted ? 0 : null !== (FF = pF._volume) && void 0 !== FF ? FF : 1, EF.currentTime), VF.connect(EF.destination), pF.ctx = EF, pF.masterGain = VF, null === (LF = pF._setup) || void 0 === LF || LF.call(pF)
+       XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
```

#### 25. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L307) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L307)

```diff
-     }, (0, ZF.j)() && (pF._unlockAudio = () => {
+     }, (0, KI.m)() && (SI._unlockAudio = () => {
```

#### 26. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L340) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L340)

```diff
-       for (const UF of ZF.c) document.addEventListener(UF, HF, {
+       for (const aI of KI.e) document.addEventListener(aI, GI, {
```

#### 27. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L405) · [Before (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L405)

```diff
-     QF && (pF._autoSuspend = () => vF > 0 ? VF.Howler : QF()), Promise.all([yF.e(259), yF.e(258)]).then((() => yF(13448))).catch((FF => {
+     pI && (SI._autoSuspend = () => hI > 0 ? XI.Howler : pI()), Promise.all([eI.e(259), eI.e(258)]).then((() => eI(13265))).catch((II => {
```

#### 28. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L409) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L409)

```diff
-   54223: (FF, LF, yF) => {
+   54250: (II, LI, eI) => {
```

#### 29. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L411` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L411) · [Before (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L411)

```diff
-       d: () => EF,
+       c: () => AI,
```

#### 30. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L421) · [Before (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L421)

```diff
-   65220: (FF, LF, yF) => {
+   65308: (II, LI, eI) => {
```

#### 31. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L426-L431` → after: `L426-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L426-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L426-L431) · [Before (L426-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L426-L431)

```diff
-     var EF = yF(10131),
-       VF = yF(42780),
-       UF = yF(42773),
-       ZF = yF(7196),
-       pF = yF(7751),
-       uF = yF(54223);
+     var AI = eI(9938),
+       XI = eI(42675),
+       aI = eI(42667),
+       KI = eI(7060),
+       SI = eI(7670),
+       fI = eI(54250);
```

#### 32. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L433) · [Before (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L433)

```diff
-       NF = new Set(["QC"]);
+       uI = new Set(["zH"]);
```

#### 33. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L437) · [Before (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L437)

```diff
-         this.deps = FF, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this … [truncated]
+         this.deps = II, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L446) · [Before (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L446)

```diff
-         return null !== this.lastView && this.lastView.state !== pF.Kd.None
+         return null !== this.lastView && this.lastView.state !== SI.fd.None
```

#### 35. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L477) · [Before (L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L477)

```diff
-           rF = await HF.open(FF, (() => (0, VF.e)(FF, LF)), null !== (AF = LF.followEntityId) && void 0 !== AF ? AF : null)
+           yI = await GI.open(II, (() => (0, XI.e)(II, LI)), null !== (TI = LI.followEntityId) && void 0 !== TI ? TI : null)
```

#### 36. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L489) · [Before (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L489)

```diff
-               case pF.Dd.ModuleTrap:
+               case SI.Vc.ModuleTrap:
```

#### 37. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L491) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L491)

```diff
-               case pF.Dd.ModuleLoad:
+               case SI.Vc.ModuleLoad:
```

#### 38. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L493` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L493) · [Before (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L493)

```diff
-               case pF.Dd.TooLarge:
+               case SI.Vc.TooLarge:
```

#### 39. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L500) · [Before (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L500)

```diff
-         return this.rejectSave(new Error(EF.b.saveClosed.text)), this.fileName = null !== (yF = null !== (UF = LF.fileName) && void 0 !== UF ? UF : null === (ZF = LF.fileHandle) || void 0 === ZF ? void 0 : ZF.name) && void 0 !== yF ? yF : null, this.fileHandle = null !== (uF = LF … [truncated]
+         return this.rejectSave(new Error(AI.b.saveClosed.text)), this.fileName = null !== (eI = null !== (aI = LI.fileName) && void 0 !== aI ? aI : null === (KI = LI.fileHandle) || void 0 === KI ? void 0 : KI.name) && void 0 !== eI ? eI : null, this.fileHandle = null !== (fI = LI … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L508) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L508)

```diff
-         this.holds.has("QC") || this.deps.client.play()
+         this.holds.has("zH") || this.deps.client.play()
```

#### 41. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L514` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L514) · [Before (L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L514)

```diff
-         this.isOpen && this.pause(), this.hold("QC")
+         this.isOpen && this.pause(), this.hold("zH")
```

#### 42. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L519` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L519) · [Before (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L519)

```diff
-         null !== yF && (LF || FF < yF.Kr) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(FF, LF)
+         null !== eI && (LI || II < eI.gy) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(II, LI)
```

#### 43. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L529) · [Before (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L529)

```diff
-         null !== FF && FF.state !== pF.Kd.None && this.setCameraMode(uF.d[(uF.d.indexOf(FF.cameraMode) + 1) % uF.d.length])
+         null !== II && II.state !== SI.fd.None && this.setCameraMode(fI.c[(fI.c.indexOf(II.cameraMode) + 1) % fI.c.length])
```

#### 44. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L562) · [Before (L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L562)

```diff
-             this.pendingSave === yF && this.rejectSave(FF instanceof Error ? FF : new Error(String(FF)))
+             this.pendingSave === eI && this.rejectSave(II instanceof Error ? II : new Error(String(II)))
```

#### 45. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L580) · [Before (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L580)

```diff
-         this.fileHandle = FF, this.fileName = null !== (yF = null !== (EF = null === FF || void 0 === FF ? void 0 : FF.name) && void 0 !== EF ? EF : LF) && void 0 !== yF ? yF : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
+         this.fileHandle = II, this.fileName = null !== (eI = null !== (AI = null === II || void 0 === II ? void 0 : II.name) && void 0 !== AI ? AI : LI) && void 0 !== eI ? eI : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L589-L590` → after: `L589-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L589-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L589-L590) · [Before (L589-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L589-L590)

```diff
-         this.lastView = EF, this.opening && null !== EF && EF.state !== pF.Kd.None && EF.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, ZF.h)()), this.cropAsked ? (this.cropAsked = !1, null !== EF && EF.state === pF.Kd.Cropping ? this.crop … [truncated]
-         const UF = 0 === this.settleFrames && 0 === (null !== (FF = null === (LF = (yF = this.deps).meshPending) || void 0 === LF ? void 0 : LF.call(yF)) && void 0 !== FF ? FF : 0);
+         this.lastView = AI, this.opening && null !== AI && AI.state !== SI.fd.None && AI.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, KI.e)()), this.cropAsked ? (this.cropAsked = !1, null !== AI && AI.state === SI.fd.Cropping ? this.crop … [truncated]
+         const aI = 0 === this.settleFrames && 0 === (null !== (II = null === (LI = (eI = this.deps).meshPending) || void 0 === LI ? void 0 : LI.call(eI)) && void 0 !== II ? II : 0);
```

#### 47. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L597) · [Before (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L597)

```diff
-         (0, ZF.h)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
+         (0, KI.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
```

#### 48. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L601) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L601)

```diff
-           case pF.Dd.TooLarge:
+           case SI.Vc.TooLarge:
```

#### 49. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L603-L604` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L603-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L603-L604) · [Before (L603-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L603-L604)

```diff
-           case pF.Dd.Open:
-           case pF.Dd.NothingStaged: {
+           case SI.Vc.Open:
+           case SI.Vc.NothingStaged: {
```

#### 50. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L610-L611` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L610-L611) · [Before (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L610-L611)

```diff
-           case pF.Dd.Crop:
-             if (FF.code === pF.Cd.Busy) {
+           case SI.Vc.Crop:
+             if (II.code === SI.Sc.Busy) {
```

#### 51. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L621-L624` → after: `L621-L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L621-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L621-L624) · [Before (L621-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L621-L624)

```diff
-           case pF.Dd.ModuleTrap:
-           case pF.Dd.ModuleLoad:
-           case pF.Dd.Port:
-             this.moduleEnded(FF.reason === pF.Dd.ModuleTrap ? EF.b.coreStopped : EF.b.cantOpen);
+           case SI.Vc.ModuleTrap:
+           case SI.Vc.ModuleLoad:
+           case SI.Vc.Port:
+             this.moduleEnded(II.reason === SI.Vc.ModuleTrap ? AI.b.coreStopped : AI.b.cantOpen);
```

#### 52. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L626) · [Before (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L626)

```diff
-           case pF.Dd.NotLive:
+           case SI.Vc.NotLive:
```

#### 53. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L630` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L630) · [Before (L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L630)

```diff
-             console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${FF.reason})`), this.seekAsked = !1, this.release("seek")
+             console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${II.reason})`), this.seekAsked = !1, this.release("seek")
```

#### 54. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L673) · [Before (L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L673)

```diff
-   65216: (FF, LF, yF) => {
+   65303: (II, LI, eI) => {
```

#### 55. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L679-L682` → after: `L679-L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L679-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L679-L682) · [Before (L679-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L679-L682)

```diff
-     var EF = yF(2389),
-       VF = yF(1789),
-       UF = yF(70),
-       ZF = yF(1302),
+     var AI = eI(2303),
+       XI = eI(1736),
+       aI = eI(73),
+       KI = eI(1309),
```

#### 56. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L684-L686` → after: `L684-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L684-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L684-L686) · [Before (L684-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L684-L686)

```diff
-       uF = yF(1936),
-       HF = yF(1583),
-       NF = yF(104);
+       fI = eI(1853),
+       GI = eI(1559),
+       uI = eI(121);
```

#### 57. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L691) · [Before (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L691)

```diff
-       return "webm" === FF ? rF : AF
+       return "webm" === II ? yI : TI
```

#### 58. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L703-L704` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L703-L704) · [Before (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L703-L704)

```diff
-     var eF = yF(1546),
-       bF = yF(1343);
+     var JI = eI(1533),
+       BI = eI(1336);
```

#### 59. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L727) · [Before (L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L727)

```diff
-           children: [(0, bF.jsx)(eF.d, {
+           children: [(0, BI.jsx)(JI.b, {
```

#### 60. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L746` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L746) · [Before (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L746)

```diff
-           }), FF.disabled && FF.disabledReason && (0, bF.jsx)(eF.d, {
+           }), II.disabled && II.disabledReason && (0, BI.jsx)(JI.b, {
```

#### 61. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L770` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L770) · [Before (L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L770)

```diff
-           children: [(0, bF.jsx)(HF.e, {
+           children: [(0, BI.jsx)(GI.c, {
```

#### 62. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L774) · [Before (L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L774)

```diff
-             children: `Your device does not support exporting. Try recording with an external software like ${FF}.`
+             children: `Your device does not support exporting. Try recording with an external software like ${II}.`
```

#### 63. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L777` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L777) · [Before (L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L777)

```diff
-             children: (0, bF.jsx)(uF.I, {
+             children: (0, BI.jsx)(fI.N, {
```

#### 64. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L825) · [Before (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L825)

```diff
-         children: [(0, bF.jsx)(HF.e, {
+         children: [(0, BI.jsx)(GI.c, {
```

#### 65. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L848` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L848) · [Before (L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L848)

```diff
-           children: [(0, bF.jsx)(uF.i, {
+           children: [(0, BI.jsx)(fI.k, {
```

#### 66. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L858) · [Before (L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L858)

```diff
-           }), (0, bF.jsx)(uF.I, {
+           }), (0, BI.jsx)(fI.N, {
```

#### 67. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L868-L872` → after: `L868-L872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L868-L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L868-L872) · [Before (L868-L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L868-L872)

```diff
-     var aF = yF(39257),
-       RF = yF(10131),
-       qF = yF(7838),
-       gF = yF(7205),
-       fF = yF(7196);
+     var CI = eI(39161),
+       wI = eI(9938),
+       mI = eI(7735),
+       UI = eI(7069),
+       sI = eI(7060);
```

#### 68. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L877` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L877) · [Before (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L877)

```diff
-         const FF = (0, fF.e)();
+         const II = (0, sI.c)();
```

#### 69. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L882) · [Before (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L882)

```diff
-           of gF.f)
+           of UI.e)
```

#### 70. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L911` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L911) · [Before (L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L911)

```diff
-     var PF = yF(44193);
+     var nI = eI(44046);
```

#### 71. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L915` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L915) · [Before (L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L915)

```diff
-       FF.holdInput(!1), (0, PF.d)(!1)
+       II.holdInput(!1), (0, nI.e)(!1)
```

#### 72. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L919` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L919) · [Before (L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L919)

```diff
-       if ((0, PF.b)() || nF) return;
+       if ((0, nI.c)() || DI) return;
```

#### 73. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L922` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L922) · [Before (L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L922)

```diff
-       if (!(0, aF.g)()) return void VF.NotificationProvider.showAlertPopup({
+       if (!(0, CI.i)()) return void XI.NotificationProvider.showAlertPopup({
```

#### 74. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L966` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L966) · [Before (L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L966)

```diff
-       const NF = null !== (LF = null === (yF = UF.startFailure) || void 0 === yF ? void 0 : yF.call(UF)) && void 0 !== LF ? LF : null;
+       const uI = null !== (LI = null === (eI = aI.startFailure) || void 0 === eI ? void 0 : eI.call(aI)) && void 0 !== LI ? LI : null;
```

#### 75. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L972) · [Before (L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L972)

```diff
-           return !(0, PF.b)() && ((0, PF.d)(!0), FF.holdInput(!0), !0)
+           return !(0, nI.c)() && ((0, nI.e)(!0), II.holdInput(!0), !0)
```

#### 76. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L976` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L976) · [Before (L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L976)

```diff
-         rF = await kF(ZF.includeUi, (() => UF.canvas()), UF.bA)
+         yI = await lI(KI.includeUi, (() => aI.canvas()), aI.zT)
```

#### 77. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L989` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L989) · [Before (L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L989)

```diff
-         AF = UF.playbackSpeed(), UF.closeViewer(), UF.setPlaybackSpeed(1), UF.pause(), UF.seekToTick(null !== pF && void 0 !== pF ? pF : 0);
+         TI = aI.playbackSpeed(), aI.closeViewer(), aI.setPlaybackSpeed(1), aI.pause(), aI.seekToTick(null !== SI && void 0 !== SI ? SI : 0);
```

#### 78. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L997` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L997) · [Before (L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L997)

```diff
-           return null !== yF && void 0 !== yF ? yF : null
+           return null !== eI && void 0 !== eI ? eI : null
```

#### 79. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1004` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1004) · [Before (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1004)

```diff
-           if (!LF) throw new Error(`No MediaRecorder mime type available for ${FF}`);
+           if (!LI) throw new Error(`No MediaRecorder mime type available for ${II}`);
```

#### 80. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1047` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1047) · [Before (L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1047)

```diff
-         const NF = null !== (MF = null === (gF = UF.playbackFailure) || void 0 === gF ? void 0 : gF.call(UF)) && void 0 !== MF ? MF : null;
+         const uI = null !== (zI = null === (UI = aI.playbackFailure) || void 0 === UI ? void 0 : UI.call(aI)) && void 0 !== zI ? zI : null;
```

#### 81. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1050` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1050) · [Before (L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1050)

```diff
-           subtitle: `${NF} Nothing was saved.`
+           subtitle: `${uI} Nothing was saved.`
```

#### 82. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1055` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1055) · [Before (L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1055)

```diff
-         bF.size > 0 ? (0, EF.b)(bF, function(FF, LF) {
+         BI.size > 0 ? (0, AI.e)(BI, function(II, LI) {
```

#### 83. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1059-L1060` → after: `L1059-L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1059-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1059-L1060) · [Before (L1059-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1059-L1060)

```diff
-           if (FF) return `${FF.replace(/\.bloxdreplay$/i,"")}.${yF}`;
-           return `bloxd-replay-${Date.now()}.${yF}`
+           if (II) return `${II.replace(/\.bloxdreplay$/i,"")}.${eI}`;
+           return `bloxd-replay-${Date.now()}.${eI}`
```

#### 84. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1092-L1094` → after: `L1092-L1094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1092-L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1092-L1094) · [Before (L1092-L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1092-L1094)

```diff
-     var WF = yF(65220),
-       KF = yF(7751),
-       cF = yF(4203);
+     var NI = eI(65308),
+       ZI = eI(7670),
+       jI = eI(4106);
```

#### 85. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1101` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1101) · [Before (L1101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1101)

```diff
-       return (null === (LF = FF.view) || void 0 === LF ? void 0 : LF.state) === KF.Kd.Cropping || FF.held.includes("crop")
+       return (null === (LI = II.view) || void 0 === LI ? void 0 : LI.state) === ZI.fd.Cropping || II.held.includes("crop")
```

#### 86. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1108` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1108) · [Before (L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1108)

```diff
-           uF = null !== (LF = null === pF || void 0 === pF ? void 0 : pF.view) && void 0 !== LF ? LF : null,
+           fI = null !== (LI = null === SI || void 0 === SI ? void 0 : SI.view) && void 0 !== LI ? LI : null,
```

#### 87. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1110-L1111` → after: `L1110-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1110-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1110-L1111) · [Before (L1110-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1110-L1111)

```diff
-         if (!pF || !uF || uF.state === KF.Kd.None || 0 === uF.totalTicks || !HF || BF(pF)) return null;
-         const NF = null !== (yF = FF.now) && void 0 !== yF ? yF : () => performance.now(),
+         if (!SI || !fI || fI.state === ZI.fd.None || 0 === fI.totalTicks || !GI || EI(SI)) return null;
+         const uI = null !== (eI = II.now) && void 0 !== eI ? eI : () => performance.now(),
```

#### 88. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1115` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1115) · [Before (L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1115)

```diff
-             return LF === pF && LF.id === rF && LF.isOpen ? LF : null
+             return LI === SI && LI.id === yI && LI.isOpen ? LI : null
```

#### 89. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1117` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1117) · [Before (L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1117)

```diff
-           CF = Math.min(null !== (EF = null === (VF = uF.mark) || void 0 === VF ? void 0 : VF.outTick) && void 0 !== EF ? EF : 1 / 0, uF.totalTicks - 1);
+           HI = Math.min(null !== (AI = null === (XI = fI.mark) || void 0 === XI ? void 0 : XI.outTick) && void 0 !== AI ? AI : 1 / 0, fI.totalTicks - 1);
```

#### 90. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1122` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1122) · [Before (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1122)

```diff
-           return (null === (FF = AF()) || void 0 === FF || null === (LF = FF.view) || void 0 === LF ? void 0 : LF.state) === KF.Kd.Playing
+           return (null === (II = TI()) || void 0 === II || null === (LI = II.view) || void 0 === LI ? void 0 : LI.state) === ZI.fd.Playing
```

#### 91. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1125-L1126` → after: `L1125-L1126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1125-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1125-L1126) · [Before (L1125-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1125-L1126)

```diff
-           bA: KF._d,
-           playbackMarkInTick: null !== (UF = null === (ZF = uF.mark) || void 0 === ZF ? void 0 : ZF.inTick) && void 0 !== UF ? UF : null,
+           zT: ZI.ud,
+           playbackMarkInTick: null !== (aI = null === (KI = fI.mark) || void 0 === KI ? void 0 : KI.inTick) && void 0 !== aI ? aI : null,
```

#### 92. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1133` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1133) · [Before (L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1133)

```diff
-             return null !== (FF = null === (LF = AF()) || void 0 === LF ? void 0 : LF.fileName) && void 0 !== FF ? FF : null
+             return null !== (II = null === (LI = TI()) || void 0 === LI ? void 0 : LI.fileName) && void 0 !== II ? II : null
```

#### 93. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1137` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1137) · [Before (L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1137)

```diff
-             return null !== (FF = null === (LF = AF()) || void 0 === LF || null === (yF = LF.view) || void 0 === yF ? void 0 : yF.speed) && void 0 !== FF ? FF : 1
+             return null !== (II = null === (LI = TI()) || void 0 === LI || null === (eI = LI.view) || void 0 === eI ? void 0 : eI.speed) && void 0 !== II ? II : 1
```

#### 94. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1163` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1163) · [Before (L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1163)

```diff
-             return null !== JF && null !== AF() && (!!eF() || !GF && (null !== (FF = null === (LF = AF()) || void 0 === LF || null === (yF = LF.view) || void 0 === yF ? void 0 : yF.Kr) && void 0 !== FF ? FF : 0) < CF && NF() - JF < mF)
+             return null !== vI && null !== TI() && (!!JI() || !cI && (null !== (II = null === (LI = TI()) || void 0 === LI || null === (eI = LI.view) || void 0 === eI ? void 0 : eI.gy) && void 0 !== II ? II : 0) < HI && uI() - vI < QI)
```

#### 95. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1177` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1177) · [Before (L1177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1177)

```diff
-             return null === yF ? "The replay closed before the video finished." : (null !== (FF = null === (LF = yF.view) || void 0 === LF ? void 0 : LF.Kr) && void 0 !== FF ? FF : 0) >= CF ? null : GF ? "The replay stopped before the video finished." : "The replay didn't start p … [truncated]
+             return null === eI ? "The replay closed before the video finished." : (null !== (II = null === (LI = eI.view) || void 0 === LI ? void 0 : LI.gy) && void 0 !== II ? II : 0) >= HI ? null : cI ? "The replay stopped before the video finished." : "The replay didn't start p … [truncated]
```

#### 96. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1186` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1186) · [Before (L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1186)

```diff
-           holdInput: cF.h
+           holdInput: jI.f
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445)

#### 1. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L83)

```diff
-         const JF = uF ? 1 << uF : VF,
+         const vI = fI ? 1 << fI : XI,
```

#### 2. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L91)

```diff
-         const bF = new yF((1 == LF ? GF || eF : LF ? 0 : eF) + 12);
+         const BI = new eI((1 == LI ? cI || JI : LI ? 0 : JI) + 12);
```

#### 3. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L97) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L97)

```diff
-           w: LF && 1 != LF ? LF : bF.subarray(12),
+           w: LI && 1 != LI ? LI : BI.subarray(12),
```

#### 4. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L297) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L297)

```diff
-             (fF ? RF : aF)(FF.subarray(UF, UF += gF), tF.subarray(XF), VF)
+             (sI ? wI : CI)(II.subarray(aI, aI += UI), WI.subarray(FI), XI)
```

#### 5. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L362) · [Before (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L362)

```diff
-             VF ? LF.y += fF : tF = ZF(tF, 0, fF)
+             XI ? LI.y += sI : WI = KI(WI, 0, sI)
```

#### 6. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L440) · [Before (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L440)

```diff
-         this.stop(yF instanceof RangeError ? `out of memory decoding ${this.href}: ${FF(yF)}` : `${this.href} did not decode: ${FF(yF)}`)
+         this.stop(eI instanceof RangeError ? `out of memory decoding ${this.href}: ${II(eI)}` : `${this.href} did not decode: ${II(eI)}`)
```

#### 7. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L444) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L444)

```diff
-       if (null === this.vr) {
+       if (null === this.ny) {
```

#### 8. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L446) · [Before (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L446)

```diff
-         return this.href = LF, void(this.vr = new gF(yF))
+         return this.href = LI, void(this.ny = new UI(eI))
```

#### 9. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L449) · [Before (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L449)

```diff
-       const LF = this.vr;
+       const LI = this.ny;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89)

#### 1. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L4)

```diff
-   42136: (FF, LF, yF) => {
+   42013: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L11-L26` → after: `L11-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L11-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L11-L26) · [Before (L11-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L11-L26)

```diff
-     var EF = yF(430),
-       VF = yF(15),
-       UF = yF(5824),
-       ZF = yF(104),
-       pF = yF(113),
-       uF = yF(41752),
-       HF = yF(36),
-       NF = yF(740),
-       rF = yF(761),
-       AF = yF(752),
-       CF = yF(952),
-       JF = yF(965),
-       GF = yF(976),
-       eF = yF(1669),
-       bF = yF(439),
-       vF = yF(970);
+     var AI = eI(435),
+       XI = eI(26),
+       aI = eI(5691),
+       KI = eI(121),
+       SI = eI(131),
+       fI = eI(41655),
+       GI = eI(42),
+       uI = eI(769),
+       yI = eI(791),
+       TI = eI(787),
+       HI = eI(977),
+       vI = eI(986),
+       cI = eI(1008),
+       JI = eI(1615),
+       BI = eI(441),
+       hI = eI(996);
```

#### 3. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L31)

```diff
-       return `"${(FF.length>LF?`${FF.slice(0,LF)}...`:FF).replace(/[^ -~]|["\\]/g,"?")}"`
+       return `"${(II.length>LI?`${II.slice(0,LI)}...`:II).replace(/[^ -~]|["\\]/g,"?")}"`
```

#### 4. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L41)

```diff
-       return [`loss holds ${aF(FF.lossHolds)}`, `stops packs ${aF(FF.lossStopsPack)}`, `any loss ${aF(FF.anyLoss)}`, `old intel ${aF(FF.oldIntelDriver)}`, `few wasm memories ${aF(FF.fewWasmMemories)}`, `default off for packs ${aF(FF.defaultOffForPacks)}`, `default off reason ${nu … [truncated]
+       return [`loss holds ${CI(II.lossHolds)}`, `stops packs ${CI(II.lossStopsPack)}`, `any loss ${CI(II.anyLoss)}`, `old intel ${CI(II.oldIntelDriver)}`, `few wasm memories ${CI(II.fewWasmMemories)}`, `default off for packs ${CI(II.defaultOffForPacks)}`, `default off reason ${nu … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L46) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L46)

```diff
-       return `pick (wasm): backend ${null!==(LF=FF.backend)&&void 0!==LF?LF:"none"}, webgpu fallback ${null!==(yF=FF.reason)&&void 0!==yF?yF:"none"}, from ${null!==(EF=FF.source)&&void 0!==EF?EF:"none"}, storage pull breaks ${aF(FF.storagePullBreaks)}; packs run ${aF("webgpu"===F … [truncated]
+       return `pick (wasm): backend ${null!==(LI=II.backend)&&void 0!==LI?LI:"none"}, webgpu fallback ${null!==(eI=II.reason)&&void 0!==eI?eI:"none"}, from ${null!==(AI=II.source)&&void 0!==AI?AI:"none"}, storage pull breaks ${CI(II.storagePullBreaks)}; packs run ${CI("webgpu"===I … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L50)

```diff
-       return `pack ${null===FF?"(name not read)":wF(FF,QF)} ${LF}${null===yF?"":`, ${yF} variants`}`
+       return `pack ${null===II?"(name not read)":dI(II,pI)} ${LI}${null===eI?"":`, ${eI} variants`}`
```

#### 7. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L72) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L72)

```diff
-       (0, eF.i)("webgpuloss", FF)
+       (0, JI.l)("webgpuloss", II)
```

#### 8. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L77-L78` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L77-L78) · [Before (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L77-L78)

```diff
-         lossHolds: (0, JF.A)(),
-         lossStopsPack: (0, JF.G)(),
+         lossHolds: (0, vI.z)(),
+         lossStopsPack: (0, vI.I)(),
```

#### 9. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L80)

```diff
-         oldIntelDriver: !0 === HF.g.getItem(NF.H),
+         oldIntelDriver: !0 === GI.g.getItem(uI.I),
```

#### 10. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L82-L84` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L82-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L82-L84) · [Before (L82-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L82-L84)

```diff
-           seen: (0, AF.p)(),
-           arm: rF.e.old_intel_webgpu_v1,
-           check: (0, AF.j)()
+           seen: (0, TI.t)(),
+           arm: yI.b.old_intel_webgpu_v1,
+           check: (0, TI.m)()
```

#### 11. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L86-L90` → after: `L86-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L86-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L86-L90) · [Before (L86-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L86-L90)

```diff
-         fewWasmMemories: (0, CF.c)(),
-         defaultOffForPacks: VF.b.isWebGpuDefaultOff(),
-         defaultOffReason: VF.b.webGpuDefaultOffReason(),
-         settingStored: HF.g.getItem(EF.Lc),
-         setting: VF.b.get("clientEscMenuOptions").useWebGpu,
+         fewWasmMemories: (0, HI.b)(),
+         defaultOffForPacks: XI.e.isWebGpuDefaultOff(),
+         defaultOffReason: XI.e.webGpuDefaultOffReason(),
+         settingStored: GI.g.getItem(AI.Yc),
+         setting: XI.e.get("clientEscMenuOptions").useWebGpu,
```

#### 12. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L92) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L92)

```diff
-         storedRenderer: HF.g.getItem(uF.d)
+         storedRenderer: GI.g.getItem(fI.c)
```

#### 13. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L100) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L100)

```diff
-         if ("object" !== typeof FF) return `unreadable (${typeof FF})`;
+         if ("object" !== typeof II) return `unreadable (${typeof II})`;
```

#### 14. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L103) · [Before (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L103)

```diff
-           ZF = ["browser " + (LF ? "this one" : "another"), null === UF ? "no time" : `set ${((yF-UF)/bF.i).toFixed(1)} h ago`, `losses ${"number"===typeof VF.losses?VF.losses:"unset (1)"}${null!==UF&&yF-UF<bF.e?", the last within a day":""}`, `first page ${"hidden"===VF.firstPag … [truncated]
+           KI = ["browser " + (LI ? "this one" : "another"), null === aI ? "no time" : `set ${((eI-aI)/BI.g).toFixed(1)} h ago`, `losses ${"number"===typeof XI.losses?XI.losses:"unset (1)"}${null!==aI&&eI-aI<BI.f?", the last within a day":""}`, `first page ${"hidden"===XI.firstPag … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L105-L106` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L105-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L105-L106) · [Before (L105-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L105-L106)

```diff
-           const FF = "string" === typeof VF.reason ? wF(VF.reason, vF.c) : "no reason";
-           ZF.push(`cause ${FF} ${!0===VF.causeSent?"reported":"unreported"}`)
+           const II = "string" === typeof XI.reason ? dI(XI.reason, hI.b) : "no reason";
+           KI.push(`cause ${II} ${!0===XI.causeSent?"reported":"unreported"}`)
```

#### 16. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L111) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L111)

```diff
-           return "object" === typeof FF && null !== FF && FF.browser === (0, JF.e)()
+           return "object" === typeof II && null !== II && II.browser === (0, vI.g)()
```

#### 17. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L123-L124` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L123-L124) · [Before (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L123-L124)

```diff
-       } = (0, JF.p)(), EF = JSON.stringify(FF) === JSON.stringify(LF) ? "Ar" : `now ${IF(LF)}`;
-       PF(`load (wasm, os ${(0,ZF.getOperatingSystem)()}): stored loss ${IF(FF)}; ${EF}; cause kept apart ${function(FF,LF){if(null===FF||void 0===FF)return"none";const{reason:yF,at:EF}="object"===typeof FF?FF:{},VF="number"===typeof EF?`
+       } = (0, vI.p)(), AI = JSON.stringify(II) === JSON.stringify(LI) ? "my" : `now ${OI(LI)}`;
+       nI(`load (wasm, os ${(0,KI.getOperatingSystem)()}): stored loss ${OI(II)}; ${AI}; cause kept apart ${function(II,LI){if(null===II||void 0===II)return"none";const{reason:eI,at:AI}="object"===typeof II?II:{},XI="number"===typeof AI?`
```

#### 18. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L126) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L126)

```diff
-           ((LF - EF) / bF.i).toFixed(1)
+           ((LI - AI) / BI.g).toFixed(1)
```

#### 19. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L130) · [Before (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L130)

```diff
-           "string" === typeof yF ? wF(yF, vF.c) : "no reason"
+           "string" === typeof eI ? dI(eI, hI.b) : "no reason"
```

#### 20. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L134) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L134)

```diff
-         `}((0,GF.j)(),Date.now())}; unreported ${function(FF,LF){if(null===FF||void 0===FF||"object"!==typeof FF)return"none";const yF=FF;return LF.map((FF=>`${FF} ${"number"===typeof yF[FF]?yF[FF]:0}`)).join(", ")}(yF,JF.d)}; webgpu_loss_page ${JF.B}`), PF(`load: ${RF(nF())}; pa … [truncated]
+         `}((0,cI.g)(),Date.now())}; unreported ${function(II,LI){if(null===II||void 0===II||"object"!==typeof II)return"none";const eI=II;return LI.map((II=>`${II} ${"number"===typeof eI[II]?eI[II]:0}`)).join(", ")}(eI,vI.d)}; webgpu_loss_page ${vI.B}`), nI(`load: ${wI(DI())}; pa … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L152) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L152)

```diff
-           }] = await Promise.all([yF.e(162).then((() => yF(42202))), yF.e(324).then((() => yF(54251))), yF.e(204).then((() => yF(54525)))]), AF = await pF.load();
+           }] = await Promise.all([eI.e(162).then((() => eI(42080))), eI.e(324).then((() => eI(54275))), eI.e(204).then((() => eI(54586)))]), TI = await SI.load();
```

#### 22. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L154) · [Before (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L154)

```diff
-           const CF = null !== (LF = uF()) && void 0 !== LF ? LF : HF(FF),
+           const HI = null !== (LI = fI()) && void 0 !== LI ? LI : GI(II),
```

#### 23. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L157) · [Before (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L157)

```diff
-             text: `${"active"===AF.status?gF(AF.pack.name,void 0===AF.pack.builtIn?"active":`active (built in: ${AF.pack.builtIn})`,null!==(EF=null===(VF=AF.pack.variants)||void 0===VF?void 0:VF.length)&&void 0!==EF?EF:null):gF(null,`blocked (${AF.messageKey})`,null!==(UF=null=== … [truncated]
+             text: `${"active"===TI.status?UI(TI.pack.name,void 0===TI.pack.builtIn?"active":`active (built in: ${TI.pack.builtIn})`,null!==(AI=null===(XI=TI.pack.variants)||void 0===XI?void 0:XI.length)&&void 0!==AI?AI:null):UI(null,`blocked (${TI.messageKey})`,null!==(aI=null=== … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L161) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L161)

```diff
-       if (null === ZF) return void(tF.noPack() && PF(`join ${UF}: no shader pack on this page (further joins without one not logged)`));
+       if (null === KI) return void(WI.noPack() && nI(`join ${aI}: no shader pack on this page (further joins without one not logged)`));
```

#### 25. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L164) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L164)

```diff
-       if ("cap" === pF) return void PF(`join ${UF}: further joins not logged`);
+       if ("cap" === SI) return void nI(`join ${aI}: further joins not logged`);
```

#### 26. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L168-L170` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L168-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L168-L170) · [Before (L168-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L168-L170)

```diff
-               return void 0 === FF.couldntRun ? "joined" : `joined without the pack: ${FF.couldntRun}`;
-             case "hL":
-               return "hL";
+               return void 0 === II.couldntRun ? "joined" : `joined without the pack: ${II.couldntRun}`;
+             case "VL":
+               return "VL";
```

#### 27. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L172) · [Before (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L172)

```diff
-               return `failed: ${FF.messageKey}`
+               return `failed: ${II.messageKey}`
```

#### 28. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L175-L176` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L175-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L175-L176) · [Before (L175-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L175-L176)

```diff
-         HF = ("ok" === LF.status ? LF.couldntRun : "failed" === LF.status ? LF.messageKey : void 0) === fF ? `; cause: ${VF()}` : "";
-       "outcome" !== pF ? (PF(`join ${UF}: ${ZF.text}`), ZF.runs && (PF(`join ${UF}: needs WebGPU; ${EF()}`), PF(`join ${UF}: ${RF(nF())}`)), PF(`join ${UF}: ${uF}${HF}`)) : PF(`join ${UF}: ${uF}${HF}`)
+         GI = ("ok" === LI.status ? LI.couldntRun : "failed" === LI.status ? LI.messageKey : void 0) === sI ? `; cause: ${XI()}` : "";
+       "outcome" !== SI ? (nI(`join ${aI}: ${KI.text}`), KI.runs && (nI(`join ${aI}: needs WebGPU; ${AI()}`), nI(`join ${aI}: ${wI(DI())}`)), nI(`join ${aI}: ${fI}${GI}`)) : nI(`join ${aI}: ${fI}${GI}`)
```

#### 29. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L185) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L185)

```diff
-         couldntRun: null !== yF && void 0 !== yF ? yF : void 0
+         couldntRun: null !== eI && void 0 !== eI ? eI : void 0
```

#### 30. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L188) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L188)

```diff
-         return null === FF ? "pick not seen" : "off_after_loss" === FF.reason ? `off after a loss, ${"pack"===FF.source?function(FF,LF){return FF?`stopping packs: iOS, ${null!==LF&&void 0!==LF?LF:1} losses in a row within a day`:"stopping packs"}(yF,EF):`
+         return null === II ? "pick not seen" : "off_after_loss" === II.reason ? `off after a loss, ${"pack"===II.source?function(II,LI){return II?`stopping packs: iOS, ${null!==LI&&void 0!==LI?LI:1} losses in a row within a day`:"stopping packs"}(eI,AI):`
```

#### 31. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L190-L192` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L190-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L190-L192) · [Before (L190-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L190-L192)

```diff
-           null !== (pF = FF.source) && void 0 !== pF ? pF : "none"
-         }
-         `}`: "not_requested" === FF.reason ? `not requested, from ${null!==(ZF=FF.source)&&void 0!==ZF?ZF:"none"} (setting ${LF.setting?"on":"off"})` : `${null!==(VF=FF.reason)&&void 0!==VF?VF:"none"}, from ${null!==(UF=FF.source)&&void 0!==UF?UF:"none"}`
+           null !== (SI = II.source) && void 0 !== SI ? SI : "none"
+         }
+         `}`: "not_requested" === II.reason ? `not requested, from ${null!==(KI=II.source)&&void 0!==KI?KI:"none"} (setting ${LI.setting?"on":"off"})` : `${null!==(XI=II.reason)&&void 0!==XI?XI:"none"}, from ${null!==(aI=II.source)&&void 0!==aI?aI:"none"}`
```

#### 32. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L205-L206` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L205-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L205-L206) · [Before (L205-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L205-L206)

```diff
-         return `loss (${FF}): ${LF}${null===yF?"":` ${wF(yF,MF)}`}; ${EF}`
-       }(FF, LF, yF, `stored ${IF((0,JF.p)().now)}; holds ${VF.lossHolds?"yes":"no"}, stops packs ${VF.lossStopsPack?"yes":"no"}`))
+         return `loss (${II}): ${LI}${null===eI?"":` ${dI(eI,zI)}`}; ${AI}`
+       }(II, LI, eI, `stored ${OI((0,vI.p)().now)}; holds ${XI.lossHolds?"yes":"no"}, stops packs ${XI.lossStopsPack?"yes":"no"}`))
```

#### 33. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L209) · [Before (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L209)

```diff
-   41752: (FF, LF, yF) => {
+   41655: (II, LI, eI) => {
```

#### 34. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L212) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L212)

```diff
-       d: () => VF
+       c: () => XI
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (1084 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 1. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1)

```diff
- /*! For license information please see txy4so.worldgenWorker.2954ebb9.chunk.js.LICENSE.txt */
+ /*! For license information please see 72s1ex.worldgenWorker.53212124.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L4)

```diff
-       66094: (FF, LF, yF) => {
+       66209: (II, LI, eI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6)

```diff
-           e: () => NL
+           c: () => uL
```

#### 4. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8-L10)

```diff
-         var EF = yF(66126),
-           VF = yF(66109),
-           UF = yF(66214);
+         var AI = eI(66240),
+           XI = eI(66221),
+           aI = eI(66334);
```

#### 5. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L19)

```diff
-           return ZF(`${FF}Wasteland`)
+           return KI(`${II}Wasteland`)
```

#### 6. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L54) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L54)

```diff
-           return 36 * (1 === EF ? FF : LF) + 2 + Math.floor(32 * uF(FF, LF, yF ^ AF ^ EF))
+           return 36 * (1 === AI ? II : LI) + 2 + Math.floor(32 * fI(II, LI, eI ^ TI ^ AI))
```

#### 7. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L56-L57` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L56-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L56-L57) · [Before (L56-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L56-L57)

```diff
-         var eF = yF(66101),
-           bF = yF(66115);
+         var JI = eI(66213),
+           BI = eI(66225);
```

#### 8. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L84)

```diff
-             FF !== gF && (gF = FF, fF = (0, eF.h)(FF), tF = pF(FF))
+             II !== UI && (UI = II, sI = (0, JI.i)(II), WI = SI(II))
```

#### 9. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L133)

```diff
-               return EF > yF && (UF = .25 - UF), FF < 0 && (UF = .5 - UF), LF < 0 ? 1 - UF : UF
+               return AI > eI && (aI = .25 - aI), II < 0 && (aI = .5 - aI), LI < 0 ? 1 - aI : aI
```

#### 10. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L166) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L166)

```diff
-             return yF && nF(yF, FF, LF) ? yF : null
+             return eI && DI(eI, II, LI) ? eI : null
```

#### 11. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L198) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L198)

```diff
-         var hF = yF(66153);
+         var iI = eI(66270);
```

#### 12. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L202) · [Before (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L202)

```diff
-             this.qr = LF, this.chances = VF, this.mound = UF, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = yF.salt ^ ZF(EF), this.sinkholes = yF.sinkholes;
+             this.jy = LI, this.chances = XI, this.mound = aI, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = eI.salt ^ KI(AI), this.sinkholes = eI.sinkholes;
```

#### 13. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L223) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L223)

```diff
-               for (let VF = 0; VF < pF.height && uF + VF < this.qr; VF++) uF + VF >= 0 && FF.set(EF - LF, uF + VF, UF - yF, pF.block);
+               for (let XI = 0; XI < SI.height && fI + XI < this.jy; XI++) fI + XI >= 0 && II.set(AI - LI, fI + XI, aI - eI, SI.block);
```

#### 14. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L230) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L230)

```diff
-               if (NF += null !== (rF = this.chances[AF]) && void 0 !== rF ? rF : 0, HF < NF) return void(zF.has(AF) && this.sinkholes.taking(EF, UF) || this.place(FF, EF - LF, ZF + 1 - VF, UF - yF, AF, uF(EF, UF, 1540483477 ^ this.salt)))
+               if (uI += null !== (yI = this.chances[TI]) && void 0 !== yI ? yI : 0, GI < uI) return void(VI.has(TI) && this.sinkholes.taking(AI, aI) || this.place(II, AI - LI, KI + 1 - XI, aI - eI, TI, fI(AI, aI, 1540483477 ^ this.salt)))
```

#### 15. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L235)

```diff
-                 yF + VF >= 0 && yF + VF < this.qr && FF.set(LF, yF + VF, EF, UF)
+                 eI + XI >= 0 && eI + XI < this.jy && II.set(LI, eI + XI, AI, aI)
```

#### 16. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L244) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L244)

```diff
-         class oF extends hF.m {
+         class xI extends iI.k {
```

#### 17. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L252) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L252)

```diff
-             super.init(), this.floraGenerator = new BF(this.blockMetadata, this.qr, this.noise, this.seed, this.floraChances, ((FF, LF) => this.mound(FF, LF)))
+             super.init(), this.floraGenerator = new EI(this.blockMetadata, this.jy, this.noise, this.seed, this.floraChances, ((II, LI) => this.mound(II, LI)))
```

#### 18. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L290) · [Before (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L290)

```diff
-               return 0 === EF || 1 === EF && uF(FF, LF, yF ^ AF ^ 3) < .5 ? 2 - EF : 0
+               return 0 === AI || 1 === AI && fI(II, LI, eI ^ TI ^ 3) < .5 ? 2 - AI : 0
```

#### 19. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L319) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L319)

```diff
-             })), this.canyon = new VF.j([{
+             })), this.canyon = new XI.g([{
```

#### 20. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L322) · [Before (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L322)

```diff
-             }], `${FF}WastelandCanyon`), this.canyonWarp = new VF.j([{
+             }], `${II}WastelandCanyon`), this.canyonWarp = new XI.g([{
```

#### 21. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L325) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L325)

```diff
-             }], `${FF}WastelandCanyonWarp`), this.canyonMask = new VF.j([{
+             }], `${II}WastelandCanyonWarp`), this.canyonMask = new XI.g([{
```

#### 22. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L328) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L328)

```diff
-             }], `${FF}WastelandCanyonMask`), this.patchNoise = new VF.j([{
+             }], `${II}WastelandCanyonMask`), this.patchNoise = new XI.g([{
```

#### 23. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L334) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L334)

```diff
-             }], `${FF}WastelandPatch`), this.fineNoise = new VF.j([{
+             }], `${II}WastelandPatch`), this.fineNoise = new XI.g([{
```

#### 24. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L340) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L340)

```diff
-             }], `${FF}WastelandFine`)
+             }], `${II}WastelandFine`)
```

#### 25. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L363-L366` → after: `L363-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L363-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L363-L366) · [Before (L363-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L363-L366)

```diff
-         var lF = yF(3901),
-           OF = yF(698),
-           jF = yF(66145),
-           YF = yF(66141);
+         var RI = eI(3844),
+           qI = eI(725),
+           tI = eI(66259),
+           gI = eI(66252);
```

#### 26. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L376-L377` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L376-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L376-L377) · [Before (L376-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L376-L377)

```diff
-             const FF = new jF.b;
-             return FF.set(0, 0, 0, TF("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCA … [truncated]
+             const II = new tI.c;
+             return II.set(0, 0, 0, bI("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCA … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L440) · [Before (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L440)

```diff
-           return (0, hF.zb)(FF, [{
+           return (0, iI.ib)(II, [{
```

#### 28. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L443) · [Before (L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L443)

```diff
-           }, ...hF.i.map((FF => ({
+           }, ...iI.g.map((II => ({
```

#### 29. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L450) · [Before (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L450)

```diff
-             super(FF, LF, yF, `${UF}DustFlats`, ZF, pF, EL(EF.p.MEDIUM, 1.25, FL)), this.key = "dustFlats", this.floraChances = {
+             super(II, LI, eI, `${aI}DustFlats`, KI, SI, AL(AI.l.MEDIUM, 1.25, IL)), this.key = "dustFlats", this.floraChances = {
```

#### 30. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L454` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L454) · [Before (L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L454)

```diff
-             }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = CF.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new VF.j([{
+             }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = HI.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new XI.g([{
```

#### 31. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L460) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L460)

```diff
-             }], `${UF}DustFlatsHeight`)
+             }], `${aI}DustFlatsHeight`)
```

#### 32. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L475) · [Before (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L475)

```diff
-             super(FF, LF, yF, `${EF}ScorchedMesa`, UF, ZF), this.key = "scorchedMesa", this.floraChances = {
+             super(II, LI, eI, `${AI}ScorchedMesa`, aI, KI), this.key = "scorchedMesa", this.floraChances = {
```

#### 33. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L479` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L479) · [Before (L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L479)

```diff
-             }, this.outcropChance = CF.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids[" … [truncated]
+             }, this.outcropChance = HI.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids[" … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L485) · [Before (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L485)

```diff
-             }], `${EF}ScorchedMesaHeight`);
+             }], `${AI}ScorchedMesaHeight`);
```

#### 35. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L517) · [Before (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L517)

```diff
-             super(FF, LF, yF, `${EF}ShatteredHighlands`, UF, ZF), this.key = "shatteredHighlands", this.floraChances = {
+             super(II, LI, eI, `${AI}ShatteredHighlands`, aI, KI), this.key = "shatteredHighlands", this.floraChances = {
```

#### 36. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L520) · [Before (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L520)

```diff
-             }, this.outcropChance = CF.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids[ … [truncated]
+             }, this.outcropChance = HI.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids[ … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L523) · [Before (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L523)

```diff
-             }], `${EF}HighlandsRidge1`), this.ridge2 = new VF.j([{
+             }], `${AI}HighlandsRidge1`), this.ridge2 = new XI.g([{
```

#### 38. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L526) · [Before (L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L526)

```diff
-             }], `${EF}HighlandsRidge2`), this.bumps = new VF.j([{
+             }], `${AI}HighlandsRidge2`), this.bumps = new XI.g([{
```

#### 39. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L529) · [Before (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L529)

```diff
-             }], `${EF}HighlandsBumps`)
+             }], `${AI}HighlandsBumps`)
```

#### 40. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L540) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L540)

```diff
-             return 0 !== VF ? VF : LF > 50 ? this.ids.Stone : LF > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
+             return 0 !== XI ? XI : LI > 50 ? this.ids.Stone : LI > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
```

#### 41. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L551) · [Before (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L551)

```diff
-               return null === ZF || HF(FF >> 2, LF, yF >> 2, VF) >= .25 ? null : HF(FF, LF, yF, VF) < .65 ? ZF : null
+               return null === KI || GI(II >> 2, LI, eI >> 2, XI) >= .25 ? null : GI(II, LI, eI, XI) < .65 ? KI : null
```

#### 42. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L558) · [Before (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L558)

```diff
-             super(FF, LF, yF, `${UF}RuinFields`, ZF, pF, EL(EF.p.HIGH, 2.25, LL)), this.key = "ruinFields", this.floraChances = {
+             super(II, LI, eI, `${aI}RuinFields`, KI, SI, AL(AI.l.HIGH, 2.25, LL)), this.key = "ruinFields", this.floraChances = {
```

#### 43. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L563) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L563)

```diff
-             }, this.outcropChance = CF.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new VF.j([{
+             }, this.outcropChance = HI.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new XI.g([{
```

#### 44. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L569) · [Before (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L569)

```diff
-             }], `${UF}RuinFieldsHeight`)
+             }], `${aI}RuinFieldsHeight`)
```

#### 45. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L581) · [Before (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L581)

```diff
-             super(FF, LF, yF, `${EF}SaltFlats`, UF, ZF), this.key = "saltFlats", this.floraChances = {
+             super(II, LI, eI, `${AI}SaltFlats`, aI, KI), this.key = "saltFlats", this.floraChances = {
```

#### 46. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L584) · [Before (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L584)

```diff
-             }, this.outcropChance = CF.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new VF.j([{
+             }, this.outcropChance = HI.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new XI.g([{
```

#### 47. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L590) · [Before (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L590)

```diff
-             }], `${EF}SaltFlatsHeight`)
+             }], `${AI}SaltFlatsHeight`)
```

#### 48. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L608) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L608)

```diff
-             super(FF, LF, yF, `${EF}SurvivorGrove`, UF, ZF), this.key = "survivorGrove", this.floraChances = {
+             super(II, LI, eI, `${AI}SurvivorGrove`, aI, KI), this.key = "survivorGrove", this.floraChances = {
```

#### 49. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L612) · [Before (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L612)

```diff
-             }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = CF.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new VF.j([{
+             }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = HI.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new XI.g([{
```

#### 50. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L618) · [Before (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L618)

```diff
-             }], `${EF}SurvivorGroveHeight`)
+             }], `${AI}SurvivorGroveHeight`)
```

#### 51. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L633) · [Before (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L633)

```diff
-               qr: LF,
+               jy: LI,
```

#### 52. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L649` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L649) · [Before (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L649)

```diff
-               rF = (0, UF.h)(yF);
+               yI = (0, aI.m)(eI);
```

#### 53. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L659) · [Before (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L659)

```diff
-       672: (FF, LF, yF) => {
+       695: (II, LI, eI) => {
```

#### 54. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L669-L670` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L669-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L669-L670) · [Before (L669-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L669-L670)

```diff
-               if (void 0 !== yF[FF]) throw new Error(`Duplicate value found in bi-directional table: ${String(FF)}`);
-               yF[FF] = "string" === LF ? EF : Number(EF)
+               if (void 0 !== eI[II]) throw new Error(`Duplicate value found in bi-directional table: ${String(II)}`);
+               eI[II] = "string" === LI ? AI : Number(AI)
```

#### 55. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L682) · [Before (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L682)

```diff
-       66141: (FF, LF, yF) => {
+       66252: (II, LI, eI) => {
```

#### 56. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L684) · [Before (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L684)

```diff
-           b: () => VF
+           c: () => XI
```

#### 57. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L686) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L686)

```diff
-         var EF = yF(66145);
+         var AI = eI(66259);
```

#### 58. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L689` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L689) · [Before (L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L689)

```diff
-             let UF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new EF.b,
+             let aI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new AI.c,
```

#### 59. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L715` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L715) · [Before (L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L715)

```diff
-       66145: (FF, LF, yF) => {
+       66259: (II, LI, eI) => {
```

#### 60. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L717) · [Before (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L717)

```diff
-           b: () => EF
+           c: () => AI
```

#### 61. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L875) · [Before (L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L875)

```diff
-             super(`${EF.name} has been mutated during iteration`)
+             super(`${AI.name} has been mutated during iteration`)
```

#### 62. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L879` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L879) · [Before (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L879)

```diff
-       66211: (FF, LF, yF) => {
+       66326: (II, LI, eI) => {
```

#### 63. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L882) · [Before (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L882)

```diff
-           c: () => ZF
+           d: () => KI
```

#### 64. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L887) · [Before (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L887)

```diff
-             this.name = FF, this.max = LF, this.pB = yF, this.head = new pF(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
+             this.name = II, this.max = LI, this.sZ = eI, this.head = new SI(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
```

#### 65. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L919` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L919) · [Before (L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L919)

```diff
-             FF - this.epochStartMs >= this.pB && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = FF)
+             II - this.epochStartMs >= this.sZ && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = II)
```

#### 66. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L949` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L949) · [Before (L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L949)

```diff
-           return FF > -UF && FF < UF && LF > -UF && LF < UF ? FF * (2 * UF) + LF : `${FF}|${LF}`
+           return II > -aI && II < aI && LI > -aI && LI < aI ? II * (2 * aI) + LI : `${II}|${LI}`
```

#### 67. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L961` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L961) · [Before (L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L961)

```diff
-       66148: (FF, LF, yF) => {
+       66262: (II, LI, eI) => {
```

#### 68. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L969` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L969) · [Before (L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L969)

```diff
-           b: () => EF
+           c: () => AI
```

#### 69. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L972) · [Before (L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L972)

```diff
-       66153: (FF, LF, yF) => {
+       66270: (II, LI, eI) => {
```

#### 70. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L974-L976` → after: `L974-L977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L974-L977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L974-L977) · [Before (L974-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L974-L976)

```diff
-           e: () => BF,
-           i: () => gF,
-           m: () => XF,
+           c: () => EI,
+           g: () => UI,
+           k: () => FI,
+           l: () => RI,
```

#### 71. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L979` → after: `L982-L983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L982-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L982-L983) · [Before (L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L979)

```diff
-           w: () => iF,
+           v: () => bI,
+           y: () => PI,
```

#### 72. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L981` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/worldgenWorker.js#L985) · [Before (L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/worldgenWorker.js#L981)

```diff
-           C: () => mF,
+           D: () => nI,
```
