# Changed — Bundle Modifications Report (Part 017 / 139)

- **Updated at**: `2026-12-26T06:01 JST`
- **Part**: `17 / 139` (**380** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (4rici8.5a649d89 → bh5xp.f7492d1c · continued)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (2891 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 2014. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21415` → after: `L21415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21415) · [Before (L21415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21415)

```diff
-                         for (let ei = ui.start + 1; ei < ui.end; ei++) Ui.has(ei) || vG.test(ii[ei]) || (ii[ei] = ii[ei].replace(gE, ((ii, ui, Ui, ei) => void 0 === ui ? ei : `${ui[0]}${Ui}${ei}`)))
+                         for (let kt = rt.start + 1; kt < rt.end; kt++) Bt.has(kt) || DY.test(tt[kt]) || (tt[kt] = tt[kt].replace(ba, ((tt, rt, Bt, kt) => void 0 === rt ? kt : `${rt[0]}${Bt}${kt}`)))
```

#### 2015. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21438` → after: `L21438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21438) · [Before (L21438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21438)

```diff
-                             Gi = null !== mi && void 0 !== mi ? mi : li;
+                             Yt = null !== gt && void 0 !== gt ? gt : Lt;
```

#### 2016. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21442-L21444` → after: `L21442-L21444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21442-L21444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21442-L21444) · [Before (L21442-L21444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21442-L21444)

```diff
-                           if (!(null !== mi ? !NE(ei, Ii.replace(/^the\s+/i, "")) : !EE.test(Si) && !NE(ei, Si) && !NE(`${Ui.from}\n${Ui.to}`, Si))) return ii;
-                           const Pi = `${Wi.slice(0,Gi.index)}${Gi[1]}${Ri}${Wi.slice(Gi.index+Gi[0].length)}`;
-                           return Pi.includes(ui) ? ii : (vi.set(Wi, Pi), `${ui}${Pi}${ui}`)
+                           if (!(null !== gt ? !Ta(kt, Dt.replace(/^the\s+/i, "")) : !Ca.test(xt) && !Ta(kt, xt) && !Ta(`${Bt.from}\n${Bt.to}`, xt))) return tt;
+                           const nt = `${Nt.slice(0,Yt.index)}${Yt[1]}${St}${Nt.slice(Yt.index+Yt[0].length)}`;
+                           return nt.includes(rt) ? tt : (dt.set(Nt, nt), `${rt}${nt}${rt}`)
```

#### 2017. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21455` → after: `L21455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21455) · [Before (L21455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21455)

```diff
-                           for (const [ui, Ui] of vi) ii[Pi] = ii[Pi].split(`"${ui}"`).join(`"${Ui}"`);
+                           for (const [rt, Bt] of dt) tt[nt] = tt[nt].split(`"${rt}"`).join(`"${Bt}"`);
```

#### 2018. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21463` → after: `L21463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21463) · [Before (L21463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21463)

```diff
-                         const Ui = `${(0,xW.f)(ii)}(?![\\w$])`,
+                         const Bt = `${(0,qN.i)(tt)}(?![\\w$])`,
```

#### 2019. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21465-L21466` → after: `L21465-L21466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21465-L21466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21465-L21466) · [Before (L21465-L21466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21465-L21466)

```diff
-                         return [new RegExp(`\\bsetTimeout\\s*\\(${ei}${Ui}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${ei}${Ui}`), new RegExp(`(?:^|[^\\w$.])${Ui}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
-                       }(ii.name, ii.usedIn)) && ((0, xW.y)(ii.name).some((ii => oE.has(ii))) || FE.test(ii.usedIn))
+                         return [new RegExp(`\\bsetTimeout\\s*\\(${kt}${Bt}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${kt}${Bt}`), new RegExp(`(?:^|[^\\w$.])${Bt}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
+                       }(tt.name, tt.usedIn)) && ((0, qN.z)(tt.name).some((tt => qa.has(tt))) || za.test(tt.usedIn))
```

#### 2020. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21474` → after: `L21474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21474) · [Before (L21474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21474)

```diff
-                       const Ri = Math.min((0, xW.V)(ii, ui), Ui);
+                       const St = Math.min((0, qN.U)(tt, rt), Bt);
```

#### 2021. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21478` → after: `L21478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21478) · [Before (L21478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21478)

```diff
-                         Gi = (0, xW.V)(li, 0),
+                         Yt = (0, qN.U)(Lt, 0),
```

#### 2022. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21481` → after: `L21481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21481) · [Before (L21481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21481)

```diff
-                           return (0, xW.y)(ii.name).filter((ii => oE.has(ii) || "cooldown" === ii || "delay" === ii))
+                           return (0, qN.z)(tt.name).filter((tt => qa.has(tt) || "cooldown" === tt || "delay" === tt))
```

#### 2023. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21483-L21484` → after: `L21483-L21484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21483-L21484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21483-L21484) · [Before (L21483-L21484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21483-L21484)

```diff
-                         Si = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(Ii) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(Ii) && vi.some((ii => new RegExp(`\\b${ii}`, "i").test(Ii)));
-                       return "" !== li.trim() && Si && (Wi = `${Wi} ${Ii}`, mi = Ri + Gi), {
+                         xt = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(Dt) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(Dt) && dt.some((tt => new RegExp(`\\b${tt}`, "i").test(Dt)));
+                       return "" !== Lt.trim() && xt && (Nt = `${Nt} ${Dt}`, gt = St + Yt), {
```

#### 2024. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21495` → after: `L21495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21495) · [Before (L21495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21495)

```diff
-                         const mi = null !== (Ri = null === (Wi = Ui[ei + 1]) || void 0 === Wi ? void 0 : Wi.start) && void 0 !== Ri ? Ri : ii.length,
+                         const gt = null !== (St = null === (Nt = Bt[kt + 1]) || void 0 === Nt ? void 0 : Nt.start) && void 0 !== St ? St : tt.length,
```

#### 2025. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21519-L21520` → after: `L21519-L21520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21519-L21520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21519-L21520) · [Before (L21519-L21520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21519-L21520)

```diff
-                       const ui = `\`${ii.event}\``;
-                       return ii.clusterShare >= 90 ? `where your ${ui} events happen` : ii.clusterShare >= 50 ? `where most of your ${ui} events happen` : `where the most ${ui} events happen`
+                       const rt = `\`${tt.event}\``;
+                       return tt.clusterShare >= 90 ? `where your ${rt} events happen` : tt.clusterShare >= 50 ? `where most of your ${rt} events happen` : `where the most ${rt} events happen`
```

#### 2026. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21529-L21530` → after: `L21529-L21530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21529-L21530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21529-L21530) · [Before (L21529-L21530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21529-L21530)

```diff
-                       const mi = (null !== (ei = null === (Ri = ii.match(/`/g)) || void 0 === Ri ? void 0 : Ri.length) && void 0 !== ei ? ei : 0) % 2 === 1,
-                         li = !CE.test(ii) || /\/\/|\/\*/.test(ii) || mi ? null : null !== (Wi = (0, aW.d)(ii, LE, (0, aW.j)("\\w."))[0]) && void 0 !== Wi ? Wi : null;
+                       const gt = (null !== (kt = null === (St = tt.match(/`/g)) || void 0 === St ? void 0 : St.length) && void 0 !== kt ? kt : 0) % 2 === 1,
+                         Lt = !rs.test(tt) || /\/\/|\/\*/.test(tt) || gt ? null : null !== (Nt = (0, zN.d)(tt, ts, (0, zN.l)("\\w."))[0]) && void 0 !== Nt ? Nt : null;
```

#### 2027. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21538` → after: `L21538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21538) · [Before (L21538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21538)

```diff
-                           return 1 !== ei.length ? null : `your ${"spawn"===ei[0].place?"spawn point":"lobby"} from ${ei[0].from}`
+                           return 1 !== kt.length ? null : `your ${"spawn"===kt[0].place?"spawn point":"lobby"} from ${kt[0].from}`
```

#### 2028. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21540` → after: `L21540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21540) · [Before (L21540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21540)

```diff
-                       return null === Ii ? ii : (Ui.add(Gi), `${ii.trimEnd()} // ${Ii}`)
+                       return null === Dt ? tt : (Bt.add(Yt), `${tt.trimEnd()} // ${Dt}`)
```

#### 2029. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21544-L21545` → after: `L21544-L21545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21544-L21545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21544-L21545) · [Before (L21544-L21545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21544-L21545)

```diff
-                       const [Ui, ei] = ii.event.split(": "), Ri = (0, xW.E)(Ui).every((ii => "death" === aQ(ii))) ? void 0 === ei || "" === ei ? "deaths" : "fall" === aQ(ei) ? "falls" : `${ei} deaths` : `\`${ii.event}\` events`;
-                       return ui || "" === ii.category ? Ri : `${Ri} in ${ii.category}`
+                       const [Bt, kt] = tt.event.split(": "), St = (0, qN.E)(Bt).every((tt => "death" === IW(tt))) ? void 0 === kt || "" === kt ? "deaths" : "fall" === IW(kt) ? "falls" : `${kt} deaths` : `\`${tt.event}\` events`;
+                       return rt || "" === tt.category ? St : `${St} in ${tt.category}`
```

#### 2030. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21572` → after: `L21572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21572) · [Before (L21572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21572)

```diff
-                         const mi = ii.markdown.split("\n").map((ii => vG.test(ii) ? (Ui = !Ui, ii) : Ui ? lf(ii, ui, ei) : /^\s*#/.test(ii) ? ii : function(ii, ui, Ui) {
+                         const gt = tt.markdown.split("\n").map((tt => DY.test(tt) ? (Bt = !Bt, tt) : Bt ? Ys(tt, rt, kt) : /^\s*#/.test(tt) ? tt : function(tt, rt, Bt) {
```

#### 2031. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21584` → after: `L21584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21584) · [Before (L21584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21584)

```diff
-                                   li = !/[\w$]/.test(null !== (Ui = ii[Wi]) && void 0 !== Ui ? Ui : "") && !(/^[\w$]/.test(ui) && /[\w$]/.test(null !== (ei = ii[Ri - 1]) && void 0 !== ei ? ei : "")),
+                                   Lt = !/[\w$]/.test(null !== (Bt = tt[Nt]) && void 0 !== Bt ? Bt : "") && !(/^[\w$]/.test(rt) && /[\w$]/.test(null !== (kt = tt[St - 1]) && void 0 !== kt ? kt : "")),
```

#### 2032. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21599` → after: `L21599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21599) · [Before (L21599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21599)

```diff
-                               text: ` (${Gi.note})`
+                               text: ` (${Yt.note})`
```

#### 2033. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21619` → after: `L21619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21619) · [Before (L21619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21619)

```diff
-                                 text: ` (the spot with the most ${Gf(Si,Ui.isOneCategory)})`
+                                 text: ` (the spot with the most ${Ds(xt,Bt.isOneCategory)})`
```

#### 2034. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21631` → after: `L21631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21631) · [Before (L21631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21631)

```diff
-                         return Wi ||= mi !== ii.markdown, mi === ii.markdown ? ii : {
+                         return Nt ||= gt !== tt.markdown, gt === tt.markdown ? tt : {
```

#### 2035. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21645-L21646` → after: `L21645-L21646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21645-L21646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21645-L21646) · [Before (L21645-L21646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21645-L21646)

```diff
-                       Xf = new RegExp(String.raw`^\s*,?\s*${Zf}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
-                       Qf = new RegExp(String.raw`\b${Zf}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
+                       Ws = new RegExp(String.raw`^\s*,?\s*${is}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
+                       fs = new RegExp(String.raw`\b${is}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
```

#### 2036. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21649-L21650` → after: `L21649-L21650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21649-L21650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21649-L21650) · [Before (L21649-L21650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21649-L21650)

```diff
-                       df = new RegExp(String.raw`${Yf}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
-                       sf = new RegExp(String.raw`${Yf}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
+                       Xs = new RegExp(String.raw`${Zs}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
+                       Qs = new RegExp(String.raw`${Zs}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
```

#### 2037. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21655-L21656` → after: `L21655-L21656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21655-L21656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21655-L21656) · [Before (L21655-L21656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21655-L21656)

```diff
-                         [new RegExp(String.raw`(${tf})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
-                         [new RegExp(String.raw`(${tf}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
+                         [new RegExp(String.raw`(${hs})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
+                         [new RegExp(String.raw`(${hs}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
```

#### 2038. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21673` → after: `L21673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21673) · [Before (L21673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21673)

```diff
-                       if (1 !== new Set(Ri.map((ii => `${ii.category}\n${hf(ii.event)}`))).size) return null;
+                       if (1 !== new Set(St.map((tt => `${tt.category}\n${cs(tt.event)}`))).size) return null;
```

#### 2039. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21688-L21689` → after: `L21688-L21689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21688-L21689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21688-L21689) · [Before (L21688-L21689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21688-L21689)

```diff
-                               Ui = `${ii.x},${ii.z}`,
-                               vi = null !== (Wi = ei.get(Ui)) && void 0 !== Wi ? Wi : {
+                               Bt = `${tt.x},${tt.z}`,
+                               dt = null !== (Nt = kt.get(Bt)) && void 0 !== Nt ? Nt : {
```

#### 2040. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21695` → after: `L21695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21695) · [Before (L21695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21695)

```diff
-                                 y: null !== (mi = ii.y) && void 0 !== mi ? mi : 0,
+                                 y: null !== (gt = tt.y) && void 0 !== gt ? gt : 0,
```

#### 2041. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21699` → after: `L21699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21699) · [Before (L21699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21699)

```diff
-                             if (vi.count += ui, vi.sumX += (null !== (li = ii.centreX) && void 0 !== li ? li : ii.x + Ri) * ui, vi.sumZ += (null !== (Gi = ii.centreZ) && void 0 !== Gi ? Gi : ii.z + Ri) * ui, ui > vi.yCount) vi.y = null !== (Ii = ii.y) && void 0 !== Ii ? Ii : 0, v … [truncated]
+                             if (dt.count += rt, dt.sumX += (null !== (Lt = tt.centreX) && void 0 !== Lt ? Lt : tt.x + St) * rt, dt.sumZ += (null !== (Yt = tt.centreZ) && void 0 !== Yt ? Yt : tt.z + St) * rt, rt > dt.yCount) dt.y = null !== (Dt = tt.y) && void 0 !== Dt ? Dt : 0, d … [truncated]
```

#### 2042. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21739` → after: `L21739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21739) · [Before (L21739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21739)

```diff
-                         return ui ? Wz(ii) : `x ${Math.round(ii.centreX)}, z ${Math.round(ii.centreZ)}`
+                         return rt ? xf(tt) : `x ${Math.round(tt.centreX)}, z ${Math.round(tt.centreZ)}`
```

#### 2043. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21744` → after: `L21744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21744) · [Before (L21744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21744)

```diff
-                         return ui === Ui ? `${ui}` : `${ui} to ${Ui}`
+                         return rt === Bt ? `${rt}` : `${rt} to ${Bt}`
```

#### 2044. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21746` → after: `L21746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21746) · [Before (L21746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21746)

```diff
-                       return `x ${ei(Ui.map((ii=>Math.round(ii.centreX))))}, z ${ei(Ui.map((ii=>Math.round(ii.centreZ))))}`
+                       return `x ${kt(Bt.map((tt=>Math.round(tt.centreX))))}, z ${kt(Bt.map((tt=>Math.round(tt.centreZ))))}`
```

#### 2045. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21755` → after: `L21755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21755) · [Before (L21755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21755)

```diff
-                       }, Wi = ui.reduce(((ii, ui) => Ri(ui) < Ri(ii) ? ui : ii));
+                       }, Nt = rt.reduce(((tt, rt) => St(rt) < St(tt) ? rt : tt));
```

#### 2046. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21767` → after: `L21767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21767) · [Before (L21767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21767)

```diff
-                           for (const ei of ui) null !== ei.event && ei.words.includes(ii) && Ui.set(`${ei.category}\n${hf(ei.event)}`, ii)
+                           for (const kt of rt) null !== kt.event && kt.words.includes(tt) && Bt.set(`${kt.category}\n${cs(kt.event)}`, tt)
```

#### 2047. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21771` → after: `L21771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21771) · [Before (L21771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21771)

```diff
-                     const Vf = /^\s*,?\s*\(?\s*where\s+([^.;!?()\n]*)/i;
+                     const as = /^\s*,?\s*\(?\s*where\s+([^.;!?()\n]*)/i;
```

#### 2048. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21807` → after: `L21807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21807) · [Before (L21807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21807)

```diff
-                         const vi = 0 === ui.length ? Gi : function(ii, ui, Ui, ei) {
+                         const dt = 0 === rt.length ? Yt : function(tt, rt, Bt, kt) {
```

#### 2049. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21847` → after: `L21847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21847) · [Before (L21847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21847)

```diff
-                                       li = ii.slice(0, di) + Ti.slice(null !== (Di = null === mi || void 0 === mi ? void 0 : mi[0].length) && void 0 !== Di ? Di : 0);
+                                       Lt = tt.slice(0, Zt) + ht.slice(null !== (Ut = null === gt || void 0 === gt ? void 0 : gt[0].length) && void 0 !== Ut ? Ut : 0);
```

#### 2050. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21852` → after: `L21852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21852) · [Before (L21852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21852)

```diff
-                                         Gi = null === mi || Ui ? "" : Ri ? null !== (Zi = mi[1]) && void 0 !== Zi ? Zi : "" : `${null!==(Xi=mi[1])&&void 0!==Xi?Xi:""}, where ${ui.clusterShare}% of \`${ui.event}\` events happen`;
+                                         Yt = null === gt || Bt ? "" : St ? null !== (Mt = gt[1]) && void 0 !== Mt ? Mt : "" : `${null!==(it=gt[1])&&void 0!==it?it:""}, where ${rt.clusterShare}% of \`${rt.event}\` events happen`;
```

#### 2051. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21864-L21865` → after: `L21864-L21865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21864-L21865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21864-L21865) · [Before (L21864-L21865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21864-L21865)

```diff
-                                     gi = null !== (li = null === qi || void 0 === qi ? void 0 : qi[1]) && void 0 !== li ? li : null === (Gi = Qf.exec(ti)) || void 0 === Gi ? void 0 : Gi[1],
-                                     ri = null !== (Ii = null === (vi = Vf.exec(Ti.slice(null !== (Si = null === qi || void 0 === qi ? void 0 : qi[0].length) && void 0 !== Si ? Si : 0))) || void 0 === vi ? void 0 : vi[1]) && void 0 !== Ii ? Ii : "",
+                                     jt = null !== (Lt = null === Ot || void 0 === Ot ? void 0 : Ot[1]) && void 0 !== Lt ? Lt : null === (Yt = fs.exec(wt)) || void 0 === Yt ? void 0 : Yt[1],
+                                     Pt = null !== (Dt = null === (dt = as.exec(ht.slice(null !== (xt = null === Ot || void 0 === Ot ? void 0 : Ot[0].length) && void 0 !== xt ? xt : 0))) || void 0 === dt ? void 0 : dt[1]) && void 0 !== Dt ? Dt : "",
```

#### 2052. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21870` → after: `L21870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21870) · [Before (L21870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21870)

```diff
-                                       return Ef(ii, di, si + (null !== (ui = null === qi || void 0 === qi ? void 0 : qi[0].length) && void 0 !== ui ? ui : 0), ki, ei)
+                                       return Cs(tt, Zt, Xt + (null !== (rt = null === Ot || void 0 === Ot ? void 0 : Ot[0].length) && void 0 !== rt ? rt : 0), ct, kt)
```

#### 2053. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21904` → after: `L21904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21904) · [Before (L21904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21904)

```diff
-                                     to: ` at ${kf(mi,!1)}`,
+                                     to: ` at ${ys(gt,!1)}`,
```

#### 2054. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21980` → after: `L21980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21980) · [Before (L21980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21980)

```diff
-                             return null === ui ? null : "-" === ii.text ? -ui : ui
+                             return null === rt ? null : "-" === tt.text ? -rt : rt
```

#### 2055. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21996` → after: `L21996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L21996) · [Before (L21996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L21996)

```diff
-                             ii = ui ? ii / Wi : ii * Wi
+                             tt = rt ? tt / Nt : tt * Nt
```

#### 2056. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22007` → after: `L22007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22007) · [Before (L22007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22007)

```diff
-                             ii = ui ? ii - Ri : ii + Ri
+                             tt = rt ? tt - St : tt + St
```

#### 2057. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22012` → after: `L22012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22012) · [Before (L22012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22012)

```diff
-                       return null !== li && Ui === ui.length && Number.isFinite(li) ? li : null
+                       return null !== Lt && Bt === rt.length && Number.isFinite(Lt) ? Lt : null
```

#### 2058. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22018-L22021` → after: `L22018-L22021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22018-L22021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22018-L22021) · [Before (L22018-L22021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22018-L22021)

```diff
-                     const Kf = `\\b(${GI})\\b`,
-                       of = "`([^`\\n]+)`",
-                       Ff = new RegExp(`${Kf}${`((?:(?!\\b(?:${GI})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${of}\\s+to\\s+|${of}\\s*(?:\u2192|->)\\s*)${of}`, "gi"),
-                       xf = new RegExp(`${Kf}[*_]*\\s+${of}\\s+to\\s+${of}`, "gi"),
+                     const As = `\\b(${LD})\\b`,
+                       qs = "`([^`\\n]+)`",
+                       zs = new RegExp(`${As}${`((?:(?!\\b(?:${LD})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${qs}\\s+to\\s+|${qs}\\s*(?:\u2192|->)\\s*)${qs}`, "gi"),
+                       ls = new RegExp(`${As}[*_]*\\s+${qs}\\s+to\\s+${qs}`, "gi"),
```

#### 2059. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22038` → after: `L22038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22038) · [Before (L22038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22038)

```diff
-                         if ((null !== (ui = ii.slice(0, Gi).match(/`/g)) && void 0 !== ui ? ui : []).length % 2 === 1) return li;
+                         if ((null !== (rt = tt.slice(0, Yt).match(/`/g)) && void 0 !== rt ? rt : []).length % 2 === 1) return Lt;
```

#### 2060. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22040` → after: `L22040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22040) · [Before (L22040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22040)

```diff
-                         return null === vi || vi === li ? li : (ei++, vi)
+                         return null === dt || dt === Lt ? Lt : (kt++, dt)
```

#### 2061. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22061` → after: `L22061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22061) · [Before (L22061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22061)

```diff
-                         for (const ei of null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.constants) && void 0 !== Ui ? Ui : []) {
+                         for (const kt of null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.constants) && void 0 !== Bt ? Bt : []) {
```

#### 2062. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22074` → after: `L22074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22074) · [Before (L22074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22074)

```diff
-                             const [Ui, ei, Ri, Wi, mi, li] = ii, Gi = null !== Wi && void 0 !== Wi ? Wi : mi;
+                             const [Bt, kt, St, Nt, gt, Lt] = tt, Yt = null !== Nt && void 0 !== Nt ? Nt : gt;
```

#### 2063. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22086` → after: `L22086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22086) · [Before (L22086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22086)

```diff
-                               Ii = Af.test(Gi) ? null !== (ei = Ui.get(Gi)) && void 0 !== ei ? ei : null : Nf(mi),
+                               Dt = es.test(Yt) ? null !== (kt = Bt.get(Yt)) && void 0 !== kt ? kt : null : Ts(gt),
```

#### 2064. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22093` → after: `L22093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22093) · [Before (L22093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22093)

```diff
-                         markdown: 0 === Ri ? ii : Wi.join("\n"),
+                         markdown: 0 === St ? tt : Nt.join("\n"),
```

#### 2065. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22109` → after: `L22109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22109) · [Before (L22109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22109)

```diff
-                         return iN(ii) && (null !== (ui = ii.match(/\p{L}/gu)) && void 0 !== ui ? ui : []).length >= 4
+                         return BC(tt) && (null !== (rt = tt.match(/\p{L}/gu)) && void 0 !== rt ? rt : []).length >= 4
```

#### 2066. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22115` → after: `L22115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22115) · [Before (L22115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22115)

```diff
-                           return ii.length < Lf ? null : `${ii.replace(/\.+$/,"")}\u2026`
+                           return tt.length < tC ? null : `${tt.replace(/\.+$/,"")}\u2026`
```

#### 2067. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22120` → after: `L22120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22120) · [Before (L22120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22120)

```diff
-                         return `${(Ri>Bf/2?ei.slice(0,Ri):ei).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                         return `${(St>Rs/2?kt.slice(0,St):kt).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2068. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22123` → after: `L22123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22123) · [Before (L22123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22123)

```diff
-                         words: `"${ui}"`,
+                         words: `"${rt}"`,
```

#### 2069. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22141` → after: `L22141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22141) · [Before (L22141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22141)

```diff
-                           return null !== (ui = ii.messages) && void 0 !== ui ? ui : ii.playerText.map((ii => ({
+                           return null !== (rt = tt.messages) && void 0 !== rt ? rt : tt.playerText.map((tt => ({
```

#### 2070. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22165` → after: `L22165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22165) · [Before (L22165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22165)

```diff
-                       const Ri = UN(null !== (ui = ii.messages) && void 0 !== ui ? ui : [], (ii => {
+                       const St = SC(null !== (rt = tt.messages) && void 0 !== rt ? rt : [], (tt => {
```

#### 2071. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22176` → after: `L22176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22176) · [Before (L22176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22176)

```diff
-                       const Ui = UN(null !== (ui = ii.messages) && void 0 !== ui ? ui : [], (ii => {
+                       const Bt = SC(null !== (rt = tt.messages) && void 0 !== rt ? rt : [], (tt => {
```

#### 2072. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22189` → after: `L22189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22189) · [Before (L22189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22189)

```diff
-                       const Ui = UN(null !== (ui = ii.messages) && void 0 !== ui ? ui : [], (ii => {
+                       const Bt = SC(null !== (rt = tt.messages) && void 0 !== rt ? rt : [], (tt => {
```

#### 2073. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22206` → after: `L22206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22206) · [Before (L22206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22206)

```diff
-                             values: (null !== (ui = ii[2]) && void 0 !== ui ? ui : "").split(/,\s*/).filter((ii => "" !== ii.trim()))
+                             values: (null !== (rt = tt[2]) && void 0 !== rt ? rt : "").split(/,\s*/).filter((tt => "" !== tt.trim()))
```

#### 2074. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22210` → after: `L22210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22210) · [Before (L22210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22210)

```diff
-                       return Ui.length > 0 ? Ui : ii.events
+                       return Bt.length > 0 ? Bt : tt.events
```

#### 2075. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22229` → after: `L22229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22229) · [Before (L22229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22229)

```diff
-                           return 0 === Ui.length ? null : Ui.length < ii.length ? `${Ui.join(", ")}, \u2026` : Ui.join(", ")
+                           return 0 === Bt.length ? null : Bt.length < tt.length ? `${Bt.join(", ")}, \u2026` : Bt.join(", ")
```

#### 2076. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22232` → after: `L22232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22232) · [Before (L22232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22232)

```diff
-                         words: `(${ei})`,
+                         words: `(${kt})`,
```

#### 2077. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22259` → after: `L22259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22259) · [Before (L22259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22259)

```diff
-                         words: `${ei.replace(/(^|\s)([a-z])/g,((ii,ui,Ui)=>ui+Ui.toUpperCase()))}${/\bboss$/.test(ei)?"":" boss"}`,
+                         words: `${kt.replace(/(^|\s)([a-z])/g,((tt,rt,Bt)=>rt+Bt.toUpperCase()))}${/\bboss$/.test(kt)?"":" boss"}`,
```

#### 2078. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22268` → after: `L22268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22268) · [Before (L22268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22268)

```diff
-                       XN = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${ZN}?|(?:ROUND|MATCH|GAME)${ZN}|TIME_?LIMIT${ZN}?)$`),
+                       fC = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${WC}?|(?:ROUND|MATCH|GAME)${WC}|TIME_?LIMIT${WC}?)$`),
```

#### 2079. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22277` → after: `L22277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22277) · [Before (L22277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22277)

```diff
-                         Wi = /MS\b|MILLI/.test(Ri) || /\*\s*1000\b/.test(ui) ? ei / 1e3 : /SEC/.test(Ri) ? ei : /MIN/.test(Ri) ? 60 * ei : null;
+                         Nt = /MS\b|MILLI/.test(St) || /\*\s*1000\b/.test(rt) ? kt / 1e3 : /SEC/.test(St) ? kt : /MIN/.test(St) ? 60 * kt : null;
```

#### 2080. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22279` → after: `L22279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22279) · [Before (L22279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22279)

```diff
-                       if (Wi < 60) return `${Wi} second${1===Wi?"":"s"}`;
+                       if (Nt < 60) return `${Nt} second${1===Nt?"":"s"}`;
```

#### 2081. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22281` → after: `L22281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22281) · [Before (L22281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22281)

```diff
-                       return Number.isInteger(2 * mi) ? `${mi} minute${1===mi?"":"s"}` : null
+                       return Number.isInteger(2 * gt) ? `${gt} minute${1===gt?"":"s"}` : null
```

#### 2082. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22299` → after: `L22299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22299) · [Before (L22299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22299)

```diff
-                         words: `\`${ei} = ${Ri}\``,
+                         words: `\`${kt} = ${St}\``,
```

#### 2083. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22343-L22344` → after: `L22343-L22344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22343-L22344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22343-L22344) · [Before (L22343-L22344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22343-L22344)

```diff
-                           Pi = `${Si?"Your":"your"} ${Ii} ${Ui.words}`
-                         } else if ("boss" === ui) Pi = `${Gi} ${Ii}${Ui.words}`;
+                           nt = `${xt?"Your":"your"} ${Dt} ${Bt.words}`
+                         } else if ("boss" === rt) nt = `${Yt} ${Dt}${Bt.words}`;
```

#### 2084. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22347` → after: `L22347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22347) · [Before (L22347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22347)

```diff
-                           const ui = null !== (Ri = Ui.length) && void 0 !== Ri ? Ri : null,
+                           const rt = null !== (St = Bt.length) && void 0 !== St ? St : null,
```

#### 2085. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22349-L22352` → after: `L22349-L22352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22349-L22352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22349-L22352) · [Before (L22349-L22352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22349-L22352)

```diff
-                             Wi = null !== ei && (0, aW.d)(ii, new RegExp(`${ei.replace(".","\\.")}(?![\\d.])`), (0, aW.j)("\\d.")).length > 0;
-                           Pi = `${Gi} ${Ii} (${null===ui||Wi?Ui.words:`${Ui.words.slice(0,-1)} // ${ui}\``})`
-                         } else Pi = `${Si?"Your":"your"} ${Ii} (${Ui.words})`;
-                         return `${ii.slice(0,mi)}${Pi}${ii.slice(li)}`
+                             Nt = null !== kt && (0, zN.d)(tt, new RegExp(`${kt.replace(".","\\.")}(?![\\d.])`), (0, zN.l)("\\d.")).length > 0;
+                           nt = `${Yt} ${Dt} (${null===rt||Nt?Bt.words:`${Bt.words.slice(0,-1)} // ${rt}\``})`
+                         } else nt = `${xt?"Your":"your"} ${Dt} (${Bt.words})`;
+                         return `${tt.slice(0,gt)}${nt}${tt.slice(Lt)}`
```

#### 2086. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22424` → after: `L22424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22424) · [Before (L22424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22424)

```diff
-                       return ii.length > gN ? `${(0,xW.l)(ii,gN-1).trimEnd()}\u2026` : ii
+                       return tt.length > bC ? `${(0,qN.n)(tt,bC-1).trimEnd()}\u2026` : tt
```

#### 2087. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22429` → after: `L22429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22429) · [Before (L22429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22429)

```diff
-                       const Wi = null !== (Ui = ii.messages) && void 0 !== Ui ? Ui : [],
+                       const Nt = null !== (Bt = tt.messages) && void 0 !== Bt ? Bt : [],
```

#### 2088. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22433` → after: `L22433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22433) · [Before (L22433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22433)

```diff
-                           return void 0 === ii ? null : null !== (ui = null === (Ui = /\bapi\.(\w+)/.exec(ii)) || void 0 === Ui ? void 0 : Ui[1]) && void 0 !== ui ? ui : null
+                           return void 0 === tt ? null : null !== (rt = null === (Bt = /\bapi\.(\w+)/.exec(tt)) || void 0 === Bt ? void 0 : Bt[1]) && void 0 !== rt ? rt : null
```

#### 2089. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22435` → after: `L22435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22435) · [Before (L22435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22435)

```diff
-                       return null !== (ei = null !== (Ri = li.find((ii => /\bwelcome\b/i.test(ii.text)))) && void 0 !== Ri ? Ri : li[0]) && void 0 !== ei ? ei : null
+                       return null !== (kt = null !== (St = Lt.find((tt => /\bwelcome\b/i.test(tt.text)))) && void 0 !== St ? St : Lt[0]) && void 0 !== kt ? kt : null
```

#### 2090. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22463` → after: `L22463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22463) · [Before (L22463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22463)

```diff
-                           li = null === mi ? ui : ui.slice(mi[0].length);
+                           Lt = null === gt ? rt : rt.slice(gt[0].length);
```

#### 2091. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22465` → after: `L22465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22465) · [Before (L22465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22465)

```diff
-                           cN.test(li) || !ei.isAddStep(li) ? Wi.push(ui) : Ri || (Wi.push(`${mi[1]}${ei.change}`), Ri = !0);
+                           AC.test(Lt) || !kt.isAddStep(Lt) ? Nt.push(rt) : St || (Nt.push(`${gt[1]}${kt.change}`), St = !0);
```

#### 2092. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22468` → after: `L22468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22468) · [Before (L22468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22468)

```diff
-                         const Gi = (0, aW.y)(li, /\s+(?=[A-Z`"])/g, (0, aW.r)(".!?")).flatMap((ii => !ei.isAddSentence(ii) || cN.test(ii) ? [ii] : Ri ? [] : (Ri = !0, [ei.change])));
+                         const Yt = (0, zN.r)(Lt, /\s+(?=[A-Z`"])/g, (0, zN.p)(".!?")).flatMap((tt => !kt.isAddSentence(tt) || AC.test(tt) ? [tt] : St ? [] : (St = !0, [kt.change])));
```

#### 2093. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22480` → after: `L22480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22480) · [Before (L22480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22480)

```diff
-                       Wi[Ii] = `${CX.exec(Wi[Ii])[1]}replace the line \`${ei.replacedLine}\``;
+                       Nt[Dt] = `${NW.exec(Nt[Dt])[1]}replace the line \`${kt.replacedLine}\``;
```

#### 2094. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22490-L22491` → after: `L22490-L22491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22490-L22491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22490-L22491) · [Before (L22490-L22491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22490-L22491)

```diff
-                           const li = (null !== (Ui = vi.get(Ri)) && void 0 !== Ui ? Ui : 0) + 1;
-                           return vi.set(Ri, li), `${ei[1]}${li}${ei[3]}${ii.slice(ei[0].length)}`
+                           const Lt = (null !== (Bt = dt.get(St)) && void 0 !== Bt ? Bt : 0) + 1;
+                           return dt.set(St, Lt), `${kt[1]}${Lt}${kt[3]}${tt.slice(kt[0].length)}`
```

#### 2095. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22515-L22517` → after: `L22515-L22517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22515-L22517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22515-L22517) · [Before (L22515-L22517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22515-L22517)

```diff
-                       JN = new RegExp(`^,?\\s*(?:that|which)\\s+(${bN})(?:s|es)?\\b\\s*`, "i"),
-                       wN = new RegExp(`^,?\\s*(${bN.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
-                       BN = new RegExp(`^,?\\s*to\\s+(${bN})\\b\\s*`, "i");
+                       IC = new RegExp(`^,?\\s*(?:that|which)\\s+(${vC})(?:s|es)?\\b\\s*`, "i"),
+                       GC = new RegExp(`^,?\\s*(${vC.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
+                       RC = new RegExp(`^,?\\s*to\\s+(${vC})\\b\\s*`, "i");
```

#### 2096. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22531` → after: `L22531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22531) · [Before (L22531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22531)

```diff
-                           Ri = null !== (Ui = MN[ei]) && void 0 !== Ui ? Ui : MN[`${ei}e`];
+                           St = null !== (Bt = HC[kt]) && void 0 !== Bt ? Bt : HC[`${kt}e`];
```

#### 2097. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22564` → after: `L22564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22564) · [Before (L22564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22564)

```diff
-                         li = null !== (ui = null === (Ui = rN.exec(mi)) || void 0 === Ui ? void 0 : Ui[0]) && void 0 !== ui ? ui : "",
+                         Lt = null !== (rt = null === (Bt = mC.exec(gt)) || void 0 === Bt ? void 0 : Bt[0]) && void 0 !== rt ? rt : "",
```

#### 2098. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22566` → after: `L22566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22566) · [Before (L22566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22566)

```diff
-                         Ii = null !== (ei = null === (Ri = kN.exec(Gi)) || void 0 === Ri ? void 0 : Ri[0]) && void 0 !== ei ? ei : "";
+                         Dt = null !== (kt = null === (St = yC.exec(Yt)) || void 0 === St ? void 0 : St[0]) && void 0 !== kt ? kt : "";
```

#### 2099. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22568` → after: `L22568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22568) · [Before (L22568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22568)

```diff
-                         head: `${Wi[0]}${li}`,
+                         head: `${Nt[0]}${Lt}`,
```

#### 2100. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22579` → after: `L22579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22579) · [Before (L22579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22579)

```diff
-                       if (null === Wi || aN.test(null !== (Ui = Wi[1]) && void 0 !== Ui ? Ui : "")) return null;
+                       if (null === Nt || oC.test(null !== (Bt = Nt[1]) && void 0 !== Bt ? Bt : "")) return null;
```

#### 2101. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22583` → after: `L22583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22583) · [Before (L22583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22583)

```diff
-                       mi = mi.slice(null !== (ei = null === li || void 0 === li ? void 0 : li[0].length) && void 0 !== ei ? ei : 0);
+                       gt = gt.slice(null !== (kt = null === Lt || void 0 === Lt ? void 0 : Lt[0].length) && void 0 !== kt ? kt : 0);
```

#### 2102. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22586` → after: `L22586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22586) · [Before (L22586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22586)

```diff
-                       if (null === Gi) return /\bwelcome\b/i.test(null !== (Ii = Wi[1]) && void 0 !== Ii ? Ii : "") ? "drop" : null;
+                       if (null === Yt) return /\bwelcome\b/i.test(null !== (Dt = Nt[1]) && void 0 !== Dt ? Dt : "") ? "drop" : null;
```

#### 2103. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22588-L22589` → after: `L22588-L22589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22588-L22589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22588-L22589) · [Before (L22588-L22589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22588-L22589)

```diff
-                         Si = `change your welcome message ("${VN(ui.text)}") so it also ${Gi.verb} ${Gi.after}`;
-                       return `${Ri.head}${vi}${""===vi&&/^[A-Z]/.test(Ri.text)?`C${Si.slice(1)}`:Si}`
+                         xt = `change your welcome message ("${aC(rt.text)}") so it also ${Yt.verb} ${Yt.after}`;
+                       return `${St.head}${dt}${""===dt&&/^[A-Z]/.test(St.text)?`C${xt.slice(1)}`:xt}`
```

#### 2104. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22606` → after: `L22606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22606) · [Before (L22606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22606)

```diff
-                       const Gi = (null !== (ei = null !== (Ri = null !== (Wi = li[1]) && void 0 !== Wi ? Wi : li[2]) && void 0 !== Ri ? Ri : li[3]) && void 0 !== ei ? ei : li[4]).trim(),
+                       const Yt = (null !== (kt = null !== (St = null !== (Nt = Lt[1]) && void 0 !== Nt ? Nt : Lt[2]) && void 0 !== St ? St : Lt[3]) && void 0 !== kt ? kt : Lt[4]).trim(),
```

#### 2105. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22617` → after: `L22617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22617) · [Before (L22617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22617)

```diff
-                       return null === Si ? "drop" : `${mi.head}Your shop already has "${Gi}": make it ${Ry[Si[1].toLowerCase()]}${vi.slice(Si[0].length)}`
+                       return null === xt ? "drop" : `${gt.head}Your shop already has "${Yt}": make it ${gV[xt[1].toLowerCase()]}${dt.slice(xt[0].length)}`
```

#### 2106. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22628-L22629` → after: `L22628-L22629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22628-L22629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22628-L22629) · [Before (L22628-L22629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22628-L22629)

```diff
-                       const Gi = jN(null !== (Ui = null !== (ei = null !== (Ri = li[1]) && void 0 !== Ri ? Ri : li[2]) && void 0 !== ei ? ei : li[3]) && void 0 !== Ui ? Ui : li[4]),
-                         Ii = (null !== (Wi = ui.calls) && void 0 !== Wi ? Wi : []).flatMap((ii => {
+                       const Yt = FC(null !== (Bt = null !== (kt = null !== (St = Lt[1]) && void 0 !== St ? St : Lt[2]) && void 0 !== kt ? kt : Lt[3]) && void 0 !== Bt ? Bt : Lt[4]),
+                         Dt = (null !== (Nt = rt.calls) && void 0 !== Nt ? Nt : []).flatMap((tt => {
```

#### 2107. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22631` → after: `L22631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22631) · [Before (L22631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22631)

```diff
-                           return "giveItem" === ii.name && jN(null !== (ui = ii.strings[0]) && void 0 !== ui ? ui : "") === Gi ? [(0, HS.h)(ii.where)] : []
+                           return "giveItem" === tt.name && FC(null !== (rt = tt.strings[0]) && void 0 !== rt ? rt : "") === Yt ? [(0, ax.h)(tt.where)] : []
```

#### 2108. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22638` → after: `L22638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22638) · [Before (L22638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22638)

```diff
-                       return Ii.length > 0 && (0 === vi.size ? !Si : [...vi].every((ii => Ii.includes(ii))))
+                       return Dt.length > 0 && (0 === dt.size ? !xt : [...dt].every((tt => Dt.includes(tt))))
```

#### 2109. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22647` → after: `L22647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22647) · [Before (L22647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22647)

```diff
-                       const li = (null !== (Ui = ui.calls) && void 0 !== Ui ? Ui : []).filter((ii => ii.strings.some((ii => /leaderboard/i.test(ii)))));
+                       const Lt = (null !== (Bt = rt.calls) && void 0 !== Bt ? Bt : []).filter((tt => tt.strings.some((tt => /leaderboard/i.test(tt)))));
```

#### 2110. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22651-L22652` → after: `L22651-L22652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22651-L22652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22651-L22652) · [Before (L22651-L22652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22651-L22652)

```diff
-                         return /\bkills?\s*:/i.test(null !== (ui = ii.line) && void 0 !== ui ? ui : "")
-                       })) || (null !== (Gi = ui.messages) && void 0 !== Gi ? Gi : []).some((ii => {
+                         return /\bkills?\s*:/i.test(null !== (rt = tt.line) && void 0 !== rt ? rt : "")
+                       })) || (null !== (Yt = rt.messages) && void 0 !== Yt ? Yt : []).some((tt => {
```

#### 2111. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22661` → after: `L22661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22661) · [Before (L22661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22661)

```diff
-                         return (null !== (ui = ii.line) && void 0 !== ui ? ui : "").toLowerCase().includes(Ii)
+                         return (null !== (rt = tt.line) && void 0 !== rt ? rt : "").toLowerCase().includes(Dt)
```

#### 2112. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22668` → after: `L22668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22668) · [Before (L22668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22668)

```diff
-                       if (null === ui || void 0 === ui || ii.length > xW.q) return {
+                       if (null === rt || void 0 === rt || tt.length > qN.t) return {
```

#### 2113. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22690` → after: `L22690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22690) · [Before (L22690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22690)

```diff
-                             Di = null !== vi && /^\s*;?\s*(?:\/\/.*)?$/.test(Pi) ? (0, XO.e)(vi[Ii], new Map) : null,
+                             Ut = null !== dt && /^\s*;?\s*(?:\/\/.*)?$/.test(nt) ? (0, ZQ.d)(dt[Dt], new Map) : null,
```

#### 2114. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22694` → after: `L22694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22694) · [Before (L22694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22694)

```diff
-                           if ((0, XO.c)(Zi, Xi.text)) return null;
+                           if ((0, ZQ.b)(Mt, it.text)) return null;
```

#### 2115. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22698` → after: `L22698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22698) · [Before (L22698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22698)

```diff
-                             di = NN.test(`${Qi}\n${zi}`) || "" !== Yi && Yi === KN(Xi.text),
+                             Zt = TC.test(`${Wt}\n${ft}`) || "" !== Kt && Kt === JC(it.text),
```

#### 2116. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22701` → after: `L22701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22701) · [Before (L22701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22701)

```diff
-                           const Oi = di ? Zi.trim() : /[.!?]$/.test(Xi.text.trim()) ? `${Xi.text.trim()} ${si}` : `${Xi.text.trim()}. ${si}`,
+                           const Qt = Zt ? Mt.trim() : /[.!?]$/.test(it.text.trim()) ? `${it.text.trim()} ${Xt}` : `${it.text.trim()}. ${Xt}`,
```

#### 2117. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22705-L22706` → after: `L22705-L22706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22705-L22706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22705-L22706) · [Before (L22705-L22706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22705-L22706)

```diff
-                             gi = `${Xi.line.slice(0,Ti.start)}${(0,xW.W)(Oi,Ti.quote)}${Xi.line.slice(Ti.end)}`,
-                             ri = `Change your welcome message ("${VN(Xi.text)}") to "${Oi}".`,
+                             jt = `${it.line.slice(0,ht.start)}${(0,qN.W)(Qt,ht.quote)}${it.line.slice(ht.end)}`,
+                             Pt = `Change your welcome message ("${aC(it.text)}") to "${Qt}".`,
```

#### 2118. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22714` → after: `L22714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22714) · [Before (L22714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22714)

```diff
-                             newCode: [`${qi}${gi}`],
+                             newCode: [`${Ot}${jt}`],
```

#### 2119. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22737` → after: `L22737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22737) · [Before (L22737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22737)

```diff
-                         if (vG.test(ii) && (Pi = !Pi), !Pi && /^##\s/.test(ii) && (vi = Yi, Si = /track|measure/i.test(ii)), null !== li && Yi === li.start) Ii.set(vi, (null !== (Xi = Ii.get(vi)) && void 0 !== Xi ? Xi : 0) + 1);
+                         if (DY.test(tt) && (nt = !nt), !nt && /^##\s/.test(tt) && (dt = Kt, xt = /track|measure/i.test(tt)), null !== Lt && Kt === Lt.start) Dt.set(dt, (null !== (it = Dt.get(dt)) && void 0 !== it ? it : 0) + 1);
```

#### 2120. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22743` → after: `L22743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22743) · [Before (L22743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22743)

```diff
-                         if (Ii.set(vi, (null !== (Di = Ii.get(vi)) && void 0 !== Di ? Di : 0) + 1), null !== li && Yi > li.start && Yi < li.end && /^\s*\d+[.)]/.test(ii)) {
+                         if (Dt.set(dt, (null !== (Ut = Dt.get(dt)) && void 0 !== Ut ? Ut : 0) + 1), null !== Lt && Kt > Lt.start && Kt < Lt.end && /^\s*\d+[.)]/.test(tt)) {
```

#### 2121. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22750-L22751` → after: `L22750-L22751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22750-L22751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22750-L22751) · [Before (L22750-L22751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22750-L22751)

```diff
-                           di = null !== (Zi = null !== Wi && void 0 !== Wi ? Wi : Qi) && void 0 !== Zi ? Zi : null === zi ? null : "drop",
-                           si = null !== Wi ? "drop" === Wi ? "welcomeDropped" : "welcomeIdea" : null !== Qi ? "drop" === Qi ? "shopDropped" : "shopItem" : null !== zi && void 0 !== zi ? zi : "givenDropped";
+                           Zt = null !== (Mt = null !== Nt && void 0 !== Nt ? Nt : Wt) && void 0 !== Mt ? Mt : null === ft ? null : "drop",
+                           Xt = null !== Nt ? "drop" === Nt ? "welcomeDropped" : "welcomeIdea" : null !== Wt ? "drop" === Wt ? "shopDropped" : "shopItem" : null !== ft && void 0 !== ft ? ft : "givenDropped";
```

#### 2122. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22763` → after: `L22763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22763) · [Before (L22763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22763)

```diff
-                         if ("drop" === Yi.to) Qi.set(Yi.section, (null !== (zi = Qi.get(Yi.section)) && void 0 !== zi ? zi : 0) + 1)
+                         if ("drop" === Kt.to) Wt.set(Kt.section, (null !== (ft = Wt.get(Kt.section)) && void 0 !== ft ? ft : 0) + 1)
```

#### 2123. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22815-L22816` → after: `L22815-L22816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22815-L22816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22815-L22816) · [Before (L22815-L22816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22815-L22816)

```diff
-                       const Ui = (0, xW.f)(ui);
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Ui}(?![\\p{L}\\p{N}])`, "iu").test(ii)
+                       const Bt = (0, qN.i)(rt);
+                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Bt}(?![\\p{L}\\p{N}])`, "iu").test(tt)
```

#### 2124. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22829-L22830` → after: `L22829-L22830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22829-L22830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22829-L22830) · [Before (L22829-L22830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22829-L22830)

```diff
-                           for (const [mi] of(0, aW.d)(ii, /\/[a-z][\w-]*/gi, (0, aW.j)("\\w/"))) ei.push(mi);
-                         const Ri = (null !== (Ui = ui.calls) && void 0 !== Ui ? Ui : []).flatMap((ii => /^createShopItem/.test(ii.name) && void 0 !== ii.strings[0] ? [ii.strings[0]] : [])),
+                           for (const [gt] of(0, zN.d)(tt, /\/[a-z][\w-]*/gi, (0, zN.l)("\\w/"))) kt.push(gt);
+                         const St = (null !== (Bt = rt.calls) && void 0 !== Bt ? Bt : []).flatMap((tt => /^createShopItem/.test(tt.name) && void 0 !== tt.strings[0] ? [tt.strings[0]] : [])),
```

#### 2125. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22844` → after: `L22844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22844) · [Before (L22844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22844)

```diff
-                       return ii.length > Qy ? `${ii.slice(0,Qy-1).trimEnd()}\u2026` : ii
+                       return tt.length > KV ? `${tt.slice(0,KV-1).trimEnd()}\u2026` : tt
```

#### 2126. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22848` → after: `L22848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22848) · [Before (L22848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22848)

```diff
-                       return /[.!?]$/.test(ii.trim()) ? ii.trim() : `${ii.trim()}.`
+                       return /[.!?]$/.test(tt.trim()) ? tt.trim() : `${tt.trim()}.`
```

#### 2127. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22861-L22863` → after: `L22861-L22863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22861-L22863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22861-L22863) · [Before (L22861-L22863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22861-L22863)

```diff
-                             mi = Wi[1][0] === Wi[1][0].toUpperCase() ? `${ei[0].toUpperCase()}${ei.slice(1)}` : ei,
-                             li = `${null!==(Ui=Wi[2])&&void 0!==Ui?Ui:""}${Wi[3]}`;
-                           return `${ii.slice(0,Wi.index)}${mi} "${ui}" to your ${li}${ii.slice(Wi.index+Wi[0].length)}`
+                             gt = Nt[1][0] === Nt[1][0].toUpperCase() ? `${kt[0].toUpperCase()}${kt.slice(1)}` : kt,
+                             Lt = `${null!==(Bt=Nt[2])&&void 0!==Bt?Bt:""}${Nt[3]}`;
+                           return `${tt.slice(0,Nt.index)}${gt} "${rt}" to your ${Lt}${tt.slice(Nt.index+Nt[0].length)}`
```

#### 2128. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22885` → after: `L22885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22885) · [Before (L22885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22885)

```diff
-                         Di = null !== vi && /^\s*;?\s*(?:\/\/.*)?$/.test(Pi) ? (0, XO.e)(vi[Ii], new Map) : null,
+                         Ut = null !== dt && /^\s*;?\s*(?:\/\/.*)?$/.test(nt) ? (0, ZQ.d)(dt[Dt], new Map) : null,
```

#### 2129. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22890` → after: `L22890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22890) · [Before (L22890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22890)

```diff
-                         const li = (null !== (ei = ui.messages) && void 0 !== ei ? ei : []).filter((ii => void 0 !== ii.line && null !== qy(ii.line, ii.text) && !ii.text.includes("\u2026"))),
+                         const Lt = (null !== (kt = rt.messages) && void 0 !== kt ? kt : []).filter((tt => void 0 !== tt.line && null !== PV(tt.line, tt.text) && !tt.text.includes("\u2026"))),
```

#### 2130. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22895` → after: `L22895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22895) · [Before (L22895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22895)

```diff
-                           return null !== (Ii = li.find((ui => ui.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === ii))) && void 0 !== Ii ? Ii : null
+                           return null !== (Dt = Lt.find((rt => rt.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === tt))) && void 0 !== Dt ? Dt : null
```

#### 2131. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22899` → after: `L22899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22899) · [Before (L22899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22899)

```diff
-                         const Si = li.filter((ii => (0, HS.h)(ii.where) === vi && new RegExp(`\\bapi\\.${Ui}\\s*\\(`).test(ii.line))),
+                         const xt = Lt.filter((tt => (0, ax.h)(tt.where) === dt && new RegExp(`\\bapi\\.${Bt}\\s*\\(`).test(tt.line))),
```

#### 2132. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22907` → after: `L22907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22907) · [Before (L22907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22907)

```diff
-                       if (0 === di.length || !Yy.test(`${zi}\n${Yi}`)) return null;
+                       if (0 === Zt.length || !XV.test(`${ft}\n${Kt}`)) return null;
```

#### 2133. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22909` → after: `L22909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22909) · [Before (L22909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22909)

```diff
-                       if ("" === si || (0, XO.c)(si, Qi.text)) return null;
+                       if ("" === Xt || (0, ZQ.b)(Xt, Wt.text)) return null;
```

#### 2134. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22912` → after: `L22912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22912) · [Before (L22912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22912)

```diff
-                           if (null === Ui) return `${ky(ii)} ${ky(ui)}`;
+                           if (null === Bt) return `${yV(tt)} ${yV(rt)}`;
```

#### 2135. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22914` → after: `L22914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22914) · [Before (L22914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22914)

```diff
-                           return "" === ei ? `${Ui[1]} ${ky(ui)}` : `${Ui[1]} ${ky(ui)} ${ei}`
+                           return "" === kt ? `${Bt[1]} ${yV(rt)}` : `${Bt[1]} ${yV(rt)} ${kt}`
```

#### 2136. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22918-L22919` → after: `L22918-L22919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22918-L22919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22918-L22919) · [Before (L22918-L22919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22918-L22919)

```diff
-                         qi = `${Qi.line.slice(0,ti.start)}${(0,xW.W)(Oi,ti.quote)}${Qi.line.slice(ti.end)}`,
-                         gi = `Change your ${/\bwelcome\b/i.test(Qi.text)?`welcome message ("${ry(Qi.text)}")`:`"${ry(Qi.text)}" message in ${(0,HS.h)(Qi.where)}`} so it also says "${si}".`,
+                         Ot = `${Wt.line.slice(0,wt.start)}${(0,qN.W)(Qt,wt.quote)}${Wt.line.slice(wt.end)}`,
+                         jt = `Change your ${/\bwelcome\b/i.test(Wt.text)?`welcome message ("${mV(Wt.text)}")`:`"${mV(Wt.text)}" message in ${(0,ax.h)(Wt.where)}`} so it also says "${Xt}".`,
```

#### 2137. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22928` → after: `L22928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22928) · [Before (L22928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22928)

```diff
-                         newCode: [`${Ti}${qi}`],
+                         newCode: [`${ht}${Ot}`],
```

#### 2138. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22936` → after: `L22936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22936) · [Before (L22936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22936)

```diff
-                         null !== ui && null !== ei && (ii[ji] = `${ui[0]}${ei[1]}${gi}`)
+                         null !== rt && null !== kt && (tt[bt] = `${rt[0]}${kt[1]}${jt}`)
```

#### 2139. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22954` → after: `L22954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22954) · [Before (L22954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22954)

```diff
-                       const [, Ri, Wi, mi, li, Gi] = ei, Ii = (null !== (Ui = ui.messages) && void 0 !== Ui ? Ui : []).find((ii => Ty(ii.text) === Ty(li)));
+                       const [, St, Nt, gt, Lt, Yt] = kt, Dt = (null !== (Bt = rt.messages) && void 0 !== Bt ? Bt : []).find((tt => jV(tt.text) === jV(Lt)));
```

#### 2140. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22957` → after: `L22957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22957) · [Before (L22957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22957)

```diff
-                       if (0 === vi.length || (0, XO.c)(mi, Ii.text)) return null;
+                       if (0 === dt.length || (0, ZQ.b)(gt, Dt.text)) return null;
```

#### 2141. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22959` → after: `L22959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22959) · [Before (L22959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22959)

```diff
-                         to: `${Ri}${Wi}hange your "${li}" message in ${(0,HS.h)(Ii.where)} so it also says "${mi}"${Gi}`,
+                         to: `${St}${Nt}hange your "${Lt}" message in ${(0,ax.h)(Dt.where)} so it also says "${gt}"${Yt}`,
```

#### 2142. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22965` → after: `L22965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22965) · [Before (L22965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22965)

```diff
-                       Ny = new RegExp(`\\b(?:the|your)\\s+(${[...Ey,...fy].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
+                       TV = new RegExp(`\\b(?:the|your)\\s+(${[...CV,...VV].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
```

#### 2143. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22994` → after: `L22994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L22994) · [Before (L22994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L22994)

```diff
-                       const ei = null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.messageOrders) && void 0 !== Ui ? Ui : [];
+                       const kt = null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.messageOrders) && void 0 !== Bt ? Bt : [];
```

#### 2144. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23062` → after: `L23062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23062) · [Before (L23062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23062)

```diff
-                       return `(?:\\b${ii}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${ii}s?\\b)`
+                       return `(?:\\b${tt}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${tt}s?\\b)`
```

#### 2145. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23100` → after: `L23100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23100) · [Before (L23100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23100)

```diff
-                       return "final" === ii ? "final\\s+wave" : (0, xW.f)(ii)
+                       return "final" === tt ? "final\\s+wave" : (0, qN.i)(tt)
```

#### 2146. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23107-L23110` → after: `L23107-L23110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23107-L23110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23107-L23110) · [Before (L23107-L23110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23107-L23110)

```diff
-                         mi = `[\\w'\u2019-]+${Wi}`,
-                         li = `(?:['\u2019]s)?${Wi}(?:${mi}){0,${Jy}}?`,
-                         Gi = new RegExp(`(?:^|[^\\w-])${ei}(?![\\w-])${li}${Ri}|${Ri}${li}(?:${mi})?${ei}(?![\\w-])`, "i");
-                       return (0, xW.o)(ii).some((ii => Gi.test(ii)))
+                         gt = `[\\w'\u2019-]+${Nt}`,
+                         Lt = `(?:['\u2019]s)?${Nt}(?:${gt}){0,${IV}}?`,
+                         Yt = new RegExp(`(?:^|[^\\w-])${kt}(?![\\w-])${Lt}${St}|${St}${Lt}(?:${gt})?${kt}(?![\\w-])`, "i");
+                       return (0, qN.p)(tt).some((tt => Yt.test(tt)))
```

#### 2147. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23114-L23115` → after: `L23114-L23115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23114-L23115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23114-L23115) · [Before (L23114-L23115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23114-L23115)

```diff
-                       const Ui = new RegExp(`\\b(${ui})\\s+\\d+`, "i").exec(ii);
-                       return null === Ui ? ui : Ui[1]
+                       const Bt = new RegExp(`\\b(${rt})\\s+\\d+`, "i").exec(tt);
+                       return null === Bt ? rt : Bt[1]
```

#### 2148. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23120` → after: `L23120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23120) · [Before (L23120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23120)

```diff
-                       return (null !== (ui = null === ii || void 0 === ii ? void 0 : ii.ordinals) && void 0 !== ui ? ui : []).filter((ii => /^[a-z]{3,20}$/.test(ii.thing)))
+                       return (null !== (rt = null === tt || void 0 === tt ? void 0 : tt.ordinals) && void 0 !== rt ? rt : []).filter((tt => /^[a-z]{3,20}$/.test(tt.thing)))
```

#### 2149. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23138` → after: `L23138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23138) · [Before (L23138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23138)

```diff
-                         const ui = `${Gi.unit}\n${Gi.n}`;
+                         const rt = `${Yt.unit}\n${Yt.n}`;
```

#### 2150. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23141-L23143` → after: `L23141-L23143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23141-L23143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23141-L23143) · [Before (L23141-L23143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23141-L23143)

```diff
-                           Ii = new RegExp(`(?:^|[^\\w-])${My}\\s+(?:the|your)\\s+${Ay}$`, "i"),
-                           vi = new RegExp(`${ei}(?![\\w-])`, "gi"),
-                           Si = "final" === Gi.thing ? ` (${uK(ii,Gi.unit)} ${Gi.n})` : ` ${"round"===Gi.unit?"in":"on"} ${uK(ii,Gi.unit)} ${Gi.n}`,
+                           Dt = new RegExp(`(?:^|[^\\w-])${HV}\\s+(?:the|your)\\s+${eV}$`, "i"),
+                           dt = new RegExp(`${kt}(?![\\w-])`, "gi"),
+                           xt = "final" === Yt.thing ? ` (${kT(tt,Yt.unit)} ${Yt.n})` : ` ${"round"===Yt.unit?"in":"on"} ${kT(tt,Yt.unit)} ${Yt.n}`,
```

#### 2151. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23145-L23146` → after: `L23145-L23146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23145-L23146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23145-L23146) · [Before (L23145-L23146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23145-L23146)

```diff
-                           Di = new RegExp(`(?:^|[^\\d.,])${Gi.n}(?!\\d|[.,]\\d)`),
-                           Zi = Ly(Ri, Wi, vi, (0, aW.j)("\\w-"));
+                           Ut = new RegExp(`(?:^|[^\\d.,])${Yt.n}(?!\\d|[.,]\\d)`),
+                           Mt = tT(St, Nt, dt, (0, zN.l)("\\w-"));
```

#### 2152. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23153` → after: `L23153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23153) · [Before (L23153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23153)

```diff
-                         Ui.has(Xi) || !Ii.test(Yi.slice(0, Qi)) || /^(?:['\u2019]s\b|-)/.test(Yi.slice(di)) || Di.test(Yi.slice(si, Oi)) || Pi.test(Yi.slice(di, Oi)) || !by.test(Yi.slice(di)) || (Ri[Xi] = `${Yi.slice(0,di)}${Si}${Yi.slice(di)}`, mi.push({
+                         Bt.has(it) || !Dt.test(Kt.slice(0, Wt)) || /^(?:['\u2019]s\b|-)/.test(Kt.slice(Zt)) || Ut.test(Kt.slice(Xt, Qt)) || nt.test(Kt.slice(Zt, Qt)) || !vV.test(Kt.slice(Zt)) || (St[it] = `${Kt.slice(0,Zt)}${xt}${Kt.slice(Zt)}`, gt.push({
```

#### 2153. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23155` → after: `L23155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23155) · [Before (L23155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23155)

```diff
-                           text: `${Yi.slice(Qi,di)}${Si}`
+                           text: `${Kt.slice(Wt,Zt)}${xt}`
```

#### 2154. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23159` → after: `L23159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23159) · [Before (L23159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23159)

```diff
-                         markdown: 0 === mi.length ? ii : Ri.join("\n"),
+                         markdown: 0 === gt.length ? tt : St.join("\n"),
```

#### 2155. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23198` → after: `L23198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23198) · [Before (L23198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23198)

```diff
-                         sections: ii.sections.map(((ii, ui) => vi[ui + 1] === ii.markdown ? ii : {
+                         sections: tt.sections.map(((tt, rt) => dt[rt + 1] === tt.markdown ? tt : {
```

#### 2156. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23208` → after: `L23208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23208) · [Before (L23208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23208)

```diff
-                         Ri = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.ordinals) && void 0 !== Ui ? Ui : [],
+                         St = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.ordinals) && void 0 !== Bt ? Bt : [],
```

#### 2157. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23214` → after: `L23214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23214) · [Before (L23214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23214)

```diff
-                           return `${ui}\n${Ui}`
+                           return `${rt}\n${Bt}`
```

#### 2158. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23228` → after: `L23228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23228) · [Before (L23228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23228)

```diff
-                         })).filter((ii => "final" !== ii)), vi = Ii.includes("boss") ? "boss" : null !== (mi = Ii[0]) && void 0 !== mi ? mi : null;
+                         })).filter((tt => "final" !== tt)), dt = Dt.includes("boss") ? "boss" : null !== (gt = Dt[0]) && void 0 !== gt ? gt : null;
```

#### 2159. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23237` → after: `L23237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23237) · [Before (L23237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23237)

```diff
-                           const Ui = Gi ? `${ui("your last")} ${ii}, ${ui("with the")} ${vi}` : `${ui("your")} ${vi} ${ii}`;
+                           const Bt = Yt ? `${rt("your last")} ${tt}, ${rt("with the")} ${dt}` : `${rt("your")} ${dt} ${tt}`;
```

#### 2160. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23243-L23244` → after: `L23243-L23244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23243-L23244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23243-L23244) · [Before (L23243-L23244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23243-L23244)

```diff
-                           paren: `${ui("your last")} ${ii}`,
-                           inline: `${ui("your last")} ${ii}`
+                           paren: `${rt("your last")} ${tt}`,
+                           inline: `${rt("your last")} ${tt}`
```

#### 2161. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23252-L23253` → after: `L23252-L23253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23252-L23253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23252-L23253) · [Before (L23252-L23253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23252-L23253)

```diff
-                       return 0 === ui.size ? [...ii] : ii.map((ii => "string" !== typeof ii ? ii : ii.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((ii, ei, Ri, Wi) => {
-                         const mi = `${ei.toLowerCase()}\n${Ri}`,
+                       return 0 === rt.size ? [...tt] : tt.map((tt => "string" !== typeof tt ? tt : tt.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((tt, kt, St, Nt) => {
+                         const gt = `${kt.toLowerCase()}\n${St}`,
```

#### 2162. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23255` → after: `L23255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23255) · [Before (L23255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23255)

```diff
-                         return void 0 === li || Ui.has(mi) || null !== Wi && void 0 !== Wi && Wi.includes("\u2192") ? ii : (Ui.add(mi), void 0 === Wi ? `${ei} ${Ri} (${li.paren})` : `${ei} ${Ri}, ${li.inline}${Wi}`)
+                         return void 0 === Lt || Bt.has(gt) || null !== Nt && void 0 !== Nt && Nt.includes("\u2192") ? tt : (Bt.add(gt), void 0 === Nt ? `${kt} ${St} (${Lt.paren})` : `${kt} ${St}, ${Lt.inline}${Nt}`)
```

#### 2163. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23350-L23351` → after: `L23350-L23351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23350-L23351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23350-L23351) · [Before (L23350-L23351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23350-L23351)

```diff
-                       const Ui = (0, xW.f)(ui);
-                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${Ui}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${Ui}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(ii.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                       const Bt = (0, qN.i)(rt);
+                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${Bt}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${Bt}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(tt.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2164. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23356` → after: `L23356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23356) · [Before (L23356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23356)

```diff
-                       return new RegExp(`(?:^|\\W)${(0,xW.f)(ui)}(?![\\w])`).test(ii)
+                       return new RegExp(`(?:^|\\W)${(0,qN.i)(rt)}(?![\\w])`).test(tt)
```

#### 2165. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23392` → after: `L23392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23392) · [Before (L23392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23392)

```diff
-                         } = Ii[0], Pi = vi.split(".").pop(), Di = /(?:ms|millis?)$/i.test(Pi) || /\*\s*1000$/.test(Si) ? zN(/ms$/i.test(Pi) ? Pi : `${Pi}_MS`, Si.trim()) : null, Zi = null === Di ? null : /^[\d.]+/.exec(Di)[0];
+                         } = Dt[0], nt = dt.split(".").pop(), Ut = /(?:ms|millis?)$/i.test(nt) || /\*\s*1000$/.test(xt) ? ZC(/ms$/i.test(nt) ? nt : `${nt}_MS`, xt.trim()) : null, Mt = null === Ut ? null : /^[\d.]+/.exec(Ut)[0];
```

#### 2166. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23403` → after: `L23403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23403) · [Before (L23403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23403)

```diff
-                             return `${ii} (\`${vi}${Wi?"":` = ${Si.trim()}${null===Di?"":` // ${Di}`}`}\`)`
+                             return `${tt} (\`${dt}${Nt?"":` = ${xt.trim()}${null===Ut?"":` // ${Ut}`}`}\`)`
```

#### 2167. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23414` → after: `L23414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23414) · [Before (L23414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23414)

```diff
-                         const ei = null !== (Ui = ii.calls) && void 0 !== Ui ? Ui : null;
+                         const kt = null !== (Bt = tt.calls) && void 0 !== Bt ? Bt : null;
```

#### 2168. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23486` → after: `L23486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23486) · [Before (L23486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23486)

```diff
-                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${ii}\\b(?!\\s*-)`, "i"),
+                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${tt}\\b(?!\\s*-)`, "i"),
```

#### 2169. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23496` → after: `L23496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23496) · [Before (L23496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23496)

```diff
-                             return [/^[A-Z]/.test(ei) ? `${Ii[0].toUpperCase()}${Ii.slice(1)}` : Ii, ...Ri, Wi].join(" ")
+                             return [/^[A-Z]/.test(kt) ? `${Dt[0].toUpperCase()}${Dt.slice(1)}` : Dt, ...St, Nt].join(" ")
```

#### 2170. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23518` → after: `L23518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23518) · [Before (L23518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23518)

```diff
-                           return [`\`${ui}\``, `${ui}:`, `"${ui}"`, `${ui} event`]
+                           return [`\`${rt}\``, `${rt}:`, `"${rt}"`, `${rt} event`]
```

#### 2171. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23526` → after: `L23526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23526) · [Before (L23526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23526)

```diff
-                         rewrite: ii => `${ii} (logged as \`${mi}\`)`
+                         rewrite: tt => `${tt} (logged as \`${gt}\`)`
```

#### 2172. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23534` → after: `L23534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23534) · [Before (L23534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23534)

```diff
-                         rewrite: ii => `${ii} (logged as \`${li}\`)`
+                         rewrite: tt => `${tt} (logged as \`${Lt}\`)`
```

#### 2173. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23554` → after: `L23554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23554) · [Before (L23554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23554)

```diff
-                             return ui.includes(ei) ? `${Ui} (logged as \`${ii}: ${ei}\`)` : null
+                             return rt.includes(kt) ? `${Bt} (logged as \`${tt}: ${kt}\`)` : null
```

#### 2174. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23572` → after: `L23572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23572) · [Before (L23572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23572)

```diff
-                         if (null !== li && li !== ei[0]) return `${ii.slice(0,Ri)}${li}${ii.slice(Wi)}`
+                         if (null !== Lt && Lt !== kt[0]) return `${tt.slice(0,St)}${Lt}${tt.slice(Nt)}`
```

#### 2175. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23623-L23627` → after: `L23623-L23627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23623-L23627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23623-L23627) · [Before (L23623-L23627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23623-L23627)

```diff
-                       hK = new RegExp(String.raw`(${qK})\s*,\s*(${qK})\s*,\s*(${qK})(?![\w.])`, "g"),
-                       gK = (0, aW.j)("\\w."),
-                       rK = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${qK}|x)(\s*,\s*)(${qK}|y)(\s*,\s*)(${qK}|z)(\s*\]?\s*\))`, "g"),
-                       kK = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${qK}|x)(\s*,\s*)(${qK}|y)(\s*,\s*)(${qK}|z)(\s*\]?\s*,)`, "g"),
-                       jK = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${qK})\s*,\s*(${qK})\s*,\s*(${qK})\s*\]`),
+                       cT = new RegExp(String.raw`(${PT})\s*,\s*(${PT})\s*,\s*(${PT})(?![\w.])`, "g"),
+                       bT = (0, zN.l)("\\w."),
+                       mT = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${PT}|x)(\s*,\s*)(${PT}|y)(\s*,\s*)(${PT}|z)(\s*\]?\s*\))`, "g"),
+                       yT = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${PT}|x)(\s*,\s*)(${PT}|y)(\s*,\s*)(${PT}|z)(\s*\]?\s*,)`, "g"),
+                       FT = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${PT})\s*,\s*(${PT})\s*,\s*(${PT})\s*\]`),
```

#### 2176. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23659` → after: `L23659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23659) · [Before (L23659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23659)

```diff
-                             const Wi = null !== (Ri = Ui.get(ii)) && void 0 !== Ri ? Ri : new Map;
+                             const Nt = null !== (St = Bt.get(tt)) && void 0 !== St ? St : new Map;
```

#### 2177. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23674` → after: `L23674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23674) · [Before (L23674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23674)

```diff
-                           for (const Wi of [...ii.callbacks, ...null !== (Ui = ii.functions) && void 0 !== Ui ? Ui : []]) {
+                           for (const Nt of [...tt.callbacks, ...null !== (Bt = tt.functions) && void 0 !== Bt ? Bt : []]) {
```

#### 2178. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23697` → after: `L23697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23697) · [Before (L23697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23697)

```diff
-                             of [...null !== (ei = ii.messages) && void 0 !== ei ? ei : [], ...null !== (Ri = ii.calls) && void 0 !== Ri ? Ri : []]) {
+                             of [...null !== (kt = tt.messages) && void 0 !== kt ? kt : [], ...null !== (St = tt.calls) && void 0 !== St ? St : []]) {
```

#### 2179. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23706` → after: `L23706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23706) · [Before (L23706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23706)

```diff
-                             text: `${Wi.name} = ${Wi.value}`,
+                             text: `${Nt.name} = ${Nt.value}`,
```

#### 2180. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23722` → after: `L23722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23722) · [Before (L23722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23722)

```diff
-                             test: `${null!==mi&&void 0!==mi?mi:""} ${Ri.slice(0,ii.index)}`,
+                             test: `${null!==gt&&void 0!==gt?gt:""} ${St.slice(0,tt.index)}`,
```

#### 2181. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23726` → after: `L23726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23726) · [Before (L23726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23726)

```diff
-                             test: `${null!==mi&&void 0!==mi?mi:""} ${Ui[1]}`,
+                             test: `${null!==gt&&void 0!==gt?gt:""} ${Bt[1]}`,
```

#### 2182. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23732` → after: `L23732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23732) · [Before (L23732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23732)

```diff
-                         ei(Ii ? oK(Gi.test, !1) : null !== vi && void 0 !== vi ? vi : oK(Wi, !1), Gi.position, Wi)
+                         kt(Dt ? qT(Yt.test, !1) : null !== dt && void 0 !== dt ? dt : qT(Nt, !1), Yt.position, Nt)
```

#### 2183. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23750-L23752` → after: `L23750-L23752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23750-L23752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23750-L23752) · [Before (L23750-L23752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23750-L23752)

```diff
-                             if (null === ii || "" === ii[1] || !new RegExp(`^${qK}$`).test(mi)) continue;
-                             const li = null !== (ei = ui.get(ii[1])) && void 0 !== ei ? ei : {};
-                             li[ii[2].toLowerCase()] = mi, ui.set(ii[1], li), Ui.set(ii[1], [...null !== (Ri = Ui.get(ii[1])) && void 0 !== Ri ? Ri : [], Wi])
+                             if (null === tt || "" === tt[1] || !new RegExp(`^${PT}$`).test(gt)) continue;
+                             const Lt = null !== (kt = rt.get(tt[1])) && void 0 !== kt ? kt : {};
+                             Lt[tt[2].toLowerCase()] = gt, rt.set(tt[1], Lt), Bt.set(tt[1], [...null !== (St = Bt.get(tt[1])) && void 0 !== St ? St : [], Nt])
```

#### 2184. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23785-L23787` → after: `L23785-L23787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23785-L23787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23785-L23787) · [Before (L23785-L23787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23785-L23787)

```diff
-                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${ii}\b|\{[^}]*\b${ii}\b|${ii}\b)|\(([^()]*\b)?${ii}\b[^()]*\)\s*=>`).test(ui)) return !0;
-                       const Gi = new Set(null !== (Ri = Ui.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== Ri ? Ri : []),
-                         Ii = [...null !== (Wi = ei.messages) && void 0 !== Wi ? Wi : [], ...null !== (mi = ei.calls) && void 0 !== mi ? mi : []].flatMap((ii => {
+                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${tt}\b|\{[^}]*\b${tt}\b|${tt}\b)|\(([^()]*\b)?${tt}\b[^()]*\)\s*=>`).test(rt)) return !0;
+                       const Yt = new Set(null !== (St = Bt.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== St ? St : []),
+                         Dt = [...null !== (Nt = kt.messages) && void 0 !== Nt ? Nt : [], ...null !== (gt = kt.calls) && void 0 !== gt ? gt : []].flatMap((tt => {
```

#### 2185. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23794` → after: `L23794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23794) · [Before (L23794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23794)

```diff
-                       return [...ei.callbacks, ...null !== (li = ei.functions) && void 0 !== li ? li : []].some((ui => {
+                       return [...kt.callbacks, ...null !== (Lt = kt.functions) && void 0 !== Lt ? Lt : []].some((rt => {
```

#### 2186. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23796` → after: `L23796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23796) · [Before (L23796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23796)

```diff
-                         return (Gi.has(ui.name) || Ii.includes(ui.name)) && ((null !== (Ui = ui.params) && void 0 !== Ui ? Ui : []).includes(ii) || (null !== (ei = null === (Ri = ui.body) || void 0 === Ri ? void 0 : Ri.locals) && void 0 !== ei ? ei : []).includes(ii))
+                         return (Yt.has(rt.name) || Dt.includes(rt.name)) && ((null !== (Bt = rt.params) && void 0 !== Bt ? Bt : []).includes(tt) || (null !== (kt = null === (St = rt.body) || void 0 === St ? void 0 : St.locals) && void 0 !== kt ? kt : []).includes(tt))
```

#### 2187. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23824` → after: `L23824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23824) · [Before (L23824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23824)

```diff
-                         const Ui = [...ii.matchAll(new RegExp(String.raw`\b${Zf}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((ii => {
+                         const Bt = [...tt.matchAll(new RegExp(String.raw`\b${is}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((tt => {
```

#### 2188. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23852` → after: `L23852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23852) · [Before (L23852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23852)

```diff
-                       for (const zi of null !== (Zi = null === Ri || void 0 === Ri ? void 0 : Ri.codeLines) && void 0 !== Zi ? Zi : []) {
+                       for (const ft of null !== (Mt = null === St || void 0 === St ? void 0 : St.codeLines) && void 0 !== Mt ? Mt : []) {
```

#### 2189. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23873-L23876` → after: `L23873-L23876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23873-L23876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23873-L23876) · [Before (L23873-L23876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23873-L23876)

```diff
-                       const Ri = new RegExp(String.raw`\bthe\s+(?:${ei.join("|")})\b`, "gi");
-                       return ii.replace(ui ? cK : KK, (ii => ii.replace(Ri, (ii => {
-                         const ui = `the ${Ui}`;
-                         return ii === ii.toUpperCase() ? ui.toUpperCase() : /^The/.test(ii) ? `T${ui.slice(1)}` : ui
+                       const St = new RegExp(String.raw`\bthe\s+(?:${kt.join("|")})\b`, "gi");
+                       return tt.replace(rt ? AT : JT, (tt => tt.replace(St, (tt => {
+                         const rt = `the ${Bt}`;
+                         return tt === tt.toUpperCase() ? rt.toUpperCase() : /^The/.test(tt) ? `T${rt.slice(1)}` : rt
```

#### 2190. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23910` → after: `L23910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23910) · [Before (L23910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23910)

```diff
-                         Xi = bK(Pi.code, null !== (Ri = Pi.where) && void 0 !== Ri ? Ri : "", Di, ui, Ui, ei, Wi);
+                         it = vT(nt.code, null !== (St = nt.where) && void 0 !== St ? St : "", Ut, rt, Bt, kt, Nt);
```

#### 2191. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23916` → after: `L23916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23916) · [Before (L23916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23916)

```diff
-                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(ui=arguments.length<=2?void 0:arguments[2])&&void 0!==ui?ui:""}${Ui}${arguments.length<=4?void 0:arguments[4]}${ei}${arguments.length<=6?void 0:arguments[6]}${Ri}${arguments.length<=8?void 0:arg … [truncated]
+                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(rt=arguments.length<=2?void 0:arguments[2])&&void 0!==rt?rt:""}${Bt}${arguments.length<=4?void 0:arguments[4]}${kt}${arguments.length<=6?void 0:arguments[6]}${St}${arguments.length<=8?void 0:arg … [truncated]
```

#### 2192. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23937` → after: `L23937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23937) · [Before (L23937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23937)

```diff
-                         const ii = [...ui.playerText, ...(null !== (zi = ui.messages) && void 0 !== zi ? zi : []).map((ii => {
+                         const tt = [...rt.playerText, ...(null !== (ft = rt.messages) && void 0 !== ft ? ft : []).map((tt => {
```

#### 2193. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23942-L23943` → after: `L23942-L23943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23942-L23943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23942-L23943) · [Before (L23942-L23943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23942-L23943)

```diff
-                           })), null !== (Yi = null === Ui || void 0 === Ui ? void 0 : Ui.gameText) && void 0 !== Yi ? Yi : ""].join("\n"),
-                           ei = ["exit", "finish line", "finish"].filter((ui => !new RegExp(`\\b${ui.split(" ")[0]}`, "i").test(ii)));
+                           })), null !== (Kt = null === Bt || void 0 === Bt ? void 0 : Bt.gameText) && void 0 !== Kt ? Kt : ""].join("\n"),
+                           kt = ["exit", "finish line", "finish"].filter((rt => !new RegExp(`\\b${rt.split(" ")[0]}`, "i").test(tt)));
```

#### 2194. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23953` → after: `L23953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23953) · [Before (L23953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23953)

```diff
-                       return 0 === Zi.length ? mi : {
+                       return 0 === Mt.length ? gt : {
```

#### 2195. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23958` → after: `L23958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23958) · [Before (L23958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23958)

```diff
-                     const BK = (0, aW.j)("\\w");
+                     const RT = (0, zN.l)("\\w");
```

#### 2196. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23974-L23978` → after: `L23974-L23978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23974-L23978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23974-L23978) · [Before (L23974-L23978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23974-L23978)

```diff
-                         li = null !== mi && mi.length >= 3 && !/^-?\d+$/.test(mi) ? mi : null,
-                         Gi = [...new Set([ii, Ri, ...null === li ? [] : [li, li.replace(/_/g, " ")]])].sort(((ii, ui) => ui.length - ii.length)).map(xW.f),
-                         Ii = null !== (ui = null === (Ui = /(?:^|\s|:)(-?\d+)$/.exec(ii)) || void 0 === Ui ? void 0 : Ui[1]) && void 0 !== ui ? ui : null,
-                         vi = null === Ii ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,xW.f)(Ii)}(?![\\w]|\\.\\d)`,
-                         Si = `(${Gi.join("|")})(?![\\w])${vi}`,
+                         Lt = null !== gt && gt.length >= 3 && !/^-?\d+$/.test(gt) ? gt : null,
+                         Yt = [...new Set([tt, St, ...null === Lt ? [] : [Lt, Lt.replace(/_/g, " ")]])].sort(((tt, rt) => rt.length - tt.length)).map(qN.i),
+                         Dt = null !== (rt = null === (Bt = /(?:^|\s|:)(-?\d+)$/.exec(tt)) || void 0 === Bt ? void 0 : Bt[1]) && void 0 !== rt ? rt : null,
+                         dt = null === Dt ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,qN.i)(Dt)}(?![\\w]|\\.\\d)`,
+                         xt = `(${Yt.join("|")})(?![\\w])${dt}`,
```

#### 2197. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23984-L23985` → after: `L23984-L23985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23984-L23985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L23984-L23985) · [Before (L23984-L23985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L23984-L23985)

```diff
-                           atStart: new RegExp(`^(?:${Si})`, "i"),
-                           anywhere: new RegExp(`(?:${Si})`, "gi")
+                           atStart: new RegExp(`^(?:${xt})`, "i"),
+                           anywhere: new RegExp(`(?:${xt})`, "gi")
```

#### 2198. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24048` → after: `L24048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24048) · [Before (L24048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24048)

```diff
-                       for (const Ui of (0, aW.d)(ii, Gc, (0, aW.j)("\\w.,"))) {
+                       for (const Bt of (0, zN.d)(tt, du, (0, zN.l)("\\w.,"))) {
```

#### 2199. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24085` → after: `L24085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24085) · [Before (L24085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24085)

```diff
-                       }(ui, ii)))))) && void 0 !== Ri ? Ri : null : 1 === Ui.length && Xc.test(ui) ? Ui[0] : null
+                       }(rt, tt)))))) && void 0 !== St ? St : null : 1 === Bt.length && fu.test(rt) ? Bt[0] : null
```

#### 2200. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24118` → after: `L24118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24118) · [Before (L24118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24118)

```diff
-                       return null !== ui.word && null !== ii.number && Uc(ui.word, ii) ? `${ui.word} ${ii.number}` : ui.isValue && null !== ii.value ? ii.value : ii.plain
+                       return null !== rt.word && null !== tt.number && Su(rt.word, tt) ? `${rt.word} ${tt.number}` : rt.isValue && null !== tt.value ? tt.value : tt.plain
```

#### 2201. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24131` → after: `L24131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24131) · [Before (L24131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24131)

```diff
-                       const mi = null === ui.to.number ? null : new RegExp(`^${(0,xW.f)(ui.to.number)}(?![\\w]|\\.\\d)`).exec(Ri);
+                       const gt = null === rt.to.number ? null : new RegExp(`^${(0,qN.i)(rt.to.number)}(?![\\w]|\\.\\d)`).exec(St);
```

#### 2202. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24185` → after: `L24185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24185) · [Before (L24185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24185)

```diff
-                           Hi = null !== (Gi = null !== (Ii = Qc(Vi, si, ni)) && void 0 !== Ii ? Ii : Qc(Vi, si, nc(ni, ri))) && void 0 !== Gi ? Gi : ki && 1 === ni.length && 0 === Pc(Vi).length ? ni[0] : null;
+                           Ft = null !== (Yt = null !== (Dt = Ku(yt, Xt, mt)) && void 0 !== Dt ? Dt : Ku(yt, Xt, pu(mt, Pt))) && void 0 !== Yt ? Yt : ct && 1 === mt.length && 0 === Mu(yt).length ? mt[0] : null;
```

#### 2203. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24195-L24196` → after: `L24195-L24196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24195-L24196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24195-L24196) · [Before (L24195-L24196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24195-L24196)

```diff
-                         })), Ni = gc(hc(null === Zi || void 0 === Zi ? void 0 : Zi.toLowerCase(), Xi, Qi), ei), yi = Yi + Di.indexOf(Qi) - (null !== (vi = null === ti || void 0 === ti || null === (Si = ti[1]) || void 0 === Si ? void 0 : Si.length) && void 0 !== vi ? vi : 0);
-                         let Ki = `${Ni} `,
+                         })), Ct = bu(cu(null === Mt || void 0 === Mt ? void 0 : Mt.toLowerCase(), it, Wt), kt), Vt = Kt + Ut.indexOf(Wt) - (null !== (dt = null === wt || void 0 === wt || null === (xt = wt[1]) || void 0 === xt ? void 0 : xt.length) && void 0 !== dt ? dt : 0);
+                         let Tt = `${Ct} `,
```

#### 2204. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24199` → after: `L24199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24199) · [Before (L24199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24199)

```diff
-                         if (null !== fi) Ki = `${Ni} ${fi.text} after ${gi.slice(0,Ei.length)}`, ci = di + qi.length + Ei.length + fi.length, oi = ci;
+                         if (null !== st) Tt = `${Ct} ${st.text} after ${jt.slice(0,pt.length)}`, ut = Zt + Ot.length + pt.length + st.length, Jt = ut;
```

#### 2205. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24206` → after: `L24206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24206) · [Before (L24206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24206)

```diff
-                             Ki = `${Ni} ${ui.slice(Ui[0].length,Ui[0].length+ei.length)} after ${ii}`, ci = di + ii.length + Ui[0].length + ei.length, oi = ci
+                             Tt = `${Ct} ${rt.slice(Bt[0].length,Bt[0].length+kt.length)} after ${tt}`, ut = Zt + tt.length + Bt[0].length + kt.length, Jt = ut
```

#### 2206. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24209` → after: `L24209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24209) · [Before (L24209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24209)

```diff
-                             Ki = `${Ni} ${/^[a-z][a-z_]*$/.test(ii)&&new RegExp(`\\bthe\\s+${(0,xW.f)(ii)}\\b`,"i").test(Vi)?"the ":""}${ii} after `, ci = di
+                             Tt = `${Ct} ${/^[a-z][a-z_]*$/.test(tt)&&new RegExp(`\\bthe\\s+${(0,qN.i)(tt)}\\b`,"i").test(yt)?"the ":""}${tt} after `, ut = Zt
```

#### 2207. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24235` → after: `L24235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24235) · [Before (L24235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24235)

```diff
-                             ti = null === di ? Qc(Qi, Yi, si) : null !== (Gi = ui.find((ii => Oi.some((ui => Zc(ui, ii)))))) && void 0 !== Gi ? Gi : null;
+                             wt = null === Zt ? Ku(Wt, Kt, Xt) : null !== (Yt = rt.find((tt => Qt.some((rt => Wu(rt, tt)))))) && void 0 !== Yt ? Yt : null;
```

#### 2208. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24238-L24240` → after: `L24238-L24240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24238-L24240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24238-L24240) · [Before (L24238-L24240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24238-L24240)

```diff
-                             qi = /[_:]/.test(ti.to.plain) ? `\`${ti.step.to}\`` : ti.to.plain,
-                             gi = `${gc(hc(void 0,void 0,Di),ei)} ${null===Ti?qi:rc(ti.to,Ti)}`,
-                             ri = Zi - (null !== (Ii = null === di || void 0 === di || null === (vi = di[1]) || void 0 === vi ? void 0 : vi.length) && void 0 !== Ii ? Ii : 0);
+                             Ot = /[_:]/.test(wt.to.plain) ? `\`${wt.step.to}\`` : wt.to.plain,
+                             jt = `${bu(cu(void 0,void 0,Ut),kt)} ${null===ht?Ot:mu(wt.to,ht)}`,
+                             Pt = Mt - (null !== (Dt = null === Zt || void 0 === Zt || null === (dt = Zt[1]) || void 0 === dt ? void 0 : dt.length) && void 0 !== Dt ? Dt : 0);
```

#### 2209. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24277` → after: `L24277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24277) · [Before (L24277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24277)

```diff
-                             Si = fc.test((0, aW.u)((0, aW.u)(Gi, Ri.to.anywhere, BK, pK), Ri.from.anywhere, BK, pK));
+                             xt = Vu.test((0, zN.q)((0, zN.q)(Yt, St.to.anywhere, RT, ET), St.from.anywhere, RT, ET));
```

#### 2210. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24302` → after: `L24302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24302) · [Before (L24302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24302)

```diff
-                       const ui = (0, xW.l)(ii, cc - 1),
+                       const rt = (0, qN.n)(tt, Au - 1),
```

#### 2211. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24304` → after: `L24304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24304) · [Before (L24304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24304)

```diff
-                       return `${(Ui>cc/2?ui.slice(0,Ui):ui).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                       return `${(Bt>Au/2?rt.slice(0,Bt):rt).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2212. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24328` → after: `L24328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24328) · [Before (L24328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24328)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${xc}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${lu}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
```

#### 2213. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24340` → after: `L24340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24340) · [Before (L24340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24340)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${Fc}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${xc}(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${zu}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${lu}(?!\w)\s*`, "i"),
```

#### 2214. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24352` → after: `L24352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24352) · [Before (L24352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24352)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Fc}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${Fc}dies?)(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${zu}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${zu}dies?)(?!\w)\s*`, "i"),
```

#### 2215. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24365` → after: `L24365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24365) · [Before (L24365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24365)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${Fc}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${zu}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2216. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24377` → after: `L24377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24377) · [Before (L24377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24377)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Fc}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${zu}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2217. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24389` → after: `L24389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24389) · [Before (L24389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24389)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Fc}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${zu}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2218. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24398-L24399` → after: `L24398-L24399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24398-L24399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24398-L24399) · [Before (L24398-L24399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24398-L24399)

```diff
-                       const ui = (0, HS.m)(ii);
-                       return /[|&?=<>!,]/.test(ui) ? `(${ui})` : ui
+                       const rt = (0, ax.n)(tt);
+                       return /[|&?=<>!,]/.test(rt) ? `(${rt})` : rt
```

#### 2219. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24404-L24405` → after: `L24404-L24405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24404-L24405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24404-L24405) · [Before (L24404-L24405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24404-L24405)

```diff
-                       const Wi = (0, HS.m)(ii);
-                       return null !== (ui = null !== (Ui = null === (ei = /^(.+)\.toString\(\)$/.exec(Wi)) || void 0 === ei ? void 0 : ei[1]) && void 0 !== Ui ? Ui : null === (Ri = /^String\((.+)\)$/.exec(Wi)) || void 0 === Ri ? void 0 : Ri[1]) && void 0 !== ui ? ui : ii
+                       const Nt = (0, ax.n)(tt);
+                       return null !== (rt = null !== (Bt = null === (kt = /^(.+)\.toString\(\)$/.exec(Nt)) || void 0 === kt ? void 0 : kt[1]) && void 0 !== Bt ? Bt : null === (St = /^String\((.+)\)$/.exec(Nt)) || void 0 === St ? void 0 : St[1]) && void 0 !== rt ? rt : tt
```

#### 2220. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24409` → after: `L24409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24409) · [Before (L24409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24409)

```diff
-                       return (0, HS.m)(ii).replace(/\s+/g, "")
+                       return (0, ax.n)(tt).replace(/\s+/g, "")
```

#### 2221. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24415` → after: `L24415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24415) · [Before (L24415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24415)

```diff
-                         return "literal" in Ui && new RegExp(String.raw`\b${ui}\s*[:#]?\s*$`, "i").test(Ui.literal) && void 0 !== Ri && "code" in Ri
+                         return "literal" in Bt && new RegExp(String.raw`\b${rt}\s*[:#]?\s*$`, "i").test(Bt.literal) && void 0 !== St && "code" in St
```

#### 2222. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24440` → after: `L24440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24440) · [Before (L24440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24440)

```diff
-                       if (iN(Ri) && /\p{L}{2}/u.test(Ri)) return `"${ac(Ri)}"`;
+                       if (BC(St) && /\p{L}{2}/u.test(St)) return `"${ou(St)}"`;
```

#### 2223. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24444` → after: `L24444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24444) · [Before (L24444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24444)

```diff
-                       }(Wi) ? `\`${Wi}\`` : null
+                       }(Nt) ? `\`${Nt}\`` : null
```

#### 2224. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24449` → after: `L24449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24449) · [Before (L24449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24449)

```diff
-                       const Ri = (null !== (ei = ii.messages) && void 0 !== ei ? ei : []).filter((ii => ui.isMessage(ii) && (null === Ui || Ac(ii.where).includes(Ui)))),
+                       const St = (null !== (kt = tt.messages) && void 0 !== kt ? kt : []).filter((tt => rt.isMessage(tt) && (null === Bt || eu(tt.where).includes(Bt)))),
```

#### 2225. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24471` → after: `L24471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24471) · [Before (L24471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24471)

```diff
-                                       '"' === mi || "'" === mi ? ei = mi : "([{".includes(mi) ? Ui++ : ")]}".includes(mi) ? Ui-- : "+" === mi && 0 === Ui && (ui.push(ii.slice(Ri, Wi).trim()), Ri = Wi + 1)
+                                       '"' === gt || "'" === gt ? kt = gt : "([{".includes(gt) ? Bt++ : ")]}".includes(gt) ? Bt-- : "+" === gt && 0 === Bt && (rt.push(tt.slice(St, Nt).trim()), St = Nt + 1)
```

#### 2226. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24474` → after: `L24474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24474) · [Before (L24474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24474)

```diff
-                                   return ui.push(ii.slice(Ri).trim()), ui.every((ii => "" !== ii)) ? ui : null
+                                   return rt.push(tt.slice(St).trim()), rt.every((tt => "" !== tt)) ? rt : null
```

#### 2227. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24482-L24483` → after: `L24482-L24483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24482-L24483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24482-L24483) · [Before (L24482-L24483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24482-L24483)

```diff
-                                 }))) && void 0 !== ui ? ui : null
-                               }(null !== (Ui = null === ei || void 0 === ei ? void 0 : ei[1]) && void 0 !== Ui ? Ui : ui);
+                                 }))) && void 0 !== rt ? rt : null
+                               }(null !== (Bt = null === kt || void 0 === kt ? void 0 : kt[1]) && void 0 !== Bt ? Bt : rt);
```

#### 2228. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24495` → after: `L24495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24495) · [Before (L24495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24495)

```diff
-                           } = mi[0], vi = ei.indexOf(li, Ri[0].length), Si = null !== (ui = null === (Ui = /["']/.exec(li)) || void 0 === Ui ? void 0 : Ui[0]) && void 0 !== ui ? ui : '"';
+                           } = gt[0], dt = kt.indexOf(Lt, St[0].length), xt = null !== (rt = null === (Bt = /["']/.exec(Lt)) || void 0 === Bt ? void 0 : Bt[0]) && void 0 !== rt ? rt : '"';
```

#### 2229. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24514` → after: `L24514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24514) · [Before (L24514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24514)

```diff
-                       return new Set([...ii.callbacks, ...null !== (ui = ii.functions) && void 0 !== ui ? ui : []].map((ii => {
+                       return new Set([...tt.callbacks, ...null !== (rt = tt.functions) && void 0 !== rt ? rt : []].map((tt => {
```

#### 2230. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24529` → after: `L24529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24529) · [Before (L24529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24529)

```diff
-                       if (null === ei || null === Ri || aN.test(null !== (Ui = Ri[1]) && void 0 !== Ui ? Ui : "") || Ro.test(ei.text)) return null;
+                       if (null === kt || null === St || oC.test(null !== (Bt = St[1]) && void 0 !== Bt ? Bt : "") || gJ.test(kt.text)) return null;
```

#### 2231. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24544` → after: `L24544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24544) · [Before (L24544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24544)

```diff
-                           const Ri = null !== (ui = null === (Ui = ii.ideaPlace) || void 0 === Ui ? void 0 : Ui.exec(mi)) && void 0 !== ui ? ui : null;
+                           const St = null !== (rt = null === (Bt = tt.ideaPlace) || void 0 === Bt ? void 0 : Bt.exec(gt)) && void 0 !== rt ? rt : null;
```

#### 2232. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24547` → after: `L24547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24547) · [Before (L24547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24547)

```diff
-                             number: null !== (ei = Ri[1]) && void 0 !== ei ? ei : null,
+                             number: null !== (kt = St[1]) && void 0 !== kt ? kt : null,
```

#### 2233. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24565-L24567` → after: `L24565-L24567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24565-L24567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24565-L24567) · [Before (L24565-L24567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24565-L24567)

```diff
-                       const Xi = null === Pi ? "" : `at ${Si.numberWord} ${Pi} `,
-                         Qi = `hange your ${Si.noun} message (${Zi}) so ${Xi}it also ${Ii.verb} ${Ii.after}`;
-                       return `${ei.head}${/^[A-Z]/.test(ei.text)?"C":"c"}${Qi}`
+                       const it = null === nt ? "" : `at ${xt.numberWord} ${nt} `,
+                         Wt = `hange your ${xt.noun} message (${Mt}) so ${it}it also ${Dt.verb} ${Dt.after}`;
+                       return `${kt.head}${/^[A-Z]/.test(kt.text)?"C":"c"}${Wt}`
```

#### 2234. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24620` → after: `L24620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24620) · [Before (L24620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24620)

```diff
-                             Ii = (0, XO.e)(mi[mo[Wi[3]]], new Map),
+                             Dt = (0, ZQ.d)(gt[YJ[Nt[3]]], new Map),
```

#### 2235. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24627` → after: `L24627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24627) · [Before (L24627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24627)

```diff
-                             player: "broadcastMessage" === Wi[3] ? null : null !== (ui = mi[0]) && void 0 !== ui ? ui : null,
+                             player: "broadcastMessage" === Nt[3] ? null : null !== (rt = gt[0]) && void 0 !== rt ? rt : null,
```

#### 2236. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24629` → after: `L24629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24629) · [Before (L24629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24629)

```diff
-                             condition: null !== (Ui = Wi[2]) && void 0 !== Ui ? Ui : null,
+                             condition: null !== (Bt = Nt[2]) && void 0 !== Bt ? Bt : null,
```

#### 2237. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24638-L24639` → after: `L24638-L24639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24638-L24639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24638-L24639) · [Before (L24638-L24639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24638-L24639)

```diff
-                           const ei = null === ii.mention ? "join" === ii.kind && "onPlayerJoin" === Xi : ii.mention.test(Qi),
-                             Ri = (null !== (Ui = ui.messages) && void 0 !== Ui ? Ui : []).filter((ui => ii.isMessage(ui) && Ac(ui.where).includes(Xi)));
+                           const kt = null === tt.mention ? "join" === tt.kind && "onPlayerJoin" === it : tt.mention.test(Wt),
+                             St = (null !== (Bt = rt.messages) && void 0 !== Bt ? Bt : []).filter((rt => tt.isMessage(rt) && eu(rt.where).includes(it)));
```

#### 2238. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24657-L24658` → after: `L24657-L24658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24657-L24658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24657-L24658) · [Before (L24657-L24658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24657-L24658)

```diff
-                           return void 0 === Wi || "broadcastMessage" === Wi === (null === ii.player) && (null === ii.player || (0, XO.r)(ii.player, ui.line, Ui, ei))
-                         }(Zi, si.read, Ac(si.message.where)[0], ui) || (0, XO.c)(Zi.words, si.message.text)) return null;
+                           return void 0 === Nt || "broadcastMessage" === Nt === (null === tt.player) && (null === tt.player || (0, ZQ.s)(tt.player, rt.line, Bt, kt))
+                         }(Mt, Xt.read, eu(Xt.message.where)[0], rt) || (0, ZQ.b)(Mt.words, Xt.message.text)) return null;
```

#### 2239. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24663-L24664` → after: `L24663-L24664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24663-L24664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24663-L24664) · [Before (L24663-L24664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24663-L24664)

```diff
-                         gi = null !== di.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${di.numberWord}s?\b`, "i").test(Qi),
-                         ri = null === di.numberWord || gi ? new Set : new Set((0, xW.o)(Qi).filter((ii => !/\d\s*%/.test(ii))).flatMap((ii => [...ii.matchAll(new RegExp(String.raw`\b${di.numberWord}\s*:?\s*(\d{1,3})\b${xc}`, "gi"))].map((ii => ii[1])))));
+                         jt = null !== Zt.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${Zt.numberWord}s?\b`, "i").test(Wt),
+                         Pt = null === Zt.numberWord || jt ? new Set : new Set((0, qN.p)(Wt).filter((tt => !/\d\s*%/.test(tt))).flatMap((tt => [...tt.matchAll(new RegExp(String.raw`\b${Zt.numberWord}\s*:?\s*(\d{1,3})\b${lu}`, "gi"))].map((tt => tt[1])))));
```

#### 2240. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24666` → after: `L24666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24666) · [Before (L24666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24666)

```diff
-                       const ki = null !== (Ui = null === qi || void 0 === qi ? void 0 : qi[2]) && void 0 !== Ui ? Ui : 1 === ri.size ? [...ri][0] : null;
+                       const ct = null !== (Bt = null === Ot || void 0 === Ot ? void 0 : Ot[2]) && void 0 !== Bt ? Bt : 1 === Pt.size ? [...Pt][0] : null;
```

#### 2241. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24675` → after: `L24675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24675) · [Before (L24675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24675)

```diff
-                       })) && vo.test(ii), Ei = null !== (ei = di.mention) && void 0 !== ei ? ei : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+                       })) && xJ.test(tt), pt = null !== (kt = Zt.mention) && void 0 !== kt ? kt : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2242. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24679-L24681` → after: `L24679-L24681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24679-L24681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24679-L24681) · [Before (L24679-L24681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24679-L24681)

```diff
-                             Ui = null === ui ? ii : ii.slice(ui[0].length),
-                             ei = (null === ui ? (0, aW.y)(Ui, /\s+(?=[A-Z`"])/g, (0, aW.r)(".!?")) : [Ui]).some((ii => {
-                               const ui = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(ii) ? `${fi} ${ii}` : ii;
+                             Bt = null === rt ? tt : tt.slice(rt[0].length),
+                             kt = (null === rt ? (0, zN.r)(Bt, /\s+(?=[A-Z`"])/g, (0, zN.p)(".!?")) : [Bt]).some((tt => {
+                               const rt = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(tt) ? `${st} ${tt}` : tt;
```

#### 2243. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24695` → after: `L24695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24695) · [Before (L24695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24695)

```diff
-                               literal: `${ei}${/[.!?]$/.test(ei)||""===ei?" ":". "}${ui}`
+                               literal: `${kt}${/[.!?]$/.test(kt)||""===kt?" ":". "}${rt}`
```

#### 2244. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24699` → after: `L24699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24699) · [Before (L24699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24699)

```diff
-                             literal: `. ${ui}`
+                             literal: `. ${rt}`
```

#### 2245. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24712-L24713` → after: `L24712-L24713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24712-L24713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24712-L24713) · [Before (L24712-L24713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24712-L24713)

```diff
-                         oi = `${ni.line.slice(0,ni.start)}${ni.isList?`[${ci}]`:ci}${ni.line.slice(ni.end)}`,
-                         Fi = null === ki ? Di.map((ii => ii === Zi.line ? `${Zi.indent}${oi}` : ii)) : [`${Zi.indent}if (${null!==(Ri=null===(Wi=Zi.condition)||void 0===Wi?void 0:Wi.trim())&&void 0!==Ri?Ri:`${Jc(wc(Ti))} === ${ki}`}) ${oi}`, `${Zi.indent}else ${ni.line}`],
+                         Jt = `${mt.line.slice(0,mt.start)}${mt.isList?`[${ut}]`:ut}${mt.line.slice(mt.end)}`,
+                         At = null === ct ? Ut.map((tt => tt === Mt.line ? `${Mt.indent}${Jt}` : tt)) : [`${Mt.indent}if (${null!==(St=null===(Nt=Mt.condition)||void 0===Nt?void 0:Nt.trim())&&void 0!==St?St:`${Iu(Gu(ht))} === ${ct}`}) ${Jt}`, `${Mt.indent}else ${mt.line}`],
```

#### 2246. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24715` → after: `L24715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24715) · [Before (L24715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24715)

```diff
-                         ai = Ni ? `Change your ${di.noun} message (${ji}) to "${Zi.words}"${xi}` : `Change your ${di.noun} message (${ji}) so ${null===ki?"":`at ${di.numberWord} ${ki} `}it also says "${Zi.words}"${xi}`,
+                         zt = Ct ? `Change your ${Zt.noun} message (${bt}) to "${Mt.words}"${qt}` : `Change your ${Zt.noun} message (${bt}) so ${null===ct?"":`at ${Zt.numberWord} ${ct} `}it also says "${Mt.words}"${qt}`,
```

#### 2247. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24734` → after: `L24734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24734) · [Before (L24734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24734)

```diff
-                       const ei = null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.messages) && void 0 !== Ui ? Ui : [];
+                       const kt = null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.messages) && void 0 !== Bt ? Bt : [];
```

#### 2248. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24759` → after: `L24759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24759) · [Before (L24759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24759)

```diff
-                         return Qo(null !== Ri && void 0 !== Ri ? Ri : Wi, void 0 === mi ? Gi ? "players coming back" : "keeping players" : Gi ? "how many players come back" : "how many players stay")
+                         return fJ(null !== St && void 0 !== St ? St : Nt, void 0 === gt ? Yt ? "players coming back" : "keeping players" : Yt ? "how many players come back" : "how many players stay")
```

#### 2249. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24773-L24774` → after: `L24773-L24774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24773-L24774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24773-L24774) · [Before (L24773-L24774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24773-L24774)

```diff
-                           const Ri = null !== (Ui = ii.match(Oo)) && void 0 !== Ui ? Ui : [],
-                             Wi = null !== (ei = ui.match(Oo)) && void 0 !== ei ? ei : [],
+                           const St = null !== (Bt = tt.match(QJ)) && void 0 !== Bt ? Bt : [],
+                             Nt = null !== (kt = rt.match(QJ)) && void 0 !== kt ? kt : [],
```

#### 2250. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24787` → after: `L24787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24787) · [Before (L24787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24787)

```diff
-                           return "" === Gi ? li : [...li, Gi]
+                           return "" === Yt ? Lt : [...Lt, Yt]
```

#### 2251. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24812` → after: `L24812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24812) · [Before (L24812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24812)

```diff
-                           Ri.set(vi.name, (null !== (Wi = Ri.get(vi.name)) && void 0 !== Wi ? Wi : 0) + 1)
+                           St.set(dt.name, (null !== (Nt = St.get(dt.name)) && void 0 !== Nt ? Nt : 0) + 1)
```

#### 2252. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24817` → after: `L24817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24817) · [Before (L24817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24817)

```diff
-                           const ii = (0, tI.v)(vi.value),
+                           const tt = (0, QD.u)(dt.value),
```

#### 2253. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24819-L24821` → after: `L24819-L24821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24819-L24821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24819-L24821) · [Before (L24819-L24821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24819-L24821)

```diff
-                             Si = (0, xW.y)(vi.name),
-                             Pi = null !== (mi = vi.usedIn) && void 0 !== mi ? mi : "",
-                             Di = void 0 === Wi ? null : null !== (li = CI(Wi)) && void 0 !== li ? li : null;
+                             xt = (0, qN.z)(dt.name),
+                             nt = null !== (gt = dt.usedIn) && void 0 !== gt ? gt : "",
+                             Ut = void 0 === Nt ? null : null !== (Lt = RD(Nt)) && void 0 !== Lt ? Lt : null;
```

#### 2254. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24828` → after: `L24828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24828) · [Before (L24828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24828)

```diff
-                             value: null !== (Gi = null === Wi || void 0 === Wi ? void 0 : Wi.value) && void 0 !== Gi ? Gi : ii,
+                             value: null !== (Yt = null === Nt || void 0 === Nt ? void 0 : Nt.value) && void 0 !== Yt ? Yt : tt,
```

#### 2255. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24830` → after: `L24830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24830) · [Before (L24830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24830)

```diff
-                             codeKind: null === Xi ? Di : null,
+                             codeKind: null === it ? Ut : null,
```

#### 2256. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24832` → after: `L24832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24832) · [Before (L24832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24832)

```diff
-                             hazard: null !== (Ii = null === Xi || void 0 === Xi ? void 0 : Xi.hazard) && void 0 !== Ii ? Ii : null,
+                             hazard: null !== (Dt = null === it || void 0 === it ? void 0 : it.hazard) && void 0 !== Dt ? Dt : null,
```

#### 2257. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24836` → after: `L24836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24836) · [Before (L24836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24836)

```diff
-                           const zi = (0, tI.z)(vi.name, ei);
+                           const ft = (0, QD.B)(dt.name, kt);
```

#### 2258. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24840` → after: `L24840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24840) · [Before (L24840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24840)

```diff
-                       }(Wi), Xi), Yi = jv(Yh(Wi), Xi), di = null !== (Ui = null === mi || void 0 === mi ? void 0 : mi.places) && void 0 !== Ui ? Ui : so, si = null !== (ei = null === Gi || void 0 === Gi ? void 0 : Gi.grounds) && void 0 !== ei ? ei : null, Oi = (() => {
+                       }(Nt), it), Kt = md(wj(Nt), it), Zt = null !== (Bt = null === gt || void 0 === gt ? void 0 : gt.places) && void 0 !== Bt ? Bt : XJ, Xt = null !== (kt = null === Yt || void 0 === Yt ? void 0 : Yt.grounds) && void 0 !== kt ? kt : null, Qt = (() => {
```

#### 2259. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24861` → after: `L24861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24861) · [Before (L24861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24861)

```diff
-                                 const ui = (null !== (Ri = ei.get(ii.name)) && void 0 !== Ri ? Ri : []).filter((ii => JSON.stringify(ii.selection) !== JSON.stringify(Qi.selection)));
+                                 const rt = (null !== (St = kt.get(tt.name)) && void 0 !== St ? St : []).filter((tt => JSON.stringify(tt.selection) !== JSON.stringify(Wt.selection)));
```

#### 2260. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24873` → after: `L24873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24873) · [Before (L24873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24873)

```diff
-                             const [mi, [li]] = Wi[0], Gi = new RegExp(`${(0,xW.f)(mi)}(?![\\w$])`);
+                             const [gt, [Lt]] = Nt[0], Yt = new RegExp(`${(0,qN.i)(gt)}(?![\\w$])`);
```

#### 2261. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24887` → after: `L24887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24887) · [Before (L24887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24887)

```diff
-                               if (Ii || !vi || /^\s*[#|]/.test(zi) || CX.test(zi) || 0 === (0, aW.d)(zi.replace(/\[\[[^\]\n]+\]\]/g, " "), Gi, aW.l).length) continue;
+                               if (Dt || !dt || /^\s*[#|]/.test(ft) || NW.test(ft) || 0 === (0, zN.d)(ft.replace(/\[\[[^\]\n]+\]\]/g, " "), Yt, zN.m).length) continue;
```

#### 2262. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24892` → after: `L24892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24892) · [Before (L24892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24892)

```diff
-                               const ui = null !== (Pi = null === (Di = LX.exec(zi)) || void 0 === Di ? void 0 : Di[0].length) && void 0 !== Pi ? Pi : 0,
+                               const rt = null !== (nt = null === (Ut = SW.exec(ft)) || void 0 === Ut ? void 0 : Ut[0].length) && void 0 !== nt ? nt : 0,
```

#### 2263. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24900` → after: `L24900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24900) · [Before (L24900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24900)

```diff
-                                 Wi = Ri + (null !== (Zi = null === (Xi = fq.exec(zi.slice(Ri))) || void 0 === Xi ? void 0 : Xi[0].length) && void 0 !== Zi ? Zi : 0),
+                                 Nt = St + (null !== (Mt = null === (it = uO.exec(ft.slice(St))) || void 0 === it ? void 0 : it[0].length) && void 0 !== Mt ? Mt : 0),
```

#### 2264. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24902-L24903` → after: `L24902-L24903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24902-L24903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24902-L24903) · [Before (L24902-L24903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24902-L24903)

```diff
-                                 Yi = `${Nq(li)} [[Heatmap]].`;
-                               return Si[Qi] = `${zi.slice(0,Wi)}${mi} ${Yi}${zi.slice(Wi)}`, {
+                                 Kt = `${JO(Lt)} [[Heatmap]].`;
+                               return xt[Wt] = `${ft.slice(0,Nt)}${gt} ${Kt}${ft.slice(Nt)}`, {
```

#### 2265. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24919` → after: `L24919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24919) · [Before (L24919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24919)

```diff
-                           }(Gi.markdown, [...null !== Pi && void 0 !== Pi ? Pi : [], ...null !== Di && void 0 !== Di ? Di : []], Wi);
+                           }(Yt.markdown, [...null !== nt && void 0 !== nt ? nt : [], ...null !== Ut && void 0 !== Ut ? Ut : []], Nt);
```

#### 2266. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24927-L24929` → after: `L24927-L24929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24927-L24929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24927-L24929) · [Before (L24927-L24929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24927-L24929)

```diff
-                         const ii = [...(null !== Si && void 0 !== Si ? Si : []).flatMap((ii => [ii.reason, ii.typical])), ...Oi.repairs.map((ii => ii.to))];
-                         return zX(Ii, null === vi ? ii : [vi.change, ...ii])
-                       })(), Ti = new Set((null !== Si && void 0 !== Si ? Si : []).flatMap((ii => "good" === ii.verdict ? [ii.key] : []))), qi = pD(li), gi = function(ii, ui) {
+                         const tt = [...(null !== xt && void 0 !== xt ? xt : []).flatMap((tt => [tt.reason, tt.typical])), ...Qt.repairs.map((tt => tt.to))];
+                         return Qi(Dt, null === dt ? tt : [dt.change, ...tt])
+                       })(), ht = new Set((null !== xt && void 0 !== xt ? xt : []).flatMap((tt => "good" === tt.verdict ? [tt.key] : []))), Ot = rM(Lt), jt = function(tt, rt) {
```

#### 2267. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24937-L24938` → after: `L24937-L24938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24937-L24938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24937-L24938) · [Before (L24937-L24938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24937-L24938)

```diff
-                             return `${ui} ${Ui}`
-                           })), ...(null !== (Ui = ui.calls) && void 0 !== Ui ? Ui : []).flatMap((ii => {
+                             return `${rt} ${Bt}`
+                           })), ...(null !== (Bt = rt.calls) && void 0 !== Bt ? Bt : []).flatMap((tt => {
```

#### 2268. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24943` → after: `L24943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24943) · [Before (L24943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24943)

```diff
-                           })), ...(null !== (ei = ui.messages) && void 0 !== ei ? ei : []).map((ii => {
+                           })), ...(null !== (kt = rt.messages) && void 0 !== kt ? kt : []).map((tt => {
```

#### 2269. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24954-L24955` → after: `L24954-L24955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24954-L24955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24954-L24955) · [Before (L24954-L24955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24954-L24955)

```diff
-                             return [ui, ...Ui, null !== ei && void 0 !== ei ? ei : ""]
-                           })), ...(null !== (Ri = ui.functions) && void 0 !== Ri ? Ri : []).map((ii => {
+                             return [rt, ...Bt, null !== kt && void 0 !== kt ? kt : ""]
+                           })), ...(null !== (St = rt.functions) && void 0 !== St ? St : []).map((tt => {
```

#### 2270. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24963` → after: `L24963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24963) · [Before (L24963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24963)

```diff
-                           text: `${ii.gameText}\n${Wi.toLowerCase()}${mi===Wi?"":`\n${mi.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
+                           text: `${tt.gameText}\n${Nt.toLowerCase()}${gt===Nt?"":`\n${gt.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
```

#### 2271. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24966` → after: `L24966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24966) · [Before (L24966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24966)

```diff
-                       }(si, Wi), ri = Oi.markdown, ki = null === Gi ? ri : AH(ri, Gi, Ti, "young" === li, ti).markdown, ji = qi ? mq(ki, (ni = mi, null === ni ? [] : [...ni.flowSteps, ...ni.progressSteps].flatMap((ii => {
+                       }(Xt, Nt), Pt = Qt.markdown, ct = null === Yt ? Pt : ep(Pt, Yt, ht, "young" === Lt, wt).markdown, bt = Ot ? dO(ct, (mt = gt, null === mt ? [] : [...mt.flowSteps, ...mt.progressSteps].flatMap((tt => {
```

#### 2272. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24985` → after: `L24985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L24985) · [Before (L24985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L24985)

```diff
-                             markdown: 0 === Ri.length ? ii : Wi,
+                             markdown: 0 === St.length ? tt : Nt,
```

#### 2273. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25014` → after: `L25014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25014) · [Before (L25014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25014)

```diff
-                             return `${ii.slice(0,Ri.end)}${mi}${ii.slice(Wi)}`
+                             return `${tt.slice(0,St.end)}${gt}${tt.slice(Nt)}`
```

#### 2274. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25052` → after: `L25052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25052) · [Before (L25052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25052)

```diff
-                             markdown: 0 === ui.length ? ii : Ui,
+                             markdown: 0 === rt.length ? tt : Bt,
```

#### 2275. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25069` → after: `L25069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25069) · [Before (L25069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25069)

```diff
-                               const ui = `the ${ii}`;
+                               const rt = `the ${tt}`;
```

#### 2276. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25080` → after: `L25080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25080) · [Before (L25080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25080)

```diff
-                             of Ui) Ri = (0, aW.u)(Ri, new RegExp(`(${(0,xW.f)(Wi)})(?![\\w-])`, "gi"), (0, aW.j)("\\w-"), (ii => {
+                             of Bt) St = (0, zN.q)(St, new RegExp(`(${(0,qN.i)(Nt)})(?![\\w-])`, "gi"), (0, zN.l)("\\w-"), (tt => {
```

#### 2277. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25082` → after: `L25082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25082) · [Before (L25082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25082)

```diff
-                             return /^T/.test(ui) ? `T${mi.slice(1)}` : mi
+                             return /^T/.test(rt) ? `T${gt.slice(1)}` : gt
```

#### 2278. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25089` → after: `L25089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25089) · [Before (L25089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25089)

```diff
-                         yi = [...null !== Pi && void 0 !== Pi ? Pi : [], ...null !== Di && void 0 !== Di ? Di : []].flatMap((ii => "deaths" === ii.kind ? [ii.square] : [])),
+                         Vt = [...null !== nt && void 0 !== nt ? nt : [], ...null !== Ut && void 0 !== Ut ? Ut : []].flatMap((tt => "deaths" === tt.kind ? [tt.square] : [])),
```

#### 2279. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25092` → after: `L25092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25092) · [Before (L25092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25092)

```diff
-                           if (null === ui || void 0 === ui || ii.length > xW.q) return {
+                           if (null === rt || void 0 === rt || tt.length > qN.t) return {
```

#### 2280. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25094` → after: `L25094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25094) · [Before (L25094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25094)

```diff
-                             OS: []
+                             Vx: []
```

#### 2281. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25120` → after: `L25120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25120) · [Before (L25120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25120)

```diff
-                             OS: []
+                             Vx: []
```

#### 2282. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25123` → after: `L25123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25123) · [Before (L25123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25123)

```diff
-                             OS: ei
+                             Vx: kt
```

#### 2283. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25136` → after: `L25136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25136) · [Before (L25136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25136)

```diff
-                           if (null === ui || void 0 === ui || ii.length > xW.q) return {
+                           if (null === rt || void 0 === rt || tt.length > qN.t) return {
```

#### 2284. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25147` → after: `L25147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25147) · [Before (L25147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25147)

```diff
-                             li = `${null!==Ui&&void 0!==Ui?Ui:""}\n${mi}\n${mi.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+                             Lt = `${null!==Bt&&void 0!==Bt?Bt:""}\n${gt}\n${gt.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
```

#### 2285. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25156` → after: `L25156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25156) · [Before (L25156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25156)

```diff
-                         }(ci, Wi, null !== (Ri = null === gi || void 0 === gi ? void 0 : gi.text) && void 0 !== Ri ? Ri : null, oi).markdown,
+                         }(ut, Nt, null !== (St = null === jt || void 0 === jt ? void 0 : jt.text) && void 0 !== St ? St : null, Jt).markdown,
```

#### 2286. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25160` → after: `L25160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25160) · [Before (L25160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25160)

```diff
-                               if (null === ui || void 0 === ui || ii.length > xW.q || 0 === (null !== (Ui = ui.messages) && void 0 !== Ui ? Ui : []).length) return {
+                               if (null === rt || void 0 === rt || tt.length > qN.t || 0 === (null !== (Bt = rt.messages) && void 0 !== Bt ? Bt : []).length) return {
```

#### 2287. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25210` → after: `L25210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25210) · [Before (L25210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25210)

```diff
-                                 if (null !== ii && RG(ii.text)) Ri = null !== (Gi = Ui.get("fixFirst")) && void 0 !== Gi ? Gi : [], Ui.set("fixFirst", Ri), Ri.push(Si);
+                                 if (null !== tt && kY(tt.text)) St = null !== (Yt = Bt.get("fixFirst")) && void 0 !== Yt ? Yt : [], Bt.set("fixFirst", St), St.push(xt);
```

#### 2288. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25213` → after: `L25213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25213) · [Before (L25213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25213)

```diff
-                                   Wi ??= ii.style, PG(ii.text) === WG(Di, !0).toLowerCase() && ei.add(Di), Ri = null !== (Ii = Ui.get(Di)) && void 0 !== Ii ? Ii : [], Ui.set(Di, Ri), Ri.length > 0 && Ri.push(XG)
+                                   Nt ??= tt.style, xY(tt.text) === SY(Ut, !0).toLowerCase() && kt.add(Ut), St = null !== (Dt = Bt.get(Ut)) && void 0 !== Dt ? Dt : [], Bt.set(Ut, St), St.length > 0 && St.push(MY)
```

#### 2289. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25232` → after: `L25232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25232) · [Before (L25232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25232)

```diff
-                             Ri = null === ei || null === Wi ? ei : {
+                             St = null === kt || null === Nt ? kt : {
```

#### 2290. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25295` → after: `L25295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25295) · [Before (L25295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25295)

```diff
-                               return null === ii || 0 === Ui.length ? ii : {
+                               return null === tt || 0 === Bt.length ? tt : {
```

#### 2291. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25299` → after: `L25299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25299) · [Before (L25299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25299)

```diff
-                             }(null !== (ii = null === Gi || void 0 === Gi ? void 0 : Gi.grounds) && void 0 !== ii ? ii : null, Oi.repairs),
+                             }(null !== (tt = null === Yt || void 0 === Yt ? void 0 : Yt.grounds) && void 0 !== tt ? tt : null, Qt.repairs),
```

#### 2292. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25333` → after: `L25333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25333) · [Before (L25333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25333)

```diff
-                                 Ui = null === mi ? ui : NQ(ui, mi, ti).markdown;
+                                 Bt = null === gt ? rt : qW(rt, gt, wt).markdown;
```

#### 2293. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25390` → after: `L25390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25390) · [Before (L25390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25390)

```diff
-                                 markdown: 0 === ei.length ? ii : Ri.join("\n"),
+                                 markdown: 0 === kt.length ? tt : St.join("\n"),
```

#### 2294. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25400` → after: `L25400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25400) · [Before (L25400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25400)

```diff
-                             layout: 0 === ui ? xi : {
+                             layout: 0 === rt ? qt : {
```

#### 2295. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25435` → after: `L25435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25435) · [Before (L25435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25435)

```diff
-                         iu = null === ti || null === bi || null === Li || Li === bi ? ti : zX(ti, to(bi, Li));
+                         Et = null === wt || null === et || null === Gt || Gt === et ? wt : Qi(wt, wJ(et, Gt));
```

#### 2296. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25479` → after: `L25479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25479) · [Before (L25479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25479)

```diff
-                       return new RegExp(`(?:^|[^\\w$])${(0,xW.f)(ui)}(?![\\w$])`, "i").test(ii)
+                       return new RegExp(`(?:^|[^\\w$])${(0,qN.i)(rt)}(?![\\w$])`, "i").test(tt)
```

#### 2297. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25487` → after: `L25487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25487) · [Before (L25487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25487)

```diff
-                       return (0, aW.d)(ii, /[A-Za-z_$][\w$]*(?![\w$])/g, aW.l).map((ii => {
+                       return (0, zN.d)(tt, /[A-Za-z_$][\w$]*(?![\w$])/g, zN.m).map((tt => {
```

#### 2298. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25496` → after: `L25496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25496) · [Before (L25496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25496)

```diff
-                         ei = null !== (ui = new RegExp(String.raw`^\s*${Ui}\s*===?\s*(-?\d+)\s*$`).exec(ii)) && void 0 !== ui ? ui : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${Ui}\s*$`).exec(ii);
+                         kt = null !== (rt = new RegExp(String.raw`^\s*${Bt}\s*===?\s*(-?\d+)\s*$`).exec(tt)) && void 0 !== rt ? rt : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${Bt}\s*$`).exec(tt);
```

#### 2299. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25507` → after: `L25507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25507) · [Before (L25507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25507)

```diff
-                       const ei = new Set([...ui.callbacks, ...null !== (Ui = ui.functions) && void 0 !== Ui ? Ui : []].map((ii => {
+                       const kt = new Set([...rt.callbacks, ...null !== (Bt = rt.functions) && void 0 !== Bt ? Bt : []].map((tt => {
```

#### 2300. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25525` → after: `L25525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25525) · [Before (L25525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25525)

```diff
-                             const Wi = new RegExp(`^${(0,xW.f)(ui)} (\\d{1,4})$`).exec(ii);
+                             const Nt = new RegExp(`^${(0,qN.i)(rt)} (\\d{1,4})$`).exec(tt);
```

#### 2301. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25532` → after: `L25532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25532) · [Before (L25532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25532)

```diff
-                             else if (ii.startsWith(`${ui}: `) && ii.length > ui.length + 2) {
+                             else if (tt.startsWith(`${rt}: `) && tt.length > rt.length + 2) {
```

#### 2302. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25562` → after: `L25562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25562) · [Before (L25562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25562)

```diff
-                       if (null === ii || null === ui || null === ei || void 0 === ei || ii.length > xW.u || "" === ii.trim()) return null;
+                       if (null === tt || null === rt || null === kt || void 0 === kt || tt.length > qN.w || "" === tt.trim()) return null;
```

#### 2303. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25564` → after: `L25564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25564) · [Before (L25564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25564)

```diff
-                       const mi = bo(Ri, `${Ui}\n${ui}`, ei)[0],
+                       const gt = eJ(St, `${Bt}\n${rt}`, kt)[0],
```

#### 2304. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25572` → after: `L25572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25572) · [Before (L25572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25572)

```diff
-                           const ei = [...ui.callbacks, ...null !== (Ui = ui.functions) && void 0 !== Ui ? Ui : []].filter((ui => ui.name === ii));
+                           const kt = [...rt.callbacks, ...null !== (Bt = rt.functions) && void 0 !== Bt ? Bt : []].filter((rt => rt.name === tt));
```

#### 2305. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25600` → after: `L25600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25600) · [Before (L25600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25600)

```diff
-                           const Ii = null !== (ei = null === (Ri = ii.valueExpression) || void 0 === Ri ? void 0 : Ri.trim()) && void 0 !== ei ? ei : null;
+                           const Dt = null !== (kt = null === (St = tt.valueExpression) || void 0 === St ? void 0 : St.trim()) && void 0 !== kt ? kt : null;
```

#### 2306. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25605-L25606` → after: `L25605-L25606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25605-L25606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25605-L25606) · [Before (L25605-L25606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25605-L25606)

```diff
-                                 ei = null === Ui ? null : (0, HS.m)(Ui),
-                                 Ri = Qi === Vo[0] || Qi === Vo[3] || ei !== Ui || /^[A-Za-z_$][\w$.]*$/.test(null !== Ui && void 0 !== Ui ? Ui : "");
+                                 kt = null === Bt ? null : (0, ax.n)(Bt),
+                                 St = Wt === FJ[0] || Wt === FJ[3] || kt !== Bt || /^[A-Za-z_$][\w$.]*$/.test(null !== Bt && void 0 !== Bt ? Bt : "");
```

#### 2307. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25608` → after: `L25608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25608) · [Before (L25608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25608)

```diff
-                                 Gi = `${ei} === ${Number(ui)}`;
+                                 Yt = `${kt} === ${Number(rt)}`;
```

#### 2308. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25613-L25614` → after: `L25613-L25614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25613-L25614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25613-L25614) · [Before (L25613-L25614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25613-L25614)

```diff
-                             Si = null === vi ? null : null !== (Wi = null !== (mi = null !== (li = vi[1]) && void 0 !== li ? li : vi[2]) && void 0 !== mi ? mi : vi[3]) && void 0 !== Wi ? Wi : null,
-                             Pi = null !== Si && void 0 !== Si ? Si : ii.numberExpression,
+                             xt = null === dt ? null : null !== (Nt = null !== (gt = null !== (Lt = dt[1]) && void 0 !== Lt ? Lt : dt[2]) && void 0 !== gt ? gt : dt[3]) && void 0 !== Nt ? Nt : null,
+                             nt = null !== xt && void 0 !== xt ? xt : tt.numberExpression,
```

#### 2309. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25621-L25622` → after: `L25621-L25622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25621-L25622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25621-L25622) · [Before (L25621-L25622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25621-L25622)

```diff
-                               ei = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${(0,xW.f)(ii)}(?![\\w$])`).test(Ii);
-                             ao(Ii).includes(ii) && Ui >= 0 && (null !== Si || !ei) && (Gi = `${ii} === ${Ui}`)
+                               kt = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${(0,qN.i)(tt)}(?![\\w$])`).test(Dt);
+                             zJ(Dt).includes(tt) && Bt >= 0 && (null !== xt || !kt) && (Yt = `${tt} === ${Bt}`)
```

#### 2310. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25625` → after: `L25625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25625) · [Before (L25625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25625)

```diff
-                           return null !== Gi && ao(Gi).every((ii => Xi.has(ii))) ? Gi : null
+                           return null !== Yt && zJ(Yt).every((tt => it.has(tt))) ? Yt : null
```

#### 2311. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25640` → after: `L25640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25640) · [Before (L25640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25640)

```diff
-                       const Ti = (null !== (Wi = ei.messages) && void 0 !== Wi ? Wi : []).filter((ii => {
+                       const ht = (null !== (Nt = kt.messages) && void 0 !== Nt ? Nt : []).filter((tt => {
```

#### 2312. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25644` → after: `L25644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25644) · [Before (L25644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25644)

```diff
-                         qi = 1 !== Ti.length || ho.test(`${Ui}\n${ui}`) ? li : Ti[0].at;
+                         Ot = 1 !== ht.length || jJ.test(`${Bt}\n${rt}`) ? Lt : ht[0].at;
```

#### 2313. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25676` → after: `L25676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25676) · [Before (L25676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25676)

```diff
-                         for (const li of (0, aW.d)(ii, wZ, aW.l)) uX(li[0], ui, Ui, ei) || (li.index > mi && Wi.push({
+                         for (const Lt of (0, zN.d)(tt, EM, zN.m)) Ni(Lt[0], rt, Bt, kt) || (Lt.index > gt && Nt.push({
```

#### 2314. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25686` → after: `L25686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25686) · [Before (L25686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25686)

```diff
-                         title: !0 === ii.isApiCall ? li : mi("Not found in your code"),
+                         title: !0 === tt.isApiCall ? Lt : gt("Not found in your code"),
```

#### 2315. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25688` → after: `L25688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25688) · [Before (L25688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25688)

```diff
-                       }, `${ui}-name-${Ui}`) : ii.text))
+                       }, `${rt}-name-${Bt}`) : tt.text))
```

#### 2316. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25715` → after: `L25715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25715) · [Before (L25715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25715)

```diff
-                       }, `${Ui}-number-${ui}`)] : po(ii.text, `${Ui}-${ui}`, ei)))
+                       }, `${Bt}-number-${rt}`)] : GJ(tt.text, `${Bt}-${rt}`, kt)))
```

#### 2317. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25719` → after: `L25719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25719) · [Before (L25719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25719)

```diff
-                       return null === ii.suggestion ? ui("Not a Bloxd item") : `${ui("Not a Bloxd item")}: ${ui("Bloxd writes it")} "${ii.suggestion}"`
+                       return null === tt.suggestion ? rt("Not a Bloxd item") : `${rt("Not a Bloxd item")}: ${rt("Bloxd writes it")} "${tt.suggestion}"`
```

#### 2318. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25730` → after: `L25730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25730) · [Before (L25730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25730)

```diff
-                       for (const Ii of mi) li.push(...po(ii.slice(Gi, Ii.start), `${ui}-${Gi}`, Ui, ei)), li.push((0, Vi.jsx)("span", {
+                       for (const Dt of gt) Lt.push(...GJ(tt.slice(Yt, Dt.start), `${rt}-${Yt}`, Bt, kt)), Lt.push((0, yt.jsx)("span", {
```

#### 2319. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25734-L25735` → after: `L25734-L25735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25734-L25735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25734-L25735) · [Before (L25734-L25735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25734-L25735)

```diff
-                       }, `${ui}-item-${Ii.start}`)), Gi = Ii.end;
-                       return li.push(...po(ii.slice(Gi), `${ui}-${Gi}`, Ui, ei)), li
+                       }, `${rt}-item-${Dt.start}`)), Yt = Dt.end;
+                       return Lt.push(...GJ(tt.slice(Yt), `${rt}-${Yt}`, Bt, kt)), Lt
```

#### 2320. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25750` → after: `L25750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25750) · [Before (L25750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25750)

```diff
-                         Pi <= Wi || (Wi > li && mi.push(...Lo(ii.slice(li, Wi), ui + ii.slice(0, li), `${ei}-${li}`, Ri)), mi.push((0, Vi.jsx)("span", {
+                         nt <= Nt || (Nt > Lt && gt.push(...RJ(tt.slice(Lt, Nt), rt + tt.slice(0, Lt), `${kt}-${Lt}`, St)), gt.push((0, yt.jsx)("span", {
```

#### 2321. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25754` → after: `L25754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25754) · [Before (L25754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25754)

```diff
-                         }, `${ei}-marked-${Wi}`)), li = Pi)
+                         }, `${kt}-marked-${Nt}`)), Lt = nt)
```

#### 2322. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25756` → after: `L25756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25756) · [Before (L25756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25756)

```diff
-                       return 0 === li ? Lo(ii, ui, ei, Ri) : (li < ii.length && mi.push(...Lo(ii.slice(li), ui + ii.slice(0, li), `${ei}-${li}`, Ri)), mi)
+                       return 0 === Lt ? RJ(tt, rt, kt, St) : (Lt < tt.length && gt.push(...RJ(tt.slice(Lt), rt + tt.slice(0, Lt), `${kt}-${Lt}`, St)), gt)
```

#### 2323. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25767` → after: `L25767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25767) · [Before (L25767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25767)

```diff
-                         title: `${Ui("What your code says")}: ${ui.hint}`,
+                         title: `${Bt("What your code says")}: ${rt.hint}`,
```

#### 2324. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25781` → after: `L25781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25781) · [Before (L25781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25781)

```diff
-                         title: `${Ui("Worked out by Studio from your code")}:\n${ui.hint}`,
+                         title: `${Bt("Worked out by Studio from your code")}:\n${rt.hint}`,
```

#### 2325. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25821` → after: `L25821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25821) · [Before (L25821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25821)

```diff
-                           }, `${ui}-note-${mi}`))
+                           }, `${rt}-note-${gt}`))
```

#### 2326. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25827-L25828` → after: `L25827-L25828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25827-L25828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25827-L25828) · [Before (L25827-L25828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25827-L25828)

```diff
-                             const Gi = Math.min(Ii, Math.max(vi, null !== (Si = null === (Pi = Wi[mi]) || void 0 === Pi ? void 0 : Pi.end) && void 0 !== Si ? Si : Ii));
-                             Gi > vi && ei.push(...uF(ii.slice(vi, Gi), ii.slice(0, vi), vi, `${ui}-${vi}`, Ui, Ri)), vi = Gi, li(vi)
+                             const Yt = Math.min(Dt, Math.max(dt, null !== (xt = null === (nt = Nt[gt]) || void 0 === nt ? void 0 : nt.end) && void 0 !== xt ? xt : Dt));
+                             Yt > dt && kt.push(...rA(tt.slice(dt, Yt), tt.slice(0, dt), dt, `${rt}-${dt}`, Bt, St)), dt = Yt, Lt(dt)
```

#### 2327. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25832` → after: `L25832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25832) · [Before (L25832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25832)

```diff
-                       for (const Di of ii.matchAll(hj.e)) {
+                       for (const Ut of tt.matchAll(bm.h)) {
```

#### 2328. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25834-L25835` → after: `L25834-L25835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25834-L25835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25834-L25835) · [Before (L25834-L25835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25834-L25835)

```diff
-                         const [, Wi, mi, Zi, Xi, Qi, zi] = Di, Yi = `${ui}-${Di.index}`, di = ii.slice(0, Di.index);
-                         if (void 0 !== Wi) ei.push((0, hj.f)(Wi, mi));
+                         const [, Nt, gt, Mt, it, Wt, ft] = Ut, Kt = `${rt}-${Ut.index}`, Zt = tt.slice(0, Ut.index);
+                         if (void 0 !== Nt) kt.push((0, bm.l)(Nt, gt));
```

#### 2329. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25839` → after: `L25839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25839) · [Before (L25839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25839)

```diff
-                             children: uF(null !== (vi = null !== Zi && void 0 !== Zi ? Zi : Xi) && void 0 !== vi ? vi : "", di, Di.index + 2, Yi, Ui, Ri)
+                             children: rA(null !== (dt = null !== Mt && void 0 !== Mt ? Mt : it) && void 0 !== dt ? dt : "", Zt, Ut.index + 2, Kt, Bt, St)
```

#### 2330. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25853` → after: `L25853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25853) · [Before (L25853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25853)

```diff
-                               children: iF(null !== zi && void 0 !== zi ? zi : "", Yi, Ui, "code")
+                               children: tA(null !== ft && void 0 !== ft ? ft : "", Kt, Bt, "code")
```

#### 2331. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25855` → after: `L25855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25855) · [Before (L25855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25855)

```diff
-                             Wi = void 0 === ii ? vS(null !== zi && void 0 !== zi ? zi : "") : null;
+                             Nt = void 0 === tt ? xx(null !== ft && void 0 !== ft ? ft : "") : null;
```

#### 2332. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25858` → after: `L25858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25858) · [Before (L25858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25858)

```diff
-                             title: (Si = Wi, Pi = Ui.t, `${Pi("World Code has no")} ${Si}, ${Pi("so this code won't run")}`),
+                             title: (xt = Nt, nt = Bt.t, `${nt("World Code has no")} ${xt}, ${nt("so this code won't run")}`),
```

#### 2333. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25860` → after: `L25860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25860) · [Before (L25860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25860)

```diff
-                           }, Yi) : void 0 === ii ? ui : (0, Vi.jsx)("span", {
+                           }, Kt) : void 0 === tt ? rt : (0, yt.jsx)("span", {
```

#### 2334. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25885` → after: `L25885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25885) · [Before (L25885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25885)

```diff
-                         children: [(0, Vi.jsx)(Oi.e, {
+                         children: [(0, yt.jsx)(Qt.b, {
```

#### 2335. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25888` → after: `L25888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25888) · [Before (L25888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25888)

```diff
-                         }), void 0 === Gi ? li : (0, Vi.jsxs)(Vi.Fragment, {
+                         }), void 0 === Yt ? Lt : (0, yt.jsxs)(yt.Fragment, {
```

#### 2336. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25911` → after: `L25911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25911) · [Before (L25911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25911)

```diff
-                       vF = new RegExp(`${GF}([${String.fromCharCode(IF)}-${String.fromCharCode(63743)}])`, "g");
+                       dA = new RegExp(`${YA}([${String.fromCharCode(DA)}-${String.fromCharCode(63743)}])`, "g");
```

#### 2337. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25915` → after: `L25915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25915) · [Before (L25915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25915)

```diff
-                         ei = ii.replace(mF, ((ii, ui) => lF.test(ui) ? ii : ui.startsWith("[[") && ui.endsWith("]]") && null !== nU(ui.slice(2, -2)) ? ui : (Ui.push(ii), GF + String.fromCharCode(IF + Ui.length - 1)))),
+                         kt = tt.replace(gA, ((tt, rt) => LA.test(rt) ? tt : rt.startsWith("[[") && rt.endsWith("]]") && null !== mB(rt.slice(2, -2)) ? rt : (Bt.push(tt), YA + String.fromCharCode(DA + Bt.length - 1)))),
```

#### 2338. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25922` → after: `L25922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25922) · [Before (L25922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25922)

```diff
-                             "" !== ii && ("text" === (null === Ui || void 0 === Ui ? void 0 : Ui.kind) ? Ui.text += ii : ui.push({
+                             "" !== tt && ("text" === (null === Bt || void 0 === Bt ? void 0 : Bt.kind) ? Bt.text += tt : rt.push({
```

#### 2339. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25940` → after: `L25940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25940) · [Before (L25940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25940)

```diff
-                             const Pi = null !== (Wi = null === (mi = HU.exec(ii.slice(ei))) || void 0 === mi ? void 0 : mi[0]) && void 0 !== Wi ? Wi : "";
+                             const nt = null !== (Nt = null === (gt = FB.exec(tt.slice(kt))) || void 0 === gt ? void 0 : gt[0]) && void 0 !== Nt ? Nt : "";
```

#### 2340. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25964` → after: `L25964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25964) · [Before (L25964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25964)

```diff
-                           const Di = YI(Number((null !== (Pi = null !== Ri && void 0 !== Ri ? Ri : mi) && void 0 !== Pi ? Pi : "").replace(/,/g, "")), null !== Wi && void 0 !== Wi ? Wi : li, Number(Gi.replace(/,/g, "")), Ii);
+                           const Ut = fD(Number((null !== (nt = null !== St && void 0 !== St ? St : gt) && void 0 !== nt ? nt : "").replace(/,/g, "")), null !== Nt && void 0 !== Nt ? Nt : Lt, Number(Yt.replace(/,/g, "")), Dt);
```

#### 2341. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25969` → after: `L25969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25969) · [Before (L25969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25969)

```diff
-                           return void 0 === zi ? ii : `${sI(zi,ui)}${ii.slice(ui.length)}`
+                           return void 0 === ft ? tt : `${ZD(ft,rt)}${tt.slice(rt.length)}`
```

#### 2342. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25988` → after: `L25988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25988) · [Before (L25988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25988)

```diff
-                       return void 0 === ii[3] || !(0, aW.c)(ii, "*\\w")
+                       return void 0 === tt[3] || !(0, zN.b)(tt, "*\\w")
```

#### 2343. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L25998` → after: `L25998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L25998) · [Before (L25998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L25998)

```diff
-                         return (0, aW.u)(ii, DF, ZF, (ii => {
+                         return (0, zN.q)(tt, UA, MA, (tt => {
```

#### 2344. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26004-L26005` → after: `L26004-L26005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26004-L26005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26004-L26005) · [Before (L26004-L26005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26004-L26005)

```diff
-                           const mi = null !== ei && void 0 !== ei ? ei : "*";
-                           return (null !== Ri && void 0 !== Ri ? Ri : Wi).split(/(\[\[[^\]\n]+\]\])/).map(((ii, ui) => {
+                           const gt = null !== kt && void 0 !== kt ? kt : "*";
+                           return (null !== St && void 0 !== St ? St : Nt).split(/(\[\[[^\]\n]+\]\])/).map(((tt, rt) => {
```

#### 2345. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26009` → after: `L26009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26009) · [Before (L26009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26009)

```diff
-                             return `${Ui}${mi}${ii.trim()}${mi}${ei}`
+                             return `${Bt}${gt}${tt.trim()}${gt}${kt}`
```

#### 2346. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26022-L26023` → after: `L26022-L26023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26022-L26023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26022-L26023) · [Before (L26022-L26023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26022-L26023)

```diff
-                             Di = null === Pi || "heatmap" !== ii.link.key ? Pi : im(em(Pi, null === (Ii = Ui.checkData) || void 0 === Ii ? void 0 : Ii.heatmapEvents), Si),
-                             Zi = null !== Di || "heatmap" !== ii.link.key ? Di : Ak(Wm(li(ei), mi(ei + 1, Wi.length) + Ri), {
+                             Ut = null === nt || "heatmap" !== tt.link.key ? nt : tg(kg(nt, null === (Dt = Bt.checkData) || void 0 === Dt ? void 0 : Dt.heatmapEvents), xt),
+                             Mt = null !== Ut || "heatmap" !== tt.link.key ? Ut : Hb(Ng(Lt(kt), gt(kt + 1, Nt.length) + St), {
```

#### 2347. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26031` → after: `L26031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26031) · [Before (L26031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26031)

```diff
-                           }, `${ui}stat-${ei}`)]
+                           }, `${rt}stat-${kt}`)]
```

#### 2348. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26033` → after: `L26033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26033) · [Before (L26033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26033)

```diff
-                         return RF(ii.text, `${ui}${ei}`, Ui)
+                         return SA(tt.text, `${rt}${kt}`, Bt)
```

#### 2349. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26045` → after: `L26045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26045) · [Before (L26045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26045)

```diff
-                         children: [(0, Vi.jsx)(Oi.e, {
+                         children: [(0, yt.jsx)(Qt.b, {
```

#### 2350. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26048` → after: `L26048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26048) · [Before (L26048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26048)

```diff
-                         }), null === ui ? Ui("Studio has no data on this: a guess") : `${Ui("Only")} ${ui} ${Ui("players so far: a guess")}`]
+                         }), null === rt ? Bt("Studio has no data on this: a guess") : `${Bt("Only")} ${rt} ${Bt("players so far: a guess")}`]
```

#### 2351. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26061-L26062` → after: `L26061-L26062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26061-L26062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26061-L26062) · [Before (L26061-L26062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26061-L26062)

```diff
-                         title: `${Ui("What your code says")}: ${ui.hint}`,
-                         children: [(0, Vi.jsx)(Oi.e, {
+                         title: `${Bt("What your code says")}: ${rt.hint}`,
+                         children: [(0, yt.jsx)(Qt.b, {
```

#### 2352. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26090` → after: `L26090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26090) · [Before (L26090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26090)

```diff
-                             }), " ", Ui("events"), "" === ii.category ? "" : ` ${Ui("in")} ${ii.category}`, " ", Ui("are at"), " ", ii.text]
+                             }), " ", Bt("events"), "" === tt.category ? "" : ` ${Bt("in")} ${tt.category}`, " ", Bt("are at"), " ", tt.text]
```

#### 2353. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26097` → after: `L26097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26097) · [Before (L26097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26097)

```diff
-                         children: [(0, Vi.jsx)(Oi.e, {
+                         children: [(0, yt.jsx)(Qt.b, {
```

#### 2354. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26119` → after: `L26119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26119) · [Before (L26119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26119)

```diff
-                         children: [(0, Vi.jsx)(Oi.e, {
+                         children: [(0, yt.jsx)(Qt.b, {
```

#### 2355. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26122` → after: `L26122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26122) · [Before (L26122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26122)

```diff
-                         }), Ui ? `${ui.from} ${ei("also leads to")} ${ui.other}, ${ei("so players who didn't get to")} ${ui.to} ${ei("may have gone there instead")}.` : `${ui.from} ${ei("also leads on to")} ${ui.other} (${ui.otherShare}% ${ei("of its players")}), ${ei("so the")}  … [truncated]
+                         }), Bt ? `${rt.from} ${kt("also leads to")} ${rt.other}, ${kt("so players who didn't get to")} ${rt.to} ${kt("may have gone there instead")}.` : `${rt.from} ${kt("also leads on to")} ${rt.other} (${rt.otherShare}% ${kt("of its players")}), ${kt("so the")}  … [truncated]
```

#### 2356. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26143` → after: `L26143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26143) · [Before (L26143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26143)

```diff
-                               Si = (0, xW.V)(ii, Wi.end);
+                               xt = (0, qN.U)(tt, Nt.end);
```

#### 2357. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26148-L26149` → after: `L26148-L26149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26148-L26149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26148-L26149) · [Before (L26148-L26149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26148-L26149)

```diff
-                               text: "turned" === Ii ? `Studio turned this round: in your code ${vi}.` : `${ei?"Careful":"Check the direction"}: in your code ${vi}.`,
-                               hint: "" === ui.usedIn ? `its name, ${ui.name}` : ui.usedIn
+                               text: "turned" === Dt ? `Studio turned this round: in your code ${dt}.` : `${kt?"Careful":"Check the direction"}: in your code ${dt}.`,
+                               hint: "" === rt.usedIn ? `its name, ${rt.name}` : rt.usedIn
```

#### 2358. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26168` → after: `L26168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26168) · [Before (L26168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26168)

```diff
-                             }, `bump-${Ri}`)
+                             }, `bump-${St}`)
```

#### 2359. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26175` → after: `L26175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26175) · [Before (L26175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26175)

```diff
-                           }, `guess-${Ui}`)
+                           }, `guess-${Bt}`)
```

#### 2360. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26181` → after: `L26181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26181) · [Before (L26181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26181)

```diff
-                           }, `place-${Ui}`)
+                           }, `place-${Bt}`)
```

#### 2361. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26188` → after: `L26188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26188) · [Before (L26188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26188)

```diff
-                           }, `branch-${Ui}`)
+                           }, `branch-${Bt}`)
```

#### 2362. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26194` → after: `L26194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26194) · [Before (L26194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26194)

```diff
-                           }, `constant-${Ui}`)
+                           }, `constant-${Bt}`)
```

#### 2363. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26200` → after: `L26200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26200) · [Before (L26200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26200)

```diff
-                           }, `goal-${Ui}`)
+                           }, `goal-${Bt}`)
```

#### 2364. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26203` → after: `L26203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26203) · [Before (L26203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26203)

```diff
-                       for (const ei of ii.matchAll(hj.e)) {
+                       for (const kt of tt.matchAll(bm.h)) {
```

#### 2365. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26218` → after: `L26218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26218) · [Before (L26218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26218)

```diff
-                         const Wi = XF(Gi(Ii, ei), `g${Ui}-`, ui, PF(Gi(0, Ii)), PF(Gi(ei)));
+                         const Nt = iA(Yt(Dt, kt), `g${Bt}-`, rt, nA(Yt(0, Dt)), nA(Yt(kt)));
```

#### 2366. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26220` → after: `L26220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26220) · [Before (L26220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26220)

```diff
-                       })), ...XF(Gi(Ii), `g${li.length}-`, ui, PF(Gi(0, Ii)))]
+                       })), ...iA(Yt(Dt), `g${Lt.length}-`, rt, nA(Yt(0, Dt)))]
```

#### 2367. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26231` → after: `L26231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26231) · [Before (L26231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26231)

```diff
-                       } = Ui, mi = (0, XO.i)(ui, Wi), li = jS(function(ii) {
+                       } = Bt, gt = (0, ZQ.h)(rt, Nt), Lt = yx(function(tt) {
```

#### 2368. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26263` → after: `L26263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26263) · [Before (L26263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26263)

```diff
-                           children: [(0, Vi.jsx)(Oi.e, {
+                           children: [(0, yt.jsx)(Qt.b, {
```

#### 2369. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26296` → after: `L26296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26296) · [Before (L26296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26296)

```diff
-                         children: [(0, Vi.jsx)(Oi.e, {
+                         children: [(0, yt.jsx)(Qt.b, {
```

#### 2370. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26314-L26315` → after: `L26314-L26315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26314-L26315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26314-L26315) · [Before (L26314-L26315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26314-L26315)

```diff
-                         title: null !== (ui = Ui.line) && void 0 !== ui ? ui : `"${Ui.text}"`,
-                         children: [(0, Vi.jsx)(Oi.e, {
+                         title: null !== (rt = Bt.line) && void 0 !== rt ? rt : `"${Bt.text}"`,
+                         children: [(0, yt.jsx)(Qt.b, {
```

#### 2371. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26334` → after: `L26334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26334) · [Before (L26334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26334)

```diff
-                           return `"${ui}"`
+                           return `"${rt}"`
```

#### 2372. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26345` → after: `L26345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26345) · [Before (L26345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26345)

```diff
-                         children: [(0, Vi.jsx)(Oi.e, {
+                         children: [(0, yt.jsx)(Qt.b, {
```

#### 2373. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26348` → after: `L26348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26348) · [Before (L26348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26348)

```diff
-                         }), " ", Ui ? `${ei("Studio can't find")} ${Ri} ${ei("in your game")}: ${ei(Wi?"use your own place's name":"use one your game has")}.` : `${ei("Is")} ${Ri} ${ei("in your game? If not, use one that is.")}`]
+                         }), " ", Bt ? `${kt("Studio can't find")} ${St} ${kt("in your game")}: ${kt(Nt?"use your own place's name":"use one your game has")}.` : `${kt("Is")} ${St} ${kt("in your game? If not, use one that is.")}`]
```

#### 2374. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26358` → after: `L26358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26358) · [Before (L26358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26358)

```diff
-                       const Ri = Ui ? "badge" === ui.kind ? `${ei("Your game already has the")} "${ui.name}" ${ei("badge")}` : `${ei("Your game already sends")} "${ui.name}"` : "badge" === ui.kind ? ei("You already have this badge.") : ei("You already have this message.");
+                       const St = Bt ? "badge" === rt.kind ? `${kt("Your game already has the")} "${rt.name}" ${kt("badge")}` : `${kt("Your game already sends")} "${rt.name}"` : "badge" === rt.kind ? kt("You already have this badge.") : kt("You already have this message.");
```

#### 2375. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26361` → after: `L26361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26361) · [Before (L26361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26361)

```diff
-                         children: [(0, Vi.jsx)(Oi.e, {
+                         children: [(0, yt.jsx)(Qt.b, {
```

#### 2376. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26473` → after: `L26473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26473) · [Before (L26473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26473)

```diff
-                         children: [Ui.includes(ui.counts) ? "" : `${ui.counts}. `, ei("Why this number"), ": ", ui.basis]
+                         children: [Bt.includes(rt.counts) ? "" : `${rt.counts}. `, kt("Why this number"), ": ", rt.basis]
```

#### 2377. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26478` → after: `L26478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26478) · [Before (L26478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26478)

```diff
-                       return `${ui("Target")}: ${ii.change} ${ii.counts}`
+                       return `${rt("Target")}: ${tt.change} ${tt.counts}`
```

#### 2378. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26510` → after: `L26510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26510) · [Before (L26510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26510)

```diff
-                           children: [(0, Vi.jsx)(Oi.e, {
+                           children: [(0, yt.jsx)(Qt.b, {
```

#### 2379. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26541` → after: `L26541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26541) · [Before (L26541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26541)

```diff
-                           Ii = ii => `${ii}%`,
+                           Dt = tt => `${tt}%`,
```

#### 2380. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26547` → after: `L26547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26547) · [Before (L26547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26547)

```diff
-                             Pi = [`${Ii(Wi)} ${Ui("of sessions")} ${sY(Ri.minutes,Ui)}`], Di = Ii;
+                             nt = [`${Dt(Nt)} ${Bt("of sessions")} ${bK(St.minutes,Bt)}`], Ut = Dt;
```

#### 2381. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26550` → after: `L26550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26550) · [Before (L26550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26550)

```diff
-                             Pi = [`${Ii(Wi)} ${Ui("of players at")} `, {
+                             nt = [`${Dt(Nt)} ${Bt("of players at")} `, {
```

#### 2382. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26552` → after: `L26552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26552) · [Before (L26552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26552)

```diff
-                             }, ` ${Ui("reach")} `, {
+                             }, ` ${Bt("reach")} `, {
```

#### 2383. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26554` → after: `L26554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26554) · [Before (L26554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26554)

```diff
-                             }, Ri.isOrLater ? ` ${Ui("or a later one")}` : ""], Di = Ii;
+                             }, St.isOrLater ? ` ${Bt("or a later one")}` : ""], Ut = Dt;
```

#### 2384. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26557` → after: `L26557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26557) · [Before (L26557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26557)

```diff
-                             Pi = [`${dY(Ri.toPlayers)} ${Ui("of the")} ${dY(Ri.fromPlayers)} ${Ui("players who reached")} ${Ri.from} ${Ui("also reached")} ${Ri.to} (${Ii(Wi)})`], Di = Ii;
+                             nt = [`${cK(St.toPlayers)} ${Bt("of the")} ${cK(St.fromPlayers)} ${Bt("players who reached")} ${St.from} ${Bt("also reached")} ${St.to} (${Dt(Nt)})`], Ut = Dt;
```

#### 2385. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26560` → after: `L26560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26560) · [Before (L26560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26560)

```diff
-                             Pi = [`${dY(Wi)} ${Ui("plays a day")}`], Di = ii => `${dY(ii)} ${Ui("plays a day")}`;
+                             nt = [`${cK(Nt)} ${Bt("plays a day")}`], Ut = tt => `${cK(tt)} ${Bt("plays a day")}`;
```

#### 2386. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26563` → after: `L26563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26563) · [Before (L26563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26563)

```diff
-                             Pi = [`${Ui("an average session lasts")} ${dY(Wi)} ${Ui("minutes")}`], Di = ii => `${dY(ii)} ${Ui("minutes")}`;
+                             nt = [`${Bt("an average session lasts")} ${cK(Nt)} ${Bt("minutes")}`], Ut = tt => `${cK(tt)} ${Bt("minutes")}`;
```

#### 2387. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26566` → after: `L26566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26566) · [Before (L26566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26566)

```diff
-                             Pi = [`${Ui("each player plays")} ${dY(Wi)} ${Ui("times in")} ${Ri.days} ${Ui("days")}`], Di = ii => `${dY(ii)} ${Ui("times")}`
+                             nt = [`${Bt("each player plays")} ${cK(Nt)} ${Bt("times in")} ${St.days} ${Bt("days")}`], Ut = tt => `${cK(tt)} ${Bt("times")}`
```

#### 2388. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26569` → after: `L26569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26569) · [Before (L26569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26569)

```diff
-                           Xi = ei ? "" : `${Ui("now")} ${Di(Wi)}`;
+                           it = kt ? "" : `${Bt("now")} ${Ut(Nt)}`;
```

#### 2389. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26572-L26574` → after: `L26572-L26574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26572-L26574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26572-L26574) · [Before (L26572-L26574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26572-L26574)

```diff
-                           const ii = ei ? "" : `, ${Xi}`,
-                             ui = vi ? `, ${Ui("the goal")}` : null === li ? "" : `; ${Ui("the goal is")} ${Ii(li)}`;
-                           Qi = `${Gi.helpedAt} ${Ui("above")} ${dY(Gi.helpedPlayers)} (${Ii(mi)} ${Ui("of the new players")}${ii}${ui}) ${Si}.`
+                           const tt = kt ? "" : `, ${it}`,
+                             rt = dt ? `, ${Bt("the goal")}` : null === Lt ? "" : `; ${Bt("the goal is")} ${Dt(Lt)}`;
+                           Wt = `${Yt.helpedAt} ${Bt("above")} ${cK(Yt.helpedPlayers)} (${Dt(gt)} ${Bt("of the new players")}${tt}${rt}) ${xt}.`
```

#### 2390. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26576-L26577` → after: `L26576-L26577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26576-L26577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26576-L26577) · [Before (L26576-L26577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26576-L26577)

```diff
-                           const ii = Zi ? ` ${Ui("over those")} ${Gi.days} ${Ui("days")}` : "";
-                           Qi = `${vi?`${Ui(Zi?"an average of":"reaching")} ${Di(mi)}${ii} (${Ui("the goal")}${ei?"":`; ${Xi}`})`:`${Ui(Zi?"an average above":"above")} ${Di(mi)}${ii}${ei?"":` (${Xi})`}`} ${Si}${vi||null===li?"":` (${Ui("the goal is")} ${Di(li)})`}.`
+                           const tt = Mt ? ` ${Bt("over those")} ${Yt.days} ${Bt("days")}` : "";
+                           Wt = `${dt?`${Bt(Mt?"an average of":"reaching")} ${Ut(gt)}${tt} (${Bt("the goal")}${kt?"":`; ${it}`})`:`${Bt(Mt?"an average above":"above")} ${Ut(gt)}${tt}${kt?"":` (${it})`}`} ${xt}${dt||null===Lt?"":` (${Bt("the goal is")} ${Ut(Lt)})`}.`
```

#### 2391. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26580` → after: `L26580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26580) · [Before (L26580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26580)

```diff
-                           Yi = null !== zi && zi.high >= mi ? ` ${Ui("In the last")} ${Fz} ${Ui("days, single days went from")} ${dY(zi.low)} ${Ui("to")} ${Di(zi.high)}, ${Ui("so go by the average")}.` : "";
+                           Kt = null !== ft && ft.high >= gt ? ` ${Bt("In the last")} ${If} ${Bt("days, single days went from")} ${cK(ft.low)} ${Bt("to")} ${Ut(ft.high)}, ${Bt("so go by the average")}.` : "";
```

#### 2392. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26585` → after: `L26585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26585) · [Before (L26585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26585)

```diff
-                             di = [`${Ui("In")} ${Gi.days} ${Ui("days")}, ${Ui("check")} `, OY(ii), "days" !== Gi.kind || Zi ? "" : ` ${Ui("over those days")}`, `: ${Ui("now")} `, ...Pi, `, ${Ui("and")} ${Qi}`];
+                             Zt = [`${Bt("In")} ${Yt.days} ${Bt("days")}, ${Bt("check")} `, mK(tt), "days" !== Yt.kind || Mt ? "" : ` ${Bt("over those days")}`, `: ${Bt("now")} `, ...nt, `, ${Bt("and")} ${Wt}`];
```

#### 2393. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L26588` → after: `L26588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/118.js#L26588) · [Before (L26588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/118.js#L26588)

```diff
-                             di = [`${Ui("When")} ${Gi.at} ${Ui("has about")} ${dY(Gi.players)} ${Ui("players")}, ${Ui("check")} `, OY(ii), `: ${Qi}`]
+                             Zt = [`${Bt("When")} ${Yt.at} ${Bt("has about")} ${cK(Yt.players)} ${Bt("players")}, ${Bt("check")} `, mK(tt), `: ${Wt}`]
```
