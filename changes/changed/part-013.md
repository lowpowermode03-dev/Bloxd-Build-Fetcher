# Changed — Bundle Modifications Report (Part 013 / 139)

- **Updated at**: `2026-12-23T05:01 JST`
- **Part**: `13 / 139` (**413** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (txy4so.c1788b14 → 72s1ex.6adffc56 · continued)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (2905 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 2554. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28238-L28239` → after: `L28238-L28239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28238-L28239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28238-L28239) · [Before (L28238-L28239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28238-L28239)

```diff
-                             UF = new RegExp(`(?:${(0,zU.m)(FF.players)}|${Math.round(FF.players)})(?![\\d]|[,.]\\d|\\s*%)`),
-                             ZF = (0, BU.f)(LF, UF, (0, BU.m)("\\d,.")).length > 0;
+                             aI = new RegExp(`(?:${(0,Va.j)(II.players)}|${Math.round(II.players)})(?![\\d]|[,.]\\d|\\s*%)`),
+                             KI = (0, Ea.e)(LI, aI, (0, Ea.i)("\\d,.")).length > 0;
```

#### 2555. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28247` → after: `L28247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28247) · [Before (L28247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28247)

```diff
-                             VF = (0, zU.m)(FF.players);
+                             XI = (0, Va.j)(II.players);
```

#### 2556. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28249` → after: `L28249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28249) · [Before (L28249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28249)

```diff
-                             parts: [`${yF("Of the")} ${(0,zU.m)(FF.fromPlayers)} ${yF("players who got to")} ${FF.step}, ${VF} ${yF("later had")} `, {
+                             parts: [`${eI("Of the")} ${(0,Va.j)(II.fromPlayers)} ${eI("players who got to")} ${II.step}, ${XI} ${eI("later had")} `, {
```

#### 2557. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28251` → after: `L28251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28251) · [Before (L28251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28251)

```diff
-                             }, ` ${yF("this week")} `, EF]
+                             }, ` ${eI("this week")} `, AI]
```

#### 2558. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28255` → after: `L28255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28255) · [Before (L28255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28255)

```diff
-                             parts: [`${yF("Of the")} ${(0,zU.m)(FF.fromPlayers)} ${yF("players who reached")} ${FF.step}, ${VF} ${yF("later had")} `, {
+                             parts: [`${eI("Of the")} ${(0,Va.j)(II.fromPlayers)} ${eI("players who reached")} ${II.step}, ${XI} ${eI("later had")} `, {
```

#### 2559. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28257` → after: `L28257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28257) · [Before (L28257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28257)

```diff
-                             }, ` (${UF}%, ${yF("past week")}) `, EF]
+                             }, ` (${aI}%, ${eI("past week")}) `, AI]
```

#### 2560. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28265` → after: `L28265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28265) · [Before (L28265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28265)

```diff
-                         qL = [...vL, ...(null !== (ZF = null === ML || void 0 === ML ? void 0 : ML.rows) && void 0 !== ZF ? ZF : []).map((FF => {
+                         mL = [...hL, ...(null !== (KI = null === zL || void 0 === zL ? void 0 : zL.rows) && void 0 !== KI ? KI : []).map((II => {
```

#### 2561. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28277` → after: `L28277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28277) · [Before (L28277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28277)

```diff
-                           return EF.slice(0, "young" === yF ? fM : gM)
+                           return AI.slice(0, "young" === eI ? Fz : Wz)
```

#### 2562. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28300` → after: `L28300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28300) · [Before (L28300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28300)

```diff
-                           return null !== (yF = FF.find((FF => !EF.includes(FF.eventType) && !sJ(FF, LF)))) && void 0 !== yF ? yF : null
+                           return null !== (eI = II.find((II => !AI.includes(II.eventType) && !rv(II, LI)))) && void 0 !== eI ? eI : null
```

#### 2563. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28314-L28315` → after: `L28314-L28315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28314-L28315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28314-L28315) · [Before (L28314-L28315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28314-L28315)

```diff
-                               const LF = [`${(0,zU.d)(FF.said)} ${yF("in your description")}`],
-                                 pF = null === ZF.category ? "" : ` ${yF("in")} ${ZF.category}`;
+                               const LI = [`${(0,Va.b)(II.said)} ${eI("in your description")}`],
+                                 SI = null === KI.category ? "" : ` ${eI("in")} ${KI.category}`;
```

#### 2564. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28318` → after: `L28318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28318) · [Before (L28318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28318)

```diff
-                                 parts: [`${(0,zU.m)(ZF.players)} ${yF("players got to")} ${ZF.step} ${UF}, ${yF("of")} ${(0,zU.m)(ZF.first.players)} ${yF("who got to")} ${ZF.first.name}${pF} `, VF]
+                                 parts: [`${(0,Va.j)(KI.players)} ${eI("players got to")} ${KI.step} ${aI}, ${eI("of")} ${(0,Va.j)(KI.first.players)} ${eI("who got to")} ${KI.first.name}${SI} `, XI]
```

#### 2565. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28320` → after: `L28320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28320) · [Before (L28320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28320)

```diff
-                               const uF = null === ZF.before ? "" : `, ${(0,zU.m)(ZF.before.players)} \u2192 ${(0,zU.m)(ZF.players)} ${yF("from")} ${ZF.before.name}`;
+                               const fI = null === KI.before ? "" : `, ${(0,Va.j)(KI.before.players)} \u2192 ${(0,Va.j)(KI.players)} ${eI("from")} ${KI.before.name}`;
```

#### 2566. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28323` → after: `L28323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28323) · [Before (L28323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28323)

```diff
-                                 parts: [`${(0,zU.m)(ZF.players)} ${yF("of the")} ${(0,zU.m)(ZF.first.players)} ${yF("players who reached")} ${ZF.first.name} ${yF("got to")} ${ZF.step}${uF}${pF} (${UF}) `, VF]
+                                 parts: [`${(0,Va.j)(KI.players)} ${eI("of the")} ${(0,Va.j)(KI.first.players)} ${eI("players who reached")} ${KI.first.name} ${eI("got to")} ${KI.step}${fI}${SI} (${aI}) `, XI]
```

#### 2567. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28327` → after: `L28327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28327) · [Before (L28327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28327)

```diff
-                               const LF = "" === ZF.category ? "" : ` ${yF("in")} ${ZF.category}`,
+                               const LI = "" === KI.category ? "" : ` ${eI("in")} ${KI.category}`,
```

#### 2568. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28330-L28332` → after: `L28330-L28332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28330-L28332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28330-L28332) · [Before (L28330-L28332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28330-L28332)

```diff
-                                 label: [`${(0,zU.d)((0,zU.I)(ZF.death))} ${yF("in your description")}`],
-                                 parts: [`${(0,zU.m)(ZF.count)} ${yF("of the")} ${(0,zU.m)(ZF.total)} ${yF("deaths")}${LF} ${UF} ${yF("were")} `, {
-                                   code: `${FF.eventType}: ${ZF.death}`
+                                 label: [`${(0,Va.b)((0,Va.H)(KI.death))} ${eI("in your description")}`],
+                                 parts: [`${(0,Va.j)(KI.count)} ${eI("of the")} ${(0,Va.j)(KI.total)} ${eI("deaths")}${LI} ${aI} ${eI("were")} `, {
+                                   code: `${II.eventType}: ${KI.death}`
```

#### 2569. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28337` → after: `L28337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28337) · [Before (L28337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28337)

```diff
-                               const LF = [`${(0,zU.d)(FF.saidAll.join(` ${yF("and")} `))} ${yF("in your description")}`],
+                               const LI = [`${(0,Va.b)(II.saidAll.join(` ${eI("and")} `))} ${eI("in your description")}`],
```

#### 2570. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28343` → after: `L28343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28343) · [Before (L28343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28343)

```diff
-                                   return `${""===UF?FF.eventType:UF}: ${(0,zU.m)(ZF)}${0===VF||EF?` ${yF("players")}`:""}`
+                                   return `${""===aI?II.eventType:aI}: ${(0,Va.j)(KI)}${0===XI||AI?` ${eI("players")}`:""}`
```

#### 2571. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28349` → after: `L28349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28349) · [Before (L28349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28349)

```diff
-                                 } = ZF.values[0], HF = EF ? `${(0,zU.m)(uF)} ${yF("players so far")}` : `${(0,zU.m)(uF)} ${yF("players sent it")} ${UF}`, NF = "" === pF ? FF.eventType : `${FF.eventType}: ${pF}`;
+                                 } = KI.values[0], GI = AI ? `${(0,Va.j)(fI)} ${eI("players so far")}` : `${(0,Va.j)(fI)} ${eI("players sent it")} ${aI}`, uI = "" === SI ? II.eventType : `${II.eventType}: ${SI}`;
```

#### 2572. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28352` → after: `L28352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28352) · [Before (L28352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28352)

```diff
-                                   parts: [`${yF("your")} `, {
+                                   parts: [`${eI("your")} `, {
```

#### 2573. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28354` → after: `L28354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28354) · [Before (L28354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28354)

```diff
-                                   }, ` ${yF("event")}: ${HF} `, VF]
+                                   }, ` ${eI("event")}: ${GI} `, XI]
```

#### 2574. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28359` → after: `L28359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28359) · [Before (L28359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28359)

```diff
-                                 parts: [`${yF("your")} `, {
+                                 parts: [`${eI("your")} `, {
```

#### 2575. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28361` → after: `L28361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28361) · [Before (L28361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28361)

```diff
-                                 }, ` ${yF("event")}: ${pF.join(", ")} (${UF}) `, VF]
+                                 }, ` ${eI("event")}: ${SI.join(", ")} (${aI}) `, XI]
```

#### 2576. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28384` → after: `L28384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28384) · [Before (L28384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28384)

```diff
-                           return "young" !== EF && ("noEvents" === FF.thin.kind ? LF.length > 0 || yF : "medium" !== EF)
+                           return "young" !== AI && ("noEvents" === II.thin.kind ? LI.length > 0 || eI : "medium" !== AI)
```

#### 2577. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28398` → after: `L28398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28398) · [Before (L28398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28398)

```diff
-                             className: `StudioAiAnswerSection StudioAiAnswerSection-${FF.key}`,
+                             className: `StudioAiAnswerSection StudioAiAnswerSection-${II.key}`,
```

#### 2578. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28444` → after: `L28444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28444) · [Before (L28444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28444)

```diff
-                         }(UL, (0, wG.y)(yL(lL.markdown))) : null;
+                         }(aL, (0, Cc.z)(eL(RL.markdown))) : null;
```

#### 2579. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28453` → after: `L28453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28453) · [Before (L28453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28453)

```diff
-                           const FF = uX((0, wG.y)(yL(EF.markdown)));
+                           const II = TF((0, Cc.z)(eL(AI.markdown)));
```

#### 2580. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28465` → after: `L28465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28465) · [Before (L28465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28465)

```diff
-                             then: null !== (xL = null === OL || void 0 === OL ? void 0 : OL.idea) && void 0 !== xL ? xL : null,
+                             then: null !== (PL = null === qL || void 0 === qL ? void 0 : qL.idea) && void 0 !== PL ? PL : null,
```

#### 2581. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28467-L28468` → after: `L28467-L28468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28467-L28468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28467-L28468) · [Before (L28467-L28468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28467-L28468)

```diff
-                           }, null !== FL && void 0 !== FL ? FL : ""), null !== AL && void 0 !== AL ? AL : VL.rest)
-                         } else hL && "tryNext" === EF.key ? SL(EF, null, (0, wG.y)(yL(EF.markdown)), null === OL) : sL(zL(EF, gB(yL(EF.markdown), xF)));
+                           }, null !== IL && void 0 !== IL ? IL : ""), null !== TL && void 0 !== TL ? TL : XL.rest)
+                         } else iL && "tryNext" === AI.key ? rL(AI, null, (0, Cc.z)(eL(AI.markdown)), null === qL) : YL(VL(AI, lE(eL(AI.markdown), PI)));
```

#### 2582. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28483` → after: `L28483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28483) · [Before (L28483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28483)

```diff
-                               children: [(0, PF.jsx)(wF.b, {
+                               children: [(0, nI.jsx)(dI.d, {
```

#### 2583. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28502` → after: `L28502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28502) · [Before (L28502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28502)

```diff
-                           children: [(0, PF.jsx)(wF.b, {
+                           children: [(0, nI.jsx)(dI.d, {
```

#### 2584. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28518-L28521` → after: `L28518-L28521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28518-L28521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28518-L28521) · [Before (L28518-L28521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28518-L28521)

```diff
-                     var Go = yF(683),
-                       eo = yF(1484),
-                       bo = yF(9533),
-                       vo = yF(1379);
+                     var px = eI(707),
+                       zx = eI(1451),
+                       dx = eI(9407),
+                       Cx = eI(1374);
```

#### 2585. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28565-L28567` → after: `L28565-L28567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28565-L28567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28565-L28567) · [Before (L28565-L28567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28565-L28567)

```diff
-                         const VF = eo.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(bo.g.hostFor(FF));
-                         if (VF.isError()) throw new Error(`Studio AI: ${VF.asError().message}`);
-                         const UF = `${eo.clientSideServerUrls.getHttpUrlFromWebSocketUrl(VF.getValue())}/studio-ai/ask`,
+                         const XI = zx.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(dx.f.hostFor(II));
+                         if (XI.isError()) throw new Error(`Studio AI: ${XI.asError().message}`);
+                         const aI = `${zx.clientSideServerUrls.getHttpUrlFromWebSocketUrl(XI.getValue())}/studio-ai/ask`,
```

#### 2586. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28585` → after: `L28585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28585) · [Before (L28585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28585)

```diff
-                         return BF.b.getGameStats(this.userContext, FF, "all")
+                         return EI.d.getGameStats(this.userContext, II, "all")
```

#### 2587. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28588` → after: `L28588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28588) · [Before (L28588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28588)

```diff
-                         return BF.b.getCustomGameBaseline(this.userContext, "all")
+                         return EI.d.getCustomGameBaseline(this.userContext, "all")
```

#### 2588. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28591` → after: `L28591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28591) · [Before (L28591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28591)

```diff
-                         return BF.b.getGameCcu(this.userContext, FF, LF, "all")
+                         return EI.d.getGameCcu(this.userContext, II, LI, "all")
```

#### 2589. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28594` → after: `L28594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28594) · [Before (L28594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28594)

```diff
-                         return BF.b.getGameCustomEvents(this.userContext, FF)
+                         return EI.d.getGameCustomEvents(this.userContext, II)
```

#### 2590. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28597` → after: `L28597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28597) · [Before (L28597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28597)

```diff
-                         return BF.b.getGameCustomEventsPlayerTotals(this.userContext, FF)
+                         return EI.d.getGameCustomEventsPlayerTotals(this.userContext, II)
```

#### 2591. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28600` → after: `L28600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28600) · [Before (L28600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28600)

```diff
-                         return BF.b.getGameEventValues(this.userContext, FF)
+                         return EI.d.getGameEventValues(this.userContext, II)
```

#### 2592. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28603` → after: `L28603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28603) · [Before (L28603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28603)

```diff
-                         return BF.b.getGamePlayerEventValues(this.userContext, FF)
+                         return EI.d.getGamePlayerEventValues(this.userContext, II)
```

#### 2593. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28606` → after: `L28606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28606) · [Before (L28606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28606)

```diff
-                         return BF.b.getGamePlayerHeatmap(this.userContext, FF)
+                         return EI.d.getGamePlayerHeatmap(this.userContext, II)
```

#### 2594. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28609` → after: `L28609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28609) · [Before (L28609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28609)

```diff
-                         return BF.b.getGameEventHeatmaps(this.userContext, FF, LF)
+                         return EI.d.getGameEventHeatmaps(this.userContext, II, LI)
```

#### 2595. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28612` → after: `L28612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28612) · [Before (L28612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28612)

```diff
-                         return BF.b.getGameEventPairCounts(this.userContext, FF)
+                         return EI.d.getGameEventPairCounts(this.userContext, II)
```

#### 2596. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28615` → after: `L28615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28615) · [Before (L28615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28615)

```diff
-                         return BF.b.getGameEventFlow(this.userContext, FF)
+                         return EI.d.getGameEventFlow(this.userContext, II)
```

#### 2597. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28618` → after: `L28618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28618) · [Before (L28618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28618)

```diff
-                         return BF.b.getGameWorldCodeDigest(this.userContext, FF)
+                         return EI.d.getGameWorldCodeDigest(this.userContext, II)
```

#### 2598. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28626` → after: `L28626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28626) · [Before (L28626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28626)

```diff
-                         return console.error(`The Studio AI export couldn't load ${LF}`, EF), FF.push(LF), null
+                         return console.error(`The Studio AI export couldn't load ${LI}`, AI), II.push(LI), null
```

#### 2599. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28635` → after: `L28635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28635) · [Before (L28635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28635)

```diff
-                               return LF !== NE.c
+                               return LI !== uA.b
```

#### 2600. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28725` → after: `L28725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28725) · [Before (L28725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28725)

```diff
-                             events: null !== (EF = null === pF || void 0 === pF ? void 0 : pF.events) && void 0 !== EF ? EF : []
+                             events: null !== (AI = null === SI || void 0 === SI ? void 0 : SI.events) && void 0 !== AI ? AI : []
```

#### 2601. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28728` → after: `L28728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28728) · [Before (L28728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28728)

```diff
-                       return UF.length > 0 && FF.push(1 === UF.length ? UF[0] : `event heatmaps in ${UF.length} game categories`), ZF
+                       return aI.length > 0 && II.push(1 === aI.length ? aI[0] : `event heatmaps in ${aI.length} game categories`), KI
```

#### 2602. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28759` → after: `L28759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28759) · [Before (L28759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28759)

```diff
-                       if (null === (0, pF.l)(VF)) return null;
+                       if (null === (0, SI.j)(XI)) return null;
```

#### 2603. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28761` → after: `L28761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28761) · [Before (L28761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28761)

```diff
-                       return null !== UF && null === UF.digest && "isMissing" in UF && !0 === UF.isMissing && FF.push(dr), null !== (EF = null === UF || void 0 === UF ? void 0 : UF.digest) && void 0 !== EF ? EF : null
+                       return null !== aI && null === aI.digest && "isMissing" in aI && !0 === aI.isMissing && II.push(IT), null !== (AI = null === aI || void 0 === aI ? void 0 : aI.digest) && void 0 !== AI ? AI : null
```

#### 2604. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28763` → after: `L28763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28763) · [Before (L28763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28763)

```diff
-                     var Po = yF(9551);
+                     var Nx = eI(9418);
```

#### 2605. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28781` → after: `L28781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28781) · [Before (L28781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28781)

```diff
-                       } = (0, GF.H)(), [eF, bF] = (0, EF.useState)(!0), [vF, QF] = (0, EF.useState)(!1), MF = vF || eF, aF = (0, EF.useRef)(null), RF = null === yF;
+                       } = (0, cI.C)(), [JI, BI] = (0, AI.useState)(!0), [hI, pI] = (0, AI.useState)(!1), zI = hI || JI, CI = (0, AI.useRef)(null), wI = null === eI;
```

#### 2606. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28793` → after: `L28793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28793) · [Before (L28793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28793)

```diff
-                       }), [yF, AF]), (0, PF.jsxs)(vL.d, {
+                       }), [eI, TI]), (0, nI.jsxs)(hL.b, {
```

#### 2607. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28835` → after: `L28835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28835) · [Before (L28835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28835)

```diff
-                             children: [(0, PF.jsx)(wF.b, {
+                             children: [(0, nI.jsx)(dI.d, {
```

#### 2608. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28870` → after: `L28870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28870) · [Before (L28870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28870)

```diff
-                       return `${FF.ageBand}|${FF.gameTier}`
+                       return `${II.ageBand}|${II.gameTier}`
```

#### 2609. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28891` → after: `L28891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28891) · [Before (L28891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28891)

```diff
-                       } = (0, GF.H)(), {
+                       } = (0, cI.C)(), {
```

#### 2610. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28894` → after: `L28894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28894) · [Before (L28894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28894)

```diff
-                       } = (0, eF.e)(), [rF, AF] = (0, EF.useState)(null), [CF, JF] = (0, EF.useState)(null), [bF, vF] = (0, EF.useState)(null), [QF, aF] = (0, EF.useState)(null), [RF, qF] = (0, EF.useState)("asking"), [gF, fF] = (0, EF.useState)(0), tF = (0, EF.useRef)(null), XF  … [truncated]
+                       } = (0, JI.d)(), [yI, TI] = (0, AI.useState)(null), [HI, vI] = (0, AI.useState)(null), [BI, hI] = (0, AI.useState)(null), [pI, CI] = (0, AI.useState)(null), [wI, mI] = (0, AI.useState)("asking"), [UI, sI] = (0, AI.useState)(0), WI = (0, AI.useRef)(null), FI  … [truncated]
```

#### 2611. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28919` → after: `L28919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28919) · [Before (L28919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28919)

```diff
-                         }(new wo(HF), WF, LF.edges.length > 0 ? LF : null).then((LF => {
+                         }(new Ux(GI), NI, LI.edges.length > 0 ? LI : null).then((LI => {
```

#### 2612. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28936` → after: `L28936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28936) · [Before (L28936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28936)

```diff
-                         cF = null !== CF && void 0 !== CF ? CF : KF,
+                         jI = null !== HI && void 0 !== HI ? HI : ZI,
```

#### 2613. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28945-L28946` → after: `L28945-L28946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28945-L28946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28945-L28946) · [Before (L28945-L28946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28945-L28946)

```diff
-                             knownConstantLines: (0, QH.w)(null === FF || void 0 === FF ? void 0 : FF.worldCode),
-                             worldCode: null !== (yF = null === FF || void 0 === FF ? void 0 : FF.worldCode) && void 0 !== yF ? yF : null,
+                             knownConstantLines: (0, zG.y)(null === II || void 0 === II ? void 0 : II.worldCode),
+                             worldCode: null !== (eI = null === II || void 0 === II ? void 0 : II.worldCode) && void 0 !== eI ? eI : null,
```

#### 2614. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28951` → after: `L28951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28951) · [Before (L28951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28951)

```diff
-                             weeklyPlayers: null !== (EF = null === FF || void 0 === FF || null === (VF = FF.stats) || void 0 === VF ? void 0 : VF.rankingWindow.uniquePlayers) && void 0 !== EF ? EF : null,
+                             weeklyPlayers: null !== (AI = null === II || void 0 === II || null === (XI = II.stats) || void 0 === XI ? void 0 : XI.rankingWindow.uniquePlayers) && void 0 !== AI ? AI : null,
```

#### 2615. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28963` → after: `L28963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28963) · [Before (L28963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28963)

```diff
-                           return JSON.stringify([mC, FF.gameAnalyticsId, FF.name, null !== (yF = FF.genre) && void 0 !== yF ? yF : null, null !== (EF = FF.description) && void 0 !== EF ? EF : null, FF.gameUpdatedAt, null === FF.ranks, null !== LF && void 0 !== LF ? LF : "estimate … [truncated]
+                           return JSON.stringify([iH, II.gameAnalyticsId, II.name, null !== (eI = II.genre) && void 0 !== eI ? eI : null, null !== (AI = II.description) && void 0 !== AI ? AI : null, II.gameUpdatedAt, null === II.ranks, null !== LI && void 0 !== LI ? LI : "estimate … [truncated]
```

#### 2616. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28969` → after: `L28969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28969) · [Before (L28969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28969)

```diff
-                           VF = null !== (FF = null === EF || void 0 === EF ? void 0 : EF.ageBand) && void 0 !== FF ? FF : null,
+                           XI = null !== (II = null === AI || void 0 === AI ? void 0 : AI.ageBand) && void 0 !== II ? II : null,
```

#### 2617. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28971` → after: `L28971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28971) · [Before (L28971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28971)

```diff
-                           ZF = void 0 !== (null === yF || void 0 === yF ? void 0 : yF.numbersKey) && yF.numbersKey === BF ? zF : null;
+                           KI = void 0 !== (null === eI || void 0 === eI ? void 0 : eI.numbersKey) && eI.numbersKey === EI ? VI : null;
```

#### 2618. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28974` → after: `L28974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28974) · [Before (L28974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28974)

```diff
-                             trackLines: null !== (LF = yF.trackLines) && void 0 !== LF ? LF : null,
+                             trackLines: null !== (LI = eI.trackLines) && void 0 !== LI ? LI : null,
```

#### 2619. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L28984` → after: `L28984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L28984) · [Before (L28984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L28984)

```diff
-                           }) ? yF : null;
+                           }) ? eI : null;
```

#### 2620. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29003` → after: `L29003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29003) · [Before (L29003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29003)

```diff
-                             trackLines: null !== (yF = FF.trackLines) && void 0 !== yF ? yF : null,
+                             trackLines: null !== (eI = II.trackLines) && void 0 !== eI ? eI : null,
```

#### 2621. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29009` → after: `L29009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29009) · [Before (L29009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29009)

```diff
-                           })) : console.warn(`Studio AI couldn't repair its answer (${VF.outcome}), so the first one stays`) : RJ(SF)
+                           })) : console.warn(`Studio AI couldn't repair its answer (${XI.outcome}), so the first one stays`) : mv(rI)
```

#### 2622. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29035` → after: `L29035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29035) · [Before (L29035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29035)

```diff
-                               console.warn(`Studio AI couldn't answer (${LF.outcome}), so it will ask again in a minute`), await co(Io, NF.signal)
+                               console.warn(`Studio AI couldn't answer (${LI.outcome}), so it will ask again in a minute`), await Ex(jx, uI.signal)
```

#### 2623. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29045` → after: `L29045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29045) · [Before (L29045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29045)

```diff
-                       const lF = null !== (LF = null === bF || void 0 === bF ? void 0 : bF.text) && void 0 !== LF ? LF : null;
+                       const RI = null !== (LI = null === BI || void 0 === BI ? void 0 : BI.text) && void 0 !== LI ? LI : null;
```

#### 2624. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29049` → after: `L29049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29049) · [Before (L29049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29049)

```diff
-                       const OF = FF => `${uF(TC[FF.ageBand])}, ${uF(dC.get(FF.gameTier))}`,
+                       const qI = II => `${fI(kH[II.ageBand])}, ${fI(Iv.get(II.gameTier))}`,
```

#### 2625. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29058` → after: `L29058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29058) · [Before (L29058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29058)

```diff
-                             label: EF ? `${OF(yF)} (${uF("estimate")})` : OF(yF)
+                             label: AI ? `${qI(eI)} (${fI("estimate")})` : qI(eI)
```

#### 2626. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29073` → after: `L29073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29073) · [Before (L29073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29073)

```diff
-                         text: null !== (yF = null === bF || void 0 === bF ? void 0 : bF.text) && void 0 !== yF ? yF : null,
+                         text: null !== (eI = null === BI || void 0 === BI ? void 0 : BI.text) && void 0 !== eI ? eI : null,
```

#### 2627. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29078` → after: `L29078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29078) · [Before (L29078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29078)

```diff
-                             trackLines: null !== (yF = null === bF || void 0 === bF ? void 0 : bF.trackLines) && void 0 !== yF ? yF : null,
+                             trackLines: null !== (eI = null === BI || void 0 === BI ? void 0 : BI.trackLines) && void 0 !== eI ? eI : null,
```

#### 2628. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29081-L29083` → after: `L29081-L29083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29081-L29083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29081-L29083) · [Before (L29081-L29083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29081-L29083)

```diff
-                             ageBand: null !== (EF = null === cF || void 0 === cF ? void 0 : cF.ageBand) && void 0 !== EF ? EF : null,
-                             checkedNumbers: null !== (VF = null === bF || void 0 === bF || null === (UF = bF.checks) || void 0 === UF ? void 0 : UF.checkedNumbers) && void 0 !== VF ? VF : null,
-                             numberFacts: null !== (pF = null === bF || void 0 === bF || null === (uF = bF.checks) || void 0 === uF ? void 0 : uF.numberFacts) && void 0 !== pF ? pF : null,
+                             ageBand: null !== (AI = null === jI || void 0 === jI ? void 0 : jI.ageBand) && void 0 !== AI ? AI : null,
+                             checkedNumbers: null !== (XI = null === BI || void 0 === BI || null === (aI = BI.checks) || void 0 === aI ? void 0 : aI.checkedNumbers) && void 0 !== XI ? XI : null,
+                             numberFacts: null !== (SI = null === BI || void 0 === BI || null === (fI = BI.checks) || void 0 === fI ? void 0 : fI.numberFacts) && void 0 !== SI ? SI : null,
```

#### 2629. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29092` → after: `L29092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29092) · [Before (L29092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29092)

```diff
-                           children: ["slow" === RF && (0, PF.jsx)(MF.R, {
+                           children: ["slow" === wI && (0, nI.jsx)(zI.W, {
```

#### 2630. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29098` → after: `L29098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29098) · [Before (L29098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29098)

```diff
-                           }), ("stopped" === RF || "failed" === RF) && (0, PF.jsx)(MF.R, {
+                           }), ("stopped" === wI || "failed" === wI) && (0, nI.jsx)(zI.W, {
```

#### 2631. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29108` → after: `L29108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29108) · [Before (L29108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29108)

```diff
-                         notice: null === QF ? void 0 : (0, PF.jsxs)(MF.R, {
+                         notice: null === pI ? void 0 : (0, nI.jsxs)(zI.W, {
```

#### 2632. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29112` → after: `L29112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29112) · [Before (L29112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29112)

```diff
-                           children: [(0, PF.jsx)(wF.b, {
+                           children: [(0, nI.jsx)(dI.d, {
```

#### 2633. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29119` → after: `L29119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29119) · [Before (L29119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29119)

```diff
-                             children: (0, PF.jsx)(dF.b, {
+                             children: (0, nI.jsx)(oI.c, {
```

#### 2634. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29121` → after: `L29121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29121) · [Before (L29121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29121)

```diff
-                               value: null === cF ? YF : jF.find((FF => FF.value === ho(cF))),
+                               value: null === jI ? gI : tI.find((II => II.value === Yx(jI))),
```

#### 2635. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29134` → after: `L29134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29134) · [Before (L29134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29134)

```diff
-                               null !== rF && (0, rL.downloadBlob)(new Blob([(0, Po.d)(bJ(rF))], {
+                               null !== yI && (0, yL.downloadBlob)(new Blob([(0, Nx.c)(hv(yI))], {
```

#### 2636. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29136` → after: `L29136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29136) · [Before (L29136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29136)

```diff
-                               }), `${sF} - AI prompts.zip`)
+                               }), `${YI} - AI prompts.zip`)
```

#### 2637. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29148` → after: `L29148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29148) · [Before (L29148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29148)

```diff
-                               }), `${sF} - AI prompt.md`), void 0 !== navigator.clipboard && navigator.clipboard.writeText(FF).then((() => {
+                               }), `${YI} - AI prompt.md`), void 0 !== navigator.clipboard && navigator.clipboard.writeText(II).then((() => {
```

#### 2638. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29158-L29160` → after: `L29158-L29160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29158-L29160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29158-L29160) · [Before (L29158-L29160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29158-L29160)

```diff
-                     var oo = yF(2920),
-                       so = yF(7899),
-                       So = yF(2038);
+                     var qx = eI(2843),
+                       tx = eI(7799),
+                       gx = eI(1950);
```

#### 2639. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29203` → after: `L29203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29203) · [Before (L29203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29203)

```diff
-                       } = (0, GF.H)(), {
+                       } = (0, cI.C)(), {
```

#### 2640. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29206-L29207` → after: `L29206-L29207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29206-L29207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29206-L29207) · [Before (L29206-L29207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29206-L29207)

```diff
-                       } = (0, eF.e)(), [HF, NF] = (0, EF.useState)(!1), [rF, AF] = (0, EF.useState)(""), [CF, vF] = (0, EF.useState)(""), [QF, qF] = (0, EF.useState)(null), [gF, fF] = (0, EF.useState)(!1), tF = (0, EF.useRef)(null), kF = (0, EF.useRef)(null), nF = (0, EF.useRef)( … [truncated]
-                       (0, oo.e)(tF, (() => {
+                       } = (0, JI.d)(), [GI, uI] = (0, AI.useState)(!1), [yI, TI] = (0, AI.useState)(""), [HI, hI] = (0, AI.useState)(""), [pI, mI] = (0, AI.useState)(null), [UI, sI] = (0, AI.useState)(!1), WI = (0, AI.useRef)(null), lI = (0, AI.useRef)(null), DI = (0, AI.useRef)( … [truncated]
+                       (0, qx.b)(WI, (() => {
```

#### 2641. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29231` → after: `L29231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29231) · [Before (L29231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29231)

```diff
-                           firstPartyGameNames: IF ? JF.c : void 0
+                           firstPartyGameNames: OI ? vI.e : void 0
```

#### 2642. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29242-L29243` → after: `L29242-L29243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29242-L29243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29242-L29243) · [Before (L29242-L29243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29242-L29243)

```diff
-                               gameAnalyticsId: (0, pF.i)(yF, !0),
-                               name: (0, So.o)(yF, LF),
+                               gameAnalyticsId: (0, SI.f)(eI, !0),
+                               name: (0, gx.q)(eI, LI),
```

#### 2643. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29255` → after: `L29255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29255) · [Before (L29255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29255)

```diff
-                             thumbnail: (0, PF.jsx)(RF.c, {
+                             thumbnail: (0, nI.jsx)(wI.d, {
```

#### 2644. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29272` → after: `L29272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29272) · [Before (L29272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29272)

```diff
-                           children: (0, PF.jsxs)(MF.R, {
+                           children: (0, nI.jsxs)(zI.W, {
```

#### 2645. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29280` → after: `L29280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29280) · [Before (L29280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29280)

```diff
-                             }), (0, PF.jsx)(wF.b, {
+                             }), (0, nI.jsx)(dI.d, {
```

#### 2646. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29284` → after: `L29284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29284) · [Before (L29284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29284)

```diff
-                         }), HF && (0, PF.jsxs)(vL.d, {
+                         }), GI && (0, nI.jsxs)(hL.b, {
```

#### 2647. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29294` → after: `L29294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29294) · [Before (L29294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29294)

```diff
-                             icon: (0, PF.jsx)(wF.b, {
+                             icon: (0, nI.jsx)(dI.d, {
```

#### 2648. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29300` → after: `L29300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29300) · [Before (L29300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29300)

```diff
-                             children: [(0, PF.jsx)(wF.b, {
+                             children: [(0, nI.jsx)(dI.d, {
```

#### 2649. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29302` → after: `L29302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29302) · [Before (L29302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29302)

```diff
-                             }), (0, PF.jsx)(XF.e, {
+                             }), (0, nI.jsx)(FI.c, {
```

#### 2650. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29312` → after: `L29312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29312) · [Before (L29312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29312)

```diff
-                               children: (0, PF.jsx)(aF.c, {
+                               children: (0, nI.jsx)(CI.e, {
```

#### 2651. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29352-L29353` → after: `L29352-L29353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29352-L29353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29352-L29353) · [Before (L29352-L29353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29352-L29353)

```diff
-                       } = (0, GF.H)(), uF = function(FF) {
-                         return Ky.e.map((LF => ({
+                       } = (0, cI.C)(), fI = function(II) {
+                         return Ze.d.map((LI => ({
```

#### 2652. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29367` → after: `L29367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29367) · [Before (L29367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29367)

```diff
-                         }), (0, PF.jsx)(oF.c, {
+                         }), (0, nI.jsx)(xI.b, {
```

#### 2653. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29375` → after: `L29375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29375) · [Before (L29375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29375)

```diff
-                           }), (0, PF.jsx)(dF.b, {
+                           }), (0, nI.jsx)(oI.c, {
```

#### 2654. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29389` → after: `L29389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29389) · [Before (L29389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29389)

```diff
-                     var io = yF(9556);
+                     var LY = eI(9424);
```

#### 2655. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29403` → after: `L29403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29403) · [Before (L29403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29403)

```diff
-                       return yF >= 1 ? `${yF} day${1===yF?"":"s"}` : LF >= 1 ? `${LF} hour${1===LF?"":"s"}` : "less than an hour"
+                       return eI >= 1 ? `${eI} day${1===eI?"":"s"}` : LI >= 1 ? `${LI} hour${1===LI?"":"s"}` : "less than an hour"
```

#### 2656. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29416` → after: `L29416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29416) · [Before (L29416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29416)

```diff
-                       } = (0, GF.H)(), {
+                       } = (0, cI.C)(), {
```

#### 2657. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29419` → after: `L29419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29419) · [Before (L29419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29419)

```diff
-                       } = (0, io.e)(), [CF, JF] = (0, EF.useState)(null), [eF, vF] = (0, EF.useState)(!1), [QF, aF] = (0, EF.useState)(Date.now());
+                       } = (0, LY.f)(), [HI, vI] = (0, AI.useState)(null), [JI, hI] = (0, AI.useState)(!1), [pI, CI] = (0, AI.useState)(Date.now());
```

#### 2658. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29430-L29431` → after: `L29430-L29431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29430-L29431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29430-L29431) · [Before (L29430-L29431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29430-L29431)

```diff
-                       const RF = null !== (LF = null === CF || void 0 === CF ? void 0 : CF.activeBoost) && void 0 !== LF ? LF : null,
-                         qF = (null === RF || void 0 === RF ? void 0 : RF.schematicId) === UF && RF.endsAt > QF ? RF : null,
+                       const wI = null !== (LI = null === HI || void 0 === HI ? void 0 : HI.activeBoost) && void 0 !== LI ? LI : null,
+                         mI = (null === wI || void 0 === wI ? void 0 : wI.schematicId) === aI && wI.endsAt > pI ? wI : null,
```

#### 2659. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29443` → after: `L29443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29443) · [Before (L29443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29443)

```diff
-                       if (null === CF) return (0, PF.jsxs)(vL.d, {
+                       if (null === HI) return (0, nI.jsxs)(hL.b, {
```

#### 2660. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29451` → after: `L29451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29451) · [Before (L29451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29451)

```diff
-                             children: [(0, PF.jsx)(wF.b, {
+                             children: [(0, nI.jsx)(dI.d, {
```

#### 2661. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29468` → after: `L29468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29468) · [Before (L29468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29468)

```diff
-                         }), (0, PF.jsxs)(MF.d, {
+                         }), (0, nI.jsxs)(zI.f, {
```

#### 2662. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29470` → after: `L29470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29470) · [Before (L29470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29470)

```diff
-                           children: [(0, PF.jsx)(wF.b, {
+                           children: [(0, nI.jsx)(dI.d, {
```

#### 2663. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29482` → after: `L29482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29482) · [Before (L29482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29482)

```diff
-                               subtitle: null !== (LF = null === FF || void 0 === FF ? void 0 : FF.errorMessageForUser) && void 0 !== LF ? LF : ""
+                               subtitle: null !== (LI = null === II || void 0 === II ? void 0 : II.errorMessageForUser) && void 0 !== LI ? LI : ""
```

#### 2664. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29491-L29492` → after: `L29491-L29492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29491-L29492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29491-L29492) · [Before (L29491-L29492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29491-L29492)

```diff
-                         IF = null !== (VF = null === uF || void 0 === uF ? void 0 : uF.rows.filter((FF => !FF.passed))) && void 0 !== VF ? VF : [];
-                       return (0, PF.jsxs)(vL.d, {
+                         OI = null !== (XI = null === fI || void 0 === fI ? void 0 : fI.rows.filter((II => !II.passed))) && void 0 !== XI ? XI : [];
+                       return (0, nI.jsxs)(hL.b, {
```

#### 2665. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29502` → after: `L29502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29502) · [Before (L29502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29502)

```diff
-                             children: [(0, PF.jsx)(wF.b, {
+                             children: [(0, nI.jsx)(dI.d, {
```

#### 2666. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29543` → after: `L29543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29543) · [Before (L29543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29543)

```diff
-                         }), null === qF && (0, PF.jsx)(oF.e, {
+                         }), null === mI && (0, nI.jsx)(xI.c, {
```

#### 2667. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29558` → after: `L29558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29558) · [Before (L29558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29558)

```diff
-                                 children: null === yF ? LF : `${LF}: ${yF}`
+                                 children: null === eI ? LI : `${LI}: ${eI}`
```

#### 2668. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29562` → after: `L29562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29562) · [Before (L29562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29562)

```diff
-                           children: (0, PF.jsxs)(MF.d, {
+                           children: (0, nI.jsxs)(zI.f, {
```

#### 2669. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29582` → after: `L29582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29582) · [Before (L29582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29582)

```diff
-                             children: [(0, PF.jsx)(wF.b, {
+                             children: [(0, nI.jsx)(dI.d, {
```

#### 2670. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29586` → after: `L29586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29586) · [Before (L29586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29586)

```diff
-                         }), null !== qF && (0, PF.jsx)(MF.I, {
+                         }), null !== mI && (0, nI.jsx)(zI.N, {
```

#### 2671. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29604-L29608` → after: `L29604-L29608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29604-L29608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29604-L29608) · [Before (L29604-L29608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29604-L29608)

```diff
-                     var Vs = yF(9562),
-                       Us = yF(7233),
-                       Zs = yF(7264),
-                       ps = yF(9566);
-                     const us = (0, EF.lazy)((() => Promise.all([yF.e(336), yF.e(335)]).then((() => yF(43959))))),
+                     var KY = eI(9430),
+                       SY = eI(7100),
+                       fY = eI(7132),
+                       GY = eI(9434);
+                     const uY = (0, AI.lazy)((() => Promise.all([eI.e(336), eI.e(335)]).then((() => eI(43796))))),
```

#### 2672. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29623` → after: `L29623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29623) · [Before (L29623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29623)

```diff
-                       } = (0, GF.H)(), [HF, NF] = (0, DF.n)(), rF = (0, Zs.k)();
+                       } = (0, cI.C)(), [GI, uI] = (0, MI.o)(), yI = (0, fY.q)();
```

#### 2673. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29625` → after: `L29625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29625) · [Before (L29625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29625)

```diff
-                         yF && Us.e.startNow()
+                         eI && SY.c.startNow()
```

#### 2674. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29627` → after: `L29627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29627) · [Before (L29627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29627)

```diff
-                       const [AF] = (0, EF.useState)((() => (0, Zs.e)() || "replays" === HF.get(Hs))), [CF] = (0, EF.useState)((() => null !== HF.get(Hs))), [JF, eF] = (0, EF.useState)(null);
+                       const [TI] = (0, AI.useState)((() => (0, fY.h)() || "replays" === GI.get(yY))), [HI] = (0, AI.useState)((() => null !== GI.get(yY))), [vI, JI] = (0, AI.useState)(null);
```

#### 2675. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29649` → after: `L29649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29649) · [Before (L29649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29649)

```diff
-                           return "manage" === FF || "customEvents" === FF || "replays" === FF && LF || "monetise" === FF && !1 !== yF ? FF : Ns
+                           return "manage" === II || "customEvents" === II || "replays" === II && LI || "monetise" === II && !1 !== eI ? II : TY
```

#### 2676. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29654` → after: `L29654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29654) · [Before (L29654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29654)

```diff
-                           (0, DF.g)(LF, Hs, FF === Ns ? null : FF)
+                           (0, MI.j)(LI, yY, II === TY ? null : II)
```

#### 2677. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29659` → after: `L29659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29659) · [Before (L29659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29659)

```diff
-                           (0, DF.g)(LF, Hs, "replays"), (0, DF.g)(LF, ps.S.endedAt, (0, ps.f)(FF)), (0, DF.g)(LF, ps.S.filters, null), (0, DF.g)(LF, ps.S.replay, null)
+                           (0, MI.j)(LI, yY, "replays"), (0, MI.j)(LI, GY.S.endedAt, (0, GY.f)(II)), (0, MI.j)(LI, GY.S.filters, null), (0, MI.j)(LI, GY.S.replay, null)
```

#### 2678. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29668` → after: `L29668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29668) · [Before (L29668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29668)

```diff
-                           children: [(0, PF.jsx)(MF.T, {
+                           children: [(0, nI.jsx)(zI._, {
```

#### 2679. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29674` → after: `L29674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29674) · [Before (L29674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29674)

```diff
-                           }), bF && (0, PF.jsx)(MF.T, {
+                           }), BI && (0, nI.jsx)(zI._, {
```

#### 2680. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29680` → after: `L29680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29680) · [Before (L29680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29680)

```diff
-                           }), (0, PF.jsx)(MF.T, {
+                           }), (0, nI.jsx)(zI._, {
```

#### 2681. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29686` → after: `L29686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29686) · [Before (L29686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29686)

```diff
-                           }), (0, PF.jsx)(MF.T, {
+                           }), (0, nI.jsx)(zI._, {
```

#### 2682. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29692` → after: `L29692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29692) · [Before (L29692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29692)

```diff
-                           }), (!0 === VF || "monetise" === QF) && (0, PF.jsx)(MF.T, {
+                           }), (!0 === XI || "monetise" === pI) && (0, nI.jsx)(zI._, {
```

#### 2683. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29702` → after: `L29702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29702) · [Before (L29702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29702)

```diff
-                             fallback: (0, PF.jsx)(aF.c, {}),
+                             fallback: (0, nI.jsx)(CI.e, {}),
```

#### 2684. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29712-L29714` → after: `L29712-L29714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29712-L29714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29712-L29714) · [Before (L29712-L29714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29712-L29714)

```diff
-                     var As = yF(7869),
-                       Cs = (yF(7883), yF(9593), yF(4504)),
-                       Gs = yF(2162);
+                     var vY = eI(7758),
+                       cY = (eI(7778), eI(9449), eI(4419)),
+                       JY = eI(2081);
```

#### 2685. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29717` → after: `L29717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29717) · [Before (L29717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29717)

```diff
-                       return Promise.all([yF.e(100), yF.e(102), yF.e(101), yF.e(103), yF.e(99), yF.e(123), yF.e(172)]).then((() => yF(43971)))
+                       return Promise.all([eI.e(100), eI.e(102), eI.e(101), eI.e(103), eI.e(99), eI.e(123), eI.e(172)]).then((() => eI(43805)))
```

#### 2686. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29733` → after: `L29733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29733) · [Before (L29733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29733)

```diff
-                       } = (0, GF.H)();
+                       } = (0, cI.C)();
```

#### 2687. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29741` → after: `L29741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29741) · [Before (L29741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29741)

```diff
-                     const Qs = (0, EF.lazy)((() => (0, Cs.b)(es(), (FF => FF.default), vs)));
+                     const zY = (0, AI.lazy)((() => (0, cY.d)(BY(), (II => II.default), pY)));
```

#### 2688. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29748` → after: `L29748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29748) · [Before (L29748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29748)

```diff
-                             children: (0, PF.jsx)(aF.c, {})
+                             children: (0, nI.jsx)(CI.e, {})
```

#### 2689. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29758` → after: `L29758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29758) · [Before (L29758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29758)

```diff
-                     function as(FF) {
+                     function wY(II) {
```

#### 2690. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29774` → after: `L29774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29774) · [Before (L29774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29774)

```diff
-                         } = (0, eF.e)(), [UF, ZF] = (0, EF.useState)("loading"), [pF, uF] = (0, EF.useState)(null), HF = Iy(FF);
+                         } = (0, JI.d)(), [aI, KI] = (0, AI.useState)("loading"), [SI, fI] = (0, AI.useState)(null), GI = Oe(II);
```

#### 2691. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29778` → after: `L29778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29778) · [Before (L29778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29778)

```diff
-                           return ZF("loading"), uF(null), (null === HF ? BF.b.getCustomGameBaseline(yF, LF).then(Cy) : BF.b.getGameStats(yF, HF, LF).then(ry)).then((LF => {
+                           return KI("loading"), fI(null), (null === GI ? EI.d.getCustomGameBaseline(eI, LI).then(He) : EI.d.getGameStats(eI, GI, LI).then(ye)).then((LI => {
```

#### 2692. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29790` → after: `L29790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29790) · [Before (L29790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29790)

```diff
-                       return (0, PF.jsxs)(vL.d, {
+                       return (0, nI.jsxs)(hL.b, {
```

#### 2693. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29837` → after: `L29837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29837) · [Before (L29837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29837)

```diff
-                       } : dy(["bloxd", (0, So.g)(FF)], LF)
+                       } : oe(["bloxd", (0, gx.h)(II)], LI)
```

#### 2694. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29842-L29843` → after: `L29842-L29843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29842-L29843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29842-L29843) · [Before (L29842-L29843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29842-L29843)

```diff
-                         gameAnalyticsId: (0, pF.i)(FF, !0),
-                         name: (0, So.o)(FF, yF),
+                         gameAnalyticsId: (0, SI.f)(II, !0),
+                         name: (0, gx.q)(II, eI),
```

#### 2695. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29857-L29858` → after: `L29857-L29858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29857-L29858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29857-L29858) · [Before (L29857-L29858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29857-L29858)

```diff
-                       } = (0, GF.H)(), EF = (0, IF.useNavigatePreserveSearch)();
-                       return (0, PF.jsxs)(MF.d, {
+                       } = (0, cI.C)(), AI = (0, OI.useNavigatePreserveSearch)();
+                       return (0, nI.jsxs)(zI.f, {
```

#### 2696. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29862` → after: `L29862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29862) · [Before (L29862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29862)

```diff
-                           }), (0, vF.h)("studioLeaderboard"), EF(LF)
+                           }), (0, hI.m)("studioLeaderboard"), AI(LI)
```

#### 2697. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29864` → after: `L29864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29864) · [Before (L29864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29864)

```diff
-                         children: [(0, PF.jsx)(wF.b, {
+                         children: [(0, nI.jsx)(dI.d, {
```

#### 2698. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29876` → after: `L29876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29876) · [Before (L29876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29876)

```diff
-                       } = (0, GF.H)();
+                       } = (0, cI.C)();
```

#### 2699. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29884` → after: `L29884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29884) · [Before (L29884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29884)

```diff
-                           players: null === LF ? "-" : (0, uF.C)(LF)
+                           players: null === LI ? "-" : (0, fI.D)(LI)
```

#### 2700. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29905-L29906` → after: `L29905-L29906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29905-L29906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29905-L29906) · [Before (L29905-L29906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29905-L29906)

```diff
-                       } = (0, GF.H)();
-                       return (0, PF.jsxs)(vL.d, {
+                       } = (0, cI.C)();
+                       return (0, nI.jsxs)(hL.b, {
```

#### 2701. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29932` → after: `L29932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29932) · [Before (L29932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29932)

```diff
-                                 children: (0, So.d)(eF, AF)
+                                 children: (0, gx.c)(JI, TI)
```

#### 2702. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29940` → after: `L29940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29940) · [Before (L29940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29940)

```diff
-                                 children: (0, HF.tb)(VF)
+                                 children: (0, GI.yb)(XI)
```

#### 2703. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29945` → after: `L29945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29945) · [Before (L29945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29945)

```diff
-                               children: [(0, PF.jsx)(wF.b, {
+                               children: [(0, nI.jsx)(dI.d, {
```

#### 2704. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29948` → after: `L29948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29948) · [Before (L29948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29948)

```diff
-                                 children: (0, uF.C)(pF)
+                                 children: (0, fI.D)(SI)
```

#### 2705. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29979` → after: `L29979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29979) · [Before (L29979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29979)

```diff
-                       } = (0, GF.H)(), pF = yF.overallPassed, uF = (0, io.c)(yF);
+                       } = (0, cI.C)(), SI = eI.overallPassed, fI = (0, LY.e)(eI);
```

#### 2706. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29986` → after: `L29986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29986) · [Before (L29986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29986)

```diff
-                           (0, Vs.b)({
+                           (0, KY.c)({
```

#### 2707. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L29992` → after: `L29992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L29992) · [Before (L29992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L29992)

```diff
-                         children: [(0, PF.jsx)(wF.b, {
+                         children: [(0, nI.jsx)(dI.d, {
```

#### 2708. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30017` → after: `L30017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30017) · [Before (L30017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30017)

```diff
-                       }, `${UF}|${NF}`)
+                       }, `${aI}|${uI}`)
```

#### 2709. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30029` → after: `L30029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30029) · [Before (L30029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30029)

```diff
-                       } = (0, GF.H)(), uF = (0, fF.d)(LF, {
+                       } = (0, cI.C)(), fI = (0, sI.b)(LI, {
```

#### 2710. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30031` → after: `L30031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30031) · [Before (L30031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30031)

```diff
-                       }), AF = UF.playerHasRank("developer"), JF = (0, As.B)(VF, AF);
+                       }), TI = aI.playerHasRank("developer"), vI = (0, vY.A)(XI, TI);
```

#### 2711. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30034` → after: `L30034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30034) · [Before (L30034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30034)

```diff
-                         eF && (0, Gs.e)((() => {
+                         JI && (0, JY.d)((() => {
```

#### 2712. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30115` → after: `L30115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30115) · [Before (L30115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30115)

```diff
-                           genre: "Other" === tF.gameCategory ? null : (0, HF.tb)(tF.gameCategory),
+                           genre: "Other" === WI.gameCategory ? null : (0, GI.yb)(WI.gameCategory),
```

#### 2713. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30118-L30119` → after: `L30118-L30119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30118-L30119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30118-L30119) · [Before (L30118-L30119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30118-L30119)

```diff
-                         IF = (0, CF.y)((0, NF.s)(MF.schematicId), MF),
-                         DF = yF ? (0, PF.jsx)(gF.b, {
+                         OI = (0, HI.u)((0, uI.D)(zI.schematicId), zI),
+                         MI = eI ? (0, nI.jsx)(UI.d, {
```

#### 2714. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30128` → after: `L30128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30128) · [Before (L30128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30128)

```diff
-                           thumbnail: (0, PF.jsx)(RF.c, {
+                           thumbnail: (0, nI.jsx)(wI.d, {
```

#### 2715. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30137` → after: `L30137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30137) · [Before (L30137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30137)

```diff
-                           status: yF ? (0, So.e)(MF.gamePublished, null !== LF.takedown) : null,
+                           status: eI ? (0, gx.g)(zI.gamePublished, null !== LI.takedown) : null,
```

#### 2716. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30156` → after: `L30156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30156) · [Before (L30156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30156)

```diff
-                           content: (FF, yF, EF) => (0, PF.jsx)(as, {
+                           content: (II, eI, AI) => (0, nI.jsx)(wY, {
```

#### 2717. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30165` → after: `L30165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30165) · [Before (L30165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30165)

```diff
-                               earnings: (0, rF.f)(LF),
+                               earnings: (0, yI.d)(LI),
```

#### 2718. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30184` → after: `L30184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30184) · [Before (L30184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30184)

```diff
-                                 }), (0, PF.jsx)(qF.f, {
+                                 }), (0, nI.jsx)(mI.g, {
```

#### 2719. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30187` → after: `L30187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30187) · [Before (L30187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30187)

```diff
-                               }), (0, PF.jsx)(qF.c, {
+                               }), (0, nI.jsx)(mI.e, {
```

#### 2720. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30199` → after: `L30199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30199) · [Before (L30199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30199)

```diff
-                       } = (0, GF.H)(), {
+                       } = (0, cI.C)(), {
```

#### 2721. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30201` → after: `L30201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30201) · [Before (L30201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30201)

```diff
-                       } = (0, VF.s)(), yF = (0, IF.useNavigatePreserveSearch)(), {
+                       } = (0, XI.z)(), eI = (0, OI.useNavigatePreserveSearch)(), {
```

#### 2722. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30204-L30206` → after: `L30204-L30206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30204-L30206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30204-L30206) · [Before (L30204-L30206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30204-L30206)

```diff
-                       } = (0, eF.e)();
-                       (0, WF.i)();
-                       const uF = (0, WF.n)(),
+                       } = (0, JI.d)();
+                       (0, NI.h)();
+                       const fI = (0, NI.p)(),
```

#### 2723. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30211-L30212` → after: `L30211-L30212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30211-L30212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30211-L30212) · [Before (L30211-L30212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30211-L30212)

```diff
-                           const [FF, LF] = (0, DF.n)();
-                           return [(yF = FF.get(So.v), "manage" === yF || "customEvents" === yF ? yF : ws), function(FF) {
+                           const [II, LI] = (0, MI.o)();
+                           return [(eI = II.get(gx.B), "manage" === eI || "customEvents" === eI ? eI : CY), function(II) {
```

#### 2724. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30214` → after: `L30214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30214) · [Before (L30214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30214)

```diff
-                               (0, DF.g)(LF, So.v, FF === ws ? null : FF)
+                               (0, MI.j)(LI, gx.B, II === CY ? null : II)
```

#### 2725. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30221` → after: `L30221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30221) · [Before (L30221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30221)

```diff
-                         RF = "manage" === rF ? ws : rF;
+                         wI = "manage" === yI ? CY : yI;
```

#### 2726. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30227` → after: `L30227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30227) · [Before (L30227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30227)

```diff
-                         const FF = (0, pF.l)(LF);
+                         const II = (0, SI.j)(LI);
```

#### 2727. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30229-L30230` → after: `L30229-L30230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30229-L30230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30229-L30230) · [Before (L30229-L30230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30229-L30230)

```diff
-                           const FF = (0, JF.g)(LF);
-                           if (!FF) return (0, AF.rc)(LF) ? void yF((0, So.p)((0, pF.e)(LF)), {
+                           const II = (0, vI.h)(LI);
+                           if (!II) return (0, TI.yc)(LI) ? void eI((0, gx.u)((0, SI.e)(LI)), {
```

#### 2728. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30247` → after: `L30247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30247) · [Before (L30247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30247)

```diff
-                           const VF = (0, pF.i)(FF, !0);
+                           const XI = (0, SI.f)(II, !0);
```

#### 2729. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30251` → after: `L30251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30251) · [Before (L30251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30251)

```diff
-                               return "loaded" !== LF.status || "firstPartyGame" !== LF.game.type ? LF : {
+                               return "loaded" !== LI.status || "firstPartyGame" !== LI.game.type ? LI : {
```

#### 2730. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30255` → after: `L30255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30255) · [Before (L30255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30255)

```diff
-                                   rankFields: null !== (yF = FF[VF]) && void 0 !== yF ? yF : {}
+                                   rankFields: null !== (eI = II[XI]) && void 0 !== eI ? eI : {}
```

#### 2731. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30294` → after: `L30294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30294) · [Before (L30294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30294)

```diff
-                           children: (0, PF.jsx)(aF.c, {})
+                           children: (0, nI.jsx)(CI.e, {})
```

#### 2732. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30297` → after: `L30297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30297) · [Before (L30297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30297)

```diff
-                           children: [(0, PF.jsx)(wF.b, {
+                           children: [(0, nI.jsx)(dI.d, {
```

#### 2733. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30304` → after: `L30304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30304) · [Before (L30304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30304)

```diff
-                           children: [(0, PF.jsx)(wF.b, {
+                           children: [(0, nI.jsx)(dI.d, {
```

#### 2734. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30316` → after: `L30316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30316) · [Before (L30316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30316)

```diff
-                             title: (0, So.o)(qF.game, FF),
+                             title: (0, gx.q)(mI.game, II),
```

#### 2735. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30322-L30324` → after: `L30322-L30324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30322-L30324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30322-L30324) · [Before (L30322-L30324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30322-L30324)

```diff
-                             playUrl: (0, So.j)(qF.game),
-                             category: (0, So.g)(qF.game),
-                             ccu: (0, WF.c)(qF.game, uF),
+                             playUrl: (0, gx.l)(mI.game),
+                             category: (0, gx.h)(mI.game),
+                             ccu: (0, NI.b)(mI.game, fI),
```

#### 2736. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30331` → after: `L30331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30331) · [Before (L30331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30331)

```diff
-                             children: [(0, PF.jsx)(MF.T, {
+                             children: [(0, nI.jsx)(zI._, {
```

#### 2737. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30337` → after: `L30337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30337) · [Before (L30337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30337)

```diff
-                             }), (0, PF.jsx)(MF.T, {
+                             }), (0, nI.jsx)(zI._, {
```

#### 2738. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30344` → after: `L30344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30344) · [Before (L30344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30344)

```diff
-                           }), (0, PF.jsx)(as, {
+                           }), (0, nI.jsx)(wY, {
```

#### 2739. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30353` → after: `L30353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30353) · [Before (L30353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30353)

```diff
-                             }, `${qF.game}|${null===qF.rankFields}`),
+                             }, `${mI.game}|${null===mI.rankFields}`),
```

#### 2740. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30359` → after: `L30359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30359) · [Before (L30359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30359)

```diff
-                   }, 7899: (FF, LF, yF) => {
+                   }, 7799: (II, LI, eI) => {
```

#### 2741. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30362` → after: `L30362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30362) · [Before (L30362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30362)

```diff
-                       e: () => HF
+                       g: () => GI
```

#### 2742. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30364-L30368` → after: `L30364-L30368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30364-L30368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30364-L30368) · [Before (L30364-L30368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30364-L30368)

```diff
-                     var EF = yF(419),
-                       VF = yF(1469),
-                       UF = yF(1803),
-                       ZF = yF(2038),
-                       pF = yF(1343);
+                     var AI = eI(424),
+                       XI = eI(1438),
+                       aI = eI(1745),
+                       KI = eI(1950),
+                       SI = eI(1336);
```

#### 2743. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30376-L30377` → after: `L30376-L30377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30376-L30377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30376-L30377) · [Before (L30376-L30377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30376-L30377)

```diff
-                       } = (0, VF.H)(), ZF = yF("studio:liveCcu", {
-                         players: (0, EF.C)(LF)
+                       } = (0, XI.C)(), KI = eI("studio:liveCcu", {
+                         players: (0, AI.D)(LI)
```

#### 2744. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30379` → after: `L30379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30379) · [Before (L30379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30379)

```diff
-                       return (0, pF.jsx)(UF.e, {
+                       return (0, SI.jsx)(aI.c, {
```

#### 2745. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30386` → after: `L30386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30386) · [Before (L30386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30386)

```diff
-                           children: (0, EF.C)(LF)
+                           children: (0, AI.D)(LI)
```

#### 2746. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30421` → after: `L30421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30421) · [Before (L30421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30421)

```diff
-                   }, 9566: (FF, LF, yF) => {
+                   }, 9434: (II, LI, eI) => {
```

#### 2747. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30425` → after: `L30426-L30427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30426-L30427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30426-L30427) · [Before (L30425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30425)

```diff
-                       J: () => CF,
+                       H: () => HI,
+                       I: () => dI,
```

#### 2748. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30427-L30428` → after: `L30429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30429) · [Before (L30427-L30428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30427-L30428)

```diff
-                       O: () => JF,
-                       R: () => AF,
+                       Q: () => TI,
```

#### 2749. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30430-L30431` → after: `L30431-L30432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30431-L30432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30431-L30432) · [Before (L30430-L30431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30430-L30431)

```diff
-                       V: () => bF,
-                       c: () => eF,
+                       T: () => BI,
+                       b: () => JI,
```

#### 2750. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30433-L30435` → after: `L30434-L30435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30434-L30435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30434-L30435) · [Before (L30433-L30435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30433-L30435)

```diff
-                       j: () => GF,
-                       l: () => fF,
-                       o: () => tF,
+                       i: () => cI,
+                       m: () => sI,
```

#### 2751. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30438-L30439` → after: `L30439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30439) · [Before (L30438-L30439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30438-L30439)

```diff
-                       v: () => WF,
-                       y: () => kF
+                       x: () => NI
```

#### 2752. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30441-L30444` → after: `L30441-L30444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30441-L30444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30441-L30444) · [Before (L30441-L30444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30441-L30444)

```diff
-                     var EF = yF(9575),
-                       VF = yF(5716),
-                       UF = yF(683),
-                       ZF = yF(9582);
+                     var AI = eI(9437),
+                       XI = eI(5584),
+                       aI = eI(707),
+                       KI = eI(9442);
```

#### 2753. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30461-L30462` → after: `L30461-L30462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30461-L30462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30461-L30462) · [Before (L30461-L30462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30461-L30462)

```diff
-                     const HF = (0, EF.p)("game_playable"),
-                       NF = (0, EF.p)("first_move"),
+                     const GI = (0, AI.t)("game_playable"),
+                       uI = (0, AI.t)("first_move"),
```

#### 2754. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30465` → after: `L30465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30465) · [Before (L30465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30465)

```diff
-                         quickQuits: FF => FF.inGameDurationMs < VF.s,
+                         quickQuits: II => II.inGameDurationMs < XI.v,
```

#### 2755. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30469` → after: `L30469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30469) · [Before (L30469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30469)

```diff
-                             return (0, EF.p)("string" === typeof LF ? LF : void 0)
+                             return (0, AI.t)("string" === typeof LI ? LI : void 0)
```

#### 2756. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30488` → after: `L30488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30488) · [Before (L30488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30488)

```diff
-                       const yF = new Set(null !== (LF = null === FF || void 0 === FF ? void 0 : FF.split(",")) && void 0 !== LF ? LF : []);
+                       const eI = new Set(null !== (LI = null === II || void 0 === II ? void 0 : II.split(",")) && void 0 !== LI ? LI : []);
```

#### 2757. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30507` → after: `L30507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30507) · [Before (L30507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30507)

```diff
-                       return null === yF || LF.some((FF => FF.recordingId === yF)) ? LF : FF.filter((FF => FF.recordingId === yF || LF.includes(FF)))
+                       return null === eI || LI.some((II => II.recordingId === eI)) ? LI : II.filter((II => II.recordingId === eI || LI.includes(II)))
```

#### 2758. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30526` → after: `L30526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30526) · [Before (L30526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30526)

```diff
-                       return null === FF ? null : `${FF.minute}${FF.orLonger?"+":""}`
+                       return null === II ? null : `${II.minute}${II.orLonger?"+":""}`
```

#### 2759. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30561-L30562` → after: `L30561-L30562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30561-L30562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30561-L30562) · [Before (L30561-L30562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30561-L30562)

```diff
-                       if (!LF.ok) throw new Error(`HTTP ${LF.status}`);
-                       return (0, ZF.f)(await LF.arrayBuffer())
+                       if (!LI.ok) throw new Error(`HTTP ${LI.status}`);
+                       return (0, KI.h)(await LI.arrayBuffer())
```

#### 2760. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30566` → after: `L30566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30566) · [Before (L30566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30566)

```diff
-                       if (!LF.ok) throw new Error(`HTTP ${LF.status}`);
+                       if (!LI.ok) throw new Error(`HTTP ${LI.status}`);
```

#### 2761. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30580` → after: `L30580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30580) · [Before (L30580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30580)

```diff
-                       const yF = null !== (LF = FF.now) && void 0 !== LF ? LF : Date.now;
+                       const eI = null !== (LI = II.now) && void 0 !== LI ? LI : Date.now;
```

#### 2762. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30649` → after: `L30649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30649) · [Before (L30649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30649)

```diff
-                   }, 9422: (FF, LF, yF) => {
+                   }, 9282: (II, LI, eI) => {
```

#### 2763. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30651` → after: `L30651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30651) · [Before (L30651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30651)

```diff
-                       c: () => EF
+                       d: () => AI
```

#### 2764. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30654-L30656` → after: `L30654-L30656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30654-L30656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30654-L30656) · [Before (L30654-L30656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30654-L30656)

```diff
-                       1: yF(9428),
-                       2: yF(9435),
-                       3: yF(9440)
+                       1: eI(9289),
+                       2: eI(9293),
+                       3: eI(9298)
```

#### 2765. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30658` → after: `L30658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30658) · [Before (L30658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30658)

```diff
-                   }, 9481: (FF, LF, yF) => {
+                   }, 9351: (II, LI, eI) => {
```

#### 2766. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30660-L30661` → after: `L30660-L30661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30660-L30661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30660-L30661) · [Before (L30660-L30661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30660-L30661)

```diff
-                       d: () => vF,
-                       e: () => MF
+                       e: () => hI,
+                       h: () => zI
```

#### 2767. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30663` → after: `L30663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30663) · [Before (L30663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30663)

```diff
-                     var EF = yF(70);
+                     var AI = eI(73);
```

#### 2768. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30672` → after: `L30672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30672) · [Before (L30672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30672)

```diff
-                         this.bF = 0, this.vF = 0, this.yVelocity = 0
+                         this.BI = 0, this.hI = 0, this.yVelocity = 0
```

#### 2769. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30675` → after: `L30675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30675) · [Before (L30675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30675)

```diff
-                         this.bF = 0, this.vF = 0, this.yVelocity = 0
+                         this.BI = 0, this.hI = 0, this.yVelocity = 0
```

#### 2770. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30678-L30680` → after: `L30678-L30680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30678-L30680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30678-L30680) · [Before (L30678-L30680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30678-L30680)

```diff
-                     var rF = yF(870),
-                       AF = yF(9487),
-                       CF = yF(2611);
+                     var yI = eI(896),
+                       TI = eI(9355),
+                       HI = eI(2502);
```

#### 2771. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30688` → after: `L30688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30688) · [Before (L30688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30688)

```diff
-                       return null !== (yF = null === (EF = CF.x[FF]) || void 0 === EF ? void 0 : EF.includes(LF)) && void 0 !== yF && yF
+                       return null !== (eI = null === (AI = HI.y[II]) || void 0 === AI ? void 0 : AI.includes(LI)) && void 0 !== eI && eI
```

#### 2772. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30693` → after: `L30693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30693) · [Before (L30693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30693)

```diff
-                       return GF.has(FF) || LF.has(FF) ? null : null !== (yF = JF.find((LF => vF(LF, FF)))) && void 0 !== yF ? yF : null
+                       return cI.has(II) || LI.has(II) ? null : null !== (eI = vI.find((LI => hI(LI, II)))) && void 0 !== eI ? eI : null
```

#### 2773. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30700` → after: `L30700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30700) · [Before (L30700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30700)

```diff
-                         iW: CF,
+                         rM: HI,
```

#### 2774. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30735-L30736` → after: `L30735-L30736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30735-L30736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30735-L30736) · [Before (L30735-L30736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30735-L30736)

```diff
-                           FF.bF = LF ? Math.min(FF.bF + UF / VF * NF, UF) : 0, 0 === yF ? FF.vF = 0 : EF ? FF.vF = NF : FF.vF += NF;
-                           const rF = Math.min(FF.vF, VF) / VF,
+                           II.BI = LI ? Math.min(II.BI + aI / XI * uI, aI) : 0, 0 === eI ? II.hI = 0 : AI ? II.hI = uI : II.hI += uI;
+                           const yI = Math.min(II.hI, XI) / XI,
```

#### 2775. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30739` → after: `L30739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30739) · [Before (L30739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30739)

```diff
-                         }(NF, vF, QF, aF, yF * rF.g.clientTicksPerSecond);
+                         }(uI, hI, pI, CI, eI * yI.i.clientTicksPerSecond);
```

#### 2776. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30741` → after: `L30741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30741) · [Before (L30741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30741)

```diff
-                         const qF = (LF.isRunning ? AF.b.runningSpeed : AF.b.walkingSpeed) * (1 + NF.bF),
+                         const mI = (LI.isRunning ? TI.b.runningSpeed : TI.b.walkingSpeed) * (1 + uI.BI),
```

#### 2777. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30773` → after: `L30773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30773) · [Before (L30773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30773)

```diff
-                   }, 8013: (FF, LF, yF) => {
+                   }, 7926: (II, LI, eI) => {
```

#### 2778. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30775-L30777` → after: `L30775-L30777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30775-L30777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30775-L30777) · [Before (L30775-L30777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30775-L30777)

```diff
-                       e: () => EF.j,
-                       i: () => VF,
-                       m: () => EF.r
+                       b: () => AI.g,
+                       f: () => XI,
+                       i: () => AI.k
```

#### 2779. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30779` → after: `L30779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30779) · [Before (L30779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30779)

```diff
-                     var EF = yF(8022);
+                     var AI = eI(7931);
```

#### 2780. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30784` → after: `L30784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30784) · [Before (L30784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30784)

```diff
-                   }, 8056: (FF, LF, yF) => {
+                   }, 7949: (II, LI, eI) => {
```

#### 2781. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30786` → after: `L30786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30786) · [Before (L30786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30786)

```diff
-                       b: () => HF
+                       d: () => GI
```

#### 2782. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30788-L30790` → after: `L30788-L30790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30788-L30790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30788-L30790) · [Before (L30788-L30790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30788-L30790)

```diff
-                     var EF = yF(8060),
-                       VF = yF(1484),
-                       UF = yF(1379);
+                     var AI = eI(7951),
+                       XI = eI(1451),
+                       aI = eI(1374);
```

#### 2783. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30804` → after: `L30804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30804) · [Before (L30804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30804)

```diff
-                         return await (0, UF.postJsonWithMetricsCookiesAndJsonResponse)(`${VF.clientSideServerUrls.indexUrl}${FF}`, yF, EF, LF.getMetricsCookies())
+                         return await (0, aI.postJsonWithMetricsCookiesAndJsonResponse)(`${XI.clientSideServerUrls.indexUrl}${II}`, eI, AI, LI.getMetricsCookies())
```

#### 2784. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30983` → after: `L30983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30983) · [Before (L30983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30983)

```diff
-                   }, 9533: (FF, LF, yF) => {
+                   }, 9407: (II, LI, eI) => {
```

#### 2785. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30986` → after: `L30986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30986) · [Before (L30986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30986)

```diff
-                       g: () => CF
+                       f: () => HI
```

#### 2786. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L30988-L30994` → after: `L30988-L30994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30988-L30994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L30988-L30994) · [Before (L30988-L30994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L30988-L30994)

```diff
-                     var EF = yF(9547),
-                       VF = yF(36),
-                       UF = yF(784),
-                       ZF = yF(1494),
-                       pF = yF(2509),
-                       uF = yF(9539),
-                       HF = yF(2455);
+                     var AI = eI(9413),
+                       XI = eI(42),
+                       aI = eI(813),
+                       KI = eI(1464),
+                       SI = eI(2416),
+                       fI = eI(9409),
+                       GI = eI(2360);
```

#### 2787. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31000` → after: `L31000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31000) · [Before (L31000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31000)

```diff
-                         return 403 === FF.status && LF === EF.d ? "ipv6Refused" : "other"
+                         return 403 === II.status && LI === AI.c ? "ipv6Refused" : "other"
```

#### 2788. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31010` → after: `L31010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31010) · [Before (L31010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31010)

```diff
-                         return (0, EF.m)(FF) && this.holdsAlias() ? (0, EF.g)(FF) : FF
+                         return (0, AI.o)(II) && this.holdsAlias() ? (0, AI.e)(II) : II
```

#### 2789. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31016` → after: `L31016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31016) · [Before (L31016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31016)

```diff
-                         return (0, EF.l)(VF) ? await this.afterAliasJoinFailed(VF, LF, yF) : void 0 !== LF.gameServerUnreachable && this.checksJoinsTo(VF) && this.settle(await this.check(VF)) ? "reroute" : null
+                         return (0, AI.k)(XI) ? await this.afterAliasJoinFailed(XI, LI, eI) : void 0 !== LI.gameServerUnreachable && this.checksJoinsTo(XI) && this.settle(await this.check(XI)) ? "reroute" : null
```

#### 2790. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31035` → after: `L31035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31035) · [Before (L31035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31035)

```diff
-                         this.deps.enabled && this.deps.br("game_server_route", "cf_retry_joined", FF)
+                         this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", II)
```

#### 2791. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31039` → after: `L31039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31039) · [Before (L31039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31039)

```diff
-                         if (null === FF) return void this.deps.br("game_server_route", "cf_retry_failed:matchmake", 0);
+                         if (null === II) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
```

#### 2792. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31043` → after: `L31043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31043) · [Before (L31043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31043)

```diff
-                         void 0 === LF ? this.deps.br("game_server_route", "cf_retry_failed:other", 0) : "refused" === LF.at ? this.deps.br("game_server_route", "cf_retry_failed:refused", LF.code) : this.deps.br("game_server_route", `cf_retry_failed:${LF.at}`, LF.code)
+                         void 0 === LI ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === LI.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", LI.code) : this.deps.report("game_server_route", `cf_retry_failed:${LI.at}`, LI.code)
```

#### 2793. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31047-L31048` → after: `L31047-L31048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31047-L31048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31047-L31048) · [Before (L31047-L31048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31047-L31048)

```diff
-                         const LF = (0, EF.l)(new URL(FF).hostname);
-                         this.deps.br("game_server_route", LF ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+                         const LI = (0, AI.k)(new URL(II).hostname);
+                         this.deps.report("game_server_route", LI ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
```

#### 2794. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31058` → after: `L31058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31058) · [Before (L31058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31058)

```diff
-                         this.deps.enabled && this.deps.br("game_server_route", "cf_join_left", FF)
+                         this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", II)
```

#### 2795. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31064-L31066` → after: `L31064-L31066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31064-L31066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31064-L31066) · [Before (L31064-L31066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31064-L31066)

```diff
-                           yF = (0, EF.l)(LF);
-                         if (yF) this.deps.br("game_server_route", "cf_join", 0);
-                         else if (!(0, EF.m)(LF) || this.deps.random() >= .01) return;
+                           eI = (0, AI.k)(LI);
+                         if (eI) this.deps.report("game_server_route", "cf_join", 0);
+                         else if (!(0, AI.o)(LI) || this.deps.random() >= .01) return;
```

#### 2796. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31069` → after: `L31069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31069) · [Before (L31069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31069)

```diff
-                           await this.reportRtt(VF, "direct", "direct_failed"), await this.reportRtt((0, EF.g)(VF), "cf", "cf_failed")
+                           await this.reportRtt(XI, "direct", "direct_failed"), await this.reportRtt((0, AI.e)(XI), "cf", "cf_failed")
```

#### 2797. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31078` → after: `L31078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31078) · [Before (L31078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31078)

```diff
-                         return void 0 === UF ? null : "refused" === UF.at ? (this.deps.br("game_server_route", "cf_join_refused", UF.code), null) : (this.deps.br("game_server_route", `cf_join_failed:${UF.at}`, UF.code), null !== yF && this.deps.br("game_server_route", "cf_failed_ … [truncated]
+                         return void 0 === aI ? null : "refused" === aI.at ? (this.deps.report("game_server_route", "cf_join_refused", aI.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${aI.at}`, aI.code), null !== eI && this.deps.report("game_server_route", … [truncated]
```

#### 2798. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31084` → after: `L31084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31084) · [Before (L31084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31084)

```diff
-                         return (0, EF.m)(FF) && "direct" !== this.heldRoute()
+                         return (0, AI.o)(II) && "direct" !== this.heldRoute()
```

#### 2799. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31091` → after: `L31091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31091) · [Before (L31091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31091)

```diff
-                         return this.deps.br("game_server_route", LF, yF), "blocked" === LF && (this.store({
+                         return this.deps.report("game_server_route", LI, eI), "blocked" === LI && (this.store({
```

#### 2800. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31097` → after: `L31097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31097) · [Before (L31097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31097)

```diff
-                         const LF = this.probeHost((0, EF.g)(FF));
+                         const LI = this.probeHost((0, AI.e)(II));
```

#### 2801. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31119` → after: `L31119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31119) · [Before (L31119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31119)

```diff
-                         "ours" === (null === EF || void 0 === EF ? void 0 : EF.answer) ? this.deps.br("game_server_rtt", LF, EF.ms): this.deps.br("game_server_rtt", yF, 0)
+                         "ours" === (null === AI || void 0 === AI ? void 0 : AI.answer) ? this.deps.report("game_server_rtt", LI, AI.ms): this.deps.report("game_server_rtt", eI, 0)
```

#### 2802. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31122` → after: `L31122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31122) · [Before (L31122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31122)

```diff
-                         return this.deps.probe(`https://${FF}/version`, 8e3)
+                         return this.deps.probe(`https://${II}/version`, 8e3)
```

#### 2803. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31148` → after: `L31148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31148) · [Before (L31148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31148)

```diff
-                           EF = await (0, ZF.r)(FF, {
+                           AI = await (0, KI.p)(II, {
```

#### 2804. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31157` → after: `L31157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31157) · [Before (L31157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31157)

```diff
-                         return null !== EF && void 0 !== EF ? EF : {
+                         return null !== AI && void 0 !== AI ? AI : {
```

#### 2805. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31162` → after: `L31162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31162) · [Before (L31162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31162)

```diff
-                       br: HF.H,
+                       report: GI.C,
```

#### 2806. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31169` → after: `L31169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31169) · [Before (L31169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31169)

```diff
-                       sleep: pF.b,
+                       sleep: SI.e,
```

#### 2807. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31172` → after: `L31172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31172) · [Before (L31172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31172)

```diff
-                   }, 9539: (FF, LF, yF) => {
+                   }, 9409: (II, LI, eI) => {
```

#### 2808. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31174-L31175` → after: `L31174-L31175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31174-L31175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31174-L31175) · [Before (L31174-L31175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31174-L31175)

```diff
-                       c: () => ZF,
-                       g: () => VF,
+                       e: () => KI,
+                       i: () => XI,
```

#### 2809. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31178` → after: `L31178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31178) · [Before (L31178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31178)

```diff
-                     var EF = yF(1059);
+                     var AI = eI(1097);
```

#### 2810. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31214` → after: `L31214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31214) · [Before (L31214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31214)

```diff
-                         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new EF.b(45e3, FF), this.slow = new EF.b(8e3, (() => {
+                         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new AI.c(45e3, II), this.slow = new AI.c(8e3, (() => {
```

#### 2811. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31234` → after: `L31234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31234) · [Before (L31234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31234)

```diff
-                   }, 9460: (FF, LF, yF) => {
+                   }, 9319: (II, LI, eI) => {
```

#### 2812. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31236` → after: `L31236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31236) · [Before (L31236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31236)

```diff
-                       b: () => VF
+                       e: () => XI
```

#### 2813. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31250` → after: `L31250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31250) · [Before (L31250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31250)

```diff
-                   }, 8041: (FF, LF, yF) => {
+                   }, 7944: (II, LI, eI) => {
```

#### 2814. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31262-L31265` → after: `L31262-L31265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31262-L31265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31262-L31265) · [Before (L31262-L31265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31262-L31265)

```diff
-                         textureOverrides: null !== (LF = FF.textureOverrides) && void 0 !== LF ? LF : {},
-                         modelOverrides: null !== (yF = FF.modelOverrides) && void 0 !== yF ? yF : {},
-                         skyBoxes: null !== (EF = FF.skyBoxes) && void 0 !== EF ? EF : {},
-                         customCss: null !== (VF = FF.customCss) && void 0 !== VF ? VF : {
+                         textureOverrides: null !== (LI = II.textureOverrides) && void 0 !== LI ? LI : {},
+                         modelOverrides: null !== (eI = II.modelOverrides) && void 0 !== eI ? eI : {},
+                         skyBoxes: null !== (AI = II.skyBoxes) && void 0 !== AI ? AI : {},
+                         customCss: null !== (XI = II.customCss) && void 0 !== XI ? XI : {
```

#### 2815. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31269` → after: `L31269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31269) · [Before (L31269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31269)

```diff
-                         animations: null !== (UF = FF.animations) && void 0 !== UF ? UF : {}
+                         animations: null !== (aI = II.animations) && void 0 !== aI ? aI : {}
```

#### 2816. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31282-L31283` → after: `L31282-L31283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31282-L31283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31282-L31283) · [Before (L31282-L31283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31282-L31283)

```diff
-                       b: () => VF,
-                       d: () => EF
+                       c: () => XI,
+                       f: () => AI
```

#### 2817. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31285` → after: `L31285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31285) · [Before (L31285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31285)

```diff
-                   }, 8032: (FF, LF, yF) => {
+                   }, 7940: (II, LI, eI) => {
```

#### 2818. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31288` → after: `L31288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31288) · [Before (L31288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31288)

```diff
-                       f: () => pF
+                       e: () => SI
```

#### 2819. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31290-L31291` → after: `L31290-L31291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31290-L31291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31290-L31291) · [Before (L31290-L31291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31290-L31291)

```diff
-                     var EF = yF(3029),
-                       VF = yF(8041);
+                     var AI = eI(2973),
+                       XI = eI(7944);
```

#### 2820. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31296` → after: `L31296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31296) · [Before (L31296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31296)

```diff
-                         pack: FF.metaData.id === EF.e ? null : FF
+                         pack: II.metaData.id === AI.d ? null : II
```

#### 2821. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31301` → after: `L31301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31301) · [Before (L31301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31301)

```diff
-                       return !(null === UF || !(0, VF.d)(UF.pack, FF)) && (UF = null, !0)
+                       return !(null === aI || !(0, XI.f)(aI.pack, II)) && (aI = null, !0)
```

#### 2822. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31303` → after: `L31303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31303) · [Before (L31303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31303)

```diff
-                   }, 9597: (FF, LF, yF) => {
+                   }, 9451: (II, LI, eI) => {
```

#### 2823. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31321-L31322` → after: `L31321-L31322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31321-L31322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31321-L31322) · [Before (L31321-L31322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31321-L31322)

```diff
-                       d: () => EF,
-                       f: () => VF
+                       c: () => AI,
+                       d: () => XI
```

#### 2824. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31324` → after: `L31324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31324) · [Before (L31324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31324)

```diff
-                   }, 7717: (FF, LF, yF) => {
+                   }, 7639: (II, LI, eI) => {
```

#### 2825. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31329-L31331` → after: `L31327-L31328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31327-L31328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31327-L31328) · [Before (L31329-L31331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31329-L31331)

```diff
-                       h: () => bF,
-                       i: () => eF,
-                       m: () => pF,
+                       g: () => AI,
+                       j: () => KI,
```

#### 2826. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31335-L31336` → after: `L31332-L31336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31332-L31336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31332-L31336) · [Before (L31335-L31336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31335-L31336)

```diff
-                       u: () => JF,
-                       y: () => CF
+                       v: () => XI,
+                       w: () => aI,
+                       x: () => cI,
+                       y: () => vI,
+                       z: () => HI
```

#### 2827. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31351` → after: `L31351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31351) · [Before (L31351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31351)

```diff
-                     const ZF = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${EF.source}`, "g");
+                     const KI = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${AI.source}`, "g");
```

#### 2828. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31363` → after: `L31363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31363) · [Before (L31363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31363)

```diff
-                       for (const yF of FF.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) LF.length > 0 && LF[LF.length - 1].endsWith("\\") ? LF[LF.length - 1] += `|${yF}` : LF.push(yF);
+                       for (const eI of II.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) LI.length > 0 && LI[LI.length - 1].endsWith("\\") ? LI[LI.length - 1] += `|${eI}` : LI.push(eI);
```

#### 2829. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31379` → after: `L31379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31379) · [Before (L31379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31379)

```diff
-                           EF && (EF.text += ` ${VF.trim()}`);
+                           AI && (AI.text += ` ${XI.trim()}`);
```

#### 2830. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31493-L31494` → after: `L31493-L31494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31493-L31494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31493-L31494) · [Before (L31493-L31494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31493-L31494)

```diff
-                           const FF = (null !== (pF = ZF.get(HF.anchor)) && void 0 !== pF ? pF : 0) + 1;
-                           ZF.set(HF.anchor, FF), FF > 1 && (HF.anchor = `${HF.anchor}-${FF}`)
+                           const II = (null !== (SI = KI.get(GI.anchor)) && void 0 !== SI ? SI : 0) + 1;
+                           KI.set(GI.anchor, II), II > 1 && (GI.anchor = `${GI.anchor}-${II}`)
```

#### 2831. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31550` → after: `L31550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31550) · [Before (L31550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31550)

```diff
-                           const LF = FF => FF.map((FF => `${FF.text} ${LF(FF.children)}`)).join(" ");
+                           const LI = II => II.map((II => `${II.text} ${LI(II.children)}`)).join(" ");
```

#### 2832. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31561` → after: `L31561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31561) · [Before (L31561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31561)

```diff
-                   }, 9547: (FF, LF, yF) => {
+                   }, 9413: (II, LI, eI) => {
```

#### 2833. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31563-L31564` → after: `L31563-L31564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31563-L31564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31563-L31564) · [Before (L31563-L31564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31563-L31564)

```diff
-                       d: () => uF,
-                       g: () => VF,
+                       c: () => fI,
+                       e: () => XI,
```

#### 2834. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31566-L31567` → after: `L31566-L31567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31566-L31567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31566-L31567) · [Before (L31566-L31567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31566-L31567)

```diff
-                       l: () => ZF,
-                       m: () => pF
+                       k: () => KI,
+                       o: () => SI
```

#### 2835. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31572` → after: `L31572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31572) · [Before (L31572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31572)

```diff
-                       return `${EF}${FF}`
+                       return `${AI}${II}`
```

#### 2836. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31587` → after: `L31587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31587) · [Before (L31587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31587)

```diff
-                   }, 9575: (FF, LF, yF) => {
+                   }, 9437: (II, LI, eI) => {
```

#### 2837. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31590-L31592` → after: `L31590-L31591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31590-L31591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31590-L31591) · [Before (L31590-L31592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31590-L31592)

```diff
-                       e: () => UF,
-                       i: () => VF,
-                       m: () => ZF,
+                       h: () => aI,
+                       k: () => XI,
```

#### 2838. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31594` → after: `L31593-L31594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31593-L31594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31593-L31594) · [Before (L31594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31594)

```diff
-                       p: () => pF
+                       s: () => fI,
+                       t: () => SI
```

#### 2839. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31606` → after: `L31606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31606) · [Before (L31606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31606)

```diff
-                       return pF(LF) > pF(FF) ? LF : FF
+                       return SI(LI) > SI(II) ? LI : II
```

#### 2840. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31608` → after: `L31608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31608) · [Before (L31608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31608)

```diff
-                   }, 9586: (FF, LF, yF) => {
+                   }, 9444: (II, LI, eI) => {
```

#### 2841. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31610` → after: `L31610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31610) · [Before (L31610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31610)

```diff
-                       d: () => EF,
+                       c: () => AI,
```

#### 2842. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31612-L31613` → after: `L31612-L31613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31612-L31613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31612-L31613) · [Before (L31612-L31613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31612-L31613)

```diff
-                       i: () => pF,
-                       k: () => HF
+                       h: () => SI,
+                       l: () => GI
```

#### 2843. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31615` → after: `L31615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31615) · [Before (L31615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31615)

```diff
-                     const EF = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((FF => `Key${FF}`)), ...Array.from({
+                     const AI = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((II => `Key${II}`)), ...Array.from({
```

#### 2844. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31617` → after: `L31617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31617) · [Before (L31617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31617)

```diff
-                       }, ((FF, LF) => `Digit${LF}`)), ...Array.from({
+                       }, ((II, LI) => `Digit${LI}`)), ...Array.from({
```

#### 2845. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31619` → after: `L31619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31619) · [Before (L31619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31619)

```diff
-                       }, ((FF, LF) => `F${LF+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "Arro … [truncated]
+                       }, ((II, LI) => `F${LI+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "Arro … [truncated]
```

#### 2846. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31621` → after: `L31621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31621) · [Before (L31621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31621)

```diff
-                       }, ((FF, LF) => `Numpad${LF}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+                       }, ((II, LI) => `Numpad${LI}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
```

#### 2847. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31626` → after: `L31626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31626) · [Before (L31626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31626)

```diff
-                       return null !== (LF = VF.get(FF)) && void 0 !== LF ? LF : 0
+                       return null !== (LI = XI.get(II)) && void 0 !== LI ? LI : 0
```

#### 2848. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31638` → after: `L31638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31638) · [Before (L31638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31638)

```diff
-                   }, 8060: (FF, LF, yF) => {
+                   }, 7951: (II, LI, eI) => {
```

#### 2849. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31640` → after: `L31640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31640) · [Before (L31640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31640)

```diff
-                       b: () => VF,
+                       e: () => XI,
```

#### 2850. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31642` → after: `L31642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31642) · [Before (L31642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31642)

```diff
-                       h: () => UF
+                       j: () => aI
```

#### 2851. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31647` → after: `L31647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31647) · [Before (L31647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31647)

```diff
-                   }, 9582: (FF, LF, yF) => {
+                   }, 9442: (II, LI, eI) => {
```

#### 2852. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31649-L31650` → after: `L31649-L31650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31649-L31650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31649-L31650) · [Before (L31649-L31650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31649-L31650)

```diff
-                       b: () => fF,
-                       f: () => tF
+                       d: () => sI,
+                       h: () => WI
```

#### 2853. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31652` → after: `L31652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31652) · [Before (L31652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31652)

```diff
-                     var EF = yF(9586);
+                     var AI = eI(9444);
```

#### 2854. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31698` → after: `L31698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31698) · [Before (L31698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31698)

```diff
-                         yF.setUint8(EF, HF), yF.setUint32(EF + 1, this.timeUnits(FF), !0), yF.setUint16(EF + 5, gF(LF.backingWidth), !0), yF.setUint16(EF + 7, gF(LF.backingHeight), !0), yF.setUint16(EF + 9, gF(LF.cssWidth), !0), yF.setUint16(EF + 11, gF(LF.cssHeight), !0), yF.set … [truncated]
+                         eI.setUint8(AI, GI), eI.setUint32(AI + 1, this.timeUnits(II), !0), eI.setUint16(AI + 5, UI(LI.backingWidth), !0), eI.setUint16(AI + 7, UI(LI.backingHeight), !0), eI.setUint16(AI + 9, UI(LI.cssWidth), !0), eI.setUint16(AI + 11, UI(LI.cssHeight), !0), eI.set … [truncated]
```

#### 2855. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31713` → after: `L31713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31713) · [Before (L31713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31713)

```diff
-                         this.view.setUint8(UF, AF), this.view.setUint32(UF + 1, this.timeUnits(FF), !0), this.view.setUint8(UF + 5, LF), this.view.setUint8(UF + 6, (yF ? vF : 0) | (EF ? QF : 0) | (VF ? MF : 0)), this.length += bF
+                         this.view.setUint8(aI, TI), this.view.setUint32(aI + 1, this.timeUnits(II), !0), this.view.setUint8(aI + 5, LI), this.view.setUint8(aI + 6, (eI ? hI : 0) | (AI ? pI : 0) | (XI ? zI : 0)), this.length += BI
```

#### 2856. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31735` → after: `L31735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31735) · [Before (L31735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31735)

```diff
-                       if (yF < ZF || yF > UF || LF.getUint32(0, !0) !== VF) throw new Error(`Not a version ${ZF}-${UF} replay telemetry chunk`);
+                       if (eI < KI || eI > aI || LI.getUint32(0, !0) !== XI) throw new Error(`Not a version ${KI}-${aI} replay telemetry chunk`);
```

#### 2857. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31765` → after: `L31765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31765) · [Before (L31765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31765)

```diff
-                             renderer: null !== (kF = RF[LF.getUint8(XF + 15)]) && void 0 !== kF ? kF : "unknown",
+                             renderer: null !== (lI = wI[LI.getUint8(FI + 15)]) && void 0 !== lI ? lI : "unknown",
```

#### 2858. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31774` → after: `L31774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31774) · [Before (L31774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31774)

```diff
-                             event: null !== (PF = qF[LF.getUint8(XF + 5)]) && void 0 !== PF ? PF : "none"
+                             event: null !== (nI = mI[LI.getUint8(FI + 5)]) && void 0 !== nI ? nI : "none"
```

#### 2859. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31781` → after: `L31781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31781) · [Before (L31781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31781)

```diff
-                           if (FF !== AF || !fF.inputRecorded) throw new Error(`Unknown replay telemetry record type ${FF} at byte ${XF}`);
+                           if (II !== TI || !sI.inputRecorded) throw new Error(`Unknown replay telemetry record type ${II} at byte ${FI}`);
```

#### 2860. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31787` → after: `L31787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31787) · [Before (L31787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31787)

```diff
-                               code: null !== (nF = EF.d[LF.getUint8(XF + 5)]) && void 0 !== nF ? nF : EF.d[0],
+                               code: null !== (DI = AI.c[LI.getUint8(FI + 5)]) && void 0 !== DI ? DI : AI.c[0],
```

#### 2861. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31797` → after: `L31797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31797) · [Before (L31797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31797)

```diff
-                   }, 9475: (FF, LF, yF) => {
+                   }, 9335: (II, LI, eI) => {
```

#### 2862. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31806-L31807` → after: `L31806-L31807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31806-L31807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31806-L31807) · [Before (L31806-L31807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31806-L31807)

```diff
-                               pF = null !== (yF = LF[FF]) && void 0 !== yF ? yF : LF[FF] = {},
-                               uF = (null !== (EF = pF[VF]) && void 0 !== EF ? EF : 0) + ZF;
+                               SI = null !== (eI = LI[II]) && void 0 !== eI ? eI : LI[II] = {},
+                               fI = (null !== (AI = SI[XI]) && void 0 !== AI ? AI : 0) + KI;
```

#### 2863. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31821` → after: `L31821-L31822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31821-L31822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31821-L31822) · [Before (L31821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31821)

```diff
-                       F: () => uF,
+                       D: () => CI,
+                       H: () => fI,
```

#### 2864. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31823-L31825` → after: `L31824-L31825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31824-L31825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31824-L31825) · [Before (L31823-L31825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31823-L31825)

```diff
-                       L: () => qF,
-                       N: () => eF,
-                       O: () => GF,
+                       J: () => mI,
+                       M: () => JI,
```

#### 2865. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31827` → after: `L31827-L31828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31827-L31828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31827-L31828) · [Before (L31827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31827)

```diff
-                       R: () => EF,
+                       T: () => pI,
+                       U: () => AI,
```

#### 2866. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31829-L31830` → after: `L31830-L31831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31830-L31831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31830-L31831) · [Before (L31829-L31830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31829-L31830)

```diff
-                       g: () => ZF,
-                       j: () => wF,
+                       f: () => KI,
+                       h: () => dI,
```

#### 2867. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31833-L31834` → after: `L31834-L31835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31834-L31835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31834-L31835) · [Before (L31833-L31834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31833-L31834)

```diff
-                       p: () => bF,
-                       r: () => pF,
+                       q: () => BI,
+                       u: () => SI,
```

#### 2868. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31836-L31837` → after: `L31837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31837) · [Before (L31836-L31837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31836-L31837)

```diff
-                       x: () => RF,
-                       y: () => AF
+                       x: () => wI
```

#### 2869. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31859` → after: `L31859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31859) · [Before (L31859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31859)

```diff
-                           ZF[EF] = Math.min(ZF[EF], UF), pF[EF] = Math.max(pF[EF], UF), uF[EF].set(UF, (null !== (rF = uF[EF].get(UF)) && void 0 !== rF ? rF : 0) + LF[VF]);
+                           KI[AI] = Math.min(KI[AI], aI), SI[AI] = Math.max(SI[AI], aI), fI[AI].set(aI, (null !== (yI = fI[AI].get(aI)) && void 0 !== yI ? yI : 0) + LI[XI]);
```

#### 2870. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31872` → after: `L31872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31872) · [Before (L31872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31872)

```diff
-                               const yF = null !== (JF = uF[FF].get(LF ? ZF[FF] : pF[FF])) && void 0 !== JF ? JF : 0,
+                               const eI = null !== (vI = fI[II].get(LI ? KI[II] : SI[II])) && void 0 !== vI ? vI : 0,
```

#### 2871. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31885` → after: `L31885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31885) · [Before (L31885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31885)

```diff
-                         for (const EF of null !== (GF = HF[UF].get(eF)) && void 0 !== GF ? GF : []) {
+                         for (const AI of null !== (cI = GI[aI].get(JI)) && void 0 !== cI ? cI : []) {
```

#### 2872. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L31994` → after: `L31994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R31994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L31994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L31994) · [Before (L31994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L31994)

```diff
-                       eF = `rgb(${GF.join(", ")})`;
+                       JI = `rgb(${cI.join(", ")})`;
```

#### 2873. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32035` → after: `L32035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32035) · [Before (L32035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32035)

```diff
-                       return `linear-gradient(to right, ${Array.from({length:tF},((yF,EF)=>{var VF;return`
+                       return `linear-gradient(to right, ${Array.from({length:WI},((eI,AI)=>{var XI;return`
```

#### 2874. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32046` → after: `L32046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32046) · [Before (L32046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32046)

```diff
-                       return `linear-gradient(to right, ${JF.map(((FF,LF)=>`rgb(${FF[0]}, ${FF[1]}, ${FF[2]}) ${LF/(JF.length-1)*100}%`)).join(", ")})`
+                       return `linear-gradient(to right, ${vI.map(((II,LI)=>`rgb(${II[0]}, ${II[1]}, ${II[2]}) ${LI/(vI.length-1)*100}%`)).join(", ")})`
```

#### 2875. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32048` → after: `L32048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32048) · [Before (L32048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32048)

```diff
-                   }, 8063: (FF, LF, yF) => {
+                   }, 7957: (II, LI, eI) => {
```

#### 2876. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32051` → after: `L32051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32051) · [Before (L32051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32051)

```diff
-                       B: () => nF,
+                       C: () => cI,
```

#### 2877. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32053-L32054` → after: `L32053-L32054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32053-L32054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32053-L32054) · [Before (L32053-L32054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32053-L32054)

```diff
-                       G: () => GF,
-                       K: () => pF,
+                       I: () => nI,
+                       J: () => uI,
```

#### 2878. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32056-L32060` → after: `L32056-L32059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32056-L32059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32056-L32059) · [Before (L32056-L32060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32056-L32060)

```diff
-                       P: () => NF,
-                       R: () => uF,
-                       U: () => wF,
-                       X: () => ZF,
-                       b: () => HF,
+                       O: () => dI,
+                       S: () => KI,
+                       c: () => GI,
+                       e: () => wI,
```

#### 2879. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32062-L32065` → after: `L32061-L32064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32061-L32064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32061-L32064) · [Before (L32062-L32065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32062-L32065)

```diff
-                       h: () => gF,
-                       i: () => aF,
-                       m: () => kF,
-                       p: () => tF,
+                       j: () => CI,
+                       k: () => lI,
+                       l: () => WI,
+                       n: () => sI,
```

#### 2880. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32068` → after: `L32068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32068) · [Before (L32068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32068)

```diff
-                       w: () => XF
+                       x: () => DI
```

#### 2881. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32079` → after: `L32079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32079) · [Before (L32079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32079)

```diff
-                         yF = Date.parse(`${FF.endDay}T00:00:00Z`);
+                         eI = Date.parse(`${II.endDay}T00:00:00Z`);
```

#### 2882. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32130` → after: `L32130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32130) · [Before (L32130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32130)

```diff
-                         const ZF = Math.max(null !== (yF = LF.value) && void 0 !== yF ? yF : 0, null !== (EF = LF.comparisonValue) && void 0 !== EF ? EF : 0, null !== (VF = null === (UF = LF.comparisonBand) || void 0 === UF ? void 0 : UF[1]) && void 0 !== VF ? VF : 0);
+                         const KI = Math.max(null !== (eI = LI.value) && void 0 !== eI ? eI : 0, null !== (AI = LI.comparisonValue) && void 0 !== AI ? AI : 0, null !== (XI = null === (aI = LI.comparisonBand) || void 0 === aI ? void 0 : aI[1]) && void 0 !== XI ? XI : 0);
```

#### 2883. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32136` → after: `L32136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32136) · [Before (L32136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32136)

```diff
-                           ZF = yF ? FF : Math.round(FF);
+                           KI = eI ? II : Math.round(II);
```

#### 2884. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32155` → after: `L32155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32155) · [Before (L32155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32155)

```diff
-                         EF = LF ? yF : Math.max(1, yF);
+                         AI = LI ? eI : Math.max(1, eI);
```

#### 2885. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32200` → after: `L32200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32200) · [Before (L32200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32200)

```diff
-                       return null !== (yF = null === (EF = FF[LF]) || void 0 === EF ? void 0 : EF.percent) && void 0 !== yF ? yF : null
+                       return null !== (eI = null === (AI = II[LI]) || void 0 === AI ? void 0 : AI.percent) && void 0 !== eI ? eI : null
```

#### 2886. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32213` → after: `L32213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32213) · [Before (L32213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32213)

```diff
-                       return `${Math.round(FF)}%`
+                       return `${Math.round(II)}%`
```

#### 2887. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32217` → after: `L32217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32217) · [Before (L32217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32217)

```diff
-                       return `${FF.toFixed(1)}%`
+                       return `${II.toFixed(1)}%`
```

#### 2888. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32221` → after: `L32221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32221) · [Before (L32221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32221)

```diff
-                       return FF >= LF ? `${FF}m+` : `${FF}m`
+                       return II >= LI ? `${II}m+` : `${II}m`
```

#### 2889. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32250` → after: `L32250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32250) · [Before (L32250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32250)

```diff
-                       if (LF < 60) return `${LF}s`;
+                       if (LI < 60) return `${LI}s`;
```

#### 2890. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32252-L32253` → after: `L32252-L32253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32252-L32253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32252-L32253) · [Before (L32252-L32253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32252-L32253)

```diff
-                       if (yF < 60) return `${yF}m ${LF%60}s`;
-                       return `${Math.floor(yF/60)}h ${yF%60}m`
+                       if (eI < 60) return `${eI}m ${LI%60}s`;
+                       return `${Math.floor(eI/60)}h ${eI%60}m`
```

#### 2891. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32255` → after: `L32255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32255) · [Before (L32255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32255)

```diff
-                   }, 9551: (FF, LF, yF) => {
+                   }, 9418: (II, LI, eI) => {
```

#### 2892. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32257` → after: `L32257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32257) · [Before (L32257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32257)

```diff
-                       d: () => UF
+                       c: () => aI
```

#### 2893. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32301` → after: `L32301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32301) · [Before (L32301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32301)

```diff
-                   }, 9478: () => {}, 9593: () => {}, 9521: () => {}, 9428: FF => {
+                   }, 9343: () => {}, 9449: () => {}, 9391: () => {}, 9289: II => {
```

#### 2894. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32303` → after: `L32303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32303) · [Before (L32303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32303)

```diff
-                   }, 9435: FF => {
+                   }, 9293: II => {
```

#### 2895. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32305` → after: `L32305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32305) · [Before (L32305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32305)

```diff
-                   }, 9440: FF => {
+                   }, 9298: II => {
```

#### 2896. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32307` → after: `L32307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32307) · [Before (L32307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32307)

```diff
-                   }, 8022: (FF, LF, yF) => {
+                   }, 7931: (II, LI, eI) => {
```

#### 2897. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32309-L32310` → after: `L32309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32309) · [Before (L32309-L32310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32309-L32310)

```diff
-                       B: () => AF,
-                       e: () => pF,
+                       d: () => SI,
```

#### 2898. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32312` → after: `L32311-L32315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32311-L32315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32311-L32315) · [Before (L32312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32312)

```diff
-                       j: () => EF,
+                       g: () => AI,
+                       h: () => cI,
+                       i: () => yI,
+                       k: () => XI,
+                       l: () => aI,
```

#### 2899. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32314-L32318` → after: `L32317-L32318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32317-L32318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32317-L32318) · [Before (L32314-L32318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32314-L32318)

```diff
-                       o: () => rF,
-                       r: () => VF,
-                       u: () => UF,
-                       v: () => HF,
-                       x: () => NF
+                       p: () => uI,
+                       r: () => TI
```

#### 2900. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32337` → after: `L32337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32337) · [Before (L32337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32337)

```diff
-                         if ("string" !== typeof EF) return `${yF} isn't text.`;
+                         if ("string" !== typeof AI) return `${eI} isn't text.`;
```

#### 2901. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32346` → after: `L32346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32346) · [Before (L32346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32346)

```diff
-                           if (FF.length > pF) return `The pack has more than ${pF} .wgsl files.`;
+                           if (II.length > SI) return `The pack has more than ${SI} .wgsl files.`;
```

#### 2902. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32354` → after: `L32354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32354) · [Before (L32354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32354)

```diff
-                             if (LF.has(yF)) return `The pack has two files at ${yF}.`;
+                             if (LI.has(eI)) return `The pack has two files at ${eI}.`;
```

#### 2903. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32357` → after: `L32357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32357) · [Before (L32357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32357)

```diff
-                           return AF(FF) > ZF ? `The pack's .wgsl files are over ${ZF/1024} KB in total.` : null
+                           return TI(II) > KI ? `The pack's .wgsl files are over ${KI/1024} KB in total.` : null
```

#### 2904. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32382-L32385` → after: `L32382-L32385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32382-L32385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32382-L32385) · [Before (L32382-L32385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32382-L32385)

```diff
-                       if (!FF.toLowerCase().endsWith(".wgsl")) return `${FF} isn't a .wgsl file.`;
-                       if (FF.length > uF) return `A file path is over ${uF} characters.`;
-                       if (FF.includes("\\") || /[\u0000-\u001f]/.test(FF)) return `${FF} isn't a valid file path.`;
-                       return FF.split("/").some((FF => "" === FF || "." === FF || ".." === FF)) ? `${FF} isn't a valid file path.` : null
+                       if (!II.toLowerCase().endsWith(".wgsl")) return `${II} isn't a .wgsl file.`;
+                       if (II.length > fI) return `A file path is over ${fI} characters.`;
+                       if (II.includes("\\") || /[\u0000-\u001f]/.test(II)) return `${II} isn't a valid file path.`;
+                       return II.split("/").some((II => "" === II || "." === II || ".." === II)) ? `${II} isn't a valid file path.` : null
```

#### 2905. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L32418` → after: `L32418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R32418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L32418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L32418) · [Before (L32418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/116.js#L32418)

```diff
-                           return (LF[yF]?.numAnimStates ?? 0) > 1 && !pF.has(EF) ? EF : FF
+                           return (LI[eI]?.numAnimStates ?? 0) > 1 && !SI.has(AI) ? AI : II
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/117.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/117.js#L4)

```diff
-   7722: (FF, LF, yF) => {
+   7643: (II, LI, eI) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L4)

```diff
-   7802: (FF, LF, yF) => {
+   7719: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L6-L7)

```diff
-       d: () => eF,
-       g: () => bF
+       b: () => JI,
+       d: () => BI
```

#### 3. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L9)

```diff
-     var EF = yF(1302),
+     var AI = eI(1309),
```

#### 4. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L11-L17` → after: `L11-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L11-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L11-L17) · [Before (L11-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L11-L17)

```diff
-       UF = yF(70),
-       ZF = yF(1469),
-       pF = yF(7808),
-       uF = yF(2597),
-       HF = yF(4224),
-       NF = yF(7816),
-       rF = yF(1343);
+       aI = eI(73),
+       KI = eI(1438),
+       SI = eI(7723),
+       fI = eI(2492),
+       GI = eI(4126),
+       uI = eI(7726),
+       yI = eI(1336);
```

#### 5. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L35)

```diff
-           "--word-delay": `${LF.delayMs}ms`
+           "--word-delay": `${LI.delayMs}ms`
```

#### 6. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L37-L38) · [Before (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L37-L38)

```diff
-         children: (0, rF.jsx)(pF.b, {
-           text: "icon" === LF.kind ? `[[${LF.icon}]]` : LF.text
+         children: (0, yI.jsx)(SI.d, {
+           text: "icon" === LI.kind ? `[[${LI.icon}]]` : LI.text
```

#### 7. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L49) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L49)

```diff
-       } = (0, ZF.H)(), EF = (0, UF.useMemo)((() => (0, NF.e)((0, NF.f)(LF).plan.pieces)), [LF, yF.code]);
+       } = (0, KI.C)(), AI = (0, aI.useMemo)((() => (0, uI.b)((0, uI.e)(LI).plan.pieces)), [LI, eI.code]);
```

#### 8. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L82)

```diff
-   7808: (FF, LF, yF) => {
+   7723: (II, LI, eI) => {
```

#### 9. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L84)

```diff
-       b: () => pF
+       d: () => SI
```

#### 10. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L86-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L86-L89) · [Before (L86-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L86-L89)

```diff
-     var EF = yF(70),
-       VF = yF(430),
-       UF = yF(2783),
-       ZF = yF(1343);
+     var AI = eI(73),
+       XI = eI(435),
+       aI = eI(2706),
+       KI = eI(1336);
```

#### 11. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L97-L98) · [Before (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L97-L98)

```diff
-       return (0, VF.Bc)(LF).forEach(((FF, LF) => {
-         if ("string" === typeof FF || !(0, UF.g)(FF.icon)) return void(pF += "string" === typeof FF ? FF : FF.icon);
+       return (0, XI.Oc)(LI).forEach(((II, LI) => {
+         if ("string" === typeof II || !(0, aI.e)(II.icon)) return void(SI += "string" === typeof II ? II : II.icon);
```

#### 12. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L107) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L107)

```diff
-               children: (0, ZF.jsx)(UF.d, {
+               children: (0, KI.jsx)(aI.b, {
```

#### 13. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L119)

```diff
-   7727: (FF, LF, yF) => {
+   7649: (II, LI, eI) => {
```

#### 14. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L121-L122` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L121-L122) · [Before (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L121-L122)

```diff
-       g: () => vF,
-       d: () => bF
+       e: () => hI,
+       b: () => BI
```

#### 15. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L124-L128` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L124-L128) · [Before (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L124-L128)

```diff
-     var EF = yF(70),
-       VF = yF(1920),
-       UF = yF(2597),
-       ZF = yF(7730),
-       pF = yF(1343);
+     var AI = eI(73),
+       XI = eI(1840),
+       aI = eI(2492),
+       KI = eI(7651),
+       SI = eI(1336);
```

#### 16. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L138)

```diff
-         rF = LF.sV,
+         yI = LI.EX,
```

#### 17. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L142-L143` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L142-L143) · [Before (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L142-L143)

```diff
-         } = null !== LF && void 0 !== LF ? LF : {},
-         JF = (0, ZF.i)();
+         } = null !== LI && void 0 !== LI ? LI : {},
+         vI = (0, KI.d)();
```

#### 18. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L168)

```diff
-               "--rotation": `${CF}deg`
+               "--rotation": `${HI}deg`
```

#### 19. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L193) · [Before (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L193)

```diff
-     var HF = yF(1302),
+     var GI = eI(1309),
```

#### 20. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L205) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L205)

```diff
-           CF = LF.OV,
+           HI = LI.rX,
```

#### 21. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L209-L211` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L209-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L209-L211) · [Before (L209-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L209-L211)

```diff
-             jV: eF
-           } = null !== LF && void 0 !== LF ? LF : {},
-           bF = (0, ZF.i)();
+             RX: JI
+           } = null !== LI && void 0 !== LI ? LI : {},
+           BI = (0, KI.d)();
```

#### 22. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L218-L219` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L218-L219) · [Before (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L218-L219)

```diff
-               ZF = null !== (FF = UF.timeRemaining) && void 0 !== FF ? FF : 0,
-               pF = null !== (LF = UF.lV) && void 0 !== LF ? LF : 1,
+               KI = null !== (II = aI.timeRemaining) && void 0 !== II ? II : 0,
+               SI = null !== (LI = aI.YX) && void 0 !== LI ? LI : 1,
```

#### 23. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L221) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L221)

```diff
-             VF.current.style.strokeDashoffset = `${HF}`, yF.current && (yF.current.style.opacity = ZF > 0 ? "1" : "0"), uF.current && CF && (uF.current.textContent = `${(ZF/1e3).toFixed(1)}s`)
+             XI.current.style.strokeDashoffset = `${GI}`, eI.current && (eI.current.style.opacity = KI > 0 ? "1" : "0"), fI.current && HI && (fI.current.textContent = `${(KI/1e3).toFixed(1)}s`)
```

#### 24. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L234) · [Before (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L234)

```diff
-               "--rotation": `${GF}deg`
+               "--rotation": `${cI}deg`
```

#### 25. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L293) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L293)

```diff
-           AF = (0, ZF.i)();
+           TI = (0, KI.d)();
```

#### 26. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L300-L301) · [Before (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L300-L301)

```diff
-               const FF = 100 * (LF.catchZonePosition - LF.xV / 2);
-               yF.current.style.left = `${FF}%`, yF.current.style.width = 100 * LF.xV + "%", LF.isCatching !== HF.current && (HF.current = LF.isCatching, LF.isCatching ? yF.current.classList.add("catching") : yF.current.classList.remove("catching"))
+               const II = 100 * (LI.catchZonePosition - LI.tX / 2);
+               eI.current.style.left = `${II}%`, eI.current.style.width = 100 * LI.tX + "%", LI.isCatching !== GI.current && (GI.current = LI.isCatching, LI.isCatching ? eI.current.classList.add("catching") : eI.current.classList.remove("catching"))
```

#### 27. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L341) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L341)

```diff
-     var JF = yF(698);
+     var vI = eI(725);
```

#### 28. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L348) · [Before (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L348)

```diff
-           uF = LF.EU,
+           fI = LI.La,
```

#### 29. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L353) · [Before (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L353)

```diff
-           } = null !== LF && void 0 !== LF ? LF : {},
+           } = null !== LI && void 0 !== LI ? LI : {},
```

#### 30. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L356) · [Before (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L356)

```diff
-           GF = (0, ZF.i)();
+           cI = (0, KI.d)();
```

#### 31. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L370) · [Before (L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L370)

```diff
-             ...!(0, JF.J)(NF) && {
+             ...!(0, vI.G)(uI) && {
```

#### 32. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L373-L374` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L373-L374) · [Before (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L373-L374)

```diff
-             ...!(0, JF.J)(rF) && {
-               "--rotation": `${rF}deg`
+             ...!(0, vI.G)(yI) && {
+               "--rotation": `${yI}deg`
```

#### 33. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L387-L388` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L387-L388) · [Before (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L387-L388)

```diff
-                 left: `${AF}%`,
-                 width: `${CF}%`
+                 left: `${TI}%`,
+                 width: `${HI}%`
```

#### 34. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L407) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L407)

```diff
-           [VF, uF] = (0, EF.useState)((() => new Array(LF.UU).fill("pending"))),
+           [XI, fI] = (0, AI.useState)((() => new Array(LI.Aa).fill("pending"))),
```

#### 35. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L409-L410` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L409-L410) · [Before (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L409-L410)

```diff
-             const FF = LF.uU;
-             return (0, JF.J)(FF) || FF <= 0 ? [] : new Array(FF).fill("pending")
+             const II = LI.Ka;
+             return (0, vI.G)(II) || II <= 0 ? [] : new Array(II).fill("pending")
```

#### 36. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L419) · [Before (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L419)

```diff
-           bF = (0, ZF.i)();
+           BI = (0, KI.d)();
```

#### 37. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L443) · [Before (L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L443)

```diff
-               for (let EF = 0; EF < LF.UU; EF++) yF[EF] = EF < LF.successes ? "success" : "pending";
+               for (let AI = 0; AI < LI.Aa; AI++) eI[AI] = AI < LI.successes ? "success" : "pending";
```

#### 38. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L540) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L540)

```diff
-       return (0, VF.f)("qteStateUpdated", (FF => {
+       return (0, XI.i)("qteStateUpdated", (II => {
```

#### 39. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L551) · [Before (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L551)

```diff
-   7730: (FF, LF, yF) => {
+   7651: (II, LI, eI) => {
```

#### 40. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L553-L554` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L553-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L553-L554) · [Before (L553-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L553-L554)

```diff
-       e: () => pF,
-       i: () => uF
+       b: () => SI,
+       d: () => fI
```

#### 41. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L556-L558` → after: `L556-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L556-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L556-L558) · [Before (L556-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L556-L558)

```diff
-     var EF = yF(70),
-       VF = yF(1609),
-       UF = yF(7734);
+     var AI = eI(73),
+       XI = eI(1576),
+       aI = eI(7660);
```

#### 42. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L560-L561` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L560-L561) · [Before (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L560-L561)

```diff
-         getState: () => UF.e.getCurrentState(),
-         onFrame: VF.U
+         getState: () => aI.b.getCurrentState(),
+         onFrame: XI.Y
```

#### 43. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L569) · [Before (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L569)

```diff
-   7816: (FF, LF, yF) => {
+   7726: (II, LI, eI) => {
```

#### 44. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L571-L572` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L571-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L571-L572) · [Before (L571-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L571-L572)

```diff
-       e: () => DF,
-       f: () => IF
+       b: () => MI,
+       e: () => OI
```

#### 45. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L574-L575` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L574-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L574-L575) · [Before (L574-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L574-L575)

```diff
-     var EF = yF(7823),
-       VF = yF(430);
+     var AI = eI(7730),
+       XI = eI(435);
```

#### 46. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L586-L588` → after: `L586-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L586-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L586-L588) · [Before (L586-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L586-L588)

```diff
-       GF = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${JF}$`),
-       eF = new RegExp(`[?\uff1f]${JF}$`),
-       bF = new RegExp(`[!\uff01]${JF}$`),
+       cI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${vI}$`),
+       JI = new RegExp(`[?\uff1f]${vI}$`),
+       BI = new RegExp(`[!\uff01]${vI}$`),
```

#### 47. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L591-L592` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L591-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L591-L592) · [Before (L591-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L591-L592)

```diff
-       MF = new RegExp(`[${QF}]`),
-       wF = new RegExp(`[${QF}]|[^${QF}]+`, "g"),
+       zI = new RegExp(`[${pI}]`),
+       dI = new RegExp(`[${pI}]|[^${pI}]+`, "g"),
```

#### 48. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L607) · [Before (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L607)

```diff
-       const VF = null !== (LF = yF.match(aF)) && void 0 !== LF ? LF : [];
+       const XI = null !== (LI = eI.match(CI)) && void 0 !== LI ? LI : [];
```

#### 49. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L610` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L610) · [Before (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L610)

```diff
-         const FF = null !== (UF = null === (ZF = yF.match(/\p{L}/gu)) || void 0 === ZF ? void 0 : ZF.length) && void 0 !== UF ? UF : 0;
+         const II = null !== (aI = null === (KI = eI.match(/\p{L}/gu)) || void 0 === KI ? void 0 : KI.length) && void 0 !== aI ? aI : 0;
```

#### 50. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L629-L630` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L629-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L629-L630) · [Before (L629-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L629-L630)

```diff
-       const CF = LF && (0, EF.i)(LF),
-         JF = null !== (yF = null === CF || void 0 === CF ? void 0 : CF.syllableMs) && void 0 !== yF ? yF : EF.b,
+       const HI = LI && (0, AI.n)(LI),
+         vI = null !== (eI = null === HI || void 0 === HI ? void 0 : HI.syllableMs) && void 0 !== eI ? eI : AI.d,
```

#### 51. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L633) · [Before (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L633)

```diff
-           for (const EF of (0, VF.Bc)(FF))
+           for (const AI of (0, XI.Oc)(II))
```

#### 52. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L653` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L653) · [Before (L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L653)

```diff
-                 for (const VF of null !== (yF = FF.match(wF)) && void 0 !== yF ? yF : []) {
+                 for (const XI of null !== (eI = II.match(dI)) && void 0 !== eI ? eI : []) {
```

#### 53. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L680) · [Before (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L680)

```diff
-         const FF = null !== (PF = null === (nF = EF.at(-1)) || void 0 === nF ? void 0 : nF.text) && void 0 !== PF ? PF : "",
+         const II = null !== (nI = null === (DI = AI.at(-1)) || void 0 === DI ? void 0 : DI.text) && void 0 !== nI ? nI : "",
```

#### 54. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L694) · [Before (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L694)

```diff
-             ZF += RF(`${gF(bF.text)}|${VF}`) * UF.variationSemitones;
+             KI += wI(`${UI(BI.text)}|${XI}`) * aI.variationSemitones;
```

#### 55. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L706` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L706) · [Before (L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L706)

```diff
-           kF += EF * JF + (GF.test(bF.text) ? ZF : vF.test(bF.text) ? UF : 0)
+           lI += AI * vI + (cI.test(BI.text) ? KI : hI.test(BI.text) ? aI : 0)
```

#### 56. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L710) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L710)

```diff
-         pieces: QF.map((FF => "space" === FF.kind ? FF : "icon" === FF.kind ? {
+         pieces: pI.map((II => "space" === II.kind ? II : "icon" === II.kind ? {
```

#### 57. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L722-L724` → after: `L722-L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L722-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L722-L724) · [Before (L722-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L722-L724)

```diff
-     var XF = yF(1469),
-       kF = yF(1516),
-       PF = yF(2648);
+     var FI = eI(1438),
+       lI = eI(1493),
+       nI = eI(2538);
```

#### 58. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L728-L729` → after: `L728-L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L728-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L728-L729) · [Before (L728-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L728-L729)

```diff
-       const LF = kF.f.get().getCurrentLanguageCode();
-       return (0, XF.u)(LF, FF.translationKey, (0, XF.r)(FF.params, PF.d.shown))
+       const LI = lI.i.get().getCurrentLanguageCode();
+       return (0, FI.u)(LI, II.translationKey, (0, FI.s)(II.params, nI.c.shown))
```

#### 59. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L733-L734` → after: `L733-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L733-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L733-L734) · [Before (L733-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L733-L734)

```diff
-       const LF = void 0 === FF.voice ? null : (0, EF.j)(FF.voice),
-         yF = LF && (0, EF.i)(LF);
+       const LI = void 0 === II.voice ? null : (0, AI.o)(II.voice),
+         eI = LI && (0, AI.n)(LI);
```

#### 60. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/118.js#L751) · [Before (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/118.js#L751)

```diff
-   7734: (FF, LF, yF) => {
+   7660: (II, LI, eI) => {
```
