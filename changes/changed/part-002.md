# Changed — Bundle Modifications Report (Part 002 / 139)

- **Updated at**: `2026-12-23T03:01 JST`
- **Part**: `2 / 139` (**438** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 001](part-001.md) · [Part 003 →](part-003.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (n07lhx.7a0e17e6 → txy4so.c1788b14 · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (868 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 455. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13121` → after: `L13121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13121) · [Before (L13121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13121)

```diff
-             if (Gm.Unloaded.id !== Mm) throw new Error(`Unloaded's id is ${Gm.Unloaded.id}, not UNLOADED_ID (${Mm}): "Unloaded" must stay the first block in blockInitInfo`);
+             if (LL.Unloaded.id !== rL) throw new Error(`Unloaded's id is ${LL.Unloaded.id}, not UNLOADED_ID (${rL}): "Unloaded" must stay the first block in blockInitInfo`);
```

#### 456. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13123` → after: `L13123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13123) · [Before (L13123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13123)

```diff
-             if (kk !== Object.keys(nm).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${kk}": ${mk.id},\nRemember that new blocks must come after existing blocks, at the end of blocksAfterDoubleDoors.`);
+             if (FF !== Object.keys(AL).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${FF}": ${LF.id},\nRemember that new blocks must come after existing blocks, at the end of blocksAfterDoubleDoors.`);
```

#### 457. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13126` → after: `L13126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13126) · [Before (L13126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13126)

```diff
-               if (Gm[mk].id !== Gk) throw new Error(`${mk} id is not ${Gk}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blocksAfterDoubleDoors`)
+               if (LL[LF].id !== yF) throw new Error(`${LF} id is not ${yF}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blocksAfterDoubleDoors`)
```

#### 458. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13128-L13130` → after: `L13128-L13130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13128-L13130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13128-L13130) · [Before (L13128-L13130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13128-L13130)

```diff
-             for (const Qk of vk.k) {
-               const kk = (0, ik.Mb)(Qk);
-               if (!Gm[kk]) throw new Error(`Missing Mob Spawner Block for mob type ${Qk}: please add '...getMobSpawnerBlock("${Qk}"),' to the end of blockInitInfo.ts`)
+             for (const EF of XF.t) {
+               const FF = (0, gF.Qb)(EF);
+               if (!LL[FF]) throw new Error(`Missing Mob Spawner Block for mob type ${EF}: please add '...getMobSpawnerBlock("${EF}"),' to the end of blockInitInfo.ts`)
```

#### 459. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13132` → after: `L13132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13132) · [Before (L13132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13132)

```diff
-             for (const Qk of Sk.f) {
+             for (const EF of kF.h) {
```

#### 460. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13134-L13136` → after: `L13134-L13136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13134-L13136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13134-L13136) · [Before (L13134-L13136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13134-L13136)

```diff
-               if (null === (Gk = Sk.d[Qk]) || void 0 === Gk || !Gk.supportsFriendship) continue;
-               const kk = (0, ik.Kb)(Qk);
-               if (!Gm[kk]) throw new Error(`Missing Mob Painting Block for mob type ${Qk}: please add '...getMobPaintingBlock("${Qk}"),' to the end of blockInitInfo`)
+               if (null === (yF = kF.g[EF]) || void 0 === yF || !yF.supportsFriendship) continue;
+               const FF = (0, gF.Nb)(EF);
+               if (!LL[FF]) throw new Error(`Missing Mob Painting Block for mob type ${EF}: please add '...getMobPaintingBlock("${EF}"),' to the end of blockInitInfo`)
```

#### 461. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13172` → after: `L13172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13172) · [Before (L13172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13172)

```diff
-                 this.itemCount = kk.Vj()
+                 this.itemCount = FF.tr()
```

#### 462. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13189` → after: `L13189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13189) · [Before (L13189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13189)

```diff
-             performance.mark(`${this.markName}:${kk}`)
+             performance.mark(`${this.markName}:${FF}`)
```

#### 463. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13202` → after: `L13202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13202) · [Before (L13202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13202)

```diff
-         const Gk = (0, hk.e)(Jm, kk);
+         const yF = (0, VF.b)(pL, FF);
```

#### 464. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13204` → after: `L13204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13204) · [Before (L13204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13204)

```diff
-         const Qk = (0, hk.e)(Jm, kk.split("|")[0]);
+         const EF = (0, VF.b)(pL, FF.split("|")[0]);
```

#### 465. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13206` → after: `L13206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13206) · [Before (L13206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13206)

```diff
-         if (!mk) throw new Error(`Invalid block name. You sent ${kk}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!LF) throw new Error(`Invalid block name. You sent ${FF}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 466. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13466` → after: `L13466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13466) · [Before (L13466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13466)

```diff
-         ck = null !== (mk = hk.nativeRequestIdleCallback) && void 0 !== mk ? mk : hk.requestIdleCallback,
+         UF = null !== (LF = VF.nativeRequestIdleCallback) && void 0 !== LF ? LF : VF.requestIdleCallback,
```

#### 467. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13468` → after: `L13468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13468) · [Before (L13468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13468)

```diff
-           const Qk = void 0 === mk || mk.didTimeout ? Gk : Math.min(mk.timeRemaining(), 15);
+           const EF = void 0 === LF || LF.didTimeout ? yF : Math.min(LF.timeRemaining(), 15);
```

#### 468. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13483` → after: `L13483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13483) · [Before (L13483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13483)

```diff
-   9784: (kk, mk, Gk) => {
+   9712: (FF, LF, yF) => {
```

#### 469. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13485` → after: `L13485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13485) · [Before (L13485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13485)

```diff
-       $b: () => ik,
+       $: () => hF,
```

#### 470. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13487-L13488` → after: `L13487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13487) · [Before (L13487-L13488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13487-L13488)

```diff
-       Bb: () => Nk,
-       Db: () => Ak,
+       Ab: () => CL,
```

#### 471. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13490` → after: `L13489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13489) · [Before (L13490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13490)

```diff
-       F: () => pm,
+       Eb: () => oF,
```

#### 472. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13492` → after: `L13491-L13492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13491-L13492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13491-L13492) · [Before (L13492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13492)

```diff
-       Hb: () => Xm,
+       H: () => IF,
+       Ib: () => RF,
```

#### 473. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13497-L13498` → after: `L13498-L13501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13498-L13501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13498-L13501) · [Before (L13497-L13498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13497-L13498)

```diff
-       Mb: () => vk,
-       P: () => qk,
+       N: () => vL,
+       Nb: () => XF,
+       Pb: () => aF,
+       Q: () => bF,
```

#### 474. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13502-L13505` → after: `L13504-L13507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13504-L13507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13504-L13507) · [Before (L13502-L13505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13502-L13505)

```diff
-       Sb: () => uk,
-       U: () => bk,
-       W: () => qm,
-       Wb: () => Mm,
+       Ub: () => PF,
+       V: () => lF,
+       Xb: () => rL,
+       Y: () => MF,
```

#### 475. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13511` → after: `L13514-L13516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13514-L13516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13514-L13516) · [Before (L13511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13511)

```diff
-       gb: () => fk,
+       db: () => JF,
+       eb: () => zF,
+       fb: () => xF,
```

#### 476. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13513-L13515` → after: `L13518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13518) · [Before (L13513-L13515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13513-L13515)

```diff
-       ib: () => Fk,
-       jb: () => lm,
-       k: () => Hm,
+       hb: () => YF,
```

#### 477. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13517-L13521` → after: `L13520-L13524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13520-L13524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13520-L13524) · [Before (L13517-L13521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13517-L13521)

```diff
-       mb: () => Vk,
-       n: () => dm,
-       p: () => Zm,
-       pb: () => Bk,
-       s: () => Ik,
+       lb: () => bL,
+       nb: () => SF,
+       o: () => NL,
+       ob: () => BF,
+       q: () => uL,
```

#### 478. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13524-L13526` → after: `L13527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13527) · [Before (L13524-L13526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13524-L13526)

```diff
-       u: () => mm,
-       vb: () => Cm,
-       w: () => ak,
+       tb: () => ML,
```

#### 479. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13528-L13529` → after: `L13529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13529) · [Before (L13528-L13529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13528-L13529)

```diff
-       yb: () => em,
-       z: () => Xk
+       x: () => fF
```

#### 480. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13531-L13540` → after: `L13531-L13540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13531-L13540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13531-L13540) · [Before (L13531-L13540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13531-L13540)

```diff
-     var Qk = Gk(9766),
-       hk = Gk(9786),
-       ck = Gk(9792),
-       xk = Gk(9807),
-       Hk = Gk(9816),
-       Jk = Gk(9824),
-       dk = Gk(6221),
-       Zk = Gk(450),
-       jk = Gk(9799),
-       Mk = Gk(741);
+     var EF = yF(9695),
+       VF = yF(9720),
+       UF = yF(9728),
+       ZF = yF(9736),
+       pF = yF(9740),
+       uF = yF(9746),
+       HF = yF(6222),
+       NF = yF(439),
+       rF = yF(9733),
+       AF = yF(693);
```

#### 481. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13550` → after: `L13550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13550) · [Before (L13550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13550)

```diff
-           [`${kk}_stage${Hk+1}`]: Object.assign({
+           [`${FF}_stage${pF+1}`]: Object.assign({
```

#### 482. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13554` → after: `L13554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13554) · [Before (L13554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13554)

```diff
-           }, null !== (xk = null === Qk || void 0 === Qk ? void 0 : Qk[Hk + 1]) && void 0 !== xk ? xk : {})
+           }, null !== (ZF = null === EF || void 0 === EF ? void 0 : EF[pF + 1]) && void 0 !== ZF ? ZF : {})
```

#### 483. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13585` → after: `L13585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13585) · [Before (L13585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13585)

```diff
-         [`${kk}|meta|rot2|empty`]: {
+         [`${FF}|meta|rot2|empty`]: {
```

#### 484. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13588` → after: `L13588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13588) · [Before (L13588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13588)

```diff
-         [`${kk}|meta|rot3|empty`]: {
+         [`${FF}|meta|rot3|empty`]: {
```

#### 485. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13591` → after: `L13591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13591) · [Before (L13591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13591)

```diff
-         [`${kk}|meta|rot4|empty`]: {
+         [`${FF}|meta|rot4|empty`]: {
```

#### 486. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13594` → after: `L13594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13594) · [Before (L13594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13594)

```diff
-         [`${kk}|meta|rot1|full`]: Object.assign({
+         [`${FF}|meta|rot1|full`]: Object.assign({
```

#### 487. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13599` → after: `L13599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13599) · [Before (L13599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13599)

```diff
-         [`${kk}|meta|rot2|full`]: Object.assign({
+         [`${FF}|meta|rot2|full`]: Object.assign({
```

#### 488. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13604` → after: `L13604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13604) · [Before (L13604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13604)

```diff
-         [`${kk}|meta|rot3|full`]: Object.assign({
+         [`${FF}|meta|rot3|full`]: Object.assign({
```

#### 489. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13609` → after: `L13609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13609) · [Before (L13609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13609)

```diff
-         [`${kk}|meta|rot4|full`]: Object.assign({
+         [`${FF}|meta|rot4|full`]: Object.assign({
```

#### 490. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13649` → after: `L13649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13649) · [Before (L13649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13649)

```diff
-         [`${kk}|meta|rot2|books6`]: {
+         [`${FF}|meta|rot2|books6`]: {
```

#### 491. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13652` → after: `L13652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13652) · [Before (L13652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13652)

```diff
-         [`${kk}|meta|rot3|books6`]: {
+         [`${FF}|meta|rot3|books6`]: {
```

#### 492. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13655` → after: `L13655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13655) · [Before (L13655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13655)

```diff
-         [`${kk}|meta|rot4|books6`]: {
+         [`${FF}|meta|rot4|books6`]: {
```

#### 493. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13658` → after: `L13658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13658) · [Before (L13658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13658)

```diff
-         [`Empty ${kk}`]: Object.assign({
+         [`Empty ${FF}`]: Object.assign({
```

#### 494. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13665` → after: `L13665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13665) · [Before (L13665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13665)

```diff
-           rootMetaDesc: `Empty ${kk}|meta|rot1|books0`
+           rootMetaDesc: `Empty ${FF}|meta|rot1|books0`
```

#### 495. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13667` → after: `L13667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13667) · [Before (L13667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13667)

```diff
-         [`Empty ${kk}|meta|rot2|books0`]: Object.assign({
+         [`Empty ${FF}|meta|rot2|books0`]: Object.assign({
```

#### 496. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13672` → after: `L13672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13672) · [Before (L13672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13672)

```diff
-         [`Empty ${kk}|meta|rot3|books0`]: Object.assign({
+         [`Empty ${FF}|meta|rot3|books0`]: Object.assign({
```

#### 497. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13677` → after: `L13677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13677) · [Before (L13677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13677)

```diff
-         [`Empty ${kk}|meta|rot4|books0`]: Object.assign({
+         [`Empty ${FF}|meta|rot4|books0`]: Object.assign({
```

#### 498. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13684` → after: `L13684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13684) · [Before (L13684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13684)

```diff
-         [`${kk}|meta|rot1|books${Jk}`]: Object.assign({
+         [`${FF}|meta|rot1|books${uF}`]: Object.assign({
```

#### 499. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13690` → after: `L13690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13690) · [Before (L13690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13690)

```diff
-         [`${kk}|meta|rot2|books${Jk}`]: Object.assign({
+         [`${FF}|meta|rot2|books${uF}`]: Object.assign({
```

#### 500. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13696` → after: `L13696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13696) · [Before (L13696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13696)

```diff
-         [`${kk}|meta|rot3|books${Jk}`]: Object.assign({
+         [`${FF}|meta|rot3|books${uF}`]: Object.assign({
```

#### 501. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13702` → after: `L13702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13702) · [Before (L13702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13702)

```diff
-         [`${kk}|meta|rot4|books${Jk}`]: Object.assign({
+         [`${FF}|meta|rot4|books${uF}`]: Object.assign({
```

#### 502. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13713-L13715` → after: `L13713-L13715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13713-L13715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13713-L13715) · [Before (L13713-L13715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13713-L13715)

```diff
-       for (const mk of Zk.uc) {
-         const Gk = `${mk.toLowerCase().split(" ").join("_")}_concrete`;
-         Object.assign(kk, Pk(`${mk} Concrete Slab`, {
+       for (const LF of NF.tc) {
+         const yF = `${LF.toLowerCase().split(" ").join("_")}_concrete`;
+         Object.assign(FF, RF(`${LF} Concrete Slab`, {
```

#### 503. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13717` → after: `L13717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13717) · [Before (L13717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13717)

```diff
-             translationKey: `item:${(0,Zk.dd)(mk)}ConcreteSlab`
+             translationKey: `item:${(0,NF.od)(LF)}ConcreteSlab`
```

#### 504. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13723-L13724` → after: `L13723-L13724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13723-L13724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13723-L13724) · [Before (L13723-L13724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13723-L13724)

```diff
-           slabFullBlock: `${mk} Concrete`,
-           rootMetaDesc: `${mk} Concrete Slab|meta|rot1|bot`
+           slabFullBlock: `${LF} Concrete`,
+           rootMetaDesc: `${LF} Concrete Slab|meta|rot1|bot`
```

#### 505. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13732` → after: `L13732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13732) · [Before (L13732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13732)

```diff
-       for (const Hk of Zk.uc) {
+       for (const pF of NF.tc) {
```

#### 506. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13736` → after: `L13736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13736) · [Before (L13736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13736)

```diff
-           textureInfo: Gk.map((kk => kk.replace("$colour$", (0, Zk.ed)(Hk)))),
+           textureInfo: yF.map((FF => FF.replace("$colour$", (0, NF.qd)(pF)))),
```

#### 507. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13739` → after: `L13739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13739) · [Before (L13739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13739)

```diff
-           textureInfo: Gk.replace("$colour$", (0, Zk.ed)(Hk))
+           textureInfo: yF.replace("$colour$", (0, NF.qd)(pF))
```

#### 508. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13744` → after: `L13744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13744) · [Before (L13744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13744)

```diff
-               colour: `$t(colour:${(0,Zk.ed)(Hk)})`
+               colour: `$t(colour:${(0,NF.qd)(pF)})`
```

#### 509. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13750` → after: `L13750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13750) · [Before (L13750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13750)

```diff
-               colour: `$t(colour:${(0,Zk.ed)(Hk)})`
+               colour: `$t(colour:${(0,NF.qd)(pF)})`
```

#### 510. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13756` → after: `L13756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13756) · [Before (L13756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13756)

```diff
-           rootMetaDesc: `${Jk}|meta|rot1|bot`,
+           rootMetaDesc: `${uF}|meta|rot1|bot`,
```

#### 511. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13763` → after: `L13763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13763) · [Before (L13763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13763)

```diff
-         bot: (0, Qk.c)([
+         bot: (0, EF.d)([
```

#### 512. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13769` → after: `L13769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13769) · [Before (L13769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13769)

```diff
-         top: (0, Qk.c)([
+         top: (0, EF.d)([
```

#### 513. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13775` → after: `L13775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13775) · [Before (L13775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13775)

```diff
-         side1: (0, Qk.c)([
+         side1: (0, EF.d)([
```

#### 514. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13781` → after: `L13781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13781) · [Before (L13781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13781)

```diff
-         side2: (0, Qk.c)([
+         side2: (0, EF.d)([
```

#### 515. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13787` → after: `L13787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13787) · [Before (L13787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13787)

```diff
-         side3: (0, Qk.c)([
+         side3: (0, EF.d)([
```

#### 516. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13793` → after: `L13793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13793) · [Before (L13793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13793)

```diff
-         side4: (0, Qk.c)([
+         side4: (0, EF.d)([
```

#### 517. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13800` → after: `L13800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13800) · [Before (L13800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13800)

```diff
-       pk = [(0, Qk.c)([
+       QF = [(0, EF.d)([
```

#### 518. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13805` → after: `L13805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13805) · [Before (L13805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13805)

```diff
-       ]), (0, Qk.c)([
+       ]), (0, EF.d)([
```

#### 519. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13810` → after: `L13810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13810) · [Before (L13810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13810)

```diff
-       ]), (0, Qk.c)([
+       ]), (0, EF.d)([
```

#### 520. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13815` → after: `L13815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13815) · [Before (L13815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13815)

```diff
-       ]), (0, Qk.c)([
+       ]), (0, EF.d)([
```

#### 521. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13824` → after: `L13824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13824) · [Before (L13824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13824)

```diff
-       return pk[((0, dk.c)(kk, mk, Gk) - 1 + Number(mk)) % 4]
+       return QF[((0, HF.b)(FF, LF, yF) - 1 + Number(LF)) % 4]
```

#### 522. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13826` → after: `L13826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13826) · [Before (L13826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13826)

```diff
-     const Ck = (0, Qk.c)([
+     const wF = (0, EF.d)([
```

#### 523. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13845` → after: `L13845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13845) · [Before (L13845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13845)

```diff
-           kN: lk.bot
+           aY: vF.bot
```

#### 524. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13847` → after: `L13847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13847) · [Before (L13847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13847)

```diff
-         [`${kk}|meta|rot1|top`]: {
+         [`${FF}|meta|rot1|top`]: {
```

#### 525. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13849` → after: `L13849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13849) · [Before (L13849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13849)

```diff
-           kN: lk.top
+           aY: vF.top
```

#### 526. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13851` → after: `L13851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13851) · [Before (L13851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13851)

```diff
-         [`${kk}|meta|rot1|side`]: {
+         [`${FF}|meta|rot1|side`]: {
```

#### 527. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13853` → after: `L13853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13853) · [Before (L13853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13853)

```diff
-           kN: lk.side1
+           aY: vF.side1
```

#### 528. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13855` → after: `L13855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13855) · [Before (L13855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13855)

```diff
-         [`${kk}|meta|rot2|side`]: {
+         [`${FF}|meta|rot2|side`]: {
```

#### 529. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13857` → after: `L13857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13857) · [Before (L13857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13857)

```diff
-           kN: lk.side2
+           aY: vF.side2
```

#### 530. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13859` → after: `L13859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13859) · [Before (L13859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13859)

```diff
-         [`${kk}|meta|rot3|side`]: {
+         [`${FF}|meta|rot3|side`]: {
```

#### 531. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13861` → after: `L13861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13861) · [Before (L13861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13861)

```diff
-           kN: lk.side3
+           aY: vF.side3
```

#### 532. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13863` → after: `L13863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13863) · [Before (L13863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13863)

```diff
-         [`${kk}|meta|rot4|side`]: {
+         [`${FF}|meta|rot4|side`]: {
```

#### 533. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13865` → after: `L13865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13865) · [Before (L13865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13865)

```diff
-           kN: lk.side4
+           aY: vF.side4
```

#### 534. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13878` → after: `L13878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13878) · [Before (L13878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13878)

```diff
-           const xk = hk.i[ck][mk - 1];
+           const ZF = VF.h[UF][LF - 1];
```

#### 535. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13881-L13883` → after: `L13881-L13883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13881-L13883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13881-L13883) · [Before (L13881-L13883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13881-L13883)

```diff
-             rootMetaDesc: `${kk}|meta|rot1|bot`,
-             kN: xk
-           } : Qk[`${kk}|meta|rot${mk}|${ck}`] = {
+             rootMetaDesc: `${FF}|meta|rot1|bot`,
+             aY: ZF
+           } : EF[`${FF}|meta|rot${LF}|${UF}`] = {
```

#### 536. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13885` → after: `L13885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13885) · [Before (L13885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13885)

```diff
-             kN: xk
+             aY: ZF
```

#### 537. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13899` → after: `L13899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13899) · [Before (L13899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13899)

```diff
-       return Zk.uc.map((Gk => ik(`${Gk} ${kk} Stairs`, mk(Gk))))
+       return NF.tc.map((yF => gF(`${yF} ${FF} Stairs`, LF(yF))))
```

#### 538. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13924-L13925` → after: `L13924-L13925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13924-L13925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13924-L13925) · [Before (L13924-L13925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13924-L13925)

```diff
-           for (const ck of jk.l)
-             for (let xk = 1; xk <= 4; xk++) mk[`${Gk}|meta|rot${xk}|${Qk}|${ck}`] = {
+           for (const UF of rF.k)
+             for (let ZF = 1; ZF <= 4; ZF++) LF[`${yF}|meta|rot${ZF}|${EF}|${UF}`] = {
```

#### 539. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13927` → after: `L13927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13927) · [Before (L13927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13927)

```diff
-               kN: hk.j[Qk][ck][xk - 1]
+               aY: VF.i[EF][UF][ZF - 1]
```

#### 540. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13934` → after: `L13934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13934) · [Before (L13934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13934)

```diff
-       const Gk = `_${kk} Top`,
+       const yF = `_${FF} Top`,
```

#### 541. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13936` → after: `L13936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13936) · [Before (L13936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13936)

```diff
-       for (const hk of [0, xk.f])
+       for (const VF of [0, ZF.g])
```

#### 542. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13940` → after: `L13940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13940) · [Before (L13940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13940)

```diff
-           kN: xk.m[ck],
+           aY: ZF.l[UF],
```

#### 543. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13946` → after: `L13946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13946) · [Before (L13946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13946)

```diff
-         kN: xk.q[hk],
+         aY: ZF.m[VF],
```

#### 544. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13956` → after: `L13956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13956) · [Before (L13956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13956)

```diff
-         const kk = `${Gk} Fence`;
+         const FF = `${yF} Fence`;
```

#### 545. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13959` → after: `L13959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13959) · [Before (L13959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13959)

```diff
-             translationKey: `item:${(0,Zk.dd)(kk)}`
+             translationKey: `item:${(0,NF.od)(FF)}`
```

#### 546. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13962-L13963` → after: `L13962-L13963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13962-L13963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13962-L13963) · [Before (L13962-L13963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13962-L13963)

```diff
-           textureInfo: `planks_${Gk.toLowerCase()}`,
-           itemTexture: `${Gk.toLowerCase()}_fence`,
+           textureInfo: `planks_${yF.toLowerCase()}`,
+           itemTexture: `${yF.toLowerCase()}_fence`,
```

#### 547. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13973-L13974` → after: `L13973-L13974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13973-L13974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13973-L13974) · [Before (L13973-L13974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13973-L13974)

```diff
-         const kk = `${Gk} Fence Gate`,
-           Qk = `_${kk} Top`,
+         const FF = `${yF} Fence Gate`,
+           EF = `_${FF} Top`,
```

#### 548. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13977` → after: `L13977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13977) · [Before (L13977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13977)

```diff
-               translationKey: `item:${(0,Zk.dd)(kk)}`
+               translationKey: `item:${(0,NF.od)(FF)}`
```

#### 549. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13980-L13981` → after: `L13980-L13981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13980-L13981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13980-L13981) · [Before (L13980-L13981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13980-L13981)

```diff
-             textureInfo: `planks_${Gk.toLowerCase()}`,
-             itemTexture: `${Gk.toLowerCase()}_fence_gate`,
+             textureInfo: `planks_${yF.toLowerCase()}`,
+             itemTexture: `${yF.toLowerCase()}_fence_gate`,
```

#### 550. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13983` → after: `L13983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13983) · [Before (L13983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13983)

```diff
-             model: Hk.c
+             model: pF.d
```

#### 551. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13989` → after: `L13989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13989) · [Before (L13989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13989)

```diff
-           of Hk.g) mk[(0, Hk.h)(kk, Gk, ck)] = {
+           of pF.h) LF[(0, pF.k)(FF, yF, UF)] = {
```

#### 552. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13992` → after: `L13992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13992) · [Before (L13992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13992)

```diff
-             rootMetaDesc: `${kk}|meta|rot1|closed`
+             rootMetaDesc: `${FF}|meta|rot1|closed`
```

#### 553. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13994-L13995` → after: `L13994-L13995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R13994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L13994-L13995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L13994-L13995) · [Before (L13994-L13995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L13994-L13995)

```diff
-           kN: (0, Hk.j)(!1, Gk, ck),
-           attachedTop: (0, Hk.h)(Qk, Gk, ck)
+           aY: (0, pF.s)(!1, yF, UF),
+           attachedTop: (0, pF.k)(EF, yF, UF)
```

#### 554. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14001` → after: `L14001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14001) · [Before (L14001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14001)

```diff
-           of Hk.g) mk[(0, Hk.h)(Qk, Gk, ck)] = {
+           of pF.h) LF[(0, pF.k)(EF, yF, UF)] = {
```

#### 555. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14004` → after: `L14004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14004) · [Before (L14004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14004)

```diff
-             rootMetaDesc: `${Qk}|meta|rot1|closed`
+             rootMetaDesc: `${EF}|meta|rot1|closed`
```

#### 556. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14006` → after: `L14006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14006) · [Before (L14006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14006)

```diff
-           kN: (0, Hk.j)(!0, Gk, ck),
+           aY: (0, pF.s)(!0, yF, UF),
```

#### 557. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14022` → after: `L14022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14022) · [Before (L14022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14022)

```diff
-           blockModel: `_${kk} Hanging`
+           blockModel: `_${FF} Hanging`
```

#### 558. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14024` → after: `L14024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14024) · [Before (L14024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14024)

```diff
-         hk = `_${kk} Flag`,
+         VF = `_${FF} Flag`,
```

#### 559. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14028-L14029` → after: `L14028-L14029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14028-L14029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14028-L14029) · [Before (L14028-L14029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14028-L14029)

```diff
-           rootMetaDesc: `${hk}|meta|rot1|top`,
-           blockModel: `${hk} Hanging`
+           rootMetaDesc: `${VF}|meta|rot1|top`,
+           blockModel: `${VF} Hanging`
```

#### 560. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14041` → after: `L14041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14041) · [Before (L14041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14041)

```diff
-         [`${kk}|meta|rot2|bot`]: {
+         [`${FF}|meta|rot2|bot`]: {
```

#### 561. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14044` → after: `L14044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14044) · [Before (L14044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14044)

```diff
-         [`${kk}|meta|rot3|bot`]: {
+         [`${FF}|meta|rot3|bot`]: {
```

#### 562. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14047` → after: `L14047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14047) · [Before (L14047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14047)

```diff
-         [`${kk}|meta|rot4|bot`]: {
+         [`${FF}|meta|rot4|bot`]: {
```

#### 563. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14051` → after: `L14051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14051) · [Before (L14051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14051)

```diff
-         [`${hk}|meta|rot2|top`]: {
+         [`${VF}|meta|rot2|top`]: {
```

#### 564. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14054` → after: `L14054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14054) · [Before (L14054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14054)

```diff
-         [`${hk}|meta|rot3|top`]: {
+         [`${VF}|meta|rot3|top`]: {
```

#### 565. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14057` → after: `L14057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14057) · [Before (L14057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14057)

```diff
-         [`${hk}|meta|rot4|top`]: {
+         [`${VF}|meta|rot4|top`]: {
```

#### 566. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14060` → after: `L14060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14060) · [Before (L14060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14060)

```diff
-         [`${hk}|meta|rot1|side`]: {
+         [`${VF}|meta|rot1|side`]: {
```

#### 567. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14063` → after: `L14063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14063) · [Before (L14063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14063)

```diff
-         [`${hk}|meta|rot2|side`]: {
+         [`${VF}|meta|rot2|side`]: {
```

#### 568. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14066` → after: `L14066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14066) · [Before (L14066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14066)

```diff
-         [`${hk}|meta|rot3|side`]: {
+         [`${VF}|meta|rot3|side`]: {
```

#### 569. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14069` → after: `L14069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14069) · [Before (L14069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14069)

```diff
-         [`${hk}|meta|rot4|side`]: {
+         [`${VF}|meta|rot4|side`]: {
```

#### 570. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14072` → after: `L14072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14072) · [Before (L14072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14072)

```diff
-         [`${hk}|meta|rot1|bot`]: {
+         [`${VF}|meta|rot1|bot`]: {
```

#### 571. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14075` → after: `L14075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14075) · [Before (L14075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14075)

```diff
-         [`${hk}|meta|rot2|bot`]: {
+         [`${VF}|meta|rot2|bot`]: {
```

#### 572. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14078` → after: `L14078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14078) · [Before (L14078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14078)

```diff
-         [`${hk}|meta|rot3|bot`]: {
+         [`${VF}|meta|rot3|bot`]: {
```

#### 573. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14081` → after: `L14081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14081) · [Before (L14081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14081)

```diff
-         [`${hk}|meta|rot4|bot`]: {
+         [`${VF}|meta|rot4|bot`]: {
```

#### 574. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14084` → after: `L14084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14084) · [Before (L14084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14084)

```diff
-         [`${kk}|meta|rot1|top`]: {
+         [`${FF}|meta|rot1|top`]: {
```

#### 575. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14087` → after: `L14087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14087) · [Before (L14087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14087)

```diff
-         [`${kk}|meta|rot2|top`]: {
+         [`${FF}|meta|rot2|top`]: {
```

#### 576. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14090` → after: `L14090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14090) · [Before (L14090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14090)

```diff
-         [`${kk}|meta|rot3|top`]: {
+         [`${FF}|meta|rot3|top`]: {
```

#### 577. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14093` → after: `L14093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14093) · [Before (L14093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14093)

```diff
-         [`${kk}|meta|rot4|top`]: {
+         [`${FF}|meta|rot4|top`]: {
```

#### 578. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14096` → after: `L14096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14096) · [Before (L14096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14096)

```diff
-         [`${kk}|meta|rot1|side`]: {
+         [`${FF}|meta|rot1|side`]: {
```

#### 579. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14099` → after: `L14099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14099) · [Before (L14099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14099)

```diff
-         [`${kk}|meta|rot2|side`]: {
+         [`${FF}|meta|rot2|side`]: {
```

#### 580. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14102` → after: `L14102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14102) · [Before (L14102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14102)

```diff
-         [`${kk}|meta|rot3|side`]: {
+         [`${FF}|meta|rot3|side`]: {
```

#### 581. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14105` → after: `L14105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14105) · [Before (L14105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14105)

```diff
-         [`${kk}|meta|rot4|side`]: {
+         [`${FF}|meta|rot4|side`]: {
```

#### 582. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14114` → after: `L14114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14114) · [Before (L14114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14114)

```diff
-       return `${Gk}_${Qk}`
+       return `${yF}_${EF}`
```

#### 583. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14122` → after: `L14122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14122) · [Before (L14122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14122)

```diff
-       return Yk(mk) === Yk(Gk) ? `${kk}_straight_${Yk(mk)}` : `${kk}_elbow_${Ek(mk,Gk)}`
+       return KF(LF) === KF(yF) ? `${FF}_straight_${KF(LF)}` : `${FF}_elbow_${WF(LF,yF)}`
```

#### 584. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14126-L14128` → after: `L14126-L14128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14126-L14128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14126-L14128) · [Before (L14126-L14128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14126-L14128)

```diff
-       const ck = `meta|${Qk}|none`;
-       if (hk.rootMetaDesc.split("|").slice(1).join("|") !== ck) throw new Error(`${kk} root hub pipe .rootMetaDesc must be |${ck}, got "${hk.rootMetaDesc}"`);
-       if (void 0 !== hk.blockModel) throw new Error(`${kk} root hub pipe data must NOT set blockModel - the builder fills it per-variant`);
+       const UF = `meta|${EF}|none`;
+       if (VF.rootMetaDesc.split("|").slice(1).join("|") !== UF) throw new Error(`${FF} root hub pipe .rootMetaDesc must be |${UF}, got "${VF.rootMetaDesc}"`);
+       if (void 0 !== VF.blockModel) throw new Error(`${FF} root hub pipe data must NOT set blockModel - the builder fills it per-variant`);
```

#### 585. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14139` → after: `L14139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14139) · [Before (L14139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14139)

```diff
-             blockModel: `${mk}_${Qk}_${Gk}`
+             blockModel: `${LF}_${EF}_${yF}`
```

#### 586. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14142` → after: `L14142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14142) · [Before (L14142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14142)

```diff
-       for (const Jk of wk) Jk !== Gk && (Hk[`${kk}|meta|${Qk}|${Jk}`] = xk(`${mk}_${Qk}_${Jk}`));
+       for (const uF of DF) uF !== yF && (pF[`${FF}|meta|${EF}|${uF}`] = ZF(`${LF}_${EF}_${uF}`));
```

#### 587. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14155` → after: `L14155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14155) · [Before (L14155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14155)

```diff
-       console.assert("meta|conn|none" === Gk.rootMetaDesc.split("|").slice(1).join("|"), `${kk} root pipe .rootMetaDesc must be |meta|conn|none`), console.assert(void 0 === Gk.blockModel, `${kk} root pipe data must NOT set blockModel - the builder fills it per-variant`);
+       console.assert("meta|conn|none" === yF.rootMetaDesc.split("|").slice(1).join("|"), `${FF} root pipe .rootMetaDesc must be |meta|conn|none`), console.assert(void 0 === yF.blockModel, `${FF} root pipe data must NOT set blockModel - the builder fills it per-variant`);
```

#### 588. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14166` → after: `L14166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14166) · [Before (L14166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14166)

```diff
-             blockModel: `${mk}_isolated`
+             blockModel: `${LF}_isolated`
```

#### 589. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14169` → after: `L14169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14169) · [Before (L14169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14169)

```diff
-       for (const ck of wk) hk[`${kk}|meta|conn|${ck}`] = Qk(`${mk}_end_${ck}`);
+       for (const UF of DF) VF[`${FF}|meta|conn|${UF}`] = EF(`${LF}_end_${UF}`);
```

#### 590. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14173` → after: `L14173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14173) · [Before (L14173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14173)

```diff
-           hk[`${kk}|meta|conn|${Ek(xk,Hk)}`] = Qk(Ok(mk, xk, Hk))
+           VF[`${FF}|meta|conn|${WF(ZF,pF)}`] = EF(cF(LF, ZF, pF))
```

#### 591. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14179` → after: `L14179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14179) · [Before (L14179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14179)

```diff
-       console.assert("meta|rot1" === mk.rootMetaDesc.split("|").slice(1).join("|"), `${kk} root block .rootMetaDesc must be |meta|rot1`);
+       console.assert("meta|rot1" === LF.rootMetaDesc.split("|").slice(1).join("|"), `${FF} root block .rootMetaDesc must be |meta|rot1`);
```

#### 592. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14185` → after: `L14185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14185) · [Before (L14185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14185)

```diff
-         [`${kk}|meta|rot2`]: {
+         [`${FF}|meta|rot2`]: {
```

#### 593. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14188` → after: `L14188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14188) · [Before (L14188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14188)

```diff
-         [`${kk}|meta|rot3`]: {
+         [`${FF}|meta|rot3`]: {
```

#### 594. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14191` → after: `L14191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14191) · [Before (L14191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14191)

```diff
-         [`${kk}|meta|rot4`]: {
+         [`${FF}|meta|rot4`]: {
```

#### 595. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14214` → after: `L14214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14214) · [Before (L14214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14214)

```diff
-           const mk = `Noticeboard ${Gk}${Qk?` ${Qk}`:""}`;
+           const LF = `Noticeboard ${yF}${EF?` ${EF}`:""}`;
```

#### 596. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14218` → after: `L14218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14218) · [Before (L14218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14218)

```diff
-               translationKey: `item:${(0,Zk.dd)(mk)}`
+               translationKey: `item:${(0,NF.od)(LF)}`
```

#### 597. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14220-L14222` → after: `L14220-L14222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14220-L14222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14220-L14222) · [Before (L14220-L14222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14220-L14222)

```diff
-             rootMetaDesc: `${mk}|meta|rot1`,
-             blockModel: (0, Zk.ed)(mk),
-             itemTexture: (0, Zk.ed)(mk)
+             rootMetaDesc: `${LF}|meta|rot1`,
+             blockModel: (0, NF.qd)(LF),
+             itemTexture: (0, NF.qd)(LF)
```

#### 598. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14234` → after: `L14234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14234) · [Before (L14234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14234)

```diff
-         of ck.j) {
+         of UF.h) {
```

#### 599. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14238` → after: `L14238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14238) · [Before (L14238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14238)

```diff
-             translationKey: `item:${(0,Zk.dd)(ck.l)}`
+             translationKey: `item:${(0,NF.od)(UF.i)}`
```

#### 600. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14240` → after: `L14240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14240) · [Before (L14240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14240)

```diff
-           drops: ck.l,
+           drops: UF.i,
```

#### 601. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14249-L14250` → after: `L14249-L14250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14249-L14250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14249-L14250) · [Before (L14249-L14250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14249-L14250)

```diff
-             const Hk = (0, ck.f)(mk, hk, xk),
-               Jk = `${Gk}${ck.p[xk]}`;
+             const pF = (0, UF.c)(LF, VF, ZF),
+               uF = `${yF}${UF.o[ZF]}`;
```

#### 602. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14253` → after: `L14253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14253) · [Before (L14253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14253)

```diff
-               rootMetaDesc: `${mk}|meta|rot1`,
+               rootMetaDesc: `${LF}|meta|rot1`,
```

#### 603. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14280` → after: `L14280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14280) · [Before (L14280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14280)

```diff
-         [`${kk}|meta|rot2`]: {
+         [`${FF}|meta|rot2`]: {
```

#### 604. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14284` → after: `L14284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14284) · [Before (L14284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14284)

```diff
-         [`${kk}|meta|rot3`]: {
+         [`${FF}|meta|rot3`]: {
```

#### 605. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14288` → after: `L14288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14288) · [Before (L14288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14288)

```diff
-         [`${kk}|meta|rot4`]: {
+         [`${FF}|meta|rot4`]: {
```

#### 606. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14312-L14313` → after: `L14312-L14313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14312-L14313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14312-L14313) · [Before (L14312-L14313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14312-L14313)

```diff
-       for (const ck of Jk.l)
-         for (let xk = 1; xk <= 4; xk++) hk[(0, Jk.d)(kk, xk, ck)] = {
+       for (const UF of uF.h)
+         for (let ZF = 1; ZF <= 4; ZF++) VF[(0, uF.b)(FF, ZF, UF)] = {
```

#### 607. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14322-L14323` → after: `L14322-L14323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14322-L14323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14322-L14323) · [Before (L14322-L14323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14322-L14323)

```diff
-       const mk = (0, Zk.Mb)(kk),
-         Gk = Mk.o.includes(kk) || Mk.f.includes(kk) ? "passive" : Mk.r.has(kk) ? "hostile" : "neutral";
+       const LF = (0, NF.Qb)(FF),
+         yF = AF.u.includes(FF) || AF.g.includes(FF) ? "passive" : AF.v.has(FF) ? "hostile" : "neutral";
```

#### 608. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14327` → after: `L14327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14327) · [Before (L14327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14327)

```diff
-             translationKey: `item:${(0,Zk.dd)(kk)}MobSpawnerBlock`
+             translationKey: `item:${(0,NF.od)(FF)}MobSpawnerBlock`
```

#### 609. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14330` → after: `L14330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14330) · [Before (L14330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14330)

```diff
-             translationKey: `item:${(0,Zk.dd)(kk)}MobSpawnerBlockDescription`
+             translationKey: `item:${(0,NF.od)(FF)}MobSpawnerBlockDescription`
```

#### 610. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14332` → after: `L14332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14332) · [Before (L14332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14332)

```diff
-           itemTexture: `${(0,Zk.ed)(kk)}_spawner_block_icon`,
+           itemTexture: `${(0,NF.qd)(FF)}_spawner_block_icon`,
```

#### 611. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14334` → after: `L14334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14334) · [Before (L14334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14334)

```diff
-           textureInfo: [`mob_spawner_${Gk}_block_side`, "mob_spawner_block_top"],
+           textureInfo: [`mob_spawner_${yF}_block_side`, "mob_spawner_block_top"],
```

#### 612. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14352-L14353` → after: `L14352-L14353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14352-L14353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14352-L14353) · [Before (L14352-L14353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14352-L14353)

```diff
-       const Gk = (0, Zk.Kb)(kk),
-         Qk = `${(0,Zk.ed)(kk)}_painting`,
+       const yF = (0, NF.Nb)(FF),
+         EF = `${(0,NF.qd)(FF)}_painting`,
```

#### 613. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14356` → after: `L14356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14356) · [Before (L14356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14356)

```diff
-         ...Nk(`_${Gk} Top Left`, {
+         ...oF(`_${yF} Top Left`, {
```

#### 614. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14361` → after: `L14361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14361) · [Before (L14361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14361)

```diff
-           rootMetaDesc: `_${Gk} Top Left|meta|rot1`,
+           rootMetaDesc: `_${yF} Top Left|meta|rot1`,
```

#### 615. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14365` → after: `L14365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14365) · [Before (L14365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14365)

```diff
-           blockModel: `_${hk} Top Left`,
+           blockModel: `_${VF} Top Left`,
```

#### 616. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14369` → after: `L14369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14369) · [Before (L14369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14369)

```diff
-         ...Nk(`_${Gk} Top Right`, {
+         ...oF(`_${yF} Top Right`, {
```

#### 617. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14374` → after: `L14374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14374) · [Before (L14374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14374)

```diff
-           rootMetaDesc: `_${Gk} Top Right|meta|rot1`,
+           rootMetaDesc: `_${yF} Top Right|meta|rot1`,
```

#### 618. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14378` → after: `L14378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14378) · [Before (L14378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14378)

```diff
-           blockModel: `_${hk} Top Right`,
+           blockModel: `_${VF} Top Right`,
```

#### 619. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14382` → after: `L14382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14382) · [Before (L14382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14382)

```diff
-         ...Nk(`${Gk}`, {
+         ...oF(`${yF}`, {
```

#### 620. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14387` → after: `L14387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14387) · [Before (L14387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14387)

```diff
-           rootMetaDesc: `${Gk}|meta|rot1`,
+           rootMetaDesc: `${yF}|meta|rot1`,
```

#### 621. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14391` → after: `L14391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14391) · [Before (L14391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14391)

```diff
-           blockModel: `_${hk} Bottom Left`,
+           blockModel: `_${VF} Bottom Left`,
```

#### 622. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14395` → after: `L14395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14395) · [Before (L14395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14395)

```diff
-         ...Nk(`_${Gk} Bottom Right`, {
+         ...oF(`_${yF} Bottom Right`, {
```

#### 623. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14400` → after: `L14400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14400) · [Before (L14400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14400)

```diff
-           rootMetaDesc: `_${Gk} Bottom Right|meta|rot1`,
+           rootMetaDesc: `_${yF} Bottom Right|meta|rot1`,
```

#### 624. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14404` → after: `L14404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14404) · [Before (L14404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14404)

```diff
-           blockModel: `_${hk} Bottom Right`,
+           blockModel: `_${VF} Bottom Right`,
```

#### 625. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14412-L14413` → after: `L14412-L14413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14412-L14413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14412-L14413) · [Before (L14412-L14413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14412-L14413)

```diff
-       const ck = `_${kk} Back`,
-         xk = `_${kk} Dish`,
+       const UF = `_${FF} Back`,
+         ZF = `_${FF} Dish`,
```

#### 626. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14420` → after: `L14420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14420) · [Before (L14420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14420)

```diff
-             translationKey: `item:${(0,Zk.dd)(kk)}`
+             translationKey: `item:${(0,NF.od)(FF)}`
```

#### 627. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14428` → after: `L14428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14428) · [Before (L14428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14428)

```diff
-           rootMetaDesc: `${kk}|meta|rot1`
+           rootMetaDesc: `${FF}|meta|rot1`
```

#### 628. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14441` → after: `L14441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14441) · [Before (L14441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14441)

```diff
-           rootMetaDesc: `${ck}|meta|rot1`
+           rootMetaDesc: `${UF}|meta|rot1`
```

#### 629. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14448` → after: `L14448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14448) · [Before (L14448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14448)

```diff
-           rootMetaDesc: `${xk}|meta|rot1`,
+           rootMetaDesc: `${ZF}|meta|rot1`,
```

#### 630. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14484` → after: `L14484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14484) · [Before (L14484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14484)

```diff
-           rootMetaDesc: `${hk}|meta|rot1`,
+           rootMetaDesc: `${VF}|meta|rot1`,
```

#### 631. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14521` → after: `L14521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14521) · [Before (L14521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14521)

```diff
-           rootMetaDesc: `${Jk}|meta|rot1`,
+           rootMetaDesc: `${uF}|meta|rot1`,
```

#### 632. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14627` → after: `L14627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14627) · [Before (L14627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14627)

```diff
-           rootMetaDesc: `${Gk}|meta|rot1`,
+           rootMetaDesc: `${yF}|meta|rot1`,
```

#### 633. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14661` → after: `L14661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14661) · [Before (L14661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14661)

```diff
-       return `_${xm} ${Gk} L${mk}`
+       return `_${UL} ${yF} L${LF}`
```

#### 634. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14665` → after: `L14665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14665) · [Before (L14665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14665)

```diff
-       return 1 === kk ? xm : `${xm} S${kk}`
+       return 1 === FF ? UL : `${UL} S${FF}`
```

#### 635. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14681` → after: `L14681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14681) · [Before (L14681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14681)

```diff
-             translationKey: 1 === mk ? "item:rocketShip" : `item:rocketShipS${mk}`
+             translationKey: 1 === LF ? "item:rocketShip" : `item:rocketShipS${LF}`
```

#### 636. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14695` → after: `L14695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14695) · [Before (L14695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14695)

```diff
-           blockModel: `rocket_${Qk}_${mk}`,
+           blockModel: `rocket_${EF}_${LF}`,
```

#### 637. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14716` → after: `L14716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14716) · [Before (L14716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14716)

```diff
-           translationKey: `item:small${kk.replaceAll(" ","")}Pod`
+           translationKey: `item:small${FF.replaceAll(" ","")}Pod`
```

#### 638. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14719` → after: `L14719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14719) · [Before (L14719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14719)

```diff
-         itemTexture: `small_pod_${(0,Zk.ed)(kk)}_icon`,
+         itemTexture: `small_pod_${(0,NF.qd)(FF)}_icon`,
```

#### 639. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14730` → after: `L14730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14730) · [Before (L14730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14730)

```diff
-         [`Small ${kk} Pod`]: {
+         [`Small ${FF} Pod`]: {
```

#### 640. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14732` → after: `L14732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14732) · [Before (L14732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14732)

```diff
-           blockModel: `Small ${kk} Pod`
+           blockModel: `Small ${FF} Pod`
```

#### 641. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14734` → after: `L14734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14734) · [Before (L14734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14734)

```diff
-         [`_Small ${kk} Pod Mid`]: {
+         [`_Small ${FF} Pod Mid`]: {
```

#### 642. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14736` → after: `L14736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14736) · [Before (L14736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14736)

```diff
-           blockModel: `_Small ${kk} Pod Mid`
+           blockModel: `_Small ${FF} Pod Mid`
```

#### 643. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14738` → after: `L14738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14738) · [Before (L14738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14738)

```diff
-         [`_Small ${kk} Pod Top`]: {
+         [`_Small ${FF} Pod Top`]: {
```

#### 644. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14740` → after: `L14740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14740) · [Before (L14740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14740)

```diff
-           blockModel: `_Small ${kk} Pod Top`
+           blockModel: `_Small ${FF} Pod Top`
```

#### 645. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14755` → after: `L14755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14755) · [Before (L14755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14755)

```diff
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zk.uc;
+       let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NF.tc;
```

#### 646. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14763` → after: `L14763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14763) · [Before (L14763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14763)

```diff
-       console.assert("meta|rot1|bot" === mk.rootMetaDesc.split("|").slice(1).join("|"), `${kk} root block .rootMetaDesc must be |meta|rot1|bot`), console.assert("string" === typeof mk.blockModel, `${kk} root block .blockModel must be a string`);
+       console.assert("meta|rot1|bot" === LF.rootMetaDesc.split("|").slice(1).join("|"), `${FF} root block .rootMetaDesc must be |meta|rot1|bot`), console.assert("string" === typeof LF.blockModel, `${FF} root block .blockModel must be a string`);
```

#### 647. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14781` → after: `L14781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14781) · [Before (L14781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14781)

```diff
-           yRotOffset: Math.PI + (null !== ck && void 0 !== ck ? ck : 0),
+           yRotOffset: Math.PI + (null !== UF && void 0 !== UF ? UF : 0),
```

#### 648. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14790` → after: `L14790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14790) · [Before (L14790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14790)

```diff
-           [`${kk}|meta|rot1|top`]: {
+           [`${FF}|meta|rot1|top`]: {
```

#### 649. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14794` → after: `L14794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14794) · [Before (L14794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14794)

```diff
-         [`${kk}|meta|rot1|side`]: {
+         [`${FF}|meta|rot1|side`]: {
```

#### 650. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14797` → after: `L14797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14797) · [Before (L14797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14797)

```diff
-         [`${kk}|meta|rot2|side`]: {
+         [`${FF}|meta|rot2|side`]: {
```

#### 651. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14800` → after: `L14800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14800) · [Before (L14800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14800)

```diff
-         [`${kk}|meta|rot3|side`]: {
+         [`${FF}|meta|rot3|side`]: {
```

#### 652. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14803` → after: `L14803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14803) · [Before (L14803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14803)

```diff
-         [`${kk}|meta|rot4|side`]: {
+         [`${FF}|meta|rot4|side`]: {
```

#### 653. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14810` → after: `L14810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14810) · [Before (L14810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14810)

```diff
-       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zk.uc;
+       let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NF.tc;
```

#### 654. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14895` → after: `L14895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14895) · [Before (L14895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14895)

```diff
-   9777: (kk, mk, Gk) => {
+   9707: (FF, LF, yF) => {
```

#### 655. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14897-L14903` → after: `L14897-L14903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14897-L14903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14897-L14903) · [Before (L14897-L14903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14897-L14903)

```diff
-       e: () => Jk,
-       h: () => Zk,
-       l: () => jk,
-       o: () => nk,
-       r: () => gk,
-       u: () => ek,
-       x: () => Mk
+       b: () => uF,
+       f: () => NF,
+       j: () => rF,
+       k: () => CF,
+       m: () => bF,
+       p: () => JF,
+       q: () => AF
```

#### 656. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14905-L14909` → after: `L14905-L14909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14905-L14909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14905-L14909) · [Before (L14905-L14909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14905-L14909)

```diff
-     var Qk = Gk(9766),
-       hk = Gk(9784),
-       ck = Gk(9827),
-       xk = Gk(9834),
-       Hk = Gk(9843);
+     var EF = yF(9695),
+       VF = yF(9712),
+       UF = yF(9751),
+       ZF = yF(9757),
+       pF = yF(9762);
```

#### 657. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14911` → after: `L14911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14911) · [Before (L14911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14911)

```diff
-       dk = (0, Qk.c)([
+       HF = (0, EF.d)([
```

#### 658. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14917` → after: `L14917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14917) · [Before (L14917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14917)

```diff
-       Zk = 1e3 * xk.g;
+       NF = 1e3 * ZF.d;
```

#### 659. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14922` → after: `L14922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14922) · [Before (L14922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14922)

```diff
-           translationKey: `item:${kk}`
+           translationKey: `item:${FF}`
```

#### 660. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14925` → after: `L14925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14925) · [Before (L14925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14925)

```diff
-           translationKey: `item:${kk}Description`
+           translationKey: `item:${FF}Description`
```

#### 661. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14933` → after: `L14933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14933) · [Before (L14933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14933)

```diff
-         kN: dk,
+         aY: HF,
```

#### 662. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14941` → after: `L14941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14941) · [Before (L14941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14941)

```diff
-       const [Gk, Qk] = Hk.e[kk - 1];
+       const [yF, EF] = pF.d[FF - 1];
```

#### 663. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14947` → after: `L14947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14947) · [Before (L14947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14947)

```diff
-       const xk = (0, hk.Db)(kk, {
+       const ZF = (0, VF.Fb)(FF, {
```

#### 664. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14949` → after: `L14949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14949) · [Before (L14949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14949)

```diff
-         rootMetaDesc: `${kk}|meta|rot1`
+         rootMetaDesc: `${FF}|meta|rot1`
```

#### 665. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14951` → after: `L14951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14951) · [Before (L14951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14951)

```diff
-       for (let hk = 1; hk <= 4; hk++) xk[1 === hk ? kk : `${kk}|meta|rot${hk}`].surfaceVelocity = Mk(hk, ck);
+       for (let VF = 1; VF <= 4; VF++) ZF[1 === VF ? FF : `${FF}|meta|rot${VF}`].surfaceVelocity = AF(VF, UF);
```

#### 666. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14958-L14960` → after: `L14958-L14960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14958-L14960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14958-L14960) · [Before (L14958-L14960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14958-L14960)

```diff
-       for (const xk of Hk.i) {
-         const dk = `${Gk}_${"turnLeft"===xk?"turn_left":"turn_right"}`;
-         for (let Gk = 1; Gk <= 4; Gk++) ck[(0, Hk.R)(kk, Gk, xk)] = {
+       for (const ZF of pF.j) {
+         const HF = `${yF}_${"turnLeft"===ZF?"turn_left":"turn_right"}`;
+         for (let yF = 1; yF <= 4; yF++) UF[(0, pF.F)(FF, yF, ZF)] = {
```

#### 667. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14968` → after: `L14968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14968) · [Before (L14968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14968)

```diff
-     const Xk = ck.r,
+     const GF = UF.u,
```

#### 668. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14974` → after: `L14974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14974) · [Before (L14974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14974)

```diff
-             translationKey: `item:${mk}`
+             translationKey: `item:${LF}`
```

#### 669. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14977` → after: `L14977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14977) · [Before (L14977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14977)

```diff
-             translationKey: `item:${mk}Description`
+             translationKey: `item:${LF}Description`
```

#### 670. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14980` → after: `L14980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14980) · [Before (L14980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14980)

```diff
-           textureInfo: ["belt_tunnel_mouth", "belt_tunnel_side", ...[1, 2, 3, 4].map((mk => `${kk}[rot[${mk}`)), "conveyor_belt_bottom", "belt_tunnel_back"],
+           textureInfo: ["belt_tunnel_mouth", "belt_tunnel_side", ...[1, 2, 3, 4].map((LF => `${FF}[rot[${LF}`)), "conveyor_belt_bottom", "belt_tunnel_back"],
```

#### 671. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14985` → after: `L14985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14985) · [Before (L14985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14985)

```diff
-         Qk = (0, hk.Db)(kk, {
+         EF = (0, VF.Fb)(FF, {
```

#### 672. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14987` → after: `L14987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14987) · [Before (L14987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14987)

```diff
-           rootMetaDesc: `${kk}|meta|rot1`
+           rootMetaDesc: `${FF}|meta|rot1`
```

#### 673. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14990` → after: `L14990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14990) · [Before (L14990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14990)

```diff
-         Qk[`${kk}|meta|rot${hk+1}|exit`] = {
+         EF[`${FF}|meta|rot${VF+1}|exit`] = {
```

#### 674. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14997` → after: `L14997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R14997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L14997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L14997) · [Before (L14997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L14997)

```diff
-   9772: (kk, mk, Gk) => {
+   9700: (FF, LF, yF) => {
```

#### 675. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15002` → after: `L15001-L15002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15001-L15002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15001-L15002) · [Before (L15002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15002)

```diff
-       l: () => Zk
+       l: () => pF,
+       m: () => NF
```

#### 676. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15004-L15007` → after: `L15004-L15007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15004-L15007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15004-L15007) · [Before (L15004-L15007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15004-L15007)

```diff
-     var Qk = Gk(9852),
-       hk = Gk(9777),
-       ck = Gk(9827),
-       xk = Gk(9834);
+     var EF = yF(9769),
+       VF = yF(9707),
+       UF = yF(9751),
+       ZF = yF(9757);
```

#### 677. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15028` → after: `L15028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15028) · [Before (L15028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15028)

```diff
-           pD: [4, 12, 14],
+           rD: [4, 12, 14],
```

#### 678. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15058` → after: `L15058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15058) · [Before (L15058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15058)

```diff
-         ...(0, ck.E)("Burner Drill", "burnerDrill", "burner_drill", ck.d),
+         ...(0, UF.E)("Burner Drill", "burnerDrill", "burner_drill", UF.e),
```

#### 679. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15061` → after: `L15061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15061) · [Before (L15061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15061)

```diff
-         ...(0, ck.E)("Generator", "generator", "generator", ck.s),
+         ...(0, UF.E)("Generator", "generator", "generator", UF.w),
```

#### 680. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15064-L15065` → after: `L15064-L15065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15064-L15065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15064-L15065) · [Before (L15064-L15065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15064-L15065)

```diff
-         ...(0, hk.o)("Conveyor Belt", "conveyorBelt", ["conveyor_belt_top", "conveyor_belt_slab_side", "conveyor_belt_bottom"], hk.e),
-         ...(0, hk.o)("Splitter", "splitter", ["splitter_top", "splitter_slab_side", "conveyor_belt_bottom"], hk.e),
+         ...(0, VF.k)("Conveyor Belt", "conveyorBelt", ["conveyor_belt_top", "conveyor_belt_slab_side", "conveyor_belt_bottom"], VF.b),
+         ...(0, VF.k)("Splitter", "splitter", ["splitter_top", "splitter_slab_side", "conveyor_belt_bottom"], VF.b),
```

#### 681. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15078` → after: `L15078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15078) · [Before (L15078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15078)

```diff
-           pD: [2, 6, 6],
+           rD: [2, 6, 6],
```

#### 682. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15082` → after: `L15082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15082) · [Before (L15082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15082)

```diff
-         ...(0, ck.E)("Electric Drill", "electricDrill", "electric_drill", ck.o),
+         ...(0, UF.E)("Electric Drill", "electricDrill", "electric_drill", UF.r),
```

#### 683. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15084-L15085` → after: `L15084-L15085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15084-L15085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15084-L15085) · [Before (L15084-L15085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15084-L15085)

```diff
-         ...(0, hk.o)("Sorting Gate", "sortingGate", ["sorting_gate_top", "sorting_gate_slab_side", "conveyor_belt_bottom"], hk.e),
-         ...(0, hk.o)("Belt Loader", "beltLoader", ["belt_loader_top", "conveyor_belt_slab_side", "conveyor_belt_bottom", "belt_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
+         ...(0, VF.k)("Sorting Gate", "sortingGate", ["sorting_gate_top", "sorting_gate_slab_side", "conveyor_belt_bottom"], VF.b),
+         ...(0, VF.k)("Belt Loader", "beltLoader", ["belt_loader_top", "conveyor_belt_slab_side", "conveyor_belt_bottom", "belt_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
```

#### 684. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15096-L15104` → after: `L15096-L15104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15096-L15104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15096-L15104) · [Before (L15096-L15104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15096-L15104)

```diff
-         ...(0, ck.I)("Burner Drill", "burnerDrill", "burner_drill", ck.D, ck.d),
-         ...(0, ck.I)("Crusher", "crusher", "crusher", ck.D),
-         ...(0, ck.I)("Smelter", "smelter", "smelter", ck.D),
-         ...(0, ck.I)("Generator", "generator", "generator", ck.D, ck.s),
-         ...(0, ck.I)("Press", "press", "press", ck.f),
-         ...(0, ck.I)("Wire Mill", "wireMill", "wire_mill", ck.f),
-         ...(0, ck.I)("Alloy Kiln", "alloyKiln", "alloy_kiln", ck.D),
-         ...(0, ck.I)("Electric Drill", "electricDrill", "electric_drill", ck.f, ck.o),
-         ...(0, ck.I)("Assembler", "autoBench", "auto_bench", ck.f),
+         ...(0, UF.F)("Burner Drill", "burnerDrill", "burner_drill", UF.B, UF.e),
+         ...(0, UF.F)("Crusher", "crusher", "crusher", UF.B),
+         ...(0, UF.F)("Smelter", "smelter", "smelter", UF.B),
+         ...(0, UF.F)("Generator", "generator", "generator", UF.B, UF.w),
+         ...(0, UF.F)("Press", "press", "press", UF.i),
+         ...(0, UF.F)("Wire Mill", "wireMill", "wire_mill", UF.i),
+         ...(0, UF.F)("Alloy Kiln", "alloyKiln", "alloy_kiln", UF.B),
+         ...(0, UF.F)("Electric Drill", "electricDrill", "electric_drill", UF.i, UF.r),
+         ...(0, UF.F)("Assembler", "autoBench", "auto_bench", UF.i),
```

#### 685. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15106` → after: `L15106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15106) · [Before (L15106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15106)

```diff
-         ...(0, ck.I)("Tree Cutter", "treeCutter", "tree_cutter", ck.D, ck.z),
+         ...(0, UF.F)("Tree Cutter", "treeCutter", "tree_cutter", UF.B, UF.z),
```

#### 686. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15108-L15111` → after: `L15108-L15111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15108-L15111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15108-L15111) · [Before (L15108-L15111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15108-L15111)

```diff
-         ...(0, ck.E)("Volt Engine", "voltEngine", "volt_engine", ck.s),
-         ...(0, ck.I)("Volt Engine", "voltEngine", "volt_engine", [2, 6, 8], ck.s),
-         ...(0, ck.E)("Deep Drill", "deepDrill", "deep_drill", ck.l),
-         ...(0, ck.I)("Deep Drill", "deepDrill", "deep_drill", [6, 4, 2], ck.l),
+         ...(0, UF.E)("Volt Engine", "voltEngine", "volt_engine", UF.w),
+         ...(0, UF.F)("Volt Engine", "voltEngine", "volt_engine", [2, 6, 8], UF.w),
+         ...(0, UF.E)("Deep Drill", "deepDrill", "deep_drill", UF.o),
+         ...(0, UF.F)("Deep Drill", "deepDrill", "deep_drill", [6, 4, 2], UF.o),
```

#### 687. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15113-L15116` → after: `L15113-L15116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15113-L15116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15113-L15116) · [Before (L15113-L15116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15113-L15116)

```diff
-         ...(0, ck.I)("Shatter Mill", "shatterMill", "shatter_mill", [6, 4, 2]),
-         ...(0, ck.E)("Sky Tap", "skyTap", "sky_tap", ck.w),
-         ...(0, ck.I)("Sky Tap", "skyTap", "sky_tap", [4, 6, 8], ck.w),
-         ...(0, hk.o)("Fast Belt", "fastBelt", ["fast_belt_top", "fast_belt_slab_side", "conveyor_belt_bottom"], hk.e, 1e3 * xk.g * xk.w),
+         ...(0, UF.F)("Shatter Mill", "shatterMill", "shatter_mill", [6, 4, 2]),
+         ...(0, UF.E)("Sky Tap", "skyTap", "sky_tap", UF.x),
+         ...(0, UF.F)("Sky Tap", "skyTap", "sky_tap", [4, 6, 8], UF.x),
+         ...(0, VF.k)("Fast Belt", "fastBelt", ["fast_belt_top", "fast_belt_slab_side", "conveyor_belt_bottom"], VF.b, 1e3 * ZF.d * ZF.u),
```

#### 688. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15119` → after: `L15119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15119) · [Before (L15119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15119)

```diff
-         ...(0, ck.I)("Crystal Vat", "crystalVat", "crystal_vat", [6, 3, 9]),
+         ...(0, UF.F)("Crystal Vat", "crystalVat", "crystal_vat", [6, 3, 9]),
```

#### 689. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15131` → after: `L15131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15131) · [Before (L15131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15131)

```diff
-           pD: [6, 6, 10],
+           rD: [6, 6, 10],
```

#### 690. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15147` → after: `L15147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15147) · [Before (L15147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15147)

```diff
-           pD: [8, 6, 10],
+           rD: [8, 6, 10],
```

#### 691. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15162` → after: `L15162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15162) · [Before (L15162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15162)

```diff
-           pD: [12, 10, 14],
+           rD: [12, 10, 14],
```

#### 692. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15176` → after: `L15176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15176) · [Before (L15176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15176)

```diff
-           pD: [6, 6, 10],
+           rD: [6, 6, 10],
```

#### 693. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15179-L15180` → after: `L15179-L15180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15179-L15180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15179-L15180) · [Before (L15179-L15180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15179-L15180)

```diff
-         ...(0, hk.u)("Conveyor Belt", "conveyorBelt", "conveyor_belt", ["conveyor_belt_slab_side", "conveyor_belt_bottom"]),
-         ...(0, hk.u)("Fast Belt", "fastBelt", "fast_belt", ["fast_belt_slab_side", "conveyor_belt_bottom"], 1e3 * xk.g * xk.w),
+         ...(0, VF.p)("Conveyor Belt", "conveyorBelt", "conveyor_belt", ["conveyor_belt_slab_side", "conveyor_belt_bottom"]),
+         ...(0, VF.p)("Fast Belt", "fastBelt", "fast_belt", ["fast_belt_slab_side", "conveyor_belt_bottom"], 1e3 * ZF.d * ZF.u),
```

#### 694. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15182` → after: `L15182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15182) · [Before (L15182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15182)

```diff
-         ...(0, ck.I)("Recycler", "recycler", "recycler", [3, 8, 4]),
+         ...(0, UF.F)("Recycler", "recycler", "recycler", [3, 8, 4]),
```

#### 695. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15185-L15187` → after: `L15185-L15187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15185-L15187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15185-L15187) · [Before (L15185-L15187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15185-L15187)

```diff
-         ...(0, ck.E)("Crop Harvester", "cropHarvester", "crop_harvester", ck.h),
-         ...(0, ck.I)("Crop Harvester", "cropHarvester", "crop_harvester", ck.f, ck.h),
-         ...(0, hk.r)("Belt Tunnel", "beltTunnel"),
+         ...(0, UF.E)("Crop Harvester", "cropHarvester", "crop_harvester", UF.m),
+         ...(0, UF.F)("Crop Harvester", "cropHarvester", "crop_harvester", UF.i, UF.m),
+         ...(0, VF.m)("Belt Tunnel", "beltTunnel"),
```

#### 696. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15196` → after: `L15196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15196) · [Before (L15196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15196)

```diff
-           aH: 9,
+           Cp: 9,
```

#### 697. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15204` → after: `L15204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15204) · [Before (L15204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15204)

```diff
-           pD: [6, 6, 6],
+           rD: [6, 6, 6],
```

#### 698. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15216` → after: `L15216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15216) · [Before (L15216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15216)

```diff
-           aH: 9,
+           Cp: 9,
```

#### 699. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15224` → after: `L15224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15224) · [Before (L15224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15224)

```diff
-           pD: [2, 6, 6],
+           rD: [2, 6, 6],
```

#### 700. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15233` → after: `L15233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15233) · [Before (L15233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15233)

```diff
-           translationKey: `item:${mk}`
+           translationKey: `item:${LF}`
```

#### 701. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15236` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15236) · [Before (L15236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15236)

```diff
-           translationKey: `item:${mk}Description`
+           translationKey: `item:${LF}Description`
```

#### 702. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15239` → after: `L15239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15239) · [Before (L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15239)

```diff
-         textureInfo: [`${Gk}_top`, `${Gk}_side`, "conveyor_belt_bottom"],
+         textureInfo: [`${yF}_top`, `${yF}_side`, "conveyor_belt_bottom"],
```

#### 703. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15264` → after: `L15264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15264) · [Before (L15264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15264)

```diff
-         pD: Gk,
+         rD: yF,
```

#### 704. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15272` → after: `L15272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15272) · [Before (L15272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15272)

```diff
-           translationKey: `item:${mk}`
+           translationKey: `item:${LF}`
```

#### 705. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15275` → after: `L15275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15275) · [Before (L15275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15275)

```diff
-           translationKey: `item:${mk}Description`
+           translationKey: `item:${LF}Description`
```

#### 706. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15278` → after: `L15278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15278) · [Before (L15278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15278)

```diff
-         textureInfo: [`${Gk}_side`, `${Gk}_top`],
+         textureInfo: [`${yF}_side`, `${yF}_top`],
```

#### 707. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15292` → after: `L15292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15292) · [Before (L15292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15292)

```diff
-           translationKey: `item:${mk}`
+           translationKey: `item:${LF}`
```

#### 708. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15295` → after: `L15295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15295) · [Before (L15295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15295)

```diff
-           translationKey: `item:${mk}Description`
+           translationKey: `item:${LF}Description`
```

#### 709. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15298` → after: `L15298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15298) · [Before (L15298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15298)

```diff
-         textureInfo: [`${Gk}_top`, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : `${Gk}_side`],
+         textureInfo: [`${yF}_top`, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : `${yF}_side`],
```

#### 710. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15313` → after: `L15313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15313) · [Before (L15313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15313)

```diff
-           translationKey: `item:${mk}`
+           translationKey: `item:${LF}`
```

#### 711. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15316` → after: `L15316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15316) · [Before (L15316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15316)

```diff
-           translationKey: `item:${mk}Description`
+           translationKey: `item:${LF}Description`
```

#### 712. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15325` → after: `L15325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15325) · [Before (L15325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15325)

```diff
-           pD: Qk
+           rD: EF
```

#### 713. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15333` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15333) · [Before (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15333)

```diff
-   9827: (kk, mk, Gk) => {
+   9751: (FF, LF, yF) => {
```

#### 714. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15335` → after: `L15335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15335) · [Before (L15335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15335)

```diff
-       D: () => Hk,
+       B: () => pF,
```

#### 715. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15337-L15341` → after: `L15337-L15340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15337-L15340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15337-L15340) · [Before (L15337-L15341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15337-L15341)

```diff
-       I: () => Ck,
-       d: () => dk,
-       f: () => Jk,
-       h: () => nk,
-       l: () => jk,
+       F: () => wF,
+       e: () => HF,
+       i: () => uF,
+       m: () => CF,
```

#### 716. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15344` → after: `L15343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15343) · [Before (L15344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15344)

```diff
-       s: () => Xk,
+       u: () => VF,
```

#### 717. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15348` → after: `L15348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15348) · [Before (L15348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15348)

```diff
-     var Qk = Gk(9784);
+     var EF = yF(9712);
```

#### 718. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15446` → after: `L15446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15446) · [Before (L15446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15446)

```diff
-         animTextures: [0, 1, 2, 3].map((mk => `${kk}_running${mk}`)),
+         animTextures: [0, 1, 2, 3].map((LF => `${FF}_running${LF}`)),
```

#### 719. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15454-L15455` → after: `L15454-L15455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15454-L15455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15454-L15455) · [Before (L15454-L15455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15454-L15455)

```diff
-       const Jk = Gk ? gk(`${kk}_side`) : `${kk}_side`,
-         dk = null !== (Qk = mk.underside) && void 0 !== Qk ? Qk : "machine_side";
+       const uF = yF ? bF(`${FF}_side`) : `${FF}_side`,
+         HF = null !== (EF = LF.underside) && void 0 !== EF ? EF : "machine_side";
```

#### 720. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15457` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15457) · [Before (L15457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15457)

```diff
-         textureInfo: [Jk, `${kk}_top`, dk],
+         textureInfo: [uF, `${FF}_top`, HF],
```

#### 721. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15460-L15462` → after: `L15460-L15462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15460-L15462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15460-L15462) · [Before (L15460-L15462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15460-L15462)

```diff
-       const Zk = Gk && mk.backRuns ? gk(`${kk}_back`) : `${kk}_back`,
-         jk = [1, 2, 3, 4].map((mk => `${kk}_top[rot[${mk}`)),
-         Mk = [null !== (Hk = mk.front) && void 0 !== Hk ? Hk : `${kk}_front`, Jk, ...jk, dk, Zk];
+       const NF = yF && LF.backRuns ? bF(`${FF}_back`) : `${FF}_back`,
+         rF = [1, 2, 3, 4].map((LF => `${FF}_top[rot[${LF}`)),
+         AF = [null !== (pF = LF.front) && void 0 !== pF ? pF : `${FF}_front`, uF, ...rF, HF, NF];
```

#### 722. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15464` → after: `L15464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15464) · [Before (L15464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15464)

```diff
-         const mk = Gk ? gk(`${kk}_side_flip`) : `${kk}_side_flip`;
+         const LF = yF ? bF(`${FF}_side_flip`) : `${FF}_side_flip`;
```

#### 723. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15479` → after: `L15479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15479) · [Before (L15479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15479)

```diff
-           translationKey: `item:${kk}`
+           translationKey: `item:${FF}`
```

#### 724. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15482` → after: `L15482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15482) · [Before (L15482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15482)

```diff
-           translationKey: `item:${kk}Description`
+           translationKey: `item:${FF}Description`
```

#### 725. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15499) · [Before (L15499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15499)

```diff
-       return (0, Qk.Db)(kk, {
+       return (0, EF.Fb)(FF, {
```

#### 726. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15501` → after: `L15501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15501) · [Before (L15501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15501)

```diff
-         rootMetaDesc: `${kk}|meta|rot1`
+         rootMetaDesc: `${FF}|meta|rot1`
```

#### 727. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15512` → after: `L15512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15512) · [Before (L15512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15512)

```diff
-         Hk[`${kk}|meta|rot${hk+1}|Running`] = {
+         pF[`${FF}|meta|rot${VF+1}|Running`] = {
```

#### 728. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15515` → after: `L15515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15515) · [Before (L15515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15515)

```diff
-           pD: Qk
+           rD: EF
```

#### 729. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15520` → after: `L15520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15520) · [Before (L15520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15520)

```diff
-   9859: (kk, mk, Gk) => {
+   9778: (FF, LF, yF) => {
```

#### 730. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15522-L15523` → after: `L15522-L15523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15522-L15523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15522-L15523) · [Before (L15522-L15523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15522-L15523)

```diff
-       e: () => jk,
-       h: () => Zk,
+       c: () => rF,
+       f: () => NF,
```

#### 731. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15526-L15528` → after: `L15527-L15528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15527-L15528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15527-L15528) · [Before (L15526-L15528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15526-L15528)

```diff
-       r: () => Uk,
-       t: () => pk,
-       x: () => Zm
+       p: () => QF,
+       s: () => HL
```

#### 732. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15530-L15534` → after: `L15530-L15534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15530-L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15530-L15534) · [Before (L15530-L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15530-L15534)

```diff
-     var Qk = Gk(9784),
-       hk = Gk(9772),
-       ck = Gk(9777),
-       xk = Gk(9827),
-       Hk = Gk(9834);
+     var EF = yF(9712),
+       VF = yF(9700),
+       UF = yF(9707),
+       ZF = yF(9751),
+       pF = yF(9757);
```

#### 733. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15543` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15543) · [Before (L15543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15543)

```diff
-         underside: `${kk}_bottom`,
+         underside: `${FF}_bottom`,
```

#### 734. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15560-L15561` → after: `L15560-L15561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15560-L15561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15560-L15561) · [Before (L15560-L15561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15560-L15561)

```diff
-       const Qk = "cryo" === kk ? jk : Zk;
-       return Gk || 0 !== mk ? `${Qk}|meta|conn|${qk(mk)}${Gk?`|${nk}`:""}` : Qk
+       const EF = "cryo" === FF ? rF : NF;
+       return yF || 0 !== LF ? `${EF}|meta|conn|${MF(LF)}${yF?`|${CF}`:""}` : EF
```

#### 735. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15567` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15567) · [Before (L15567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15567)

```diff
-       return 0 === kk ? gk : `${gk}|meta|rot1|Fill${kk}`
+       return 0 === FF ? bF : `${bF}|meta|rot1|Fill${FF}`
```

#### 736. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15578` → after: `L15578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15578) · [Before (L15578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15578)

```diff
-             translationKey: `item:${Gk}`
+             translationKey: `item:${yF}`
```

#### 737. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15598` → after: `L15598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15598) · [Before (L15598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15598)

```diff
-           blockModel: `${Qk}_${qk(xk)}`,
+           blockModel: `${EF}_${MF(ZF)}`,
```

#### 738. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15600` → after: `L15600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15600) · [Before (L15600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15600)

```diff
-             rootMetaDesc: `${Gk}|meta|conn|none`
+             rootMetaDesc: `${yF}|meta|conn|none`
```

#### 739. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15622` → after: `L15622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15622) · [Before (L15622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15622)

```diff
-         const Gk = Ek(`fluid_tank_fill${mk}`, 4, "_", Rk),
+         const yF = WF(`fluid_tank_fill${LF}`, 4, "_", aF),
```

#### 740. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15631` → after: `L15631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15631) · [Before (L15631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15631)

```diff
-     const Lk = xk.r.map((kk => kk.map((kk => 0 === kk ? 0 : 1))));
+     const qF = ZF.u.map((FF => FF.map((FF => 0 === FF ? 0 : 1))));
```

#### 741. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15670` → after: `L15670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15670) · [Before (L15670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15670)

```diff
-         }, ((mk, Qk) => `${kk}${Gk}${Qk}`)),
+         }, ((LF, EF) => `${FF}${yF}${EF}`)),
```

#### 742. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15676` → after: `L15676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15676) · [Before (L15676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15676)

```diff
-       return [`${kk}0`, Ek(kk, mk, "")]
+       return [`${FF}0`, WF(FF, LF, "")]
```

#### 743. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15680` → after: `L15680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15680) · [Before (L15680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15680)

```diff
-       return [1, 2, 3, 4].map((mk => `${kk}[rot[${mk}`))
+       return [1, 2, 3, 4].map((LF => `${FF}[rot[${LF}`))
```

#### 744. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15686` → after: `L15686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15686) · [Before (L15686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15686)

```diff
-           translationKey: `item:${kk}`
+           translationKey: `item:${FF}`
```

#### 745. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15689` → after: `L15689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15689) · [Before (L15689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15689)

```diff
-           translationKey: `item:${kk}Description`
+           translationKey: `item:${FF}Description`
```

#### 746. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15718` → after: `L15718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15718) · [Before (L15718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15718)

```diff
-         [`${kk}|meta|rot1|${Gk}`]: {
+         [`${FF}|meta|rot1|${yF}`]: {
```

#### 747. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15726` → after: `L15726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15726) · [Before (L15726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15726)

```diff
-       return (0, Qk.Db)(kk, {
+       return (0, EF.Fb)(FF, {
```

#### 748. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15728` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15728) · [Before (L15728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15728)

```diff
-         rootMetaDesc: `${kk}|meta|rot1`
+         rootMetaDesc: `${FF}|meta|rot1`
```

#### 749. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15735` → after: `L15735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15735) · [Before (L15735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15735)

```diff
-         hk[`${kk}|meta|rot${ck+1}|${mk}`] = {
+         VF[`${FF}|meta|rot${UF+1}|${LF}`] = {
```

#### 750. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15744-L15747` → after: `L15744-L15747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15744-L15747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15744-L15747) · [Before (L15744-L15747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15744-L15747)

```diff
-       for (let xk = 1; xk <= 4; xk++) hk[`${kk}|meta|rot${xk}|${Gk}`] = {
-         ...(0, ck.l)(mk, Qk),
-         texturePerSide: ck.e,
-         surfaceVelocity: (0, ck.x)(xk, ck.h),
+       for (let ZF = 1; ZF <= 4; ZF++) VF[`${FF}|meta|rot${ZF}|${yF}`] = {
+         ...(0, UF.j)(LF, EF),
+         texturePerSide: UF.b,
+         surfaceVelocity: (0, UF.q)(ZF, UF.f),
```

#### 751. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15759` → after: `L15759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15759) · [Before (L15759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15759)

```diff
-             pD: mk
+             rD: LF
```

#### 752. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15765` → after: `L15765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15765) · [Before (L15765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15765)

```diff
-           animTextures: [`${ck.texture}0`, `${ck.texture}1`],
+           animTextures: [`${UF.texture}0`, `${UF.texture}1`],
```

#### 753. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15783` → after: `L15783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15783) · [Before (L15783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15783)

```diff
-           pD: xk.f
+           rD: ZF.i
```

#### 754. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15823` → after: `L15823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15823) · [Before (L15823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15823)

```diff
-         }), xk.r),
+         }), ZF.u),
```

#### 755. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15844` → after: `L15844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15844) · [Before (L15844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15844)

```diff
-         pD: [8, 3, 8]
+         rD: [8, 3, 8]
```

#### 756. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15852-L15853` → after: `L15852-L15853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15852-L15853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15852-L15853) · [Before (L15852-L15853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15852-L15853)

```diff
-         pD: [2, 6, 3]
-       }), xk.r)
+         rD: [2, 6, 3]
+       }), ZF.u)
```

#### 757. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15861` → after: `L15861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15861) · [Before (L15861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15861)

```diff
-         pD: [6, 10, 2]
+         rD: [6, 10, 2]
```

#### 758. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15871` → after: `L15871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15871) · [Before (L15871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15871)

```diff
-           pD: [5, 8, 1]
+           rD: [5, 8, 1]
```

#### 759. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15873` → after: `L15873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15873) · [Before (L15873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15873)

```diff
-         ...(0, hk.b)("Uranium Deposit", "uraniumDeposit", "uranium_deposit", [5, 8, 1], 36e3),
+         ...(0, VF.d)("Uranium Deposit", "uraniumDeposit", "uranium_deposit", [5, 8, 1], 36e3),
```

#### 760. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15875` → after: `L15875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15875) · [Before (L15875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15875)

```diff
-           ...(0, hk.b)("Sky Spring", "skySpring", "stone")["Sky Spring"],
+           ...(0, VF.d)("Sky Spring", "skySpring", "stone")["Sky Spring"],
```

#### 761. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15882` → after: `L15882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15882) · [Before (L15882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15882)

```diff
-         ...(0, hk.l)("Atomic Bench", "atomicBench", "atomic_bench"),
+         ...(0, VF.m)("Atomic Bench", "atomicBench", "atomic_bench"),
```

#### 762. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15884` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15884) · [Before (L15884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15884)

```diff
-         ...Mm((0, xk.I)("Pump", "pump", "pump", xk.f, Jk)),
+         ...rL((0, ZF.F)("Pump", "pump", "pump", ZF.i, uF)),
```

#### 763. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15886` → after: `L15886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15886) · [Before (L15886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15886)

```diff
-         ...(0, xk.I)("Condenser", "condenser", "condenser", xk.f, dk("condenser")),
+         ...(0, ZF.F)("Condenser", "condenser", "condenser", ZF.i, HF("condenser")),
```

#### 764. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15888` → after: `L15888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15888) · [Before (L15888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15888)

```diff
-         ...(0, xk.I)("Centrifuge", "centrifuge", "centrifuge", [6, 9, 2], dk("centrifuge")),
+         ...(0, ZF.F)("Centrifuge", "centrifuge", "centrifuge", [6, 9, 2], HF("centrifuge")),
```

#### 765. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15890` → after: `L15890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15890) · [Before (L15890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15890)

```diff
-         ...(0, xk.I)("Synthesizer", "synthesizer", "synthesizer", [3, 8, 3], dk("synthesizer")),
+         ...(0, ZF.F)("Synthesizer", "synthesizer", "synthesizer", [3, 8, 3], HF("synthesizer")),
```

#### 766. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15892` → after: `L15892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15892) · [Before (L15892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15892)

```diff
-         ...(0, xk.I)("Mob Farm", "mobFarm", "mob_farm", xk.D),
+         ...(0, ZF.F)("Mob Farm", "mobFarm", "mob_farm", ZF.B),
```

#### 767. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15905` → after: `L15905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15905) · [Before (L15905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15905)

```diff
-           pD: [5, 9, 2]
+           rD: [5, 9, 2]
```

#### 768. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15914` → after: `L15914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15914) · [Before (L15914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15914)

```diff
-           pD: [3, 5, 1]
+           rD: [3, 5, 1]
```

#### 769. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15924` → after: `L15924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15924) · [Before (L15924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15924)

```diff
-           pD: xk.f
+           rD: ZF.i
```

#### 770. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15929` → after: `L15929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15929) · [Before (L15929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15929)

```diff
-         }), xk.r),
+         }), ZF.u),
```

#### 771. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15931-L15934` → after: `L15931-L15934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15931-L15934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15931-L15934) · [Before (L15931-L15934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15931-L15934)

```diff
-         ...(0, hk.d)("Dense Silo", "denseSilo", "dense_silo"),
-         ...(0, ck.o)("Express Belt", "expressBelt", ["express_belt_top", "express_belt_slab_side", "conveyor_belt_bottom"], ck.e, 1e3 * Hk.g * Hk.t),
-         ...(0, ck.u)("Express Belt", "expressBelt", "express_belt", ["express_belt_slab_side", "conveyor_belt_bottom"], 1e3 * Hk.g * Hk.t),
-         ...(0, ck.o)("Fast Loader", "fastLoader", ["fast_loader_top", "fast_belt_slab_side", "conveyor_belt_bottom", "fast_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
+         ...(0, VF.h)("Dense Silo", "denseSilo", "dense_silo"),
+         ...(0, UF.k)("Express Belt", "expressBelt", ["express_belt_top", "express_belt_slab_side", "conveyor_belt_bottom"], UF.b, 1e3 * pF.d * pF.r),
+         ...(0, UF.p)("Express Belt", "expressBelt", "express_belt", ["express_belt_slab_side", "conveyor_belt_bottom"], 1e3 * pF.d * pF.r),
+         ...(0, UF.k)("Fast Loader", "fastLoader", ["fast_loader_top", "fast_belt_slab_side", "conveyor_belt_bottom", "fast_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
```

#### 772. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15942` → after: `L15942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15942) · [Before (L15942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15942)

```diff
-           pD: [4, 7, 1]
+           rD: [4, 7, 1]
```

#### 773. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15947` → after: `L15947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15947) · [Before (L15947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15947)

```diff
-           pD: [8, 12, 13]
+           rD: [8, 12, 13]
```

#### 774. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15952` → after: `L15952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15952) · [Before (L15952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15952)

```diff
-           pD: [5, 9, 2]
+           rD: [5, 9, 2]
```

#### 775. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15958-L15959` → after: `L15958-L15959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15958-L15959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15958-L15959) · [Before (L15958-L15959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15958-L15959)

```diff
-           pD: [9, 3, 9]
-         }), xk.r),
+           rD: [9, 3, 9]
+         }), ZF.u),
```

#### 776. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15963` → after: `L15963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15963) · [Before (L15963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15963)

```diff
-         ...(0, xk.I)("Coolant Mixer", "coolantMixer", "coolant_mixer", xk.f, dk("coolant_mixer")),
+         ...(0, ZF.F)("Coolant Mixer", "coolantMixer", "coolant_mixer", ZF.i, HF("coolant_mixer")),
```

#### 777. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15981-L15982` → after: `L15981-L15982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15981-L15982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15981-L15982) · [Before (L15981-L15982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15981-L15982)

```diff
-           pD: [8, 3, 8]
-         }), xk.r),
+           rD: [8, 3, 8]
+         }), ZF.u),
```

#### 778. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15991` → after: `L15991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R15991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L15991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L15991) · [Before (L15991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L15991)

```diff
-         ...(0, Qk.Bb)("Nova Trophy", {
+         ...(0, EF.Eb)("Nova Trophy", {
```

#### 779. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16009` → after: `L16009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16009) · [Before (L16009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16009)

```diff
-           pD: [4, 10, 5]
+           rD: [4, 10, 5]
```

#### 780. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16013` → after: `L16013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16013) · [Before (L16013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16013)

```diff
-           pD: [5, 9, 2]
+           rD: [5, 9, 2]
```

#### 781. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16019` → after: `L16019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16019) · [Before (L16019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16019)

```diff
-           aH: 9,
+           Cp: 9,
```

#### 782. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16024` → after: `L16024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16024) · [Before (L16024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16024)

```diff
-           pD: [6, 10, 2]
+           rD: [6, 10, 2]
```

#### 783. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16031` → after: `L16031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16031) · [Before (L16031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16031)

```diff
-           pD: [2, 6, 6]
+           rD: [2, 6, 6]
```

#### 784. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16038` → after: `L16038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16038) · [Before (L16038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16038)

```diff
-       return Kk(kk, [`${mk}_side`, `${mk}_top`], {
+       return mF(FF, [`${LF}_side`, `${LF}_top`], {
```

#### 785. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16050` → after: `L16050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16050) · [Before (L16050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16050)

```diff
-   9876: (kk, mk, Gk) => {
+   9793: (FF, LF, yF) => {
```

#### 786. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16055-L16060` → after: `L16054-L16060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16054-L16060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16054-L16060) · [Before (L16055-L16060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16055-L16060)

```diff
-       i: () => Mk,
-       l: () => jk,
-       n: () => xk,
-       o: () => dk,
-       q: () => Jk,
-       r: () => Hk
+       g: () => VF,
+       h: () => AF,
+       k: () => rF,
+       m: () => ZF,
+       p: () => HF,
+       t: () => uF,
+       u: () => pF
```

#### 787. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16078` → after: `L16078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16078) · [Before (L16078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16078)

```diff
-       return `${kk}|meta|single`
+       return `${FF}|meta|single`
```

#### 788. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16088` → after: `L16088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16088) · [Before (L16088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16088)

```diff
-       return `${kk}|meta|conn|${Qk.filter(((kk,Gk)=>mk>>Gk&1)).join("_")}`
+       return `${FF}|meta|conn|${EF.filter(((FF,yF)=>LF>>yF&1)).join("_")}`
```

#### 789. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16111` → after: `L16111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16111) · [Before (L16111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16111)

```diff
-   9792: (kk, mk, Gk) => {
+   9728: (FF, LF, yF) => {
```

#### 790. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16114-L16116` → after: `L16114-L16117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16114-L16117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16114-L16117) · [Before (L16114-L16116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16114-L16116)

```diff
-       f: () => gk,
-       g: () => Hk,
-       j: () => xk,
+       c: () => bF,
+       e: () => pF,
+       h: () => ZF,
+       i: () => uF,
```

#### 791. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16118-L16120` → after: `L16119-L16120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16119-L16120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16119-L16120) · [Before (L16118-L16120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16118-L16120)

```diff
-       n: () => lk,
-       p: () => Xk,
-       t: () => Uk
+       o: () => GF,
+       r: () => eF
```

#### 792. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16122` → after: `L16122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16122) · [Before (L16122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16122)

```diff
-     var Qk = Gk(9796);
+     var EF = yF(9730);
```

#### 793. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16164` → after: `L16164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16164) · [Before (L16164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16164)

```diff
-       Uk = (Object.fromEntries(Object.entries(Qk.e).map((kk => {
+       eF = (Object.fromEntries(Object.entries(EF.d).map((FF => {
```

#### 794. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16167` → after: `L16167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16167) · [Before (L16167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16167)

```diff
-       }))), Object.fromEntries(Object.entries(Qk.e).map((kk => {
+       }))), Object.fromEntries(Object.entries(EF.d).map((FF => {
```

#### 795. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16179` → after: `L16179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16179) · [Before (L16179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16179)

```diff
-       return "" === Qk ? 1 === mk ? kk : `${kk}|meta|rot${mk}` : `${kk}|meta|rot${mk}|${Qk}`
+       return "" === EF ? 1 === LF ? FF : `${FF}|meta|rot${LF}` : `${FF}|meta|rot${LF}|${EF}`
```

#### 796. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16184` → after: `L16184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16184) · [Before (L16184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16184)

```diff
-       const Gk = null !== (mk = kk.split("|")[2]) && void 0 !== mk ? mk : "";
+       const yF = null !== (LF = FF.split("|")[2]) && void 0 !== LF ? LF : "";
```

#### 797. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16191` → after: `L16191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16191) · [Before (L16191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16191)

```diff
-   9807: (kk, mk, Gk) => {
+   9736: (FF, LF, yF) => {
```

#### 798. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16195` → after: `L16195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16195) · [Before (L16195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16195)

```diff
-       f: () => Jk,
+       g: () => uF,
```

#### 799. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16199-L16200` → after: `L16200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16200) · [Before (L16199-L16200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16199-L16200)

```diff
-       q: () => ek,
-       s: () => xk
+       o: () => ZF
```

#### 800. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16202` → after: `L16202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16202) · [Before (L16202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16202)

```diff
-     var Qk = Gk(9766);
+     var EF = yF(9695);
```

#### 801. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16245-L16246` → after: `L16245-L16246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16245-L16246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16245-L16246) · [Before (L16245-L16246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16245-L16246)

```diff
-       const Gk = [Zk(mk), mk & Jk ? dk : ""].filter(Boolean);
-       return Gk.length ? `${kk}|meta|${Gk.join("|")}` : kk
+       const yF = [NF(LF), LF & uF ? HF : ""].filter(Boolean);
+       return yF.length ? `${FF}|meta|${yF.join("|")}` : FF
```

#### 802. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16250` → after: `L16250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16250) · [Before (L16250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16250)

```diff
-       return Hk.map((mk => (0, Qk.c)(function(kk, mk) {
+       return pF.map((LF => (0, EF.d)(function(FF, LF) {
```

#### 803. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16280` → after: `L16280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16280) · [Before (L16280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16280)

```diff
-   9824: (kk, mk, Gk) => {
+   9746: (FF, LF, yF) => {
```

#### 804. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16282` → after: `L16282-L16283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16282-L16283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16282-L16283) · [Before (L16282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16282)

```diff
-         d: () => xk,
+         b: () => ZF,
+         f: () => pF,
```

#### 805. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16284-L16288` → after: `L16285-L16288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16285-L16288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16285-L16288) · [Before (L16284-L16288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16284-L16288)

```diff
-         l: () => ck,
-         n: () => dk,
-         p: () => hk,
-         t: () => Jk
-       }), 54 == Gk.j) var Qk = Gk(9796);
+         i: () => HF,
+         k: () => VF,
+         m: () => uF
+       }), 54 == yF.j) var EF = yF(9730);
```

#### 806. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16293` → after: `L16293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16293) · [Before (L16293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16293)

```diff
-       return `${kk}|meta|rot${mk}|${Gk}`
+       return `${FF}|meta|rot${LF}|${yF}`
```

#### 807. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16298` → after: `L16298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16298) · [Before (L16298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16298)

```diff
-       return kk !== hk ? null : null !== (Gk = ck.find((kk => mk.endsWith(`|${kk}`)))) && void 0 !== Gk ? Gk : null
+       return FF !== VF ? null : null !== (yF = UF.find((FF => LF.endsWith(`|${FF}`)))) && void 0 !== yF ? yF : null
```

#### 808. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16306` → after: `L16306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16306) · [Before (L16306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16306)

```diff
-       const [Gk, hk] = Qk.e[kk];
+       const [yF, VF] = EF.d[FF];
```

#### 809. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16310` → after: `L16310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16310) · [Before (L16310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16310)

```diff
-   9816: (kk, mk, Gk) => {
+   9740: (FF, LF, yF) => {
```

#### 810. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16312-L16313` → after: `L16312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16312) · [Before (L16312-L16313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16312-L16313)

```diff
-       c: () => hk,
-       g: () => Zk,
+       d: () => VF,
```

#### 811. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16315-L16317` → after: `L16314-L16317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16314-L16317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16314-L16317) · [Before (L16315-L16317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16315-L16317)

```diff
-       i: () => Hk,
-       j: () => dk,
-       n: () => xk
+       k: () => rF,
+       o: () => pF,
+       s: () => HF,
+       u: () => ZF
```

#### 812. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16319` → after: `L16319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16319) · [Before (L16319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16319)

```diff
-     var Qk = Gk(9786);
+     var EF = yF(9720);
```

#### 813. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16336` → after: `L16336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16336) · [Before (L16336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16336)

```diff
-       const hk = `${kk}|${mk}|${Gk}`;
+       const VF = `${FF}|${LF}|${yF}`;
```

#### 814. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16338` → after: `L16338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16338) · [Before (L16338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16338)

```diff
-         return (0, Qk.k)(function(kk, mk) {
+         return (0, EF.m)(function(FF, LF) {
```

#### 815. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16354` → after: `L16354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16354) · [Before (L16354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16354)

```diff
-       return 1 !== mk || Gk ? `${kk}|meta|rot${mk}|${Gk?"open":"closed"}` : kk
+       return 1 !== LF || yF ? `${FF}|meta|rot${LF}|${yF?"open":"closed"}` : FF
```

#### 816. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16357` → after: `L16357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16357) · [Before (L16357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16357)

```diff
-   9868: (kk, mk, Gk) => {
+   9787: (FF, LF, yF) => {
```

#### 817. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16361-L16366` → after: `L16360-L16366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16360-L16366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16360-L16366) · [Before (L16361-L16366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16361-L16366)

```diff
-       h: () => Jk,
-       k: () => Hk,
-       l: () => ck,
-       n: () => Uk,
-       p: () => Xk,
-       s: () => nk
+       i: () => VF,
+       j: () => uF,
+       m: () => pF,
+       o: () => UF,
+       s: () => eF,
+       u: () => GF,
+       w: () => CF
```

#### 818. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16383` → after: `L16383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16383) · [Before (L16383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16383)

```diff
-         kind: "ZQ",
+         kind: "rE",
```

#### 819. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16391` → after: `L16391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16391) · [Before (L16391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16391)

```diff
-       return `${kk}|Flow${mk}`
+       return `${FF}|Flow${LF}`
```

#### 820. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16401` → after: `L16401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16401) · [Before (L16401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16401)

```diff
-       return `${kk}|Falling`
+       return `${FF}|Falling`
```

#### 821. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16405` → after: `L16405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16405) · [Before (L16405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16405)

```diff
-       jk = ["ZQ"],
+       rF = ["rE"],
```

#### 822. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16414` → after: `L16414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16414) · [Before (L16414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16414)

```diff
-           }, ((kk, mk) => `water_v2_${mk}`)),
+           }, ((FF, LF) => `water_v2_${LF}`)),
```

#### 823. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16431` → after: `L16431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16431) · [Before (L16431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16431)

```diff
-         CM: !0,
+         NA: !0,
```

#### 824. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16435` → after: `L16435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16435) · [Before (L16435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16435)

```diff
-           pD: [14, 8, 2]
+           rD: [14, 8, 2]
```

#### 825. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16467` → after: `L16467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16467) · [Before (L16467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16467)

```diff
-           translationKey: `item:${Qk}`
+           translationKey: `item:${EF}`
```

#### 826. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16489` → after: `L16489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16489) · [Before (L16489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16489)

```diff
-   9880: (kk, mk, Gk) => {
+   9796: (FF, LF, yF) => {
```

#### 827. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16491-L16493` → after: `L16491-L16492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16491-L16492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16491-L16492) · [Before (L16491-L16493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16491-L16493)

```diff
-       D: () => nk,
-       F: () => gk,
-       G: () => qk,
+       C: () => AF,
+       E: () => CF,
```

#### 828. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16495-L16496` → after: `L16494-L16496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16494-L16496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16494-L16496) · [Before (L16495-L16496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16495-L16496)

```diff
-       K: () => Uk,
-       O: () => Rk,
+       J: () => MF,
+       M: () => vF,
+       P: () => eF,
```

#### 829. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16500` → after: `L16502-L16503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16502-L16503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16502-L16503) · [Before (L16500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16500)

```diff
-       h: () => ck,
+       f: () => ZF,
+       i: () => NF,
```

#### 830. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16502` → after: `L16505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16505) · [Before (L16502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16502)

```diff
-       l: () => Zk,
+       m: () => HF,
```

#### 831. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16504-L16506` → after: `L16507-L16508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16507-L16508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16507-L16508) · [Before (L16504-L16506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16504-L16506)

```diff
-       o: () => dk,
-       s: () => Tk,
-       u: () => wk,
+       r: () => DF,
+       t: () => nF,
```

#### 832. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16512-L16513` → after: `L16512-L16513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16512-L16513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16512-L16513) · [Before (L16512-L16513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16512-L16513)

```diff
-     var Qk = Gk(450),
-       hk = Gk(9876);
+     var EF = yF(439),
+       VF = yF(9793);
```

#### 833. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16526` → after: `L16526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16526) · [Before (L16526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16526)

```diff
-       return kk === Hk ? mk & Jk : jk(kk)
+       return FF === pF ? LF & uF : rF(FF)
```

#### 834. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16531` → after: `L16531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16531) · [Before (L16531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16531)

```diff
-       return mk === (48 === (48 & kk)) ? void 0 : mk ? xk : ck
+       return LF === (48 === (48 & FF)) ? void 0 : LF ? ZF : UF
```

#### 835. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16555` → after: `L16555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16555) · [Before (L16555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16555)

```diff
-       if (0 === hk) return Mk(null !== kk && void 0 !== kk ? kk : Xk(Gk) ? 1 === (3 & (nk = Gk)) === (16 === (48 & nk)) ? xk : ck : xk);
+       if (0 === VF) return AF(null !== FF && void 0 !== FF ? FF : GF(yF) ? 1 === (3 & (CF = yF)) === (16 === (48 & CF)) ? ZF : UF : ZF);
```

#### 836. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16562` → after: `L16562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16562) · [Before (L16562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16562)

```diff
-         const mk = 0 === Zk ? xk : ck;
+         const LF = 0 === NF ? ZF : UF;
```

#### 837. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16585` → after: `L16585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16585) · [Before (L16585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16585)

```diff
-       return `${kk} Pane`
+       return `${FF} Pane`
```

#### 838. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16600` → after: `L16600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16600) · [Before (L16600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16600)

```diff
-       const mk = hk.d.filter(((mk, Gk) => kk >> Gk & 1));
+       const LF = VF.e.filter(((LF, yF) => FF >> yF & 1));
```

#### 839. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16608-L16609` → after: `L16608-L16609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16608-L16609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16608-L16609) · [Before (L16608-L16609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16608-L16609)

```diff
-           }(Gk)) throw new Error(`Glass pane joins ${Gk} are no corner`);
-         return `${kk}|meta|arms|${Ck(Gk)}`
+           }(yF)) throw new Error(`Glass pane joins ${yF} are no corner`);
+         return `${FF}|meta|arms|${wF(yF)}`
```

#### 840. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16612-L16613` → after: `L16612-L16613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16612-L16613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16612-L16613) · [Before (L16612-L16613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16612-L16613)

```diff
-       if (0 !== (Gk & ~Qk)) throw new Error(`Glass pane joins ${Gk} leave its plane`);
-       return mk === xk && Gk === Qk ? kk : `${kk}|meta|${mk===xk?"z":"x"}|${Ck(Gk)}`
+       if (0 !== (yF & ~EF)) throw new Error(`Glass pane joins ${yF} leave its plane`);
+       return LF === ZF && yF === EF ? FF : `${FF}|meta|${LF===ZF?"z":"x"}|${wF(yF)}`
```

#### 841. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16619-L16620` → after: `L16619-L16620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16619-L16620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16619-L16620) · [Before (L16619-L16620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16619-L16620)

```diff
-         if (!Zk.includes(Gk)) throw new Error(`Glass pane arms ${Gk} are no corner`);
-         return `${kk}|meta|arms|${Ck(Gk)}`
+         if (!NF.includes(yF)) throw new Error(`Glass pane arms ${yF} are no corner`);
+         return `${FF}|meta|arms|${wF(yF)}`
```

#### 842. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16622` → after: `L16622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16622) · [Before (L16622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16622)

```diff
-       return mk === xk ? kk : `${kk}|meta|x`
+       return LF === ZF ? FF : `${FF}|meta|x`
```

#### 843. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16640` → after: `L16640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16640) · [Before (L16640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16640)

```diff
-       return `${kk.textureInfo}_pane`
+       return `${FF.textureInfo}_pane`
```

#### 844. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16649` → after: `L16649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16649) · [Before (L16649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16649)

```diff
-           translationKey: `item:${(0,Qk.dd)(kk)}`
+           translationKey: `item:${(0,EF.od)(FF)}`
```

#### 845. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16670` → after: `L16670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16670) · [Before (L16670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16670)

```diff
-           kN: Lk[xk]
+           aY: qF[ZF]
```

#### 846. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16677` → after: `L16677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16677) · [Before (L16677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16677)

```diff
-               kN: Lk[Gk]
+               aY: qF[yF]
```

#### 847. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16691` → after: `L16691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16691) · [Before (L16691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16691)

```diff
-           kN: Lk[xk]
+           aY: qF[ZF]
```

#### 848. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16694` → after: `L16694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16694) · [Before (L16694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16694)

```diff
-           kN: Lk[ck]
+           aY: qF[UF]
```

#### 849. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16708` → after: `L16708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16708) · [Before (L16708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16708)

```diff
-             kN: Ik.get(Gk)
+             aY: fF.get(yF)
```

#### 850. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16721` → after: `L16721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16721) · [Before (L16721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16721)

```diff
-           kN: Ik.get(Gk)
+           aY: fF.get(yF)
```

#### 851. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16727` → after: `L16727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16727) · [Before (L16727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16727)

```diff
-   9882: (kk, mk, Gk) => {
+   9802: (FF, LF, yF) => {
```

#### 852. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16729-L16730` → after: `L16729-L16730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16729-L16730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16729-L16730) · [Before (L16729-L16730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16729-L16730)

```diff
-       c: () => Qk,
-       f: () => hk,
+       e: () => EF,
+       g: () => VF,
```

#### 853. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16737` → after: `L16737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16737) · [Before (L16737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16737)

```diff
-       return `${ck}|meta|rot${kk}|Lit`
+       return `${UF}|meta|rot${FF}|Lit`
```

#### 854. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16741` → after: `L16741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16741) · [Before (L16741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16741)

```diff
-   9786: (kk, mk, Gk) => {
+   9720: (FF, LF, yF) => {
```

#### 855. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16746-L16747` → after: `L16747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16747) · [Before (L16746-L16747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16746-L16747)

```diff
-       j: () => lk,
-       k: () => xk
+       m: () => ZF
```

#### 856. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16749-L16751` → after: `L16749-L16751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16749-L16751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16749-L16751) · [Before (L16749-L16751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16749-L16751)

```diff
-     var Qk = Gk(9766),
-       hk = Gk(9799),
-       ck = Gk(9792);
+     var EF = yF(9695),
+       VF = yF(9733),
+       UF = yF(9728);
```

#### 857. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16763` → after: `L16763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16763) · [Before (L16763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16763)

```diff
-       return (0, Qk.c)(kk.map((kk => {
+       return (0, EF.d)(FF.map((FF => {
```

#### 858. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16793` → after: `L16793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16793) · [Before (L16793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16793)

```diff
-       return Object.fromEntries(hk.l.map((mk => [mk, kk(mk)])))
+       return Object.fromEntries(VF.k.map((LF => [LF, FF(LF)])))
```

#### 859. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16848-L16851` → after: `L16848-L16851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16848-L16851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16848-L16851) · [Before (L16848-L16851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16848-L16851)

```diff
-       const Jk = null !== (Gk = null !== (Qk = kk.blockModel) && void 0 !== Qk ? Qk : mk.blockModel) && void 0 !== Gk ? Gk : "";
-       "noticeboard_standing_leg" === Jk ? Hk = uk : Jk.startsWith("noticeboard_standing") ? Hk = vk : Jk.startsWith("noticeboard_wall") ? Hk = Sk : kk.meta.rootName.endsWith(" Directional Arrow") ? Hk = qk : kk.meta.rootName.endsWith(" Ladder") ? Hk = Tk : kk.meta.rootName.endsWi … [truncated]
-       const dk = ck.g.includes(kk.meta.rootName) ? 2 : 0;
-       return null === (hk = Hk) || void 0 === hk ? void 0 : hk[((null !== (xk = kk.meta.rot) && void 0 !== xk ? xk : 1) - 1 + dk) % 4]
+       const uF = null !== (yF = null !== (EF = FF.blockModel) && void 0 !== EF ? EF : LF.blockModel) && void 0 !== yF ? yF : "";
+       "noticeboard_standing_leg" === uF ? pF = PF : uF.startsWith("noticeboard_standing") ? pF = XF : uF.startsWith("noticeboard_wall") ? pF = kF : FF.meta.rootName.endsWith(" Directional Arrow") ? pF = MF : FF.meta.rootName.endsWith(" Ladder") ? pF = tF : FF.meta.rootName.endsWi … [truncated]
+       const HF = UF.e.includes(FF.meta.rootName) ? 2 : 0;
+       return null === (VF = pF) || void 0 === VF ? void 0 : VF[((null !== (ZF = FF.meta.rot) && void 0 !== ZF ? ZF : 1) - 1 + HF) % 4]
```

#### 860. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16854` → after: `L16854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16854) · [Before (L16854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16854)

```diff
-   9799: (kk, mk, Gk) => {
+   9733: (FF, LF, yF) => {
```

#### 861. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16857-L16858` → after: `L16857-L16858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16857-L16858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16857-L16858) · [Before (L16857-L16858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16857-L16858)

```diff
-       d: () => ck,
-       g: () => xk,
+       e: () => UF,
+       i: () => ZF,
```

#### 862. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16860` → after: `L16860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16860) · [Before (L16860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16860)

```diff
-       l: () => hk
+       k: () => VF
```

#### 863. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16868` → after: `L16868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16868) · [Before (L16868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16868)

```diff
-         this.rootName = kk, this.rootId = mk, this.metaStr = Gk, this.rot = Qk, this.open = hk, this.halfblockPlacement = ck, this.sc = xk, this.treeBase = Hk, this.treeCanopy = Jk, this.books = dk, this.freshlyGrown = Zk, this.roots = jk, this.lava = Mk, this.top = nk, this.gras … [truncated]
+         this.rootName = FF, this.rootId = LF, this.metaStr = yF, this.rot = EF, this.open = VF, this.halfblockPlacement = UF, this.sU = ZF, this.treeBase = pF, this.treeCanopy = uF, this.books = HF, this.freshlyGrown = NF, this.roots = rF, this.lava = AF, this.top = CF, this.gras … [truncated]
```

#### 864. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16878` → after: `L16878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16878) · [Before (L16878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16878)

```diff
-       const Hk = null !== xk && void 0 !== xk ? xk : kk;
+       const pF = null !== ZF && void 0 !== ZF ? ZF : FF;
```

#### 865. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16899` → after: `L16899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16899) · [Before (L16899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16899)

```diff
-           Rk = null !== (Jk = hk.find((kk => mk.endsWith(`|${kk}`)))) && void 0 !== Jk ? Jk : null,
+           aF = null !== (uF = VF.find((FF => LF.endsWith(`|${FF}`)))) && void 0 !== uF ? uF : null,
```

#### 866. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16910` → after: `L16910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16910) · [Before (L16910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16910)

```diff
-   9852: (kk, mk, Gk) => {
+   9769: (FF, LF, yF) => {
```

#### 867. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16912` → after: `L16912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16912) · [Before (L16912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16912)

```diff
-       return "string" === typeof kk ? kk : kk.animTextures[0]
+       return "string" === typeof FF ? FF : FF.animTextures[0]
```

#### 868. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16949-L16950` → after: `L16949-L16950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R16949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L16949-L16950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/100.js#L16949-L16950) · [Before (L16949-L16950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/100.js#L16949-L16950)

```diff
-   9766: (kk, mk) => {
-     mk.c = function(kk) {
+   9695: (FF, LF) => {
+     LF.d = function(FF) {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/101.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/101.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8)

#### 1. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/101.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/101.js#L4)

```diff
-   9897: (kk, mk, Gk) => {
+   9823: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/101.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/101.js#L6)

```diff
-       c: () => Qk
+       b: () => EF
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/102.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/102.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4)

#### 1. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L4)

```diff
-   9901: (kk, mk, Gk) => {
+   9830: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L6)

```diff
-         e: () => Jk,
+         c: () => uF,
+         g: () => VF,
```

#### 3. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L8` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L9) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L8)

```diff
-         i: () => xk,
+         k: () => UF,
```

#### 4. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L10-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L11-L12) · [Before (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L10-L12)

```diff
-         o: () => Ck,
-         p: () => gk
-       }), 54 == Gk.j) var Qk = Gk(9903);
+         q: () => bF
+       }), 54 == yF.j) var EF = yF(9838);
```

#### 5. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L148) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L148)

```diff
-           describe: kk => `${Lk(.06*kk)} less damage taken`
+           describe: FF => `${qF(.06*FF)} less damage taken`
```

#### 6. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L153) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L153)

```diff
-           describe: kk => `Mobs you slay drop ${Math.round(4*kk)}+ extra coins`
+           describe: FF => `Mobs you slay drop ${Math.round(4*FF)}+ extra coins`
```

#### 7. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L159) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L159)

```diff
-           describe: kk => `${Lk(.12*kk)} chance to strike for +60% damage`
+           describe: FF => `${qF(.12*FF)} chance to strike for +60% damage`
```

#### 8. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L164) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L164)

```diff
-           describe: kk => `+${Lk(.2*kk)} damage to bosses`
+           describe: FF => `+${qF(.2*FF)} damage to bosses`
```

#### 9. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L171) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L171)

```diff
-           describe: kk => `${Lk(.15*kk)} chance to leave a fire pool under the mob that burns for 3s`
+           describe: FF => `${qF(.15*FF)} chance to leave a fire pool under the mob that burns for 3s`
```

#### 10. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L176)

```diff
-           describe: kk => `Heal ${Lk(.06*kk)} of the damage you deal`
+           describe: FF => `Heal ${qF(.06*FF)} of the damage you deal`
```

#### 11. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L183) · [Before (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L183)

```diff
-           describe: kk => `${Lk(.1*kk)} chance to call a falling star that hits nearby mobs and slows them`
+           describe: FF => `${qF(.1*FF)} chance to call a falling star that hits nearby mobs and slows them`
```

#### 12. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L228) · [Before (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L228)

```diff
-       Xk = 54 == Gk.j ? Qk.b : null,
+       GF = 54 == yF.j ? EF.e : null,
```

#### 13. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L232) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L232)

```diff
-       return `${kk} ${mk}`
+       return `${FF} ${LF}`
```

#### 14. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L242)

```diff
-       return `${Uk}${mk.toLowerCase()}-${Gk.toLowerCase()}-${Qk.toLowerCase()}`
+       return `${eF}${LF.toLowerCase()}-${yF.toLowerCase()}-${EF.toLowerCase()}`
```

#### 15. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L272) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L272)

```diff
-         } = kk, vk = xk, Sk = Ck === Ik && Ik === Tk, uk = Pk((1 + vk[Ck].bladeDamage) * (Sk ? 1 + Mk : 1)), Dk = null !== (Gk = mk.damageMultiplier) && void 0 !== Gk ? Gk : uk, ak = null !== (Qk = mk.cooldownMultiplier) && void 0 !== Qk ? Qk : vk[Tk].handleCooldown, wk = null != … [truncated]
+         } = FF, XF = ZF, kF = wF === fF && fF === tF, PF = RF((1 + XF[wF].bladeDamage) * (kF ? 1 + AF : 1)), nF = null !== (yF = LF.damageMultiplier) && void 0 !== yF ? yF : PF, IF = null !== (EF = LF.cooldownMultiplier) && void 0 !== EF ? EF : XF[tF].handleCooldown, DF = null != … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L278) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L278)

```diff
-             null !== ck && (mk[ck] = (null !== (Qk = mk[ck]) && void 0 !== Qk ? Qk : 0) + dk[Hk], Gk[ck] = (null !== (hk = Gk[ck]) && void 0 !== hk ? hk : 0) + 1)
+             null !== UF && (LF[UF] = (null !== (EF = LF[UF]) && void 0 !== EF ? EF : 0) + HF[pF], yF[UF] = (null !== (VF = yF[UF]) && void 0 !== VF ? VF : 0) + 1)
```

#### 17. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L281) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L281)

```diff
-             const kk = 3 === Gk[ck] ? jk : 2 === Gk[ck] ? Zk : 1;
+             const FF = 3 === yF[UF] ? rF : 2 === yF[UF] ? NF : 1;
```

#### 18. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L285)

```diff
-         }(kk), Kk = null !== (gk = mk.ability) && void 0 !== gk ? gk : null, bk = void 0 !== mk.name, tk = null !== (pk = mk.name) && void 0 !== pk ? pk : Sk ? `Pure ${Ck} Sword` : `${vk[Ik].epithet} ${Ck} Sword`, Bk = null !== (qk = mk.lore) && void 0 !== qk ? qk : `Forged by th … [truncated]
+         }(FF), mF = null !== (bF = LF.ability) && void 0 !== bF ? bF : null, hF = void 0 !== LF.name, zF = null !== (QF = LF.name) && void 0 !== QF ? QF : kF ? `Pure ${wF} Sword` : `${XF[fF].epithet} ${wF} Sword`, BF = null !== (MF = LF.lore) && void 0 !== MF ? MF : `Forged by th … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L294-L298` → after: `L294-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L294-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L294-L298) · [Before (L294-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L294-L298)

```diff
-         1 !== Dk && zk.push(`${ik(Dk-1)} damage`);
-         1 !== ak && zk.push(`${Lk(1/ak-1)} faster strikes`);
-         1 !== wk && zk.push(`${ik(wk-1)} knockback`);
-         Ek > 0 && zk.push(`+${Ek} reach`);
-         Yk > 0 && zk.push(`${Lk(Yk)} less damage taken while held`);
+         1 !== nF && lF.push(`${gF(nF-1)} damage`);
+         1 !== IF && lF.push(`${qF(1/IF-1)} faster strikes`);
+         1 !== DF && lF.push(`${gF(DF-1)} knockback`);
+         WF > 0 && lF.push(`+${WF} reach`);
+         KF > 0 && lF.push(`${qF(KF)} less damage taken while held`);
```

#### 20. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L300-L301) · [Before (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L300-L301)

```diff
-         for (const ck of Object.keys(Ok)) Ak.push(`${nk[ck].name}: ${nk[ck].describe(Ok[ck])}`);
-         null !== Kk && Ak.push(`${ek[Kk].name}: ${ek[Kk].description}`);
+         for (const UF of Object.keys(cF)) OF.push(`${CF[UF].name}: ${CF[UF].describe(cF[UF])}`);
+         null !== mF && OF.push(`${JF[mF].name}: ${JF[mF].description}`);
```

#### 21. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L322) · [Before (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L322)

```diff
-       }(Qk, null !== (mk = Gk[hk]) && void 0 !== mk ? mk : {});
+       }(EF, null !== (LF = yF[VF]) && void 0 !== LF ? LF : {});
```

#### 22. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L335-L339` → after: `L335-L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L335-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/102.js#L335-L339) · [Before (L335-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/102.js#L335-L339)

```diff
-       return `${Math.round(100*kk)}%`
-     }
- 
-     function ik(kk) {
-       return `${kk>=0?"+":""}${Lk(kk)}`
+       return `${Math.round(100*FF)}%`
+     }
+ 
+     function gF(FF) {
+       return `${FF>=0?"+":""}${qF(FF)}`
```
