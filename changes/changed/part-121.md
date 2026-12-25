# Changed — Bundle Modifications Report (Part 121 / 139)

- **Updated at**: `2026-12-26T06:01 JST`
- **Part**: `121 / 139` (**385** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 120](part-120.md) · [Part 122 →](part-122.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderDebug.js` (4rici8.5a649d89 → bh5xp.f7492d1c · continued)

- **File**: `bundles/bloxd.io/chunks/js/renderDebug.js` (239 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9)

#### 191. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1111` → after: `L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1111) · [Before (L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1111)

```diff
-         const mi = (0, Ai.f)(ii, this, Ri);
+         const gt = (0, lt.e)(tt, this, St);
```

#### 192. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1121` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1121) · [Before (L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1121)

```diff
-               ui[String(Ui.type)] = (null !== (ei = ui[String(Ui.type)]) && void 0 !== ei ? ei : 0) + 1
+               rt[String(Bt.type)] = (null !== (kt = rt[String(Bt.type)]) && void 0 !== kt ? kt : 0) + 1
```

#### 193. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1123-L1124` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1123-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1123-L1124) · [Before (L1123-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1123-L1124)

```diff
-             const Ri = ii.messages.map((ii => `${String(ii.type)} ${String(ii.lineNum)}:${String(ii.linePos)} ${String(ii.message)}`)).join("\n");
-             du.compile < Ai.d && (du.compile++, ti(`WebGPU ${Ui?"terrain ":""}shader module compiled: ${JSON.stringify(ui)}${Ri?` first: ${qi(Ri.split("\n")[0],300)}`:""}`)), Ri && Ti(`WebGPU shader module messages:\n${qi(Ri)}`)
+             const St = tt.messages.map((tt => `${String(tt.type)} ${String(tt.lineNum)}:${String(tt.linePos)} ${String(tt.message)}`)).join("\n");
+             Kr.compile < lt.b && (Kr.compile++, wt(`WebGPU ${Bt?"terrain ":""}shader module compiled: ${JSON.stringify(rt)}${St?` first: ${Ot(St.split("\n")[0],300)}`:""}`)), St && ht(`WebGPU shader module messages:\n${Ot(St)}`)
```

#### 194. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1126-L1127` → after: `L1126-L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1126-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1127) · [Before (L1126-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1127)

```diff
-         }(mi, String(null !== (ui = (null !== (Ui = Ri[0]) && void 0 !== Ui ? Ui : {}).code) && void 0 !== ui ? ui : "")), mi
-       })), (0, Ai.i)(ii, "createRenderPipeline", (ii => function() {
+         }(gt, String(null !== (rt = (null !== (Bt = St[0]) && void 0 !== Bt ? Bt : {}).code) && void 0 !== rt ? rt : "")), gt
+       })), (0, lt.f)(tt, "createRenderPipeline", (tt => function() {
```

#### 195. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1129-L1131` → after: `L1129-L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1129-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1129-L1131) · [Before (L1129-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1129-L1131)

```diff
-         const Wi = (0, Ai.f)(ii, this, ei);
-         return ru(Wi, null !== (ui = ei[0]) && void 0 !== ui ? ui : {}), Wi
-       })), (0, Ai.i)(ii, "createRenderPipelineAsync", (ii => function() {
+         const Nt = (0, lt.e)(tt, this, kt);
+         return Pr(Nt, null !== (rt = kt[0]) && void 0 !== rt ? rt : {}), Nt
+       })), (0, lt.f)(tt, "createRenderPipelineAsync", (tt => function() {
```

#### 196. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1133` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1133) · [Before (L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1133)

```diff
-         return (0, Ai.f)(ii, this, Ui).then((ii => {
+         return (0, lt.e)(tt, this, Bt).then((tt => {
```

#### 197. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1135` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1135) · [Before (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1135)

```diff
-           return ru(ii, null !== (ui = Ui[0]) && void 0 !== ui ? ui : {}), ii
+           return Pr(tt, null !== (rt = Bt[0]) && void 0 !== rt ? rt : {}), tt
```

#### 198. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1140` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1140) · [Before (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1140)

```diff
-             if (du.rejected >= Ai.d) return;
+             if (Kr.rejected >= lt.b) return;
```

#### 199. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1145-L1147` → after: `L1145-L1147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1145-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1145-L1147) · [Before (L1145-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1145-L1147)

```diff
-             } = null !== ui && void 0 !== ui ? ui : {}, li = String(null !== (Ui = (null !== (ei = ii.vertex) && void 0 !== ei ? ei : {}).entryPoint) && void 0 !== Ui ? Ui : "");
-             ti(`WebGPU pipeline "${String(null!==(Ri=ii.label)&&void 0!==Ri?Ri:"")}" ${li} rejected (${String(null!==Wi&&void 0!==Wi?Wi:"no reason")}): ${qi(String(null!==mi&&void 0!==mi?mi:ui),600)}`)
-           }(null !== (ui = Ui[0]) && void 0 !== ui ? ui : {}, ii), ii
+             } = null !== rt && void 0 !== rt ? rt : {}, Lt = String(null !== (Bt = (null !== (kt = tt.vertex) && void 0 !== kt ? kt : {}).entryPoint) && void 0 !== Bt ? Bt : "");
+             wt(`WebGPU pipeline "${String(null!==(St=tt.label)&&void 0!==St?St:"")}" ${Lt} rejected (${String(null!==Nt&&void 0!==Nt?Nt:"no reason")}): ${Ot(String(null!==gt&&void 0!==gt?gt:rt),600)}`)
+           }(null !== (rt = Bt[0]) && void 0 !== rt ? rt : {}, tt), tt
```

#### 200. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1149` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1149) · [Before (L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1149)

```diff
-       })), (0, Ai.i)(qu("GPUCanvasContext"), "configure", (ii => function() {
+       })), (0, lt.f)(hr("GPUCanvasContext"), "configure", (tt => function() {
```

#### 201. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1151) · [Before (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1151)

```diff
-         const Wi = null !== (ui = ei[0]) && void 0 !== ui ? ui : {};
+         const Nt = null !== (rt = kt[0]) && void 0 !== rt ? rt : {};
```

#### 202. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1153-L1154` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1153-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1153-L1154) · [Before (L1153-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1153-L1154)

```diff
-         su++ < 3 && ti(`WebGPU canvas ${String(Wi.format)} ${String(null!==(mi=Wi.colorSpace)&&void 0!==mi?mi:"srgb")} alpha ${String(null!==(li=Wi.alphaMode)&&void 0!==li?li:"opaque")}`);
-         return (0, Ai.f)(ii, this, ei)
+         Zr++ < 3 && wt(`WebGPU canvas ${String(Nt.format)} ${String(null!==(gt=Nt.colorSpace)&&void 0!==gt?gt:"srgb")} alpha ${String(null!==(Lt=Nt.alphaMode)&&void 0!==Lt?Lt:"opaque")}`);
+         return (0, lt.e)(tt, this, kt)
```

#### 203. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1165` → after: `L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1165) · [Before (L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1165)

```diff
-         ...Pu.e
+         ...xr.c
```

#### 204. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1178` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1178) · [Before (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1178)

```diff
-         ...Pu.e
+         ...xr.c
```

#### 205. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1180-L1182` → after: `L1180-L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1180-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1180-L1182) · [Before (L1180-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1180-L1182)

```diff
-         faceCull: "0" === (0, Wi.p)("faceCull") ? "0" : "1",
-         adrenoProbe: null !== (ii = (0, Wi.p)("adrenoProbe")) && void 0 !== ii ? ii : ""
-       }), ti("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Mi || "undefined" === typeof window || (Mi = !0, "undefined" !== typeof WebGL2RenderingContext && Wu(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
+         faceCull: "0" === (0, Nt.m)("faceCull") ? "0" : "1",
+         adrenoProbe: null !== (tt = (0, Nt.m)("adrenoProbe")) && void 0 !== tt ? tt : ""
+       }), wt("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), ot || "undefined" === typeof window || (ot = !0, "undefined" !== typeof WebGL2RenderingContext && Sr(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
```

#### 206. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1189-L1191` → after: `L1189-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1189-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1189-L1191) · [Before (L1189-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1189-L1191)

```diff
-       Mu(), yu = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.backend) && void 0 !== ui ? ui : null;
-       const ei = `, renderer param ${null!==(Ui=(0,Wi.p)("renderer"))&&void 0!==Ui?Ui:"none"}, faceCull ${"0"===cu.faceCull?"off (whole parts)":"on"}, adrenoProbe ${cu.adrenoProbe||"none"}`;
-       ti(`${(0,Du.b)(ii)}${null===ii?"":ei}`)
+       lr(), Cr = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== rt ? rt : null;
+       const kt = `, renderer param ${null!==(Bt=(0,Nt.m)("renderer"))&&void 0!==Bt?Bt:"none"}, faceCull ${"0"===Tr.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Tr.adrenoProbe||"none"}`;
+       wt(`${(0,nr.e)(tt)}${null===tt?"":kt}`)
```

#### 207. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1196` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1196) · [Before (L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1196)

```diff
-         ui = wu(Au, Vu, Hu).then((ui => Lu(`${Math.round((performance.now()-ii)/1e3)} s after playable${ui?"":", no terrain drawn yet"}`)));
+         rt = Hr(zr, yr, Fr).then((rt => Gr(`${Math.round((performance.now()-tt)/1e3)} s after playable${rt?"":", no terrain drawn yet"}`)));
```

#### 208. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1202-L1203` → after: `L1202-L1203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1202-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1202-L1203) · [Before (L1202-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1202-L1203)

```diff
-       const Ri = (0, ei.c)(Ui).then((() => !1));
-       return await (0, ei.c)(ui), Promise.race([ii.then((() => !0)), Ri])
+       const St = (0, kt.d)(Bt).then((() => !1));
+       return await (0, kt.d)(rt), Promise.race([tt.then((() => !0)), St])
```

#### 209. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1215-L1216` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1215-L1216) · [Before (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1215-L1216)

```diff
-       (ou = !0, ti(`renderer caps ${null!==(ii=cu.caps)&&void 0!==ii?ii:"(not noted)"}; terrain fetch ${null!==(ui=cu.fetch)&&void 0!==ui?ui:"(not noted)"}`), cu.adrenoProbe) && ti(`adrenoProbe ${cu.adrenoProbe} asked; in force (storage fetch only): ${null!==(Ui=cu.probe)&&void 0 … [truncated]
-       const ei = Yi.N.context;
+       (ur = !0, wt(`renderer caps ${null!==(tt=Tr.caps)&&void 0!==tt?tt:"(not noted)"}; terrain fetch ${null!==(rt=Tr.fetch)&&void 0!==rt?rt:"(not noted)"}`), Tr.adrenoProbe) && wt(`adrenoProbe ${Tr.adrenoProbe} asked; in force (storage fetch only): ${null!==(Bt=Tr.probe)&&void 0 … [truncated]
+       const kt = Kt.K.context;
```

#### 210. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1224` → after: `L1224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1224) · [Before (L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1224)

```diff
-             Ui.push(`GL ${String(ii.getParameter(ii.VERSION))} | ${String(ii.getParameter(ii.SHADING_LANGUAGE_VERSION))} | ${String(ii.getParameter(ii.VENDOR))} / ${String(ii.getParameter(ii.RENDERER))}`), Ui.push(`GL unmasked ${Ri} / ${Wi}`);
+             Bt.push(`GL ${String(tt.getParameter(tt.VERSION))} | ${String(tt.getParameter(tt.SHADING_LANGUAGE_VERSION))} | ${String(tt.getParameter(tt.VENDOR))} / ${String(tt.getParameter(tt.RENDERER))}`), Bt.push(`GL unmasked ${St} / ${Nt}`);
```

#### 211. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1234` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1234) · [Before (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1234)

```diff
-             "MAX_UNIFORM_BLOCK_SIZE" in ii && mi.push(["MAX_UNIFORM_BLOCK_SIZE", ii.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ii.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ii.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ii.MAX_TRANSFORM_FEEDBACK_I … [truncated]
+             "MAX_UNIFORM_BLOCK_SIZE" in tt && gt.push(["MAX_UNIFORM_BLOCK_SIZE", tt.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", tt.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", tt.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", tt.MAX_TRANSFORM_FEEDBACK_I … [truncated]
```

#### 212. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1238` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1238) · [Before (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1238)

```diff
-               return `${Ui} highp float ${ei?`${ei.rangeMin}/${ei.rangeMax}/${ei.precision}`:"?"} int ${Ri?`${Ri.rangeMin}/${Ri.rangeMax}/${Ri.precision}`:"?"}`
+               return `${Bt} highp float ${kt?`${kt.rangeMin}/${kt.rangeMax}/${kt.precision}`:"?"} int ${St?`${St.rangeMin}/${St.rangeMax}/${St.precision}`:"?"}`
```

#### 213. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1240) · [Before (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1240)

```diff
-             Ui.push(`GL precision ${li(ii.VERTEX_SHADER,"VS")}, ${li(ii.FRAGMENT_SHADER,"FS")}`);
+             Bt.push(`GL precision ${Lt(tt.VERTEX_SHADER,"VS")}, ${Lt(tt.FRAGMENT_SHADER,"FS")}`);
```

#### 214. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1242` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1242) · [Before (L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1242)

```diff
-             return Ui.push(`GL context ${JSON.stringify(Gi)} drawingBuffer ${ii.drawingBufferWidth}x${ii.drawingBufferHeight}${"drawingBufferFormat"in ii?` format 0x${Number(ii.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ii?` ${String(ii.drawingBufferColo … [truncated]
+             return Bt.push(`GL context ${JSON.stringify(Yt)} drawingBuffer ${tt.drawingBufferWidth}x${tt.drawingBufferHeight}${"drawingBufferFormat"in tt?` format 0x${Number(tt.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in tt?` ${String(tt.drawingBufferColo … [truncated]
```

#### 215. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1245` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1245) · [Before (L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1245)

```diff
-           if (!Yi.N.context) return;
+           if (!Kt.K.context) return;
```

#### 216. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1248-L1249` → after: `L1248-L1249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1248-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1248-L1249) · [Before (L1248-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1248-L1249)

```diff
-           for (const [Ui, ei] of Yi.S) !ei.gl.isContextLost() && ei.gl.isProgram(Ui) && (ui++, Gu(ei.gl, Ui, ei), null !== ei.terrain && ii++);
-           ti(`programs: ${ui} live of ${Yi.S.length} linked, ${ii} packed terrain; CPU page copies ${Math.round(Yi.N.shadowBytes/1048576)} MiB (${Yi.N.uncopied} over budget)`)
+           for (const [Bt, kt] of Kt.O) !kt.gl.isContextLost() && kt.gl.isProgram(Bt) && (rt++, Lr(kt.gl, Bt, kt), null !== kt.terrain && tt++);
+           wt(`programs: ${rt} live of ${Kt.O.length} linked, ${tt} packed terrain; CPU page copies ${Math.round(Kt.K.shadowBytes/1048576)} MiB (${Kt.K.uncopied} over budget)`)
```

#### 217. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1262` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1262) · [Before (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1262)

```diff
-                 tu = null, ti(`WebGPU draw ranges (${ii}): ${ui.length} terrain draws recorded in a second (first ${Ai.e}; bundles replay without new ones)`);
+                 Qr = null, wt(`WebGPU draw ranges (${tt}): ${rt.length} terrain draws recorded in a second (first ${lt.c}; bundles replay without new ones)`);
```

#### 218. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1268` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1268) · [Before (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1268)

```diff
-             if (await (0, Pu.h)(cu, "slotCheck", ["1"], fu, Nu), "1" === cu.slotCheck) return void ti(`slot check: no answer in ${fu} ms (only the storage fetch has one; a later answer logs on its own)`);
+             if (await (0, xr.h)(Tr, "slotCheck", ["1"], ar, sr), "1" === Tr.slotCheck) return void wt(`slot check: no answer in ${ar} ms (only the storage fetch has one; a later answer logs on its own)`);
```

#### 219. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1271` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1271) · [Before (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1271)

```diff
-         ti(`check (${ii}) done: bloxdDebug.save() downloads it all`)
+         wt(`check (${tt}) done: bloxdDebug.save() downloads it all`)
```

#### 220. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1273` → after: `L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1273) · [Before (L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1273)

```diff
-         ti(`check (${ii}) failed: ${String(ui)}`)
+         wt(`check (${tt}) failed: ${String(rt)}`)
```

#### 221. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1317-L1318` → after: `L1317-L1318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1317-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1317-L1318) · [Before (L1317-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1317-L1318)

```diff
-       const Ri = "webgpu" === yu ? [`terrain ${ii(ui.draws)} draws ${ii(ui.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ii => Ui[ii].draws > 0)).map((ui => `${ui} ${ii(Ui[ui].draws)} draws ${ii(Ui[ui].faces)} faces a frame`));
-       ti(`${xu} frames: ${Ri.join(", ")||"no draws"}; uploaded ${Math.round(ei.buffer/1024)} KiB to buffers, ${Math.round(ei.texture/1024)} KiB to data textures`), xu = 0
+       const St = "webgpu" === Cr ? [`terrain ${tt(rt.draws)} draws ${tt(rt.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((tt => Bt[tt].draws > 0)).map((rt => `${rt} ${tt(Bt[rt].draws)} draws ${tt(Bt[rt].faces)} faces a frame`));
+       wt(`${Ar} frames: ${St.join(", ")||"no draws"}; uploaded ${Math.round(kt.buffer/1024)} KiB to buffers, ${Math.round(kt.texture/1024)} KiB to data textures`), Ar = 0
```

#### 222. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1321` → after: `L1321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1321) · [Before (L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1321)

```diff
-   7845: (ii, ui, Ui) => {
+   7794: (tt, rt, Bt) => {
```

#### 223. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1323-L1324` → after: `L1323-L1325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1323-L1325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1323-L1325) · [Before (L1323-L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1323-L1324)

```diff
-       B: () => Qi,
-       F: () => mi,
+       C: () => Ut,
+       E: () => Wt,
+       G: () => gt,
```

#### 224. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1329` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1332) · [Before (L1329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1329)

```diff
-       S: () => Yi,
+       T: () => ft,
```

#### 225. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1331-L1334` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1334) · [Before (L1331-L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1331-L1334)

```diff
-       X: () => zi,
-       _: () => di,
-       b: () => Gi,
-       e: () => Ii,
+       d: () => Yt,
```

#### 226. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1336-L1337` → after: `L1336-L1338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1336-L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1336-L1338) · [Before (L1336-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1336-L1337)

```diff
-       l: () => ei,
-       m: () => Xi,
+       i: () => dt,
+       j: () => kt,
+       k: () => it,
```

#### 227. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1342` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1342) · [Before (L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1342)

```diff
-       z: () => Di
+       y: () => St
```

#### 228. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1427` → after: `L1427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1427) · [Before (L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1427)

```diff
-       return ii.replace(`\nvec3 ${Ri} = vec3(0);\n`, `\nout vec3 ${Ri};\n`)
+       return tt.replace(`\nvec3 ${St} = vec3(0);\n`, `\nout vec3 ${St};\n`)
```

#### 229. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1442` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1442) · [Before (L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1442)

```diff
-       return null === ii.name ? `#${ii.id}` : `#${ii.id} ${ii.name}`
+       return null === tt.name ? `#${tt.id}` : `#${tt.id} ${tt.name}`
```

#### 230. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1463` → after: `L1463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1463) · [Before (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1463)

```diff
-   7853: (ii, ui, Ui) => {
+   7803: (tt, rt, Bt) => {
```

#### 231. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1465` → after: `L1465-L1466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1465-L1466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1465-L1466) · [Before (L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1465)

```diff
-       d: () => Ri,
+       b: () => St,
+       c: () => Nt,
```

#### 232. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1467-L1468` → after: `L1468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1468) · [Before (L1467-L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1467-L1468)

```diff
-       f: () => mi,
-       i: () => li
+       f: () => Lt
```

#### 233. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1470` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1470) · [Before (L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1470)

```diff
-     var ei = Ui(7858);
+     var kt = Bt(7806);
```

#### 234. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1480` → after: `L1480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1480) · [Before (L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1480)

```diff
-         ii[ui] = Wi, (0, ei.i)(Wi, Ri)
+         tt[rt] = Nt, (0, kt.k)(Nt, St)
```

#### 235. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1484` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1484) · [Before (L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1484)

```diff
-   7863: (ii, ui, Ui) => {
+   7811: (tt, rt, Bt) => {
```

#### 236. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1486` → after: `L1486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1486) · [Before (L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1486)

```diff
-       b: () => Ri
+       e: () => St
```

#### 237. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1488` → after: `L1488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1488) · [Before (L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1488)

```diff
-     var ei = Ui(6235);
+     var kt = Bt(6096);
```

#### 238. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1492) · [Before (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1492)

```diff
-       let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, ei.f)();
+       let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, kt.e)();
```

#### 239. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1494-L1497` → after: `L1494-L1497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1494-L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderDebug.js#L1494-L1497) · [Before (L1494-L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderDebug.js#L1494-L1497)

```diff
-       const Ri = ii.adapter ? `${ii.adapter.vendor}/${ii.adapter.architecture}` : "none",
-         Wi = null !== (ui = ii.featureLevel) && void 0 !== ui ? ui : ii.adapter ? "core" : "none",
-         mi = null === Ui ? "" : `, android_compat_webgpu_v1 ${Ui}`;
-       return `backend ${ii.backend}: reason ${ii.reason}, source ${ii.source}, adapter ${Ri}, featureLevel ${Wi}${mi}`
+       const St = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none",
+         Nt = null !== (rt = tt.featureLevel) && void 0 !== rt ? rt : tt.adapter ? "core" : "none",
+         gt = null === Bt ? "" : `, android_compat_webgpu_v1 ${Bt}`;
+       return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${St}, featureLevel ${Nt}${gt}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderLite.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/renderLite.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070)

#### 1. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L4)

```diff
-   55517: (ii, ui, Ui) => {
+   55388: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L8-L21` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21) · [Before (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21)

```diff
-     var ei = Ui(3390),
-       Ri = Ui(2456),
-       Wi = Ui(6197),
-       mi = Ui(806),
-       li = Ui(8128),
-       Gi = Ui(44311),
-       Ii = Ui(8120),
-       vi = Ui(41759),
-       Si = Ui(41913),
-       Pi = Ui(41867),
-       Di = Ui(44184),
-       Zi = Ui(1653);
-     var Xi = Ui(7254),
-       Qi = Ui(55520);
+     var kt = Bt(3299),
+       St = Bt(2421),
+       Nt = Bt(6064),
+       gt = Bt(824),
+       Lt = Bt(8095),
+       Yt = Bt(44362),
+       Dt = Bt(8087),
+       dt = Bt(41808),
+       xt = Bt(41968),
+       nt = Bt(41907),
+       Ut = Bt(44257),
+       Mt = Bt(1652);
+     var it = Bt(7088),
+       Wt = Bt(55397);
```

#### 3. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L32)

```diff
-         return void 0 === ii || ii === this.noted || ui - this.atMs < Ui ? null : (this.noted = ii, this.lines++, this.atMs = ui, `${this.label}: ${ii}`)
+         return void 0 === tt || tt === this.noted || rt - this.atMs < Bt ? null : (this.noted = tt, this.lines++, this.atMs = rt, `${this.label}: ${tt}`)
```

#### 4. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L42) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L42)

```diff
-         return this.linkLinesLogged = ei + Ui.length, Ri > 0 ? [`gl link lines: ${Ri} not logged`, ...Wi] : Wi
+         return this.linkLinesLogged = kt + Bt.length, St > 0 ? [`gl link lines: ${St} not logged`, ...Nt] : Nt
```

#### 5. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L48-L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L48-L49) · [Before (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L48-L49)

```diff
-             const [Ui, ei] = ii.split(":"), Ri = null !== (ui = zi.get(Ui.slice(-1))) && void 0 !== ui ? ui : "";
-             return `gl link failed: program row ${parseInt(Ui)}${Ri}, read ${ei} ms after issue`
+             const [Bt, kt] = tt.split(":"), St = null !== (rt = ft.get(Bt.slice(-1))) && void 0 !== rt ? rt : "";
+             return `gl link failed: program row ${parseInt(Bt)}${St}, read ${kt} ms after issue`
```

#### 6. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L54) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L54)

```diff
-         return this.heldLogged || void 0 === ii ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ii}`)
+         return this.heldLogged || void 0 === tt ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${tt}`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L58)

```diff
-         return [Ri && `${Ri}; tab ${(0,Qi.h)(ei)}`, this.programUse.line(ui, Ui)].filter((ii => null !== ii))
+         return [St && `${St}; tab ${(0,Wt.e)(kt)}`, this.programUse.line(rt, Bt)].filter((tt => null !== tt))
```

#### 8. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L61-L62` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L61-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L61-L62) · [Before (L61-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L61-L62)

```diff
-     var si = Ui(7863),
-       Oi = Ui(13335);
+     var Xt = Bt(7811),
+       Qt = Bt(13234);
```

#### 9. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L81) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L81)

```diff
-       return "first" === ii ? "the first frame" : "visibility" === ii ? "the first frame since the tab was hidden or shown" : "nested" === ii ? "inside another frame's call" : `${(0,Oi.e)(ii)} ms since the last frame's call${ui>0?` (${ui} animation frames skipped)`:""}`
+       return "first" === tt ? "the first frame" : "visibility" === tt ? "the first frame since the tab was hidden or shown" : "nested" === tt ? "inside another frame's call" : `${(0,Qt.b)(tt)} ms since the last frame's call${rt>0?` (${rt} animation frames skipped)`:""}`
```

#### 10. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L94) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L94)

```diff
-         return this.used++, this.used === this.max ? `${ii}; ${this.unlogged}` : ii
+         return this.used++, this.used === this.max ? `${tt}; ${this.unlogged}` : tt
```

#### 11. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L125-L126) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L125-L126)

```diff
-         mi = null === Ui ? "" : `, view +${Math.round(Ui)}`;
-       return `slow frame +${Math.round(ii.enteredMs)} (${function(ii){switch(ii.caller){case"animationFrame":return ii.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(ii)}, … [truncated]
+         gt = null === Bt ? "" : `, view +${Math.round(Bt)}`;
+       return `slow frame +${Math.round(tt.enteredMs)} (${function(tt){switch(tt.caller){case"animationFrame":return tt.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(tt)}, … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L129) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L129)

```diff
-         return `; render split: sends ${(0,Oi.e)(ii.sendsUs/1e3)}, prep ${(0,Oi.e)(ii.prepUs/1e3)}, gl ${(0,Oi.e)(ii.drawUs/1e3)}, emit ${(0,Oi.e)(ii.emitUs/1e3)}, other ${(0,Oi.e)(ui/1e3)}`
+         return `; render split: sends ${(0,Qt.b)(tt.sendsUs/1e3)}, prep ${(0,Qt.b)(tt.prepUs/1e3)}, gl ${(0,Qt.b)(tt.drawUs/1e3)}, emit ${(0,Qt.b)(tt.emitUs/1e3)}, other ${(0,Qt.b)(rt/1e3)}`
```

#### 13. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L134) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L134)

```diff
-         return `; events split: read ${(0,Oi.e)(Ui)}, walk ${(0,Oi.e)(ui-ii.eventsReadMs)}, after ${(0,Oi.e)(ii.coreEndMs-ui)}`
+         return `; events split: read ${(0,Qt.b)(Bt)}, walk ${(0,Qt.b)(rt-tt.eventsReadMs)}, after ${(0,Qt.b)(tt.coreEndMs-rt)}`
```

#### 14. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L155) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L155)

```diff
-       return `${Math.round(ii/1024)} KB`
+       return `${Math.round(tt/1024)} KB`
```

#### 15. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L159-L160` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L159-L160) · [Before (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L159-L160)

```diff
-       const ui = null === ii.draws ? "draws unread" : `${ii.draws} draws`;
-       if (null === ii.gl) return `${ii.kind} ${ui}, GL counts unread`;
+       const rt = null === tt.draws ? "draws unread" : `${tt.draws} draws`;
+       if (null === tt.gl) return `${tt.kind} ${rt}, GL counts unread`;
```

#### 16. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L162) · [Before (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L162)

```diff
-       return 0 === Ui.glCalls && null !== ii.draws && ii.draws > 0 ? `${ii.kind} ${ui}` : `${ii.kind} ${ui}, ${Ui.glCalls} GL calls, ${Ui.glBufferWrites} buffer writes ${Vi(Ui.glBufferBytes)}, ${Ui.glTextureUploads} texture uploads ${Vi(Ui.glTextureBytes)}, ${Ui.glPrograms} progr … [truncated]
+       return 0 === Bt.glCalls && null !== tt.draws && tt.draws > 0 ? `${tt.kind} ${rt}` : `${tt.kind} ${rt}, ${Bt.glCalls} GL calls, ${Bt.glBufferWrites} buffer writes ${yt(Bt.glBufferBytes)}, ${Bt.glTextureUploads} texture uploads ${yt(Bt.glTextureBytes)}, ${Bt.glPrograms} progr … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L182) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L182)

```diff
-           return `stalled frame +${Math.round(ii.enteredMs)} (${ii.kind}): ${Ri}, call ${(0,Oi.e)(ii.coreEndMs-ii.enteredMs)} ms; the ${Ui.length} frames before, oldest first: ${Wi}; itself: ${Hi(ei)}; ${function(ii){let ui=0,Ui=0;for(const ei of ii)ui+=ei.gpuTimed,Ui+=ei.gpuUs;r … [truncated]
+           return `stalled frame +${Math.round(tt.enteredMs)} (${tt.kind}): ${St}, call ${(0,Qt.b)(tt.coreEndMs-tt.enteredMs)} ms; the ${Bt.length} frames before, oldest first: ${Nt}; itself: ${Ft(kt)}; ${function(tt){let rt=0,Bt=0;for(const kt of tt)rt+=kt.gpuTimed,Bt+=kt.gpuUs;r … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L241) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L241)

```diff
-       return Ui >= 10 ? `${Math.round(Ui)}` : Ui.toFixed(1).replace(/\.0$/, "")
+       return Bt >= 10 ? `${Math.round(Bt)}` : Bt.toFixed(1).replace(/\.0$/, "")
```

#### 19. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L245) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L245)

```diff
-       return `${(ii/ui/1024).toFixed(1)} KiB`
+       return `${(tt/rt/1024).toFixed(1)} KiB`
```

#### 20. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L262-L263` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L262-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L262-L263) · [Before (L262-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L262-L263)

```diff
-         ei = [`${Math.round(Ui)}s: ${ii.drawn} drawn (${(ii.drawn/Ui).toFixed(1)}/s), ${ii.paced} paced, ${ii.frames-ii.drawn-ii.paced} skipped`, `gap max ${Math.round(ii.gapMaxMs)} ms, ${ii.longGaps} over 50 ms`, `render cpu ${ii.drawn?(ii.renderUs/ii.drawn/1e3).toFixed(2):"-"}  … [truncated]
-       null !== ui.gpu && ei.push(`gpu ${ui.gpu.timed?(ui.gpu.us/ui.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${ui.gpu.timed} timed`);
+         kt = [`${Math.round(Bt)}s: ${tt.drawn} drawn (${(tt.drawn/Bt).toFixed(1)}/s), ${tt.paced} paced, ${tt.frames-tt.drawn-tt.paced} skipped`, `gap max ${Math.round(tt.gapMaxMs)} ms, ${tt.longGaps} over 50 ms`, `render cpu ${tt.drawn?(tt.renderUs/tt.drawn/1e3).toFixed(2):"-"}  … [truncated]
+       null !== rt.gpu && kt.push(`gpu ${rt.gpu.timed?(rt.gpu.us/rt.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${rt.gpu.timed} timed`);
```

#### 21. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L265)

```diff
-       ei.push(null === Ri ? "draws none yet" : `draws ${(0,Gi.c)(Ri)} (terrain ${Ri.terrainOpaque}+${Ri.terrainTransparent}, pack ${Ri.terrainPack}, meshes ${Ri.regular+Ri.thin+Ri.line+Ri.text} (${Ri.text} text, ${Ri.thin} thin, ${Ri.line} line), sky ${Ri.earthSky+Ri.skyMeshes},  … [truncated]
+       kt.push(null === St ? "draws none yet" : `draws ${(0,Yt.c)(St)} (terrain ${St.terrainOpaque}+${St.terrainTransparent}, pack ${St.terrainPack}, meshes ${St.regular+St.thin+St.line+St.text} (${St.text} text, ${St.thin} thin, ${St.line} line), sky ${St.earthSky+St.skyMeshes},  … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L276) · [Before (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L276)

```diff
-           mi.push(`${Gi} ${yi(ii,Ui)}${void 0===Ii?"":` of ${Ki(ui,Ui)}`}`)
+           gt.push(`${Yt} ${Vt(tt,Bt)}${void 0===Dt?"":` of ${Tt(rt,Bt)}`}`)
```

#### 23. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L278) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L278)

```diff
-         return `gl calls ${yi(Ri,Ui)} a drawn frame (${mi.join(", ")}, other ${yi(Wi,Ui)})`
+         return `gl calls ${Vt(St,Bt)} a drawn frame (${gt.join(", ")}, other ${Vt(Nt,Bt)})`
```

#### 24. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L281-L282` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L281-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L281-L282) · [Before (L281-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L281-L282)

```diff
-       const mi = null === ui.gpuBytesBefore ? "" : ` (${ui.gpuBytes>=ui.gpuBytesBefore?"+":"-"}${Ni(Math.abs(ui.gpuBytes-ui.gpuBytesBefore))})`;
-       return ei.push(`gpu mem ${Ni(ui.gpuBytes)} MiB${mi}`), ei.push(`pending ${ui.pending}`, "terrain " + (ui.terrainDrawn ? "drawn" : "not drawn yet")), ui.eventsUnlogged > 0 && ei.push(`${ui.eventsUnlogged} events unlogged`), ei.join("; ")
+       const gt = null === rt.gpuBytesBefore ? "" : ` (${rt.gpuBytes>=rt.gpuBytesBefore?"+":"-"}${Ct(Math.abs(rt.gpuBytes-rt.gpuBytesBefore))})`;
+       return kt.push(`gpu mem ${Ct(rt.gpuBytes)} MiB${gt}`), kt.push(`pending ${rt.pending}`, "terrain " + (rt.terrainDrawn ? "drawn" : "not drawn yet")), rt.eventsUnlogged > 0 && kt.push(`${rt.eventsUnlogged} events unlogged`), kt.join("; ")
```

#### 25. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L289) · [Before (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L289)

```diff
-         return this.logged >= 20 || this.seen.has(ii) ? (this.unlogged++, null) : (this.seen.add(ii), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ii}` : ii)
+         return this.logged >= 20 || this.seen.has(tt) ? (this.unlogged++, null) : (this.seen.add(tt), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${tt}` : tt)
```

#### 26. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L298) · [Before (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L298)

```diff
-       (0, Zi.m)("renderlite", ii)
+       (0, Mt.l)("renderlite", tt)
```

#### 27. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L302) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L302)

```diff
-         this.frames = new fi, this.slowFrames = new gi, this.stalls = new Ei, this.decodeLines = 0, this.events = new xi, this.programLines = new di, this.compileSummary = new Yi("webgpu compiles"), this.hidden = new Qi.d, this.session = null, this.sampled = null, this.gpuTimed = … [truncated]
+         this.frames = new st, this.slowFrames = new jt, this.stalls = new pt, this.decodeLines = 0, this.events = new qt, this.programLines = new Zt, this.compileSummary = new Kt("webgpu compiles"), this.hidden = new Wt.b, this.session = null, this.sampled = null, this.gpuTimed = … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L306) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L306)

```diff
-             return Ui < 20 && ii.width * ii.height * 4 < 1048576 ? null : `image decode ${null===ii.url?"bytes":null!==(ui=ii.url.split("?")[0].split("/").pop())&&void 0!==ui?ui:ii.url} ${ii.width}x${ii.height} (${Math.round(ii.bytes/1024)} KB PNG) +${Math.round(ii.startMs)}: cal … [truncated]
+             return Bt < 20 && tt.width * tt.height * 4 < 1048576 ? null : `image decode ${null===tt.url?"bytes":null!==(rt=tt.url.split("?")[0].split("/").pop())&&void 0!==rt?rt:tt.url} ${tt.width}x${tt.height} (${Math.round(tt.bytes/1024)} KB PNG) +${Math.round(tt.startMs)}: cal … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L312) · [Before (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L312)

```diff
-         }, this.xS = () => {
+         }, this.kn = () => {
```

#### 30. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L315) · [Before (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L315)

```diff
-             Ri = (0, Si.k)(),
+             St = (0, xt.l)(),
```

#### 31. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L325-L326` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L325-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L325-L326) · [Before (L325-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L325-L326)

```diff
-           const Ii = Ui.headerWord(li._.GpuTimed),
-             Pi = Ui.headerWord(li._.GpuFrameUs),
+           const Dt = Bt.headerWord(Lt.Z.GpuTimed),
+             nt = Bt.headerWord(Lt.Z.GpuFrameUs),
```

#### 32. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L334) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L334)

```diff
-           const Qi = null !== (ii = null === (ui = (0, vi.mb)((0, ei.y)())) || void 0 === ui ? void 0 : ui.Bx()) && void 0 !== ii ? ii : 0;
+           const Wt = null !== (tt = null === (rt = (0, dt.kb)((0, kt.x)())) || void 0 === rt ? void 0 : rt.Aq()) && void 0 !== tt ? tt : 0;
```

#### 33. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L342-L343` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L342-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L342-L343) · [Before (L342-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L342-L343)

```diff
-             pending: Ui.headerWord(li._.RenderPending),
-             terrainDrawn: 0 !== (Ui.headerWord(li._.LoadSteps) & li.mb.TerrainDrawn),
+             pending: Bt.headerWord(Lt.Z.RenderPending),
+             terrainDrawn: 0 !== (Bt.headerWord(Lt.Z.LoadSteps) & Lt.pb.TerrainDrawn),
```

#### 34. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L347-L348` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L347-L348) · [Before (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L347-L348)

```diff
-           void 0 !== (null === zi || void 0 === zi ? void 0 : zi.meshMaterials) && (ai(`mesh materials ${zi.meshMaterials}`), delete zi.meshMaterials), this.gpuBytes = Qi, this.windowStart = Wi
-         }, this.webGpu = "webgpu" === (null === ii || void 0 === ii ? void 0 : ii.backend), ai(`${(0,si.b)(ii)}; client ${Ri.r.client} (${Ri.r.reason})`), setInterval(this.xS, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Di.s)(this.decoded)
+           void 0 !== (null === ft || void 0 === ft ? void 0 : ft.meshMaterials) && (zt(`mesh materials ${ft.meshMaterials}`), delete ft.meshMaterials), this.gpuBytes = Wt, this.windowStart = Nt
+         }, this.webGpu = "webgpu" === (null === tt || void 0 === tt ? void 0 : tt.backend), zt(`${(0,Xt.e)(tt)}; client ${St.m.client} (${St.m.reason})`), setInterval(this.kn, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Ut.r)(this.decoded)
```

#### 35. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L355-L356` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L355-L356) · [Before (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L355-L356)

```diff
-         const Wi = ii.headerWord(li._.RenderUs);
-         this.frames.frame(Ui.coreStartMs, ui, "drawn" === ui ? Wi : 0);
+         const Nt = tt.headerWord(Lt.Z.RenderUs);
+         this.frames.frame(Bt.coreStartMs, rt, "drawn" === rt ? Nt : 0);
```

#### 36. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L365` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L365) · [Before (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L365)

```diff
-             tickUs: ii.headerWord(li._.TickUs),
+             tickUs: tt.headerWord(Lt.Z.TickUs),
```

#### 37. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L367) · [Before (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L367)

```diff
-             ticks: ii.headerWord(li._.TicksRun),
+             ticks: tt.headerWord(Lt.Z.TicksRun),
```

#### 38. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L369-L375` → after: `L369-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L369-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L369-L375) · [Before (L369-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L369-L375)

```diff
-             netUs: ii.headerWord(li._.NetDrainUs),
-             netKept: ii.headerWord(li._.NetInKept),
-             netStreak: ii.headerWord(li._.NetKeptStreak),
-             sendsUs: ii.headerWord(li._.RenderSendsUs),
-             prepUs: ii.headerWord(li._.RenderPrepUs),
-             drawUs: ii.headerWord(li._.RenderDrawUs),
-             emitUs: ii.headerWord(li._.RenderEmitUs),
+             netUs: tt.headerWord(Lt.Z.NetDrainUs),
+             netKept: tt.headerWord(Lt.Z.NetInKept),
+             netStreak: tt.headerWord(Lt.Z.NetKeptStreak),
+             sendsUs: tt.headerWord(Lt.Z.RenderSendsUs),
+             prepUs: tt.headerWord(Lt.Z.RenderPrepUs),
+             drawUs: tt.headerWord(Lt.Z.RenderDrawUs),
+             emitUs: tt.headerWord(Lt.Z.RenderEmitUs),
```

#### 39. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L380) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L380)

```diff
-         const vi = (0, Si.k)(),
+         const dt = (0, xt.l)(),
```

#### 40. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L386-L387` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L386-L387) · [Before (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L386-L387)

```diff
-             gpuTimed: ii.headerWord(li._.GpuTimed),
-             gpuUs: ii.headerWord(li._.GpuFrameUs)
+             gpuTimed: tt.headerWord(Lt.Z.GpuTimed),
+             gpuUs: tt.headerWord(Lt.Z.GpuFrameUs)
```

#### 41. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L398) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L398)

```diff
-           if (ei >= li.z.RenderDeviceLost && ei <= li.z.RenderSerialLinks) this.event(`render error ${(0,Ii.Fe)(ei)}${null!==(ui=null===(Ui=(0,Pi.g)(ei,Ri))||void 0===Ui?void 0:Ui.words)&&void 0!==ui?ui:""} (detail ${Ri})`)
+           if (kt >= Lt.D.RenderDeviceLost && kt <= Lt.D.RenderSerialLinks) this.event(`render error ${(0,Dt.me)(kt)}${null!==(rt=null===(Bt=(0,nt.h)(kt,St))||void 0===Bt?void 0:Bt.words)&&void 0!==rt?rt:""} (detail ${St})`)
```

#### 42. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L402) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L402)

```diff
-         this.censusAtStart = null, this.event(`render reload: ${ii?"webgpu":"gl"} ${Ui}, losses ${ui}${void 0===ei?"":`: ${ei}`}`)
+         this.censusAtStart = null, this.event(`render reload: ${tt?"webgpu":"gl"} ${Bt}, losses ${rt}${void 0===kt?"":`: ${kt}`}`)
```

#### 43. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L406-L407` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L406-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L406-L407) · [Before (L406-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L406-L407)

```diff
-           Ri = 3 === (null === ei || void 0 === ei ? void 0 : ei.length) ? `vertex arrays ${ei[0]}, keyed draws peak ${ei[1]} (sweep floor ${ei[2]})` : "vertex arrays unnoted";
-         this.censusAtStart = null, this.event(`gl context lost ${ii?"in game":"at home"}: ${Ri}, render distance ${null!==Ui&&void 0!==Ui?Ui:"none"}`)
+           St = 3 === (null === kt || void 0 === kt ? void 0 : kt.length) ? `vertex arrays ${kt[0]}, keyed draws peak ${kt[1]} (sweep floor ${kt[2]})` : "vertex arrays unnoted";
+         this.censusAtStart = null, this.event(`gl context lost ${tt?"in game":"at home"}: ${St}, render distance ${null!==Bt&&void 0!==Bt?Bt:"none"}`)
```

#### 44. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L417) · [Before (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L417)

```diff
-           return `first view playable at ${ui} ms, ${null===Ui?"player never bound":`${Math.round(Ui)} ms since the player was bound`}, ${null!==Ri?`by the ${Ri.backstop} backstop, ${Ri.cause}`:ei?"drawn whole":"no renderer"}`
+           return `first view playable at ${rt} ms, ${null===Bt?"player never bound":`${Math.round(Bt)} ms since the player was bound`}, ${null!==St?`by the ${St.backstop} backstop, ${St.cause}`:kt?"drawn whole":"no renderer"}`
```

#### 45. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L426-L428` → after: `L426-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L426-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L426-L428) · [Before (L426-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L426-L428)

```diff
-         const Ri = null !== ei && 0 !== ei.lastError ? `, last error ${(0,Ii.Fe)(ei.lastError)} (detail ${ei.lastErrorDetail})` : "",
-           Wi = Ui instanceof Error ? `${Ui.name}: ${Ui.message}` : null === Ui || void 0 === Ui ? "" : String(Ui);
-         this.event(`core stopped at ${ui}${Ri}${Wi&&`: ${Wi}`}`)
+         const St = null !== kt && 0 !== kt.lastError ? `, last error ${(0,Dt.me)(kt.lastError)} (detail ${kt.lastErrorDetail})` : "",
+           Nt = Bt instanceof Error ? `${Bt.name}: ${Bt.message}` : null === Bt || void 0 === Bt ? "" : String(Bt);
+         this.event(`core stopped at ${rt}${St}${Nt&&`: ${Nt}`}`)
```

#### 46. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L437-L438` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L437-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L437-L438) · [Before (L437-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L437-L438)

```diff
-           Ui = (0, Si.k)();
-         this.censusAtStart = null === ui || ui.isStopped || !0 !== (null === Ui || void 0 === Ui ? void 0 : Ui.isCoreRunning) ? null : (0, Gi.d)(Ui.api), null === ui || ui.isStopped ? this.sampled = null : (this.sampled = ui, this.gpuTimed = ui.headerWord(li._.GpuTimed), this.gpu … [truncated]
+           Bt = (0, xt.l)();
+         this.censusAtStart = null === rt || rt.isStopped || !0 !== (null === Bt || void 0 === Bt ? void 0 : Bt.isCoreRunning) ? null : (0, Yt.d)(Bt.api), null === rt || rt.isStopped ? this.sampled = null : (this.sampled = rt, this.gpuTimed = rt.headerWord(Lt.Z.GpuTimed), this.gpu … [truncated]
```

#### 47. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L450-L451` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L450-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L450-L451) · [Before (L450-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L450-L451)

```diff
-           const ii = (0, Wi.m)();
-           ai(`prejoin ${ui.prejoin}${null===ii?"":`; ${ii}`}`)
+           const tt = (0, Nt.j)();
+           zt(`prejoin ${rt.prejoin}${null===tt?"":`; ${tt}`}`)
```

#### 48. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L453) · [Before (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L453)

```diff
-         void 0 !== (null === ui || void 0 === ui ? void 0 : ui.underwaterPrewarm) && ui.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = ui.underwaterPrewarm, ai(`underwater ${ui.underwaterPrewarm}`))
+         void 0 !== (null === rt || void 0 === rt ? void 0 : rt.underwaterPrewarm) && rt.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = rt.underwaterPrewarm, zt(`underwater ${rt.underwaterPrewarm}`))
```

#### 49. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L458) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L458)

```diff
-         this.gridLogged || void 0 === ui || (this.gridLogged = !0, ai(`gl1 grid ${ui}`))
+         this.gridLogged || void 0 === rt || (this.gridLogged = !0, zt(`gl1 grid ${rt}`))
```

#### 50. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L465-L467` → after: `L465-L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L465-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L465-L467) · [Before (L465-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L465-L467)

```diff
-           ei = (0, mi.t)(),
-           Ri = void 0 === (null === Ui || void 0 === Ui ? void 0 : Ui.parallelCompile) ? "" : `; parallel compile ${Ui.parallelCompile}`;
-         ai(`renderer gl ${ei?`${ei.vendor} / ${ei.renderer}`:"(not read)"}; terrain fetch ${null!==(ii=null===Ui||void 0===Ui?void 0:Ui.fetch)&&void 0!==ii?ii:"(not noted)"}${Ri}`), ai(`renderer caps ${null!==(ui=null===Ui||void 0===Ui?void 0:Ui.caps)&&void 0!==ui?ui:"(not noted) … [truncated]
+           kt = (0, gt.A)(),
+           St = void 0 === (null === Bt || void 0 === Bt ? void 0 : Bt.parallelCompile) ? "" : `; parallel compile ${Bt.parallelCompile}`;
+         zt(`renderer gl ${kt?`${kt.vendor} / ${kt.renderer}`:"(not read)"}; terrain fetch ${null!==(tt=null===Bt||void 0===Bt?void 0:Bt.fetch)&&void 0!==tt?tt:"(not noted)"}${St}`), zt(`renderer caps ${null!==(rt=null===Bt||void 0===Bt?void 0:Bt.caps)&&void 0!==rt?rt:"(not noted) … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L473) · [Before (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L473)

```diff
-       return (0, Xi.g)(), Mi ??= new Ai(ii), Mi
+       return (0, it.f)(), ot ??= new lt(tt), ot
```

#### 52. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L476) · [Before (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L476)

```diff
-   7863: (ii, ui, Ui) => {
+   7811: (tt, rt, Bt) => {
```

#### 53. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L478) · [Before (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L478)

```diff
-       b: () => Ri
+       e: () => St
```

#### 54. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L480) · [Before (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L480)

```diff
-     var ei = Ui(6235);
+     var kt = Bt(6096);
```

#### 55. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L484) · [Before (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L484)

```diff
-       let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, ei.f)();
+       let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, kt.e)();
```

#### 56. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L486-L489` → after: `L486-L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L486-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L486-L489) · [Before (L486-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L486-L489)

```diff
-       const Ri = ii.adapter ? `${ii.adapter.vendor}/${ii.adapter.architecture}` : "none",
-         Wi = null !== (ui = ii.featureLevel) && void 0 !== ui ? ui : ii.adapter ? "core" : "none",
-         mi = null === Ui ? "" : `, android_compat_webgpu_v1 ${Ui}`;
-       return `backend ${ii.backend}: reason ${ii.reason}, source ${ii.source}, adapter ${Ri}, featureLevel ${Wi}${mi}`
+       const St = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none",
+         Nt = null !== (rt = tt.featureLevel) && void 0 !== rt ? rt : tt.adapter ? "core" : "none",
+         gt = null === Bt ? "" : `, android_compat_webgpu_v1 ${Bt}`;
+       return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${St}, featureLevel ${Nt}${gt}`
```

#### 57. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L492` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L492) · [Before (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L492)

```diff
-   55520: (ii, ui, Ui) => {
+   55397: (tt, rt, Bt) => {
```

#### 58. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L494) · [Before (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L494)

```diff
-       return `hidden ${ii.changes} changes, ${Math.round(ii.hiddenMs)} ms`
+       return `hidden ${tt.changes} changes, ${Math.round(tt.hiddenMs)} ms`
```

#### 59. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L497-L498` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L497-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L497-L498) · [Before (L497-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L497-L498)

```diff
-       d: () => Ri,
-       h: () => ei
+       b: () => St,
+       e: () => kt
```

#### 60. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L505) · [Before (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L505)

```diff
-         this.changes++, document.hidden ? this.hiddenSinceMs = ii : this.hiddenSinceMs >= 0 && (this.hiddenMs += ii - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+         this.changes++, document.hidden ? this.hiddenSinceMs = tt : this.hiddenSinceMs >= 0 && (this.hiddenMs += tt - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 61. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L515) · [Before (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L515)

```diff
-   44311: (ii, ui, Ui) => {
+   44362: (tt, rt, Bt) => {
```

#### 62. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L521-L522` → after: `L521-L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L521-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L521-L522) · [Before (L521-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L521-L522)

```diff
-     var ei = Ui(43919),
-       Ri = Ui(41913);
+     var kt = Bt(43977),
+       St = Bt(41968);
```

#### 63. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L539-L540` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L539-L540) · [Before (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L539-L540)

```diff
-       if (ii.queries.drawCensus() < ei.Db.BYTES) return null;
-       const ui = ii.memoryData(ii.scratch(), ei.Db.BYTES, 4, "the draw census");
+       if (tt.queries.drawCensus() < kt.Ab.BYTES) return null;
+       const rt = tt.memoryData(tt.scratch(), kt.Ab.BYTES, 4, "the draw census");
```

#### 64. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L542-L567` → after: `L542-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L542-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L542-L567) · [Before (L542-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L542-L567)

```diff
-         terrainOpaque: ei.Db.terrainOpaque(ui, 0),
-         terrainTransparent: ei.Db.terrainTransparent(ui, 0),
-         terrainPack: ei.Db.terrainPack(ui, 0),
-         earthSky: ei.Db.earthSky(ui, 0),
-         skyMeshes: ei.Db.skyMeshes(ui, 0),
-         regular: ei.Db.regular(ui, 0),
-         thin: ei.Db.thin(ui, 0),
-         line: ei.Db.line(ui, 0),
-         text: ei.Db.text(ui, 0),
-         particles: ei.Db.particles(ui, 0),
-         terrainParts: ei.Db.terrainParts(ui, 0),
-         terrainCompiling: ei.Db.terrainCompiling(ui, 0),
-         ringCopiesMax: ei.Db.ringCopiesMax(ui, 0),
-         ringBusyWrites: ei.Db.ringBusyWrites(ui, 0),
-         glCalls: ei.Db.glCalls(ui, 0),
-         glDraws: ei.Db.glDraws(ui, 0),
- ... (10 more removed lines; see GitHub link above)
+         terrainOpaque: kt.Ab.terrainOpaque(rt, 0),
+         terrainTransparent: kt.Ab.terrainTransparent(rt, 0),
+         terrainPack: kt.Ab.terrainPack(rt, 0),
+         earthSky: kt.Ab.earthSky(rt, 0),
+         skyMeshes: kt.Ab.skyMeshes(rt, 0),
+         regular: kt.Ab.regular(rt, 0),
+         thin: kt.Ab.thin(rt, 0),
+         line: kt.Ab.line(rt, 0),
+         text: kt.Ab.text(rt, 0),
+         particles: kt.Ab.particles(rt, 0),
+         terrainParts: kt.Ab.terrainParts(rt, 0),
+         terrainCompiling: kt.Ab.terrainCompiling(rt, 0),
+         ringCopiesMax: kt.Ab.ringCopiesMax(rt, 0),
+         ringBusyWrites: kt.Ab.ringBusyWrites(rt, 0),
+         glCalls: kt.Ab.glCalls(rt, 0),
+         glDraws: kt.Ab.glDraws(rt, 0),
+ ... (10 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L587` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L587) · [Before (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L587)

```diff
-       const ii = (0, Ri.k)();
+       const tt = (0, St.l)();
```

#### 66. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L605) · [Before (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L605)

```diff
-           value: `${mi(ui)}`
+           value: `${gt(rt)}`
```

#### 67. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L608) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L608)

```diff
-           value: `${Ui} opaque / ${ei} transparent (${Ri} shader pack)`
+           value: `${Bt} opaque / ${kt} transparent (${St} shader pack)`
```

#### 68. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L611) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L611)

```diff
-           value: `${Ii} / ${vi}`
+           value: `${Dt} / ${dt}`
```

#### 69. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L614) · [Before (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L614)

```diff
-           value: `${Pi} / ${Si}`
+           value: `${nt} / ${xt}`
```

#### 70. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderLite.js#L617) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderLite.js#L617)

```diff
-           value: `${li+Gi} / ${Di}`
+           value: `${Lt+Yt} / ${Ut}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderProbe.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/renderProbe.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff)

#### 1. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderProbe.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderProbe.js#L4)

```diff
-   55542: (ii, ui, Ui) => {
+   55418: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11)

```diff
-     var ei = Ui(467),
-       Ri = Ui(7136),
-       Wi = Ui(1653),
-       mi = Ui(7254);
+     var kt = Bt(469),
+       St = Bt(6958),
+       Nt = Bt(1652),
+       gt = Bt(7088);
```

#### 3. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderProbe.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderProbe.js#L24)

```diff
-       return `${ii}; ${Ui?`os ${Ui.os}, gpu ${null!==(Ri=Ui.gpuFamily)&&void 0!==Ri?Ri:"unknown"} ${null!==(Wi=Ui.gpuModel)&&void 0!==Wi?Wi:"unknown"}`:"device unknown"}, version ${ei.b}; ${ui}`
+       return `${tt}; ${Bt?`os ${Bt.os}, gpu ${null!==(St=Bt.gpuFamily)&&void 0!==St?St:"unknown"} ${null!==(Nt=Bt.gpuModel)&&void 0!==Nt?Nt:"unknown"}`:"device unknown"}, version ${kt.d}; ${rt}`
```

#### 4. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderProbe.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderProbe.js#L29)

```diff
-       const Ui = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.backend) && void 0 !== ui ? ui : "none";
+       const Bt = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== rt ? rt : "none";
```

#### 5. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderProbe.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderProbe.js#L31)

```diff
-         const ii = (0, mi.g)();
+         const tt = (0, gt.f)();
```

#### 6. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderProbe.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderProbe.js#L36)

```diff
-         return void(0, Wi.m)("renderprobe", `decode and particle probes not run: the renderer is ${Ui}, and they read WebGL2's draws`)
+         return void(0, Nt.l)("renderprobe", `decode and particle probes not run: the renderer is ${Bt}, and they read WebGL2's draws`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderProbe.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderProbe.js#L38)

```diff
-       const ei = (0, mi.g)();
+       const kt = (0, gt.f)();
```

#### 8. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/renderProbe.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/renderProbe.js#L44)

```diff
-         void 0 !== ii && (0, Wi.m)("renderprobe", vi(Pi, ii, (0, Ri.e)(!1)))
+         void 0 !== tt && (0, Nt.l)("renderprobe", dt(nt, tt, (0, St.d)(!1)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9)

#### 1. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4)

```diff
-   65307: (ii, ui, Ui) => {
+   65192: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11)

```diff
-     var ei = Ui(451),
-       Ri = Ui(3983),
-       Wi = Ui(54316);
+     var kt = Bt(463),
+       St = Bt(3846),
+       Nt = Bt(54169);
```

#### 3. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14)

```diff
-       if (ii.metaInfo === ei.e || "Iron Guardian" === ii.type || "Gold Guardian" === ii.type) return !0;
+       if (tt.metaInfo === kt.b || "Iron Guardian" === tt.type || "Gold Guardian" === tt.type) return !0;
```

#### 4. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20)

```diff
-         const ei = (0, Ri.f)(ii);
+         const kt = (0, St.c)(tt);
```

#### 5. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L24)

```diff
-     }(0, Wi.e)("skyblock", ((ii, ui) => {
+     }(0, Nt.g)("skyblock", ((tt, rt) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/scrollDebug.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/scrollDebug.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d)

#### 1. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/scrollDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/scrollDebug.js#L4)

```diff
-   7867: (ii, ui, Ui) => {
+   7815: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17)

```diff
-     var ei = Ui(22),
-       Ri = Ui(1653);
+     var kt = Bt(13),
+       St = Bt(1652);
```

#### 3. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/scrollDebug.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/scrollDebug.js#L59)

```diff
-       return `${Ii[ii]} ${ui}`
+       return `${Dt[tt]} ${rt}`
```

#### 4. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/scrollDebug.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/scrollDebug.js#L71)

```diff
-         return [Zi(Ri, `${Wi?`${ii[Ri]} -> ${ui[Ri]}`:String(ui[Ri])}${mi?` (via ${Ui[Ri]}..${ei[Ri]})`:""}`)]
+         return [Mt(St, `${Nt?`${tt[St]} -> ${rt[St]}`:String(rt[St])}${gt?` (via ${Bt[St]}..${kt[St]})`:""}`)]
```

#### 5. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82)

```diff
-       const Ui = (null !== (ui = ii.getAttribute("class")) && void 0 !== ui ? ui : "").trim().replace(/\s+/g, ".").slice(0, 40);
-       return `${ii.tagName.toLowerCase()}${Ui?`.${Ui}`:""}`
+       const Bt = (null !== (rt = tt.getAttribute("class")) && void 0 !== rt ? rt : "").trim().replace(/\s+/g, ".").slice(0, 40);
+       return `${tt.tagName.toLowerCase()}${Bt?`.${Bt}`:""}`
```

#### 6. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/scrollDebug.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/scrollDebug.js#L89)

```diff
-         "auto" !== ii && Ui.push(`${ii} on ${Yi(ei)}`)
+         "auto" !== tt && Bt.push(`${tt} on ${Kt(kt)}`)
```

#### 7. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/scrollDebug.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/scrollDebug.js#L91)

```diff
-       return `${Yi(ii)} touch-action ${ui(ii)}${Ui.length>0?` (${Ui.join(", ")})`:""}`
+       return `${Kt(tt)} touch-action ${rt(tt)}${Bt.length>0?` (${Bt.join(", ")})`:""}`
```

#### 8. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/scrollDebug.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/scrollDebug.js#L110)

```diff
-           if (this.lines === li) return this.capped = !0, void this.deps.log(`further changes unlogged: ${li} lines logged`);
+           if (this.lines === Lt) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Lt} lines logged`);
```

#### 9. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115) · [Before (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115)

```diff
-           const Xi = null === Gi ? "no touch yet" : `touch on ${Gi.text}, ${Math.round(this.burstStartMs-Gi.atMs)} ms before`,
-             di = null === Ri ? "" : `; inner scroll ${Yi(Ri)} scrollTop ${Pi(Ri.scrollTop,1)}`;
-           this.deps.log(`moved over ${Math.round(ii-this.burstStartMs)} ms; ${Xi}${di}: ${Qi(ei,Ui,Ii,Si)}`)
-         }, this.last = ii.read(), this.low = this.last, this.high = this.last, ii.log(`start: ${Xi(this.last)}`)
+           const it = null === Yt ? "no touch yet" : `touch on ${Yt.text}, ${Math.round(this.burstStartMs-Yt.atMs)} ms before`,
+             Zt = null === St ? "" : `; inner scroll ${Kt(St)} scrollTop ${nt(St.scrollTop,1)}`;
+           this.deps.log(`moved over ${Math.round(tt-this.burstStartMs)} ms; ${it}${Zt}: ${Wt(kt,Bt,Dt,xt)}`)
+         }, this.last = tt.read(), this.low = this.last, this.high = this.last, tt.log(`start: ${it(this.last)}`)
```

#### 10. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/scrollDebug.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/scrollDebug.js#L125)

```diff
-         this.low = zi(this.low, ei, Math.min), this.high = zi(this.high, ei, Math.max), this.innerScrolled = null !== ii && void 0 !== ii ? ii : this.innerScrolled
+         this.low = ft(this.low, kt, Math.min), this.high = ft(this.high, kt, Math.max), this.innerScrolled = null !== tt && void 0 !== tt ? tt : this.innerScrolled
```

#### 11. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/scrollDebug.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/scrollDebug.js#L133)

```diff
-         inGame: () => "inGame" === ei.c.get("gameState"),
+         inGame: () => "inGame" === kt.e.get("gameState"),
```

#### 12. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/scrollDebug.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/scrollDebug.js#L136)

```diff
-           (0, Ri.m)("scroll", ii)
+           (0, St.l)("scroll", tt)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (183 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4)

```diff
-   10753: (ii, ui, Ui) => {
+   10735: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L7-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10) · [Before (L7-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L7-L10)

```diff
-       g: () => Si,
-       k: () => li,
-       l: () => mi,
-       n: () => Gi
+       f: () => Lt,
+       h: () => gt,
+       l: () => Yt
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12)

```diff
-     var ei = Ui(1058);
+     var kt = Bt(1037);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29)

```diff
-         const ui = (0, ei.c)(ii.userAgent);
+         const rt = (0, kt.i)(tt.userAgent);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53)

```diff
-           why: `the user agent says ${Wi}, frozen from iOS 26`
+           why: `the user agent says ${Nt}, frozen from iOS 26`
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L72-L74` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74) · [Before (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74)

```diff
-       if ("none" === ui.source) return ui.why ? `? (${ui.why})` : "?";
-       const Ui = "client_hints" === ui.source && "windows" === ii.os ? `${Gi(ui.version)}, ` : "";
-       return `${ui.version} (${Ui}${Wi[ui.source]})`
+       if ("none" === rt.source) return rt.why ? `? (${rt.why})` : "?";
+       const Bt = "client_hints" === rt.source && "windows" === tt.os ? `${Yt(rt.version)}, ` : "";
+       return `${rt.version} (${Bt}${Nt[rt.source]})`
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84)

```diff
-       return (null !== (ui = ii.fullVersionList) && void 0 !== ui ? ui : []).filter((ii => {
+       return (null !== (rt = tt.fullVersionList) && void 0 !== rt ? rt : []).filter((tt => {
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101)

```diff
-         }))) && void 0 !== ui ? ui : Ui[0];
-       return null !== ei && void 0 !== ei ? ei : null
+         }))) && void 0 !== rt ? rt : Bt[0];
+       return null !== kt && void 0 !== kt ? kt : null
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110)

```diff
-         return `${ui} ${Ui}`
+         return `${rt} ${Bt}`
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112)

```diff
-       return `${ii.platform} ${ii.platformVersion||"?"}, ${ui.join(", ")||"?"}, ${ii.architecture||"?"} ${ii.bitness||"?"}-bit, model ${ii.model||"?"}, mobile ${ii.mobile}`
+       return `${tt.platform} ${tt.platformVersion||"?"}, ${rt.join(", ")||"?"}, ${tt.architecture||"?"} ${tt.bitness||"?"}-bit, model ${tt.model||"?"}, mobile ${tt.mobile}`
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115)

```diff
-   42834: (ii, ui, Ui) => {
+   42933: (tt, rt, Bt) => {
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L119-L121` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121) · [Before (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121)

```diff
-     var ei = Ui(6019),
-       Ri = Ui(42838),
-       Wi = Ui(42823);
+     var kt = Bt(5879),
+       St = Bt(42941),
+       Nt = Bt(42920);
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L155-L156` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156)

```diff
-       let Ui = Qi(`?${ui}`).slice(1);
-       return Ui === ui && (Ui = Xi(ui)), Ui === ui ? ii : encodeURIComponent(Ui)
+       let Bt = Wt(`?${rt}`).slice(1);
+       return Bt === rt && (Bt = it(rt)), Bt === rt ? tt : encodeURIComponent(Bt)
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L162-L164` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164) · [Before (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164)

```diff
-         const Wi = (null !== (Ri = Zi(Ui)) && void 0 !== Ri ? Ri : Ui).toLowerCase();
-         if (li.has(Wi)) return `${ui}${Ui}=${Ii}`;
-         if (Gi.has(Wi) && "" !== ei) return `${ui}${Ui}=<masked>`;
+         const Nt = (null !== (St = Mt(Bt)) && void 0 !== St ? St : Bt).toLowerCase();
+         if (Lt.has(Nt)) return `${rt}${Bt}=${Dt}`;
+         if (Yt.has(Nt) && "" !== kt) return `${rt}${Bt}=<masked>`;
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167) · [Before (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167)

```diff
-         return mi === ei ? ii : `${ui}${Ui}=${mi}`
-       })).replace(Si, `$1${Ii}`) : ii
+         return gt === kt ? tt : `${rt}${Bt}=${gt}`
+       })).replace(xt, `$1${Dt}`) : tt
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176)

```diff
-       return Di.test(ii) ? Ii : Qi(ii)
+       return Ut.test(tt) ? Dt : Wt(tt)
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200)

```diff
-               Ui && "object" === typeof Ui && (ui.type === ei.e.Plugin && "string" === typeof ii.plugin && ii.plugin.includes("console") ? Oi(Ui) : si(Ui))
+               Bt && "object" === typeof Bt && (rt.type === kt.d.Plugin && "string" === typeof tt.plugin && tt.plugin.includes("console") ? Qt(Bt) : Xt(Bt))
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213)

```diff
-       return "style" === ei ? ui.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : ri.has(ei) && "A" !== Ui.tagName ? Yi(ii, ui) : Ti.has(ei) || qi.has(ei) || ei.startsWith("data-pad-") && !gi.has(ei) ? ui : ui.replace(/\S/g, "*")
+       return "style" === kt ? rt.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Pt.has(kt) && "A" !== Bt.tagName ? Kt(tt, rt) : ht.has(kt) || Ot.has(kt) || kt.startsWith("data-pad-") && !jt.has(kt) ? rt : rt.replace(/\S/g, "*")
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225) · [Before (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225)

```diff
-       const [Ui = "", ...ei] = ui.pathname.split("/").slice(1), Ri = `/${Ui}${ei.some((ii=>""!==ii))?"/*":""}`;
-       return ii.startsWith("/") ? Ri : `${ui.origin}${Ri}`
+       const [Bt = "", ...kt] = rt.pathname.split("/").slice(1), St = `/${Bt}${kt.some((tt=>""!==tt))?"/*":""}`;
+       return tt.startsWith("/") ? St : `${rt.origin}${St}`
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240)

```diff
-       }(ii.properties.$snapshot_data), Hi(ii.properties), "$screen" === ii.event && String(ii.properties.$screen_name).startsWith("custom: ") && (ii.properties.$screen_name = `custom: ${String(ii.properties.game_analytics_id)}`), Hi(ii.properties.$set), Hi(ii.properties.$set_once … [truncated]
+       }(tt.properties.$snapshot_data), Ft(tt.properties), "$screen" === tt.event && String(tt.properties.$screen_name).startsWith("custom: ") && (tt.properties.$screen_name = `custom: ${String(tt.properties.game_analytics_id)}`), Ft(tt.properties.$set), Ft(tt.properties.$set_once … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242)

```diff
-     const fi = ei.l.map((ii => `.${ii}`)).join(", "),
+     const st = kt.l.map((tt => `.${tt}`)).join(", "),
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265)

```diff
-       return null !== ui && void 0 !== ui && ui.closest(fi) && !ui.closest(Ni) ? ii : ii.replace(/\S/g, "*")
+       return null !== rt && void 0 !== rt && rt.closest(st) && !rt.closest(Ct) ? tt : tt.replace(/\S/g, "*")
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275)

```diff
-             maskTextFn: ii.showsChat ? xi : null,
+             maskTextFn: tt.showsChat ? qt : null,
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283) · [Before (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283)

```diff
-             blockSelector: [...Fi, (ui = ii.ownOrigins, `img[src^="http"]${ui.map((ii=>`:not([src^="${ii}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: ii.showsChat ? Ni : `${Ni}, ${fi}`,
+             blockSelector: [...At, (rt = tt.ownOrigins, `img[src^="http"]${rt.map((tt=>`:not([src^="${tt}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: tt.showsChat ? Ct : `${Ct}, ${st}`,
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285)

```diff
-             maskInputFn: ii.showsInputs ? ci : null
+             maskInputFn: tt.showsInputs ? ut : null
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L360-L369` → after: `L360-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L360-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L371) · [Before (L360-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L369)

```diff
-     var Mi = Ui(6116),
-       bi = Ui(7129),
-       Ji = Ui(7141),
-       wi = Ui(962),
-       Bi = Ui(966),
-       Li = Ui(6099),
-       Ci = Ui(2319),
-       iu = Ui(10753),
-       uu = Ui(10748),
-       Uu = Ui(121),
+     var ot = Bt(5973),
+       et = Bt(6948),
+       Ht = Bt(6963),
+       vt = Bt(967),
+       It = Bt(969),
+       Gt = Bt(5947),
+       Rt = Bt(2256),
+       Et = Bt(10735),
+       tr = Bt(10731),
+       rr = Bt(112),
+       Br = Bt(976),
+       kr = Bt(1049),
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L371-L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L373) · [Before (L371-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L371-L373)

```diff
-       Ru = Ui(1070),
-       Wu = Ui(983),
-       mu = Ui(7160);
+       Nr = Bt(6977);
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L383) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L383)

```diff
-       const ui = (0, eu.e)();
+       const rt = (0, Br.b)();
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385) · [Before (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385)

```diff
-         ["device_pixel_ratio", Math.round(100 * (0, Wu.f)()) / 100],
+         ["device_pixel_ratio", Math.round(100 * (0, Sr.e)()) / 100],
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387) · [Before (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387)

```diff
-         ["display_gamut", null !== (ii = ["rec2020", "p3"].find((ii => matchMedia(`(color-gamut: ${ii})`).matches))) && void 0 !== ii ? ii : "srgb"],
+         ["display_gamut", null !== (tt = ["rec2020", "p3"].find((tt => matchMedia(`(color-gamut: ${tt})`).matches))) && void 0 !== tt ? tt : "srgb"],
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L398-L400` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400) · [Before (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400)

```diff
-         ["gpu_family", (0, Bi.p)()],
-         ["gpu_class", (0, wi.p)(ii)],
-         ["gpu_model", (0, Bi.t)()]
+         ["gpu_family", (0, It.t)()],
+         ["gpu_class", (0, vt.m)(tt)],
+         ["gpu_model", (0, It.x)()]
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405) · [Before (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405)

```diff
-       return void 0 !== ii && Gu.test(ii) ? ii : null
+       return void 0 !== tt && Lr.test(tt) ? tt : null
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412)

```diff
-         Promise.all([(0, uu.b)(), (0, mu.r)()]).then((ii => {
+         Promise.all([(0, tr.d)(), (0, Nr.w)()]).then((tt => {
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418) · [Before (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418)

```diff
-               Wi = null === ii ? null : (0, iu.e)(ii),
+               Nt = null === tt ? null : (0, Et.b)(tt),
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L420) · [Before (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L420)

```diff
-               li = (0, iu.l)({
+               Lt = (0, Et.h)({
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L424-L425` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425) · [Before (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425)

```diff
-                 appIosVersion: Ru.p,
-                 hintsPlatformVersion: null !== Ri && void 0 !== Ri ? Ri : void 0
+                 appIosVersion: kr.o,
+                 hintsPlatformVersion: null !== St && void 0 !== St ? St : void 0
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L429-L430` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L429-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430) · [Before (L429-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430)

```diff
-               ["android_model", (0, mu.d)()],
-               ["cpu_architecture", (0, mu.i)()],
+               ["android_model", (0, Nr.b)()],
+               ["cpu_architecture", (0, Nr.l)()],
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L432-L435` → after: `L432-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L432-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435) · [Before (L432-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435)

```diff
-               ["browser_full_version", null !== Wi && null !== mi ? `${Wi.brand.slice(0,40)} ${mi}` : null],
-               ["real_os_version", null !== (ui = null === Gi || void 0 === Gi ? void 0 : Gi.version) && void 0 !== ui ? ui : null],
-               ["real_os_version_source", null !== (Ui = null === Gi || void 0 === Gi ? void 0 : Gi.source) && void 0 !== Ui ? Ui : null],
-               ["windows_release", "windows" === ei && null !== Ri ? (0, iu.n)(Ri) : null]
+               ["browser_full_version", null !== Nt && null !== gt ? `${Nt.brand.slice(0,40)} ${gt}` : null],
+               ["real_os_version", null !== (rt = null === Yt || void 0 === Yt ? void 0 : Yt.version) && void 0 !== rt ? rt : null],
+               ["real_os_version_source", null !== (Bt = null === Yt || void 0 === Yt ? void 0 : Yt.source) && void 0 !== Bt ? Bt : null],
+               ["windows_release", "windows" === kt && null !== St ? (0, Et.l)(St) : null]
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441)

```diff
-             const Ui = null !== (ii = null === (ui = Ci.appBridge.appHello) || void 0 === ui ? void 0 : ui.build) && void 0 !== ii ? ii : "";
+             const Bt = null !== (tt = null === (rt = Rt.appBridge.appHello) || void 0 === rt ? void 0 : rt.build) && void 0 !== tt ? tt : "";
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L443-L444` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444) · [Before (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444)

```diff
-               ["app_version", (0, bi.d)()],
-               ["app_build", lu.test(Ui) ? Ui : null]
+               ["app_version", (0, et.e)()],
+               ["app_build", gr.test(Bt) ? Bt : null]
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447)

```diff
-         })), (0, Li.j)((ii => {
+         })), (0, Gt.o)((tt => {
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452)

```diff
-         const ui = (0, Mi.g)(ii, "qm");
+         const rt = (0, ot.l)(tt, "mg");
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457)

```diff
-           ["refresh_hz_band", (0, Ji.j)(Ui)]
+           ["refresh_hz_band", (0, Ht.g)(Bt)]
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L464-L465` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465) · [Before (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465)

```diff
-     var Zu = Ui(467),
-       Xu = Ui(829);
+     var Ur = Bt(469),
+       Mr = Bt(855);
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491)

```diff
-         panel_entry_reason: null !== (ui = Ui.recording_reason) && void 0 !== ui ? ui : "unknown",
+         panel_entry_reason: null !== (rt = Bt.recording_reason) && void 0 !== rt ? rt : "unknown",
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509)

```diff
-       for (const [ei, Ri] of Object.entries(ui)) Ui[`${ii}${ei}`] = Ri;
+       for (const [kt, St] of Object.entries(rt)) Bt[`${tt}${kt}`] = St;
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L512-L513` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513) · [Before (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513)

```diff
-     var su = Ui(1198),
-       Ou = Ui(7564);
+     var Zr = Bt(1187),
+       Xr = Bt(7463);
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525)

```diff
-           suppressed: null !== (ei = null === (Ri = Ui) || void 0 === Ri ? void 0 : Ri.suppressed) && void 0 !== ei ? ei : 0
+           suppressed: null !== (kt = null === (St = Bt) || void 0 === St ? void 0 : St.suppressed) && void 0 !== kt ? kt : 0
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545)

```diff
-       return ei.pathname = `${ei.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(ui)}`, ei.searchParams.set("timestamp", String(Math.round(Ui - 5e3))), ei.toString()
+       return kt.pathname = `${kt.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(rt)}`, kt.searchParams.set("timestamp", String(Math.round(Bt - 5e3))), kt.toString()
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560) · [Before (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560)

```diff
-           error_fingerprint: null !== (Ri = ui.fingerprint) && void 0 !== Ri ? Ri : null,
+           error_fingerprint: null !== (St = rt.fingerprint) && void 0 !== St ? St : null,
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606)

```diff
-           this.unboundKeyPresses.set(Ui, (null !== (ui = this.unboundKeyPresses.get(Ui)) && void 0 !== ui ? ui : 0) + ei)
+           this.unboundKeyPresses.set(Bt, (null !== (rt = this.unboundKeyPresses.get(Bt)) && void 0 !== rt ? rt : 0) + kt)
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618) · [Before (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618)

```diff
-             first_game: null !== (ii = this.gamesJoined[0]) && void 0 !== ii ? ii : "",
+             first_game: null !== (tt = this.gamesJoined[0]) && void 0 !== tt ? tt : "",
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L653-L673` → after: `L653-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L653-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673) · [Before (L653-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673)

```diff
-         const Ui = null !== (ui = this.firstGame.leftAtMs) && void 0 !== ui ? ui : ii;
-         return null !== Ui && Ui - this.firstGame.joinedAtMs < ei.v
-       }
-     }
-     var ru = Ui(764),
-       ku = Ui(489),
-       ju = Ui(171),
-       nu = Ui(1294),
-       Vu = Ui(162),
-       Hu = Ui(22),
-       Eu = Ui(2616),
-       fu = Ui(1774),
-       Nu = Ui(31),
-       yu = Ui(1771),
-       Ku = Ui(1609),
-       cu = Ui(2005),
- ... (5 more removed lines; see GitHub link above)
+         const Bt = null !== (rt = this.firstGame.leftAtMs) && void 0 !== rt ? rt : tt;
+         return null !== Bt && Bt - this.firstGame.joinedAtMs < kt.w
+       }
+     }
+     var Pr = Bt(778),
+       cr = Bt(482),
+       br = Bt(155),
+       mr = Bt(1289),
+       yr = Bt(153),
+       Fr = Bt(13),
+       pr = Bt(2571),
+       ar = Bt(1761),
+       sr = Bt(19),
+       Cr = Bt(1759),
+       Vr = Bt(1590),
+       Tr = Bt(1966),
+ ... (5 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687)

```diff
-             this.captureError("error", ii.message, ii.filename ? `${ii.filename}:${ii.lineno}:${ii.colno}` : null, ui instanceof Error ? ui.name : null, (0, au.c)(ii))
+             this.captureError("error", tt.message, tt.filename ? `${tt.filename}:${tt.lineno}:${tt.colno}` : null, rt instanceof Error ? rt.name : null, (0, qr.e)(tt))
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L690-L691` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690-L691) · [Before (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690-L691)

```diff
-             this.captureError("unhandled_rejection", ui instanceof Error ? ui.message : String(ui), null, ui instanceof Error ? ui.name : null, (0, au.c)(ii))
-           })), Nu.h.subscribe("unrecoverableError", (ii => {
+             this.captureError("unhandled_rejection", rt instanceof Error ? rt.message : String(rt), null, rt instanceof Error ? rt.name : null, (0, qr.e)(tt))
+           })), sr.g.subscribe("unrecoverableError", (tt => {
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702) · [Before (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702)

```diff
-                   mi = !(null !== ei && ui.startTime - ei.endMs < 50) || ui.duration >= 3 * (null !== (Ui = null === (Ri = ei) || void 0 === Ri ? void 0 : Ri.durationMs) && void 0 !== Ui ? Ui : 0);
+                   gt = !(null !== kt && rt.startTime - kt.endMs < 50) || rt.duration >= 3 * (null !== (Bt = null === (St = kt) || void 0 === St ? void 0 : St.durationMs) && void 0 !== Bt ? Bt : 0);
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708)

```diff
-                   mainThreadMs: (0, Au.n)(ui)
+                   mainThreadMs: (0, zr.m)(rt)
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721) · [Before (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721)

```diff
-         const ui = (0, Ku.jb)().gameRender();
+         const rt = (0, Vr.rb)().gameRender();
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729)

```diff
-         const Ui = null !== (ii = ui.contextEvents) && void 0 !== ii ? ii : ui.canvas;
+         const Bt = null !== (tt = rt.contextEvents) && void 0 !== tt ? tt : rt.canvas;
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739) · [Before (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739)

```diff
-         const li = this.errorThrottle.allow(`${ii}:${mi}`, Date.now());
+         const Lt = this.errorThrottle.allow(`${tt}:${gt}`, Date.now());
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756) · [Before (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756)

```diff
-         (0, Fu.q)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(ui));
+         (0, Jr.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(rt));
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759) · [Before (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759)

```diff
-           rm: Math.round(ui),
+           pg: Math.round(rt),
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L766-L768` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768) · [Before (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768)

```diff
-     var bu = Ui(9887),
-       Ju = Ui(476),
-       wu = Ui(1347);
+     var or = Bt(9890),
+       er = Bt(471),
+       Hr = Bt(1326);
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841) · [Before (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841)

```diff
-         ui - (null !== Ui && void 0 !== Ui ? Ui : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && ei && Ri && Wi && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         rt - (null !== Bt && void 0 !== Bt ? Bt : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && kt && St && Nt && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856) · [Before (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856)

```diff
-     const iU = bu.j.indexOf("first_input"),
-       uU = bu.j.indexOf("first_move"),
+     const Er = or.h.indexOf("first_input"),
+       tB = or.h.indexOf("first_move"),
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L864) · [Before (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L864)

```diff
-         this.replay = ii, this.quitContext = ui, this.deps = Ui, this.ladder = new Bu(bu.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new tu({
+         this.replay = tt, this.quitContext = rt, this.deps = Bt, this.ladder = new vr(or.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Qr({
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L876) · [Before (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L876)

```diff
-         this.reachStep("page_loaded"), Nu.h.subscribe("sessionReplayStayOpened", (ii => {
+         this.reachStep("page_loaded"), sr.g.subscribe("sessionReplayStayOpened", (tt => {
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878) · [Before (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878)

```diff
-         })), Nu.h.subscribe("pointerLockUpdate", (ii => {
+         })), sr.g.subscribe("pointerLockUpdate", (tt => {
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L880) · [Before (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L880)

```diff
-         })), Nu.h.subscribe("localBlockMined", (() => {
+         })), sr.g.subscribe("localBlockMined", (() => {
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L882) · [Before (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L882)

```diff
-         })), Nu.h.subscribe("blockChangeRefused", (() => {
+         })), sr.g.subscribe("blockChangeRefused", (() => {
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884) · [Before (L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884)

```diff
-         })), Nu.h.subscribe("controlsTutorialShown", (ii => {
+         })), sr.g.subscribe("controlsTutorialShown", (tt => {
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L886` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L886) · [Before (L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L886)

```diff
-         })), Nu.h.subscribe("showShopTouchTutorial", (() => {
+         })), sr.g.subscribe("showShopTouchTutorial", (() => {
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L888) · [Before (L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L888)

```diff
-         })), Nu.h.subscribe("appManagerUpdated|menuStack", (ii => {
+         })), sr.g.subscribe("appManagerUpdated|menuStack", (tt => {
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908) · [Before (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908)

```diff
-           ladder: new Bu(bu.j, "first_move"),
+           ladder: new vr(or.h, "first_move"),
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931) · [Before (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931)

```diff
-           lastInputAtMs: Math.max(null !== (ii = this.quitContext.getLastInputAtMs()) && void 0 !== ii ? ii : 0, null !== (ui = null === (Ui = this.currentStay) || void 0 === Ui ? void 0 : Ui.playableAtMs) && void 0 !== ui ? ui : 0),
+           lastInputAtMs: Math.max(null !== (tt = this.quitContext.getLastInputAtMs()) && void 0 !== tt ? tt : 0, null !== (rt = null === (Bt = this.currentStay) || void 0 === Bt ? void 0 : Bt.playableAtMs) && void 0 !== rt ? rt : 0),
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954) · [Before (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954)

```diff
-         const Ui = (0, wu.M)(ii);
+         const Bt = (0, Hr.P)(tt);
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L957-L958` → after: `L957-L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L957-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958) · [Before (L957-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958)

```diff
-         const ei = "pause" === Ui.kind || Ui.page === Ju.r.SETTINGS;
-         this.menuOpened("pause" === Ui.kind ? "pause" : Ui.page, ei ? "first_settings_open" : null), ei && !(0, wu.h)(ui) && null !== this.currentStay && this.noteFrustration("menu_toggling")
+         const kt = "pause" === Bt.kind || Bt.page === er.j.SETTINGS;
+         this.menuOpened("pause" === Bt.kind ? "pause" : Bt.page, kt ? "first_settings_open" : null), kt && !(0, Hr.f)(rt) && null !== this.currentStay && this.noteFrustration("menu_toggling")
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964) · [Before (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964)

```diff
-         const ui = `controls_tutorial_${ii}`;
+         const rt = `controls_tutorial_${tt}`;
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L973) · [Before (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L973)

```diff
-         null !== ii && ii.unboundKeyPresses < bu.m && (ii.unboundKeyPresses++, this.deps.publishStayProgress({
+         null !== tt && tt.unboundKeyPresses < or.j && (tt.unboundKeyPresses++, this.deps.publishStayProgress({
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993) · [Before (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993)

```diff
-           furthest_step: null !== (ii = this.ladder.furthest) && void 0 !== ii ? ii : "",
+           furthest_step: null !== (tt = this.ladder.furthest) && void 0 !== tt ? tt : "",
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L999` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L999) · [Before (L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L999)

```diff
-           step: bu.e.indexOf(ii)
+           step: or.b.indexOf(tt)
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006) · [Before (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006)

```diff
-           furthestStep: null !== (Ui = ui.ladder.furthest) && void 0 !== Ui ? Ui : void 0,
+           furthestStep: null !== (Bt = rt.ladder.furthest) && void 0 !== Bt ? Bt : void 0,
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032) · [Before (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032)

```diff
-           ei = null !== (ii = null === (ui = this.currentStay) || void 0 === ui ? void 0 : ui.playableAtMs) && void 0 !== ii ? ii : null;
+           kt = null !== (tt = null === (rt = this.currentStay) || void 0 === rt ? void 0 : rt.playableAtMs) && void 0 !== tt ? tt : null;
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1040) · [Before (L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1040)

```diff
-           signal: bu.g.indexOf(ii)
+           signal: or.d.indexOf(tt)
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (ii = null === (ui = this.currentStay) || void 0 === ui ? void 0 : ui.ladder.furthestStepIndex) && void 0 !== ii ? ii : 1 / 0) < uU) {
+         if (0 === this.moveSubscriptions.length && (null !== (tt = null === (rt = this.currentStay) || void 0 === rt ? void 0 : rt.ladder.furthestStepIndex) && void 0 !== tt ? tt : 1 / 0) < tB) {
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1056) · [Before (L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1056)

```diff
-           this.moveSubscriptions = [Nu.h.subscribe("usedKeyboard", ii), Nu.h.subscribe("stickMoved", ii)]
+           this.moveSubscriptions = [sr.g.subscribe("usedKeyboard", tt), sr.g.subscribe("stickMoved", tt)]
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1060` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1060) · [Before (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1060)

```diff
-         for (const ii of this.moveSubscriptions) Nu.h.unsubscribe(ii);
+         for (const tt of this.moveSubscriptions) sr.g.unsubscribe(tt);
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069) · [Before (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069)

```diff
-       return null !== (ui = WU.find((ui => ii.includes(ui)))) && void 0 !== ui ? ui : "none"
+       return null !== (rt = SB.find((rt => tt.includes(rt)))) && void 0 !== rt ? rt : "none"
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123) · [Before (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123)

```diff
-             return lU(ui.lastHitchAtMs, ii.nowMs, 15e3) && Ri.push("quit_after_hitch"), lU(ui.lastDeathAtMs, ii.nowMs, 15e3) && Ri.push("quit_after_death"), ii.loading ? Ri.push("quit_during_load") : "page" !== ii.quitFrom || ii.inGame && !ii.menuOpen || Ri.push("quit_in_menu"),  … [truncated]
+             return gB(rt.lastHitchAtMs, tt.nowMs, 15e3) && St.push("quit_after_hitch"), gB(rt.lastDeathAtMs, tt.nowMs, 15e3) && St.push("quit_after_death"), tt.loading ? St.push("quit_during_load") : "page" !== tt.quitFrom || tt.inGame && !tt.menuOpen || St.push("quit_in_menu"),  … [truncated]
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127) · [Before (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127)

```diff
-             return lU(ui.lastDeathAtMs, ii, 1e4) || lU(null !== (Ui = ui.lastErrorAtMs) && void 0 !== Ui ? Ui : null, ii, 1e4)
+             return gB(rt.lastDeathAtMs, tt, 1e4) || gB(null !== (Bt = rt.lastErrorAtMs) && void 0 !== Bt ? Bt : null, tt, 1e4)
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1138-L1139` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139) · [Before (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139)

```diff
-         ui.includes("quit_during_load") && (ei.last_load_step = null !== (Ri = this.lastLoadStep) && void 0 !== Ri ? Ri : "none");
-         null !== ii.gameName && (ei.game_name_with_variation = ii.gameName, ei.game_name = (0, ju.Lb)(ii.gameName));
+         rt.includes("quit_during_load") && (kt.last_load_step = null !== (St = this.lastLoadStep) && void 0 !== St ? St : "none");
+         null !== tt.gameName && (kt.game_name_with_variation = tt.gameName, kt.game_name = (0, br.Ab)(tt.gameName));
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248) · [Before (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248)

```diff
-     var vU = Ui(9900);
+     var DB = Bt(9898);
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1263-L1264` → after: `L1263-L1264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1263-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264) · [Before (L1263-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264)

```diff
-             in_game: "inGame" === Hu.c.get("gameState"),
-             menu_open: (0, Fu.q)(),
+             in_game: "inGame" === Fr.e.get("gameState"),
+             menu_open: (0, Jr.s)(),
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1267) · [Before (L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1267)

```diff
-         })), Nu.h.subscribe("leaveGame", (() => {
+         })), sr.g.subscribe("leaveGame", (() => {
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1277-L1278` → after: `L1277-L1278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278) · [Before (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278)

```diff
-         const Ri = null !== (ui = (0, vU.i)(ii)) && void 0 !== ui ? ui : ii;
-         this.counts.set(Ri, (null !== (Ui = this.counts.get(Ri)) && void 0 !== Ui ? Ui : 0) + 1), this.timer ??= setTimeout((() => {
+         const St = null !== (rt = (0, DB.j)(tt)) && void 0 !== rt ? rt : tt;
+         this.counts.set(St, (null !== (Bt = this.counts.get(St)) && void 0 !== Bt ? Bt : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296) · [Before (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296)

```diff
-           game_name: null === this.game ? null : (0, ju.Lb)(this.game),
+           game_name: null === this.game ? null : (0, br.Ab)(this.game),
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302) · [Before (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302)

```diff
-     var PU = Ui(433);
+     var xB = Bt(459);
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306) · [Before (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306)

```diff
-       return null !== (ui = null === (Ui = PU.i[ii]) || void 0 === Ui ? void 0 : Ui.toLowerCase()) && void 0 !== ui ? ui : String(ii)
+       return null !== (rt = null === (Bt = xB.n[tt]) || void 0 === Bt ? void 0 : Bt.toLowerCase()) && void 0 !== rt ? rt : String(tt)
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1351` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351) · [Before (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351)

```diff
-     var XU = Ui(785);
+     var MB = Bt(811);
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391) · [Before (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391)

```diff
-         const ii = (0, XU.d)();
+         const tt = (0, MB.b)();
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472) · [Before (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472)

```diff
-             load_ms: Math.round(null !== (ii = null === (ui = dU()) || void 0 === ui ? void 0 : ui.loadEventStart) && void 0 !== ii ? ii : performance.now())
+             load_ms: Math.round(null !== (tt = null === (rt = KB()) || void 0 === rt ? void 0 : rt.loadEventStart) && void 0 !== tt ? tt : performance.now())
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1482` → after: `L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1482) · [Before (L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1482)

```diff
-         this.replay = ii, this.quitContext = ui, this.settings = Hu.c.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
+         this.replay = tt, this.quitContext = rt, this.settings = Fr.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1485` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485) · [Before (L1485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485)

```diff
-         Nu.h.subscribe("purchaseStarted", (ii => {
+         sr.g.subscribe("purchaseStarted", (tt => {
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1492) · [Before (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1492)

```diff
-         })), Nu.h.subscribe("purchaseEnded", (ii => {
+         })), sr.g.subscribe("purchaseEnded", (tt => {
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1499) · [Before (L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1499)

```diff
-         })), Nu.h.subscribe("adRequested", (ii => {
+         })), sr.g.subscribe("adRequested", (tt => {
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1509` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1509) · [Before (L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1509)

```diff
-         })), Nu.h.subscribe("appManagerUpdated|soundOnFromAd", (ii => {
+         })), sr.g.subscribe("appManagerUpdated|soundOnFromAd", (tt => {
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1511-L1512` → after: `L1511-L1512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1511-L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512) · [Before (L1511-L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512)

```diff
-         })), Nu.h.subscribe("appManagerUpdated|clientEscMenuOptions", (ii => {
-           Hu.c.isApplyingDefaults ? this.settings = ii : this.onSettingsChanged(ii)
+         })), sr.g.subscribe("appManagerUpdated|clientEscMenuOptions", (tt => {
+           Fr.e.isApplyingDefaults ? this.settings = tt : this.onSettingsChanged(tt)
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1520-L1521` → after: `L1520-L1521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1520-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521) · [Before (L1520-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521)

```diff
-           ad_kind: null !== (ii = null === ei || void 0 === ei ? void 0 : ei.adKind) && void 0 !== ii ? ii : "unknown",
-           provider: null !== (ui = null === ei || void 0 === ei ? void 0 : ei.provider) && void 0 !== ui ? ui : null,
+           ad_kind: null !== (tt = null === kt || void 0 === kt ? void 0 : kt.adKind) && void 0 !== tt ? tt : "unknown",
+           provider: null !== (rt = null === kt || void 0 === kt ? void 0 : kt.provider) && void 0 !== rt ? rt : null,
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1538` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1538) · [Before (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1538)

```diff
-           in_game: "inGame" === Hu.c.get("gameState")
+           in_game: "inGame" === Fr.e.get("gameState")
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1556-L1557` → after: `L1556-L1557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1556-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557) · [Before (L1556-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557)

```diff
-       switch ((0, ru.q)(ii)) {
-         case ku.e.DISCORD_GUILD:
+       switch ((0, Pr.o)(tt)) {
+         case cr.b.DISCORD_GUILD:
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559) · [Before (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559)

```diff
-         case ku.e.DISCORD_DM:
+         case cr.b.DISCORD_DM:
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1562` → after: `L1562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1562) · [Before (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1562)

```diff
-           return (0, ru.G)(ii) ? "public" : "private"
+           return (0, Pr.A)(tt) ? "public" : "private"
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580) · [Before (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580)

```diff
-             Nu.h.dS("sessionReplayGameQuit", {
+             sr.g.Fx("sessionReplayGameQuit", {
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1582` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582) · [Before (L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582)

```diff
-               gameName: "string" === typeof ei ? ei : null
+               gameName: "string" === typeof kt ? kt : null
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1585-L1586` → after: `L1585-L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1585-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586) · [Before (L1585-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586)

```diff
-           isMenuOpen: Fu.q,
-           isJoinAbandoned: ou.c,
+           isMenuOpen: Jr.s,
+           isJoinAbandoned: ur.e,
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1591-L1592` → after: `L1591-L1592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1591-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592) · [Before (L1591-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592)

```diff
-             isTouchScreen: () => Hu.c.get("isTouchScreen"),
-             getInputDevice: () => Hu.c.get("activeInputDevice"),
+             isTouchScreen: () => Fr.e.get("isTouchScreen"),
+             getInputDevice: () => Fr.e.get("activeInputDevice"),
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596) · [Before (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596)

```diff
-               Nu.h.dS("sessionReplayStayProgress", ii)
+               sr.g.Fx("sessionReplayStayProgress", tt)
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1605-L1606` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606) · [Before (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606)

```diff
-         const Ui = Hu.c.get("gameState");
-         "inGame" === Ui ? this.joinConnectedGame() : "loadingScreen" !== Ui && "findingLobby" !== Ui || this.leaves.joinStarted(), this.subscribeToGameFlow(), new OU(this.replay, this.leaves.quitContext).start(), new zU(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
+         const Bt = Fr.e.get("gameState");
+         "inGame" === Bt ? this.joinConnectedGame() : "loadingScreen" !== Bt && "findingLobby" !== Bt || this.leaves.joinStarted(), this.subscribeToGameFlow(), new XB(this.replay, this.leaves.quitContext).start(), new WB(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1609` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609) · [Before (L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609)

```diff
-           this.EY()
+           this.lK()
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1620` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620) · [Before (L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620)

```diff
-           const ei = null !== (ui = null === (Ui = this.flows.stay) || void 0 === Ui ? void 0 : Ui.playableAtMs) && void 0 !== ui ? ui : null;
+           const kt = null !== (rt = null === (Bt = this.flows.stay) || void 0 === Bt ? void 0 : Bt.playableAtMs) && void 0 !== rt ? rt : null;
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1629` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629) · [Before (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629)

```diff
-         Nu.h.subscribe("joinedGame", (ii => {
+         sr.g.subscribe("joinedGame", (tt => {
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1634-L1635` → after: `L1634-L1635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1634-L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634-L1635) · [Before (L1634-L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634-L1635)

```diff
-           (0, ou.c)() || this.onJoinedGame(ui, Ui)
-         })), Nu.h.subscribe("leaveGame", (() => {
+           (0, ur.e)() || this.onJoinedGame(rt, Bt)
+         })), sr.g.subscribe("leaveGame", (() => {
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637) · [Before (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637)

```diff
-           const Ui = null !== (ii = null === (ui = this.flows.stay) || void 0 === ui ? void 0 : ui.name) && void 0 !== ii ? ii : null;
+           const Bt = null !== (tt = null === (rt = this.flows.stay) || void 0 === rt ? void 0 : rt.name) && void 0 !== tt ? tt : null;
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1639` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1639) · [Before (L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1639)

```diff
-         })), Nu.h.subscribe("replayViewer|replayLoaded", (() => {
+         })), sr.g.subscribe("replayViewer|replayLoaded", (() => {
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1642` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642) · [Before (L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642)

```diff
-         })), Nu.h.subscribe("matchmakeAndPlayStepCompleted", (ii => {
+         })), sr.g.subscribe("matchmakeAndPlayStepCompleted", (tt => {
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1647) · [Before (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1647)

```diff
-         })), Nu.h.subscribe("leftPlayPage", (() => {
+         })), sr.g.subscribe("leftPlayPage", (() => {
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1649` → after: `L1649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1649) · [Before (L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1649)

```diff
-         })), Nu.h.subscribe("joinFailed", (ii => {
+         })), sr.g.subscribe("joinFailed", (tt => {
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1660` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1660) · [Before (L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1660)

```diff
-         })), Nu.h.subscribe("kickedForAfk", (() => {
+         })), sr.g.subscribe("kickedForAfk", (() => {
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1662-L1663` → after: `L1662-L1663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1662-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663) · [Before (L1662-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663)

```diff
-           this.leaves.kickedForAfk(null !== (ii = null === (ui = this.flows.stay) || void 0 === ui ? void 0 : ui.name) && void 0 !== ii ? ii : null)
-         })), Nu.h.subscribe("unwantedLeftGame", (ii => {
+           this.leaves.kickedForAfk(null !== (tt = null === (rt = this.flows.stay) || void 0 === rt ? void 0 : rt.name) && void 0 !== tt ? tt : null)
+         })), sr.g.subscribe("unwantedLeftGame", (tt => {
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1670) · [Before (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1670)

```diff
-         })), Nu.h.subscribe("appManagerUpdated|gameState", (ii => {
+         })), sr.g.subscribe("appManagerUpdated|gameState", (tt => {
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1672` → after: `L1672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1672) · [Before (L1672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1672)

```diff
-             entry_source: Hu.c.get("gameEntrySource")
+             entry_source: Fr.e.get("gameEntrySource")
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676) · [Before (L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676)

```diff
-         })), Nu.h.subscribe("appManagerUpdated|gameEntrySource", (ii => {
+         })), sr.g.subscribe("appManagerUpdated|gameEntrySource", (tt => {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1680` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680) · [Before (L1680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680)

```diff
-         })), Nu.h.subscribe("sessionReplayPlayerKill", (ii => {
+         })), sr.g.subscribe("sessionReplayPlayerKill", (tt => {
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1690` → after: `L1690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690) · [Before (L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690)

```diff
-         (0, ou.c)() || (0, yu.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, ur.e)() || (0, Cr.e)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1696` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696) · [Before (L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696)

```diff
-         if ((0, yu.d)()) return;
+         if ((0, Cr.e)()) return;
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1705-L1707` → after: `L1705-L1707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1705-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705-L1707) · [Before (L1705-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705-L1707)

```diff
-         const Ui = (0, ru.G)(ui),
-           ei = Hu.c.get("gameEntrySource");
-         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ii, "autoReconnect" === ei || "manualReconnect" === ei), "inGame" === Hu.c.get("gameState") && this.flows.gamePlayable();
+         const Bt = (0, Pr.A)(rt),
+           kt = Fr.e.get("gameEntrySource");
+         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, tt, "autoReconnect" === kt || "manualReconnect" === kt), "inGame" === Fr.e.get("gameState") && this.flows.gamePlayable();
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1710` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710) · [Before (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710)

```diff
-             game_name: (0, ju.Lb)(ii),
+             game_name: (0, br.Ab)(tt),
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1713` → after: `L1713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713) · [Before (L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713)

```diff
-             game_analytics_id: (0, nu.e)(ii, Ui),
+             game_analytics_id: (0, mr.g)(tt, Bt),
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1723` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723) · [Before (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723)

```diff
-           $screen_name: Wi.is_custom_game ? `custom: ${Wi.game_analytics_id}` : Wi.game_name
+           $screen_name: Nt.is_custom_game ? `custom: ${Nt.game_analytics_id}` : Nt.game_name
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1773` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773) · [Before (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773)

```diff
-         this.flows.xS();
+         this.flows.kn();
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1775-L1776` → after: `L1775-L1776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1775-L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776) · [Before (L1775-L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776)

```diff
-         this.replay.addFpsSample(Wi && Ui && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / ui : null);
-         const mi = Wi ? (0, fu.e)() : null;
+         this.replay.addFpsSample(Nt && Bt && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / rt : null);
+         const gt = Nt ? (0, ar.f)() : null;
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1782-L1786` → after: `L1782-L1786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1782-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786) · [Before (L1782-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786)

```diff
-     var qU = Ui(42769),
-       hU = Ui(1495),
-       gU = Ui(1478),
-       rU = Ui(42773),
-       kU = Ui(42841);
+     var hB = Bt(42859),
+       OB = Bt(1487),
+       jB = Bt(1465),
+       PB = Bt(42864),
+       cB = Bt(42943);
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805) · [Before (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805)

```diff
-       return rU.f.fetch(ii, {
+       return PB.e.fetch(tt, {
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1811` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811) · [Before (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811)

```diff
-         signal: (0, hU.o)(3e4)
+         signal: (0, OB.t)(3e4)
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1818` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818) · [Before (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818)

```diff
-         this.uploadToken = ii, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (ui = … [truncated]
+         this.uploadToken = tt, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (rt = … [truncated]
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1851-L1852` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852) · [Before (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852)

```diff
-           ei = (0, rU.j)(JSON.stringify(Ui));
-         Ui.properties.length > qU.h || Ui.event.length > qU.f || nU(this.uploadToken) + ei > qU.d ? console.warn(`Session replay timeline event ${Ui.event.slice(0,qU.f)} is too large for index-server; dropped.`) : (this.queue.push({
+           kt = (0, PB.i)(JSON.stringify(Bt));
+         Bt.properties.length > hB.i || Bt.event.length > hB.g || mB(this.uploadToken) + kt > hB.c ? console.warn(`Session replay timeline event ${Bt.event.slice(0,hB.g)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1901` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901) · [Before (L1901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901)

```diff
-         for (; this.queue.length > 0 && ui.length < qU.e && this.queue[0].uploadToken === ii.uploadToken && Ui + this.queue[0].bytes <= 32768;) {
+         for (; this.queue.length > 0 && rt.length < hB.d && this.queue[0].uploadToken === tt.uploadToken && Bt + this.queue[0].bytes <= 32768;) {
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1918-L1919` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919) · [Before (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919)

```diff
-         for (const Wi of ii.events)(++Wi.attempts < 3 ? ei : Ri).push(Wi);
-         Ri.length > 0 && (this.settle(ii, Ri), console.error(`Session replay timeline: dropped ${Ri.length} events after 3 attempts.`)), this.rejournal(ii, ei), this.retries.push(...ei), this.trimToCap()
+         for (const Nt of tt.events)(++Nt.attempts < 3 ? kt : St).push(Nt);
+         St.length > 0 && (this.settle(tt, St), console.error(`Session replay timeline: dropped ${St.length} events after 3 attempts.`)), this.rejournal(tt, kt), this.retries.push(...kt), this.trimToCap()
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930) · [Before (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930)

```diff
-           Ri = await this.post(this.url, ei, (0, rU.j)(ei), ui), Wi = await (0, kU.e)(Ri)
+           St = await this.post(this.url, kt, (0, PB.i)(kt), rt), Nt = await (0, cB.d)(St)
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1934` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934) · [Before (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934)

```diff
-         return "dropped" === Wi.outcome ? console.error(`Session replay timeline upload failed with ${Ri.status}; dropped ${ii.events.length} events.`) : "refused" === Wi.outcome && console.warn(`Session replay timeline refused: ${Wi.reason}; dropping this recording's events.`),  … [truncated]
+         return "dropped" === Nt.outcome ? console.error(`Session replay timeline upload failed with ${St.status}; dropped ${tt.events.length} events.`) : "refused" === Nt.outcome && console.warn(`Session replay timeline refused: ${Nt.reason}; dropping this recording's events.`),  … [truncated]
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1937-L1939` → after: `L1937-L1939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1937-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939) · [Before (L1937-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939)

```diff
-     var fU = Ui(42757),
-       NU = Ui(7549),
-       yU = Ui(1612);
+     var aB = Bt(42835),
+       sB = Bt(7433),
+       CB = Bt(1595);
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1956` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1956) · [Before (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1956)

```diff
-                 supportedCompression: [Ri.c.GZipJS],
+                 supportedCompression: [St.d.GZipJS],
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1979` → after: `L1979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979) · [Before (L1979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979)

```diff
-             showsChat: (0, ei.G)(Ui),
+             showsChat: (0, kt.F)(Bt),
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1981` → after: `L1981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1981) · [Before (L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1981)

```diff
-             allowAutomatedBrowsers: (0, NU.c)((0, NU.g)(), !1),
+             allowAutomatedBrowsers: (0, sB.b)((0, sB.h)(), !1),
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1993` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1993) · [Before (L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1993)

```diff
-             ii !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ii} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+             tt !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${tt} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2006` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006) · [Before (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006)

```diff
-               client_build: Zu.b
+               client_build: Ur.d
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2019` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2019) · [Before (L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2019)

```diff
-                   replay_visit_key: (0, Ou.f)(ii)
+                   replay_visit_key: (0, Xr.d)(tt)
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2024` → after: `L2024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2024) · [Before (L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2024)

```diff
-           }(Ui.anonymised), this.fpsMonitor = new Wi.c({
+           }(Bt.anonymised), this.fpsMonitor = new Nt.b({
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028) · [Before (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028)

```diff
-               }), Nu.h.dS("sessionReplayLowFps", {
+               }), sr.g.Fx("sessionReplayLowFps", {
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037) · [Before (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037)

```diff
-               }), Nu.h.dS("sessionReplayLowFps", {
+               }), sr.g.Fx("sessionReplayLowFps", {
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042) · [Before (L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042)

```diff
-             dashboardHost: null !== (ui = ii.posthog.dashboardHost) && void 0 !== ui ? ui : ii.posthog.apiHost,
+             dashboardHost: null !== (rt = tt.posthog.dashboardHost) && void 0 !== rt ? rt : tt.posthog.apiHost,
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2135` → after: `L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2135) · [Before (L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2135)

```diff
-           epochMs: (0, fU.d)(),
+           epochMs: (0, aB.b)(),
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2197` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197) · [Before (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197)

```diff
-   42757: (ii, ui, Ui) => {
+   42835: (tt, rt, Bt) => {
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2199` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199) · [Before (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199)

```diff
-       d: () => Wi
+       b: () => Nt
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2210` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210) · [Before (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210)

```diff
-   42773: (ii, ui, Ui) => {
+   42864: (tt, rt, Bt) => {
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2212-L2214` → after: `L2212-L2214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2212-L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2212-L2214) · [Before (L2212-L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2212-L2214)

```diff
-       c: () => Ri,
-       f: () => mi,
-       j: () => Wi
+       d: () => St,
+       e: () => gt,
+       i: () => Nt
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216) · [Before (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216)

```diff
-     var ei = Ui(2252);
+     var kt = Bt(2207);
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2240` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240) · [Before (L2240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240)

```diff
-           if (mi(), null !== (Gi = ui.signal) && void 0 !== Gi && Gi.aborted || (0, ei.b)()) throw Ii;
+           if (gt(), null !== (Yt = rt.signal) && void 0 !== Yt && Yt.aborted || (0, kt.e)()) throw Dt;
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2247` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247) · [Before (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247)

```diff
-         return (null !== (ui = this.inFlightLabels.get(ii)) && void 0 !== ui ? ui : 0) > 0
+         return (null !== (rt = this.inFlightLabels.get(tt)) && void 0 !== rt ? rt : 0) > 0
```

#### 170. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2260` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260) · [Before (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260)

```diff
-         void 0 !== ii && this.inFlightLabels.set(ii, (null !== (Ui = this.inFlightLabels.get(ii)) && void 0 !== Ui ? Ui : 0) + ui)
+         void 0 !== tt && this.inFlightLabels.set(tt, (null !== (Bt = this.inFlightLabels.get(tt)) && void 0 !== Bt ? Bt : 0) + rt)
```

#### 171. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2269` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269) · [Before (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269)

```diff
-   42841: (ii, ui, Ui) => {
+   42943: (tt, rt, Bt) => {
```

#### 172. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2272-L2273` → after: `L2272-L2273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2272-L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2272-L2273) · [Before (L2272-L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2272-L2273)

```diff
-       e: () => li,
-       f: () => mi
+       d: () => Lt,
+       h: () => gt
```

#### 173. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2275-L2276` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2275-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276) · [Before (L2275-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276)

```diff
-     var ei = Ui(42773),
-       Ri = Ui(1495);
+     var kt = Bt(42864),
+       St = Bt(1487);
```

#### 174. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280) · [Before (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280)

```diff
-       const Wi = (0, ei.j)(JSON.stringify({
+       const Nt = (0, kt.i)(JSON.stringify({
```

#### 175. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2289` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289) · [Before (L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289)

```diff
-         const ui = (0, ei.j)(JSON.stringify(Ii)) + 1;
+         const rt = (0, kt.i)(JSON.stringify(Dt)) + 1;
```

#### 176. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315) · [Before (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315)

```diff
-       const ei = (0, Ri.o)(Wi);
+       const kt = (0, St.t)(Nt);
```

#### 177. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2323` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323) · [Before (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323)

```diff
-             signal: void 0 === Ui ? ei : (0, Ri.k)([ei, Ui])
+             signal: void 0 === Bt ? kt : (0, St.l)([kt, Bt])
```

#### 178. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329) · [Before (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329)

```diff
-         return "refused" === mi || "dropped" === mi ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Gi&&void 0!==Gi?Gi:Wi.status}`), mi) : "sent" === mi ? "uploaded" : "retryLater"
+         return "refused" === gt || "dropped" === gt ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Yt&&void 0!==Yt?Yt:Nt.status}`), gt) : "sent" === gt ? "uploaded" : "retryLater"
```

#### 179. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335) · [Before (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335)

```diff
-   10748: (ii, ui, Ui) => {
+   10731: (tt, rt, Bt) => {
```

#### 180. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2337` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337) · [Before (L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337)

```diff
-       b: () => Ri
+       d: () => St
```

#### 181. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347) · [Before (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347)

```diff
-           return `failed (${String(ii)})`
+           return `failed (${String(tt)})`
```

#### 182. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2352` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352) · [Before (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352)

```diff
-   42769: (ii, ui, Ui) => {
+   42859: (tt, rt, Bt) => {
```

#### 183. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2355-L2358` → after: `L2356-L2358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2356-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2356-L2358) · [Before (L2355-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2355-L2358)

```diff
-       e: () => Wi,
-       f: () => mi,
-       h: () => li,
-       i: () => ei
+       g: () => gt,
+       i: () => Lt,
+       l: () => kt
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (132 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   42832: () => {
+   42929: () => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == ii(Ui) ? Ui : Ui + ""
+           return "symbol" == tt(Bt) ? Bt : Bt + ""
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${Xi.source}`, "i"), new RegExp(Xi.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${it.source}`, "i"), new RegExp(it.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const ei = `${ii}.${String(Ui)}`;
+         const kt = `${tt}.${String(Bt)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof ii ? null !== (ui = ii.__rrweb_layer__) && void 0 !== ui ? ui : ii.__posthog_layer__ : void 0
+               return "function" == typeof tt ? null !== (rt = tt.__rrweb_layer__) && void 0 !== rt ? rt : tt.__posthog_layer__ : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             ti = (null == ii ? void 0 : ii.toString().includes("[native code]")) ? ii : null
+             wt = (null == tt ? void 0 : tt.toString().includes("[native code]")) ? tt : null
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, xi = [], ai = 0, Fi = (ui = ii) && ui > 0 ? ui : null, yi = ji(), Ki = ni)
+         }, qt = [], zt = 0, At = (rt = tt) && rt > 0 ? rt : null, Vt = bt(), Tt = mt)
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (Ni -= 1) > 0 ? ci : (ci.durationMs = ji() - yi, ci.deferredStylesheetCount = ai, bi.deferredCount += ai, Fi = null, fi(ci.durationMs, Ki) ? ci : oi = ci)
+         } : (Ct -= 1) > 0 ? ut : (ut.durationMs = bt() - Vt, ut.deferredStylesheetCount = zt, et.deferredCount += zt, At = null, st(ut.durationMs, Tt) ? ut : Jt = ut)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == Wu(ui) ? ui : ui + ""
+           return "symbol" == Sr(rt) ? rt : rt + ""
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const Ui = ["@import", `url(${JSON.stringify(ii.href)})`];
-         return "" === ii.layerName ? Ui.push("layer") : ii.layerName && Ui.push(`layer(${ii.layerName})`), ii.supportsText && Ui.push(`supports(${ii.supportsText})`), ii.media.length && Ui.push(ii.media.mediaText), Ui.join(" ") + ";"
+         const Bt = ["@import", `url(${JSON.stringify(tt.href)})`];
+         return "" === tt.layerName ? Bt.push("layer") : tt.layerName && Bt.push(`layer(${tt.layerName})`), tt.supportsText && Bt.push(`supports(${tt.supportsText})`), tt.media.length && Bt.push(tt.media.mediaText), Bt.join(" ") + ";"
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return ii && null !== (ui = null === (Ui = this.getMeta(ii)) || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : -1
+           return tt && null !== (rt = null === (Bt = this.getMeta(tt)) || void 0 === Bt ? void 0 : Bt.id) && void 0 !== rt ? rt : -1
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return ei ? Ri ? mi && Tu.has(tu(Ui)) ? ei : "*".repeat(ei.length) : Wi ? Wi(Ui, ei, ui) : ei : ei
+         return kt ? St ? gt && wr.has(Qr(Bt)) ? kt : "*".repeat(kt.length) : Nt ? Nt(Bt, kt, rt) : kt : kt
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (ku.test(li) || ju.test(li)) return `url(${Gi}${li}${Gi})`;
-           if (nu.test(li)) return `url(${Gi}${li}${Gi})`;
-           if ("/" === li[0]) return `url(${Gi}${function(ii){let ui="";return ui=ii.indexOf("//")>-1?ii.split("/").slice(0,3).join("/"):ii.split("/")[0],ui=ui.split("?")[0],ui}(ui)+li}${Gi})`;
+           if (cr.test(Lt) || br.test(Lt)) return `url(${Yt}${Lt}${Yt})`;
+           if (mr.test(Lt)) return `url(${Yt}${Lt}${Yt})`;
+           if ("/" === Lt[0]) return `url(${Yt}${function(tt){let rt="";return rt=tt.indexOf("//")>-1?tt.split("/").slice(0,3).join("/"):tt.split("/")[0],rt=rt.split("?")[0],rt}(rt)+Lt}${Yt})`;
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${Gi}${Ii.join("/")}${Gi})`
+           return `url(${Yt}${Dt.join("/")}${Yt})`
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const mi = Ri.toDataURL(Ui || "image/webp", null != ei ? ei : .4),
-                     li = ui.length > mi.length ? mi : ui;
+                   const gt = St.toDataURL(Bt || "image/webp", null != kt ? kt : .4),
+                     Lt = rt.length > gt.length ? gt : rt;
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(ii, ei) : "style" === Ui ? Vu(ei, Au(ii)) : "object" === ui && "data" === Ui ? au(ii, ei) : ei : au(ii, ei)
+         }(tt, kt) : "style" === Bt ? yr(kt, zr(tt)) : "object" === rt && "data" === Bt ? qr(tt, kt) : kt : qr(tt, kt)
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (Ri.closest(`.${ui}`)) return !0
+               if (St.closest(`.${rt}`)) return !0
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (Vi >= Hi) return eU = !0, UU || (UU = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Hi}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (yt >= Ft) return BB = !0, rB || (rB = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Ft}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${ei}! Error: ${ii}`)
+                         console.warn(`Cannot inline img src=${kt}! Error: ${tt}`)
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${ui}px`,
-                     rr_height: `${ei}px`,
-                     rr_left: `${Math.floor(Ri+((null===(ji=Ui.defaultView)||void 0===ji?void 0:ji.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(Wi+((null===(ni=Ui.defaultView)||void 0===ni?void 0:ni.scrollY)||0))}px`
+                     rr_width: `${rt}px`,
+                     rr_height: `${kt}px`,
+                     rr_left: `${Math.floor(St+((null===(bt=Bt.defaultView)||void 0===bt?void 0:bt.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(Nt+((null===(mt=Bt.defaultView)||void 0===mt?void 0:mt.scrollY)||0))}px`
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${ui}`, ii)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${rt}`, tt)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (ui = null == ei ? void 0 : ei[1]) && void 0 !== ui ? ui : null
+                 return null !== (rt = null == kt ? void 0 : kt[1]) && void 0 !== rt ? rt : null
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return ii ? ii.nodeType === ii.ELEMENT_NODE ? ii : ki.parentElement(ii) : null
+         return tt ? tt.nodeType === tt.ELEMENT_NODE ? tt : ct.parentElement(tt) : null
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (ui = this.styleIDMap.get(ii)) && void 0 !== ui ? ui : -1
+           return null !== (rt = this.styleIDMap.get(tt)) && void 0 !== rt ? rt : -1
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof Ui ? Ui : function(ii) {
+         return "boolean" == typeof Bt ? Bt : function(tt) {
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         EU = (ii, ui) => `${ii}@${ui}`,
+         pB = (tt, rt) => `${tt}@${rt}`,
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 Ui = ji() - ii, ei = ui, Ni > 0 || fi(Ui, null != ei ? ei : ni) || Ui > Mi.slowestBatchMs && (Mi.slowestBatchMs = Ui)
+                 Bt = bt() - tt, kt = rt, Ct > 0 || st(Bt, null != kt ? kt : mt) || Bt > ot.slowestBatchMs && (ot.slowestBatchMs = Bt)
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     mi = null !== (ui = ii.attributeNamespace) && void 0 !== ui ? ui : null;
+                     gt = null !== (rt = tt.attributeNamespace) && void 0 !== rt ? rt : null;
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1820-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === Ui) return `xlink:${ui}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === Ui) return `xml:${ui}`;
-                       if ("http://www.w3.org/2000/xmlns/" === Ui) return "xmlns" === ui ? ui : `xmlns:${ui}`;
+                       if ("http://www.w3.org/1999/xlink" === Bt) return `xlink:${rt}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === Bt) return `xml:${rt}`;
+                       if ("http://www.w3.org/2000/xmlns/" === Bt) return "xmlns" === rt ? rt : `xmlns:${rt}`;
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return Ri ? `${Ri}:${ui}` : ui
+                       return St ? `${St}:${rt}` : rt
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         ei !== ui.style.getPropertyValue(ii) || Ri !== ui.style.getPropertyPriority(ii) ? Ii.styleDiff[ii] = "" === Ri ? ei : [ei, Ri] : Ii._unchangedStyles[ii] = [ei, Ri]
+                         kt !== rt.style.getPropertyValue(tt) || St !== rt.style.getPropertyPriority(tt) ? Dt.styleDiff[tt] = "" === St ? kt : [kt, St] : Dt._unchangedStyles[tt] = [kt, St]
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const Si = `${Ii},${vi}`;
+             const xt = `${Dt},${dt}`;
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         mi = Ui.getId("#document" === ui.nodeName ? ui : ki.host(ui));
+         gt = Bt.getId("#document" === rt.nodeName ? rt : ct.host(rt));
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === Qi && zi && Xi && Ui.querySelectorAll(`input[type="radio"][name="${zi}"]`).forEach((ii => {
+                 "radio" === Wt && ft && it && Bt.querySelectorAll(`input[type="radio"][name="${ft}"]`).forEach((tt => {
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return Wi.CSSStyleSheet.prototype.insertRule.apply(this, [`${ii} { ${ui} }`, Ui])
+                 return Nt.CSSStyleSheet.prototype.insertRule.apply(this, [`${tt} { ${rt} }`, Bt])
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof ui ? ui : JSON.stringify(Array.from(new Uint8Array(ui)))
+                   fontSource: "string" == typeof rt ? rt : JSON.stringify(Array.from(new Uint8Array(rt)))
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 IP: li
+                 Kn: Lt
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${ui}`)
+                   console.warn(`Custom element callback failed for ${rt}`)
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const ui of ii.plugins) Si(`plugin:${ui.name}`, (() => ui.observer(ui.callback, Ui, ui.options)))
+           for (const rt of tt.plugins) xt(`plugin:${rt.name}`, (() => rt.observer(rt.callback, Bt, rt.options)))
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof ui || 0 > ui ? ui : null !== (ei = (Ui || this.getLocalIdToRemoteIdMap(ii)).get(ui)) && void 0 !== ei ? ei : -1
+             return "number" != typeof rt || 0 > rt ? rt : null !== (kt = (Bt || this.getLocalIdToRemoteIdMap(tt)).get(rt)) && void 0 !== kt ? kt : -1
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (ui = null !== (Ui = null === (ei = this.attachedIframes.get(ii)) || void 0 === ei ? void 0 : ei.element) && void 0 !== Ui ? Ui : this.iframeElementsById.get(ii)) && void 0 !== ui ? ui : null
+             return null !== (rt = null !== (Bt = null === (kt = this.attachedIframes.get(tt)) || void 0 === kt ? void 0 : kt.element) && void 0 !== Bt ? Bt : this.iframeElementsById.get(tt)) && void 0 !== rt ? rt : null
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058) · [Before (L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058)

```diff
-                     return ui.data.IP.forEach((ui => {
+                     return rt.data.Kn.forEach((rt => {
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159) · [Before (L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159)

```diff
-             const Wi = null !== (Ui = null === (Ri = ki.host(ii)) || void 0 === Ri ? void 0 : Ri.ownerDocument) && void 0 !== Ui ? Ui : ui,
+             const Nt = null !== (Bt = null === (St = ct.host(tt)) || void 0 === St ? void 0 : St.ownerDocument) && void 0 !== Bt ? Bt : rt,
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334) · [Before (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334)

```diff
-                     return ui && "object" == typeof ui ? ui : null
+                     return rt && "object" == typeof rt ? rt : null
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343) · [Before (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343)

```diff
-                     usage: "number" == typeof Wi.usage ? Wi.usage | li : li
+                     usage: "number" == typeof Nt.usage ? Nt.usage | Lt : Lt
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3440` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440) · [Before (L3440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440)

```diff
-         console.warn(`[replay] canvas capture: ${ii}`, ...Ui)
+         console.warn(`[replay] canvas capture: ${tt}`, ...Bt)
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3501` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501) · [Before (L3501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501)

```diff
-               return qe(`disabled because the encode worker did not start. ${Te}`, ii), void Gi()
+               return hk(`disabled because the encode worker did not start. ${wk}`, tt), void Yt()
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506) · [Before (L3506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506)

```diff
-               Pi = !0, qe(`stopped because the encode worker failed. ${Te}`, ii), cancelAnimationFrame(Qi), null === (ui = vi.terminate) || void 0 === ui || ui.call(vi), this.resetFrameDedup = null
+               nt = !0, hk(`stopped because the encode worker failed. ${wk}`, tt), cancelAnimationFrame(Wt), null === (rt = dt.terminate) || void 0 === rt || rt.call(dt), this.resetFrameDedup = null
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812) · [Before (L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812)

```diff
-                           if (ui.media && "string" == typeof ui.media.mediaText) return `@media ${ui.media.mediaText} {`;
+                           if (rt.media && "string" == typeof rt.media.mediaText) return `@media ${rt.media.mediaText} {`;
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3816` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816) · [Before (L3816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816)

```diff
-                             return `${ii.selectorText} {${Ui?" "+Ui:""}`
+                             return `${tt.selectorText} {${Bt?" "+Bt:""}`
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818) · [Before (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818)

```diff
-                           if ("containerName" in ui) return "string" != typeof ui.containerQuery || ui.containerName && !Yu.test(ui.containerName) ? null : `@container ${ui.containerName?`${ui.containerName} `:""}${ui.containerQuery} {`;
+                           if ("containerName" in rt) return "string" != typeof rt.containerQuery || rt.containerName && !fr.test(rt.containerName) ? null : `@container ${rt.containerName?`${rt.containerName} `:""}${rt.containerQuery} {`;
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827) · [Before (L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827)

```diff
-                             return "" === ei || "Object" === ei || "CSSSupportsRule" === ei ? `@supports ${ui.conditionText} {` : null
+                             return "" === kt || "Object" === kt || "CSSSupportsRule" === kt ? `@supports ${rt.conditionText} {` : null
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829) · [Before (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829)

```diff
-                           return "string" == typeof ui.name ? "keyText" in ui.cssRules[0] ? Yu.test(ui.name) ? `@keyframes ${ui.name} {` : null : "" === ui.name ? "@layer {" : du.test(ui.name) ? `@layer ${ui.name} {` : null : null
+                           return "string" == typeof rt.name ? "keyText" in rt.cssRules[0] ? fr.test(rt.name) ? `@keyframes ${rt.name} {` : null : "" === rt.name ? "@layer {" : Kr.test(rt.name) ? `@layer ${rt.name} {` : null : null
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913) · [Before (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913)

```diff
-                     let mi = ii > 0 ? ii : 1;
+                     let gt = tt > 0 ? tt : 1;
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942) · [Before (L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942)

```diff
-                   text: () => Ui ? ei : null,
+                   text: () => Bt ? kt : null,
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981) · [Before (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981)

```diff
-                   vi && this.pendingDeferredSheets.delete(mi), fi(Si = ji() - Gi, null != (Pi = Ii) ? Pi : ni) || (bi.totalMs += Si, Si > bi.slowestSliceMs && (bi.slowestSliceMs = Si))
+                   dt && this.pendingDeferredSheets.delete(gt), st(xt = bt() - Yt, null != (nt = Dt) ? nt : mt) || (et.totalMs += xt, xt > et.slowestSliceMs && (et.slowestSliceMs = xt))
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4187` → after: `L4187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187) · [Before (L4187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187)

```diff
-           } : void 0 !== di ? di : {
+           } : void 0 !== Zt ? Zt : {
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712) · [Before (L4712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712)

```diff
-                 Wi = null !== (ii = null !== (ui = null !== (Ui = null !== (ei = Ri.fullscreenElement) && void 0 !== ei ? ei : Ri.webkitFullscreenElement) && void 0 !== Ui ? Ui : Ri.mozFullScreenElement) && void 0 !== ui ? ui : Ri.msFullscreenElement) && void 0 !== ii ? ii : null … [truncated]
+                 Nt = null !== (tt = null !== (rt = null !== (Bt = null !== (kt = St.fullscreenElement) && void 0 !== kt ? kt : St.webkitFullscreenElement) && void 0 !== Bt ? Bt : St.mozFullScreenElement) && void 0 !== rt ? rt : St.msFullscreenElement) && void 0 !== tt ? tt : null … [truncated]
```
